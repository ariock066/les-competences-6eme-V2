import type { CompetencyId, DomainId } from '../data/curriculum';
import type { ExerciseQuestion } from '../data/exercises';
import {
  buildDomainEvaluationSession,
  createSignedAccessCode,
  getInitialOrderIndices,
  gradeEvaluationAttempt,
  isAccessCodeValid,
  parseSignedAccessCode,
  sha256Hex,
  type EvaluationGradingResult,
} from './learningEngine';

export type BackendMode = 'server' | 'static';

const GOOGLE_APPS_SCRIPT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbwQ-JsaaHbofvvgIx-8jGypwZ_BZFl8M5fO_eaLkqj222LQc5s1Pd4cVxoiPafTfrNV/exec';

export interface AccessCodeRecord {
  code: string;
  domainId: DomainId;
  createdAt: number;
  expiresAt: number;
  revoked: boolean;
}

export interface EvaluationGlobalStatus {
  evaluationInProgress: boolean;
  activeDomains: DomainId[];
  latestExpiresAt: number | null;
}

export interface StudentSubmissionRecord {
  id: string;
  code: string;
  domainId: DomainId;
  studentFirstName: string;
  studentLastName: string;
  studentClass: string;
  scoreCorrect: number;
  scoreTotal: number;
  percentage: number;
  byCompetency: Record<string, { correct: number; total: number; percentage: number }>;
  generalFeedback: string;
  reviews: EvaluationGradingResult['reviews'];
  startedAt: number;
  submittedAt: number;
  durationSeconds: number;
  source?: 'local' | 'drive';
}

export interface SanitizedEvalQuestion {
  id: string;
  competency: CompetencyId;
  type: 'qcm' | 'boolean' | 'scenario' | 'order';
  context: string;
  prompt: string;
  options?: string[];
  items?: string[];
  initialOrder?: number[];
}

export interface EvalAttemptPayload {
  attemptId: string;
  domainId: DomainId;
  code: string;
  student: {
    firstName: string;
    lastName: string;
    studentClass: string;
  };
  startedAt: number;
  expiresAt: number;
  questions: SanitizedEvalQuestion[];
}

// Salted SHA-256 digest used only when hosted statically (e.g. GitHub Pages) with no /api backend.
const STATIC_TEACHER_SALT = 'atelier6e_prof_static_v1';
const STATIC_TEACHER_DIGEST_HEX =
  'b3b6de787ad8836be574b40f7f4293980b0abe59e0cd557a0e55da53d8c42a9f';

const STATIC_STORE_KEY = 'atelier-6e-static-eval-store-v1';
const STATIC_ATTEMPTS_SESSION_KEY = 'atelier-6e-static-eval-attempts-v1';
const STATIC_SESSION_MARKER = 'static-local-session';

interface StaticEvalStore {
  accessCodes: AccessCodeRecord[];
  submissions: StudentSubmissionRecord[];
}

interface StaticActiveAttempt {
  attemptId: string;
  code: string;
  domainId: DomainId;
  student: {
    firstName: string;
    lastName: string;
    studentClass: string;
  };
  startedAt: number;
  expiresAt: number;
  questions: ExerciseQuestion[];
  submittedSubmissionId?: string;
}

let staticLoginFailures = { count: 0, resetAt: 0 };
let cachedRemoteRevokedCodes = new Set<string>();

function formatDateFr(timestampMs: number): string {
  const d = new Date(timestampMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

async function syncCodesToGoogleDrive(codes: AccessCodeRecord[]): Promise<void> {
  if (!GOOGLE_APPS_SCRIPT_WEBHOOK_URL) return;
  const now = Date.now();
  const activeCodes = codes
    .filter((c) => isAccessCodeValid(c, now))
    .map((c) => ({
      code: c.code,
      domainId: c.domainId,
      createdAt: c.createdAt,
      expiresAt: c.expiresAt,
      revoked: false,
    }));
  const revokedCodes = codes
    .filter((c) => c.revoked && c.expiresAt > now - 24 * 60 * 60 * 1000)
    .map((c) => c.code);

  try {
    await fetch(GOOGLE_APPS_SCRIPT_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        action: 'sync_codes',
        activeCodes,
        revokedCodes,
      }),
    });
  } catch {
    // Ignore network failures
  }
}

async function sendSubmissionToGoogleDrive(submission: StudentSubmissionRecord): Promise<void> {
  if (!GOOGLE_APPS_SCRIPT_WEBHOOK_URL) {
    return;
  }

  const detailCompetences = Object.entries(submission.byCompetency)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([compId, stat]) => `${compId}: ${stat.percentage}%`)
    .join(' | ');

  const compactReviews = Array.isArray(submission.reviews)
    ? submission.reviews.map((rev) => ({
        questionId: rev.questionId,
        competency: rev.competency,
        prompt: rev.prompt,
        studentAnswerLabel: rev.studentAnswerLabel,
        correctAnswerLabel: rev.correctAnswerLabel,
        isCorrect: rev.isCorrect,
        feedback: rev.feedback,
      }))
    : [];

  const payload = {
    nom: submission.studentLastName,
    prenom: submission.studentFirstName,
    classe: submission.studentClass,
    domaine: `Domaine ${submission.domainId}`,
    code: submission.code,
    scorePourcent: `${submission.percentage}%`,
    bonnesReponses: String(submission.scoreCorrect),
    totalQuestions: String(submission.scoreTotal),
    detailCompetences,
    generalFeedback: submission.generalFeedback,
    reviews: compactReviews,
    date: formatDateFr(submission.submittedAt),
    dureeSecondes: String(submission.durationSeconds),
  };

  try {
    await fetch(GOOGLE_APPS_SCRIPT_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // Ne bloque pas l'affichage de la correction côté élève en cas de coupure réseau
  }
}

export async function fetchDriveSubmissions(): Promise<StudentSubmissionRecord[]> {
  if (!GOOGLE_APPS_SCRIPT_WEBHOOK_URL) return [];
  try {
    const separator = GOOGLE_APPS_SCRIPT_WEBHOOK_URL.includes('?') ? '&' : '?';
    const response = await fetch(`${GOOGLE_APPS_SCRIPT_WEBHOOK_URL}${separator}t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!response.ok) return [];
    const data = await response.json();
    if (!data?.ok || !Array.isArray(data.submissions)) return [];

    return data.submissions.map((item: Partial<StudentSubmissionRecord>, idx: number) => ({
      id: typeof item.id === 'string' && item.id ? item.id : `drive-row-${idx}`,
      code: String(item.code ?? ''),
      domainId: (['1', '2', '3', '4', '5'].includes(String(item.domainId))
        ? String(item.domainId)
        : '1') as DomainId,
      studentFirstName: String(item.studentFirstName ?? ''),
      studentLastName: String(item.studentLastName ?? ''),
      studentClass: String(item.studentClass ?? ''),
      scoreCorrect: Number(item.scoreCorrect ?? 0),
      scoreTotal: Number(item.scoreTotal ?? 40),
      percentage: Number(item.percentage ?? 0),
      byCompetency:
        item.byCompetency && typeof item.byCompetency === 'object' ? item.byCompetency : {},
      generalFeedback: String(
        item.generalFeedback ?? 'Résultat synchronisé depuis Google Drive (CSV).'
      ),
      reviews: Array.isArray(item.reviews) ? item.reviews : [],
      startedAt: Number(item.startedAt ?? Date.now()),
      submittedAt: Number(item.submittedAt ?? Date.now()),
      durationSeconds: Number(item.durationSeconds ?? 0),
      source: 'drive',
    }));
  } catch {
    return [];
  }
}

function mergeSubmissions(
  localSubs: StudentSubmissionRecord[],
  driveSubs: StudentSubmissionRecord[]
): StudentSubmissionRecord[] {
  const merged: StudentSubmissionRecord[] = [];
  const seenKeys = new Set<string>();

  const makeDedupeKey = (s: StudentSubmissionRecord) =>
    `${s.studentLastName.trim().toLowerCase()}|${s.studentFirstName.trim().toLowerCase()}|${s.studentClass.trim().toLowerCase()}|${s.code.trim().toUpperCase()}|${s.percentage}|${s.scoreCorrect}`;

  for (const sub of localSubs) {
    const key = makeDedupeKey(sub);
    seenKeys.add(key);
    merged.push({ ...sub, source: sub.source ?? 'local' });
  }

  for (const sub of driveSubs) {
    const key = makeDedupeKey(sub);
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      merged.push({ ...sub, source: 'drive' });
    }
  }

  return merged.sort((a, b) => b.submittedAt - a.submittedAt);
}

function isStaticHostResponse(res: Response): boolean {
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('application/json')) {
    return false;
  }
  return (
    res.status === 404 ||
    res.status === 405 ||
    res.status === 501 ||
    contentType.includes('text/html')
  );
}

function isKnownStaticOrigin(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host.endsWith('.github.io') || window.location.protocol === 'file:';
}

function loadStaticStore(): StaticEvalStore {
  if (typeof window === 'undefined') {
    return { accessCodes: [], submissions: [] };
  }
  try {
    const raw = window.localStorage.getItem(STATIC_STORE_KEY);
    if (!raw) return { accessCodes: [], submissions: [] };
    const parsed = JSON.parse(raw) as Partial<StaticEvalStore>;
    return {
      accessCodes: Array.isArray(parsed.accessCodes) ? parsed.accessCodes : [],
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
    };
  } catch {
    return { accessCodes: [], submissions: [] };
  }
}

function saveStaticStore(store: StaticEvalStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STATIC_STORE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

function loadStaticAttempts(): StaticActiveAttempt[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(STATIC_ATTEMPTS_SESSION_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStaticAttempts(attempts: StaticActiveAttempt[]): void {
  if (typeof window === 'undefined') return;
  try {
    const cutoff = Date.now() - 3 * 60 * 60 * 1000;
    const pruned = attempts.filter((a) => a.startedAt >= cutoff);
    window.sessionStorage.setItem(STATIC_ATTEMPTS_SESSION_KEY, JSON.stringify(pruned));
  } catch {
    // Ignore storage quota errors
  }
}

function sanitizeQuestions(questions: ExerciseQuestion[]): SanitizedEvalQuestion[] {
  return questions.map((q) => {
    if (q.type === 'order') {
      return {
        id: q.id,
        competency: q.competency,
        type: q.type,
        context: q.context,
        prompt: q.prompt,
        items: q.items,
        initialOrder: getInitialOrderIndices(q),
      };
    }
    return {
      id: q.id,
      competency: q.competency,
      type: q.type,
      context: q.context,
      prompt: q.prompt,
      options: q.options,
    };
  });
}

function verifyStaticTeacherPasscode(passcode: string): boolean {
  const now = Date.now();
  if (now < staticLoginFailures.resetAt && staticLoginFailures.count >= 15) {
    return false;
  }
  const digest = sha256Hex(`${STATIC_TEACHER_SALT}:${passcode.trim()}`);
  if (digest === STATIC_TEACHER_DIGEST_HEX) {
    staticLoginFailures = { count: 0, resetAt: 0 };
    return true;
  }
  if (now >= staticLoginFailures.resetAt) {
    staticLoginFailures = { count: 1, resetAt: now + 5 * 60 * 1000 };
  } else {
    staticLoginFailures.count += 1;
  }
  return false;
}

function runStaticTeacherLogin(passcode: string): {
  ok: boolean;
  mode: BackendMode;
  token?: string;
  error?: string;
} {
  const now = Date.now();
  if (now < staticLoginFailures.resetAt && staticLoginFailures.count >= 15) {
    return {
      ok: false,
      mode: 'static',
      error: 'Trop de tentatives incorrectes. Patiente quelques minutes avant de réessayer.',
    };
  }
  if (!verifyStaticTeacherPasscode(passcode)) {
    return { ok: false, mode: 'static', error: 'Code professeur incorrect.' };
  }
  return { ok: true, mode: 'static', token: STATIC_SESSION_MARKER };
}

export async function teacherLogin(passcode: string): Promise<{
  ok: boolean;
  mode: BackendMode;
  token?: string;
  error?: string;
}> {
  if (isKnownStaticOrigin()) {
    return runStaticTeacherLogin(passcode);
  }

  try {
    const response = await fetch('/api/teacher/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });

    if (isStaticHostResponse(response)) {
      return runStaticTeacherLogin(passcode);
    }

    const data = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        mode: 'server',
        error: data?.error || 'Code professeur incorrect.',
      };
    }
    return { ok: true, mode: 'server', token: data.token };
  } catch {
    if (isKnownStaticOrigin()) {
      return runStaticTeacherLogin(passcode);
    }
    return {
      ok: false,
      mode: 'server',
      error: 'Erreur réseau lors de la vérification du code.',
    };
  }
}

export async function fetchTeacherDashboard(
  token: string,
  mode: BackendMode
): Promise<{
  ok: boolean;
  unauthorized?: boolean;
  codes: AccessCodeRecord[];
  submissions: StudentSubmissionRecord[];
  error?: string;
}> {
  if (mode === 'static') {
    const store = loadStaticStore();
    const driveSubs = await fetchDriveSubmissions();
    return {
      ok: true,
      codes: [...store.accessCodes].sort((a, b) => b.createdAt - a.createdAt),
      submissions: mergeSubmissions(store.submissions, driveSubs),
    };
  }

  try {
    const response = await fetch('/api/teacher/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true, codes: [], submissions: [] };
    }
    const data = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        codes: [],
        submissions: [],
        error: data?.error || 'Impossible de charger le tableau professeur.',
      };
    }
    const serverSubs = Array.isArray(data.submissions) ? data.submissions : [];
    const driveSubs = await fetchDriveSubmissions();
    return {
      ok: true,
      codes: Array.isArray(data.codes) ? data.codes : [],
      submissions: mergeSubmissions(serverSubs, driveSubs),
    };
  } catch {
    const driveSubs = await fetchDriveSubmissions();
    if (driveSubs.length > 0) {
      return {
        ok: true,
        codes: [],
        submissions: driveSubs,
      };
    }
    return {
      ok: false,
      codes: [],
      submissions: [],
      error: 'Erreur réseau lors du chargement des données.',
    };
  }
}

export async function generateTeacherCode(
  token: string,
  mode: BackendMode,
  domainId: DomainId
): Promise<{
  ok: boolean;
  unauthorized?: boolean;
  codeRecord?: AccessCodeRecord;
  error?: string;
}> {
  if (mode === 'static') {
    const store = loadStaticStore();
    const record = createSignedAccessCode(domainId, Date.now());
    store.accessCodes.push(record);
    saveStaticStore(store);
    await syncCodesToGoogleDrive(store.accessCodes);
    return { ok: true, codeRecord: record };
  }

  try {
    const response = await fetch('/api/teacher/codes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ domainId }),
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true };
    }
    const data = await response.json();
    if (!response.ok) {
      return { ok: false, error: data?.error || 'Impossible de générer le code.' };
    }
    return { ok: true, codeRecord: data.codeRecord };
  } catch {
    return { ok: false, error: 'Erreur réseau lors de la création du code.' };
  }
}

export async function revokeTeacherCode(
  token: string,
  mode: BackendMode,
  code: string
): Promise<{ ok: boolean; unauthorized?: boolean; error?: string }> {
  if (mode === 'static') {
    const store = loadStaticStore();
    const target = store.accessCodes.find((c) => c.code === code);
    if (target) {
      target.revoked = true;
      saveStaticStore(store);
    }
    await syncCodesToGoogleDrive(store.accessCodes);
    return { ok: true };
  }

  try {
    const response = await fetch(`/api/teacher/codes/${encodeURIComponent(code)}/revoke`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true };
    }
    if (!response.ok) {
      return { ok: false, error: 'Impossible de désactiver ce code.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Impossible de désactiver ce code.' };
  }
}

export async function revokeAllActiveTeacherCodes(
  token: string,
  mode: BackendMode
): Promise<{ ok: boolean; unauthorized?: boolean; revokedCount?: number; error?: string }> {
  const now = Date.now();
  if (mode === 'static') {
    const store = loadStaticStore();
    let revokedCount = 0;
    for (const c of store.accessCodes) {
      if (isAccessCodeValid(c, now)) {
        c.revoked = true;
        revokedCount += 1;
      }
    }
    saveStaticStore(store);
    await syncCodesToGoogleDrive(store.accessCodes);
    return { ok: true, revokedCount };
  }

  try {
    const response = await fetch('/api/teacher/codes/revoke-all', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true };
    }
    const data = await response.json();
    if (!response.ok) {
      return { ok: false, error: data?.error || 'Impossible de clôturer l’évaluation.' };
    }
    return { ok: true, revokedCount: Number(data.revokedCount ?? 0) };
  } catch {
    return { ok: false, error: 'Erreur réseau lors de la clôture de l’évaluation.' };
  }
}

export async function clearTeacherEvaluations(
  token: string,
  mode: BackendMode,
  options?: { clearDriveCsv?: boolean }
): Promise<{ ok: boolean; unauthorized?: boolean; error?: string }> {
  const clearDriveCsv = Boolean(options?.clearDriveCsv);

  if (mode === 'static') {
    const store = loadStaticStore();
    store.accessCodes = [];
    if (clearDriveCsv) {
      store.submissions = [];
    }
    saveStaticStore(store);
    await syncCodesToGoogleDrive([]);

    if (clearDriveCsv && GOOGLE_APPS_SCRIPT_WEBHOOK_URL) {
      try {
        await fetch(GOOGLE_APPS_SCRIPT_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify({ action: 'clear_evals' }),
        });
      } catch {
        // Ignore network errors on no-cors request
      }
    }
    return { ok: true };
  }

  try {
    const response = await fetch('/api/teacher/evaluations/clear', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ clearDriveCsv }),
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true };
    }
    if (!response.ok) {
      return { ok: false, error: 'Impossible d’effacer les évaluations.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Erreur réseau lors de l’effacement des évaluations.' };
  }
}

export function getStaticEvaluationStatus(nowMs: number = Date.now()): EvaluationGlobalStatus {
  const store = loadStaticStore();
  const activeCodes = store.accessCodes.filter((c) => isAccessCodeValid(c, nowMs));
  const activeDomains = Array.from(new Set(activeCodes.map((c) => c.domainId))).sort() as DomainId[];
  const latestExpiresAt =
    activeCodes.length > 0 ? Math.max(...activeCodes.map((c) => c.expiresAt)) : null;

  return {
    evaluationInProgress: activeCodes.length > 0,
    activeDomains,
    latestExpiresAt,
  };
}

async function fetchRemoteEvaluationStatus(): Promise<EvaluationGlobalStatus | null> {
  if (!GOOGLE_APPS_SCRIPT_WEBHOOK_URL) return null;
  try {
    const separator = GOOGLE_APPS_SCRIPT_WEBHOOK_URL.includes('?') ? '&' : '?';
    const response = await fetch(
      `${GOOGLE_APPS_SCRIPT_WEBHOOK_URL}${separator}action=status&t=${Date.now()}`,
      { method: 'GET', cache: 'no-store' }
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (!data?.ok) return null;

    if (Array.isArray(data.revokedCodes)) {
      cachedRemoteRevokedCodes = new Set(
        data.revokedCodes.map((c: unknown) => String(c).trim().toUpperCase())
      );
    }

    const now = Date.now();
    const latestExpiresAt =
      typeof data.latestExpiresAt === 'number' && data.latestExpiresAt > now
        ? data.latestExpiresAt
        : null;
    const activeDomains = Array.isArray(data.activeDomains)
      ? (data.activeDomains.filter((d: unknown) =>
          ['1', '2', '3', '4', '5'].includes(String(d))
        ) as DomainId[])
      : [];

    return {
      evaluationInProgress: Boolean(data.evaluationInProgress) && activeDomains.length > 0,
      activeDomains,
      latestExpiresAt,
    };
  } catch {
    return null;
  }
}

function mergeGlobalStatuses(
  localStatus: EvaluationGlobalStatus,
  remoteStatus: EvaluationGlobalStatus | null
): EvaluationGlobalStatus {
  if (!remoteStatus) return localStatus;

  const mergedDomains = Array.from(
    new Set([...localStatus.activeDomains, ...remoteStatus.activeDomains])
  ).sort() as DomainId[];

  const expiresCandidates = [localStatus.latestExpiresAt, remoteStatus.latestExpiresAt].filter(
    (v): v is number => typeof v === 'number' && v > Date.now()
  );

  return {
    evaluationInProgress: localStatus.evaluationInProgress || remoteStatus.evaluationInProgress,
    activeDomains: mergedDomains,
    latestExpiresAt: expiresCandidates.length > 0 ? Math.max(...expiresCandidates) : null,
  };
}

export async function fetchEvaluationStatus(): Promise<EvaluationGlobalStatus | null> {
  if (isKnownStaticOrigin()) {
    const localStatus = getStaticEvaluationStatus();
    const remoteStatus = await fetchRemoteEvaluationStatus();
    return mergeGlobalStatuses(localStatus, remoteStatus);
  }

  try {
    const response = await fetch('/api/eval/status', { cache: 'no-store' });
    if (isStaticHostResponse(response)) {
      const localStatus = getStaticEvaluationStatus();
      const remoteStatus = await fetchRemoteEvaluationStatus();
      return mergeGlobalStatuses(localStatus, remoteStatus);
    }
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as Partial<EvaluationGlobalStatus>;
    return {
      evaluationInProgress: Boolean(data.evaluationInProgress),
      activeDomains: Array.isArray(data.activeDomains) ? (data.activeDomains as DomainId[]) : [],
      latestExpiresAt: typeof data.latestExpiresAt === 'number' ? data.latestExpiresAt : null,
    };
  } catch {
    if (isKnownStaticOrigin()) {
      const localStatus = getStaticEvaluationStatus();
      const remoteStatus = await fetchRemoteEvaluationStatus();
      return mergeGlobalStatuses(localStatus, remoteStatus);
    }
    return null;
  }
}

export async function deleteTeacherSubmission(
  token: string,
  mode: BackendMode,
  id: string
): Promise<{ ok: boolean; unauthorized?: boolean; error?: string }> {
  if (mode === 'static') {
    const store = loadStaticStore();
    store.submissions = store.submissions.filter((s) => s.id !== id);
    saveStaticStore(store);
    return { ok: true };
  }

  try {
    const response = await fetch(`/api/teacher/submissions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true };
    }
    if (!response.ok) {
      return { ok: false, error: 'Impossible de supprimer ce résultat.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Impossible de supprimer ce résultat.' };
  }
}

export async function clearTeacherSubmissions(
  token: string,
  mode: BackendMode,
  ids?: string[]
): Promise<{ ok: boolean; unauthorized?: boolean; error?: string }> {
  if (mode === 'static') {
    const store = loadStaticStore();
    if (ids && ids.length > 0) {
      const idSet = new Set(ids);
      store.submissions = store.submissions.filter((s) => !idSet.has(s.id));
    } else {
      store.submissions = [];
    }
    saveStaticStore(store);
    return { ok: true };
  }

  try {
    const response = await fetch('/api/teacher/submissions', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(ids ? { ids } : {}),
    });
    if (response.status === 401) {
      return { ok: false, unauthorized: true };
    }
    if (!response.ok) {
      return { ok: false, error: 'Impossible d’effacer les résultats.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Erreur réseau lors de la suppression des résultats.' };
  }
}

function runStaticStartEvaluation(params: {
  firstName: string;
  lastName: string;
  studentClass: string;
  code: string;
}): { ok: boolean; mode: BackendMode; attempt?: EvalAttemptPayload; error?: string } {
  const normalizedCode = params.code.trim().toUpperCase();
  const store = loadStaticStore();
  const localRecord = store.accessCodes.find((c) => c.code === normalizedCode);

  if (localRecord?.revoked || cachedRemoteRevokedCodes.has(normalizedCode)) {
    return {
      ok: false,
      mode: 'static',
      error: 'Ce code d’accès a été désactivé par ton professeur.',
    };
  }

  const parsedSigned = parseSignedAccessCode(normalizedCode);
  const resolved = localRecord
    ? {
        domainId: localRecord.domainId,
        expiresAt: localRecord.expiresAt,
        revoked: localRecord.revoked,
      }
    : parsedSigned
      ? {
          domainId: parsedSigned.domainId,
          expiresAt: parsedSigned.expiresAt,
          revoked: false,
        }
      : null;

  if (!resolved) {
    return {
      ok: false,
      mode: 'static',
      error: 'Code d’accès introuvable. Vérifie le code donné par ton professeur.',
    };
  }

  const now = Date.now();
  if (!isAccessCodeValid(resolved, now)) {
    return {
      ok: false,
      mode: 'static',
      error: 'Ce code d’accès a expiré (sa durée de validité de 1h10 est dépassée).',
    };
  }

  const fullQuestions = buildDomainEvaluationSession(resolved.domainId);
  const attemptId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `static-${now}-${Math.random().toString(36).slice(2, 10)}`;

  const student = {
    firstName: params.firstName.trim(),
    lastName: params.lastName.trim(),
    studentClass: params.studentClass.trim(),
  };

  const attempts = loadStaticAttempts();
  attempts.push({
    attemptId,
    code: normalizedCode,
    domainId: resolved.domainId,
    student,
    startedAt: now,
    expiresAt: resolved.expiresAt,
    questions: fullQuestions,
  });
  saveStaticAttempts(attempts);

  return {
    ok: true,
    mode: 'static',
    attempt: {
      attemptId,
      domainId: resolved.domainId,
      code: normalizedCode,
      student,
      startedAt: now,
      expiresAt: resolved.expiresAt,
      questions: sanitizeQuestions(fullQuestions),
    },
  };
}

export async function startStudentEvaluation(params: {
  firstName: string;
  lastName: string;
  studentClass: string;
  code: string;
}): Promise<{
  ok: boolean;
  mode: BackendMode;
  attempt?: EvalAttemptPayload;
  error?: string;
}> {
  if (isKnownStaticOrigin()) {
    await fetchRemoteEvaluationStatus();
    return runStaticStartEvaluation(params);
  }

  try {
    const response = await fetch('/api/eval/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (isStaticHostResponse(response)) {
      await fetchRemoteEvaluationStatus();
      return runStaticStartEvaluation(params);
    }

    const data = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        mode: 'server',
        error: data?.error || 'Impossible de démarrer l’évaluation avec ce code.',
      };
    }

    return {
      ok: true,
      mode: 'server',
      attempt: {
        attemptId: data.attemptId,
        domainId: data.domainId,
        code: data.code,
        student: data.student,
        startedAt: data.startedAt,
        expiresAt: data.expiresAt,
        questions: data.questions,
      },
    };
  } catch {
    if (isKnownStaticOrigin()) {
      await fetchRemoteEvaluationStatus();
      return runStaticStartEvaluation(params);
    }
    return {
      ok: false,
      mode: 'server',
      error: 'Erreur de connexion au serveur. Vérifie ta connexion puis réessaie.',
    };
  }
}

export async function submitStudentEvaluation(params: {
  attemptId: string;
  mode: BackendMode;
  answersById: Record<string, number | number[]>;
}): Promise<{
  ok: boolean;
  submittedAt?: number;
  durationSeconds?: number;
  result?: EvaluationGradingResult;
  error?: string;
}> {
  if (params.mode === 'static') {
    const attempts = loadStaticAttempts();
    const attempt = attempts.find((a) => a.attemptId === params.attemptId);
    if (!attempt) {
      return {
        ok: false,
        error: 'Session d’évaluation introuvable. Demande un nouveau code au professeur.',
      };
    }

    const store = loadStaticStore();
    if (attempt.submittedSubmissionId) {
      const existing = store.submissions.find((s) => s.id === attempt.submittedSubmissionId);
      if (existing) {
        return {
          ok: true,
          submittedAt: existing.submittedAt,
          durationSeconds: existing.durationSeconds,
          result: {
            totalCorrect: existing.scoreCorrect,
            totalQuestions: existing.scoreTotal,
            percentage: existing.percentage,
            generalFeedback: existing.generalFeedback,
            byCompetency: existing.byCompetency,
            reviews: existing.reviews,
          },
        };
      }
    }

    const submittedAt = Date.now();
    const durationSeconds = Math.max(1, Math.round((submittedAt - attempt.startedAt) / 1000));
    const grading = gradeEvaluationAttempt(attempt.domainId, attempt.questions, params.answersById);

    const submission: StudentSubmissionRecord = {
      id: attempt.attemptId,
      code: attempt.code,
      domainId: attempt.domainId,
      studentFirstName: attempt.student.firstName,
      studentLastName: attempt.student.lastName,
      studentClass: attempt.student.studentClass,
      scoreCorrect: grading.totalCorrect,
      scoreTotal: grading.totalQuestions,
      percentage: grading.percentage,
      byCompetency: grading.byCompetency,
      generalFeedback: grading.generalFeedback,
      reviews: grading.reviews,
      startedAt: attempt.startedAt,
      submittedAt,
      durationSeconds,
      source: 'local',
    };

    attempt.submittedSubmissionId = submission.id;
    saveStaticAttempts(attempts);
    store.submissions.push(submission);
    saveStaticStore(store);

    await sendSubmissionToGoogleDrive(submission);

    return {
      ok: true,
      submittedAt,
      durationSeconds,
      result: grading,
    };
  }

  try {
    const response = await fetch('/api/eval/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        attemptId: params.attemptId,
        answersById: params.answersById,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        error: data?.error || 'Impossible d’enregistrer ta copie.',
      };
    }
    return {
      ok: true,
      submittedAt: data.submittedAt,
      durationSeconds: data.durationSeconds,
      result: data.result,
    };
  } catch {
    return {
      ok: false,
      error: 'Erreur réseau lors de l’envoi. Réessaie dans un instant.',
    };
  }
}
