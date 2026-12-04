import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import type { DomainId } from './src/data/curriculum.ts';
import type { ExerciseQuestion } from './src/data/exercises.ts';
import {
  TEACHER_CODE_DURATION_MS,
  buildDomainEvaluationSession,
  generateCodeString,
  getInitialOrderIndices,
  gradeEvaluationAttempt,
  isAccessCodeValid,
  type EvaluationGradingResult,
} from './src/utils/learningEngine.ts';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.resolve(DATA_DIR, 'evaluation-store.json');

// Salted scrypt digest of the default teacher passcode; overridden whenever TEACHER_ACCESS_CODE is set.
const DEFAULT_TEACHER_SALT = 'atelier6e_prof_v1';
const DEFAULT_TEACHER_SCRYPT_HEX =
  '23ee36c5829663f726425010a517331bcb690e5895ae4459b9c118eb12c6a3c4';

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const TEACHER_TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

export interface AccessCodeRecord {
  code: string;
  domainId: DomainId;
  createdAt: number;
  expiresAt: number;
  revoked: boolean;
}

export interface StudentIdentity {
  firstName: string;
  lastName: string;
  studentClass: string;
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
  byCompetency: EvaluationGradingResult['byCompetency'];
  generalFeedback: string;
  reviews: EvaluationGradingResult['reviews'];
  startedAt: number;
  submittedAt: number;
  durationSeconds: number;
}

interface ServerActiveAttempt {
  attemptId: string;
  code: string;
  domainId: DomainId;
  student: StudentIdentity;
  startedAt: number;
  expiresAt: number;
  questions: ExerciseQuestion[];
  submittedSubmissionId?: string;
}

interface StoreData {
  accessCodes: AccessCodeRecord[];
  submissions: StudentSubmissionRecord[];
  activeAttempts: ServerActiveAttempt[];
}

const VALID_DOMAINS: readonly DomainId[] = ['1', '2', '3', '4', '5'];

let storeCache: StoreData | null = null;
let writeQueue: Promise<void> = Promise.resolve();

async function loadStore(): Promise<StoreData> {
  if (storeCache) return storeCache;
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    storeCache = {
      accessCodes: Array.isArray(parsed.accessCodes) ? parsed.accessCodes : [],
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
      activeAttempts: Array.isArray(parsed.activeAttempts) ? parsed.activeAttempts : [],
    };
  } catch {
    storeCache = {
      accessCodes: [],
      submissions: [],
      activeAttempts: [],
    };
  }
  return storeCache;
}

async function persistStore(store: StoreData): Promise<void> {
  const cutoff = Date.now() - 3 * 60 * 60 * 1000;
  store.activeAttempts = store.activeAttempts.filter((a) => a.startedAt >= cutoff);

  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpPath = `${STORE_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    await fs.rename(tmpPath, STORE_PATH);
  });
  await writeQueue;
}

function verifyTeacherPasscode(candidate: string): boolean {
  const configured = process.env.TEACHER_ACCESS_CODE?.trim();
  if (configured && configured.length > 0) {
    const candidateDigest = crypto.createHash('sha256').update(candidate, 'utf8').digest();
    const expectedDigest = crypto.createHash('sha256').update(configured, 'utf8').digest();
    return crypto.timingSafeEqual(candidateDigest, expectedDigest);
  }
  const derived = crypto.scryptSync(candidate, DEFAULT_TEACHER_SALT, 32);
  const expected = Buffer.from(DEFAULT_TEACHER_SCRYPT_HEX, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

function signTeacherToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TEACHER_TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ role: 'teacher', exp: expiresAt })).toString(
    'base64url'
  );
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${signature}`, expiresAt };
}

function verifyTeacherToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const bufA = Buffer.from(providedSig, 'utf8');
  const bufB = Buffer.from(expectedSig, 'utf8');
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'teacher' && typeof decoded.exp === 'number' && Date.now() < decoded.exp;
  } catch {
    return false;
  }
}

function requireTeacherAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentification professeur requise.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyTeacherToken(token)) {
    res.status(401).json({ error: 'Session professeur expirée ou invalide.' });
    return;
  }
  next();
}

const loginFailuresByIp = new Map<string, { count: number; resetAt: number }>();

function checkLoginRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry || now >= entry.resetAt) {
    return true;
  }
  return entry.count < 15;
}

function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry || now >= entry.resetAt) {
    loginFailuresByIp.set(ip, { count: 1, resetAt: now + 5 * 60 * 1000 });
  } else {
    entry.count += 1;
  }
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function isDomainId(value: unknown): value is DomainId {
  return typeof value === 'string' && (VALID_DOMAINS as readonly string[]).includes(value);
}

function sanitizeQuestionsForStudent(questions: ExerciseQuestion[]) {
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

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '512kb' }));

  // --- Teacher Authentication ---
  app.post('/api/teacher/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'local';
    if (!checkLoginRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Trop de tentatives incorrectes. Patiente quelques minutes avant de réessayer.',
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Saisis le code d’accès professeur.' });
      return;
    }

    if (!verifyTeacherPasscode(passcode)) {
      recordLoginFailure(clientIp);
      res.status(401).json({ error: 'Code professeur incorrect.' });
      return;
    }

    loginFailuresByIp.delete(clientIp);
    const session = signTeacherToken();
    res.json({ token: session.token, expiresAt: session.expiresAt });
  });

  // --- Teacher Dashboard (Protected) ---
  app.get('/api/teacher/dashboard', requireTeacherAuth, async (_req: Request, res: Response) => {
    const store = await loadStore();
    const codes = [...store.accessCodes].sort((a, b) => b.createdAt - a.createdAt);
    const submissions = [...store.submissions].sort((a, b) => b.submittedAt - a.submittedAt);
    res.json({ codes, submissions });
  });

  app.post('/api/teacher/codes', requireTeacherAuth, async (req: Request, res: Response) => {
    const domainId = req.body?.domainId;
    if (!isDomainId(domainId)) {
      res.status(400).json({ error: 'Domaine invalide (1 à 5 attendu).' });
      return;
    }

    const store = await loadStore();
    let code = generateCodeString(domainId);
    let guard = 0;
    while (store.accessCodes.some((c) => c.code === code) && guard < 20) {
      code = generateCodeString(domainId);
      guard += 1;
    }

    const now = Date.now();
    const codeRecord: AccessCodeRecord = {
      code,
      domainId,
      createdAt: now,
      expiresAt: now + TEACHER_CODE_DURATION_MS,
      revoked: false,
    };

    store.accessCodes.push(codeRecord);
    await persistStore(store);

    res.status(201).json({ codeRecord });
  });

  app.post(
    '/api/teacher/codes/revoke-all',
    requireTeacherAuth,
    async (_req: Request, res: Response) => {
      const store = await loadStore();
      const now = Date.now();
      let revokedCount = 0;
      for (const codeRecord of store.accessCodes) {
        if (isAccessCodeValid(codeRecord, now)) {
          codeRecord.revoked = true;
          revokedCount += 1;
        }
      }
      if (revokedCount > 0) {
        await persistStore(store);
      }
      res.json({ revokedCount });
    }
  );

  app.post(
    '/api/teacher/codes/:code/revoke',
    requireTeacherAuth,
    async (req: Request, res: Response) => {
      const codeParam = sanitizeText(req.params.code, 24).toUpperCase();
      const store = await loadStore();
      const target = store.accessCodes.find((c) => c.code === codeParam);
      if (!target) {
        res.status(404).json({ error: 'Code introuvable.' });
        return;
      }
      target.revoked = true;
      await persistStore(store);
      res.json({ codeRecord: target });
    }
  );

  app.delete(
    '/api/teacher/submissions/:id',
    requireTeacherAuth,
    async (req: Request, res: Response) => {
      const id = sanitizeText(req.params.id, 80);
      const store = await loadStore();
      const before = store.submissions.length;
      store.submissions = store.submissions.filter((s) => s.id !== id);
      if (store.submissions.length === before) {
        res.status(404).json({ error: 'Résultat élève introuvable.' });
        return;
      }
      await persistStore(store);
      res.json({ deleted: true });
    }
  );

  app.delete(
    '/api/teacher/submissions',
    requireTeacherAuth,
    async (req: Request, res: Response) => {
      const store = await loadStore();
      const rawIds = req.body?.ids;
      const before = store.submissions.length;

      if (Array.isArray(rawIds) && rawIds.length > 0) {
        const idSet = new Set(
          rawIds.filter((x): x is string => typeof x === 'string' && x.length <= 80)
        );
        store.submissions = store.submissions.filter((s) => !idSet.has(s.id));
      } else {
        store.submissions = [];
      }

      const clearedCount = before - store.submissions.length;
      await persistStore(store);
      res.json({ clearedCount, remainingCount: store.submissions.length });
    }
  );

  // --- Public Evaluation Status (used to lock courses while an evaluation is in progress) ---
  app.get('/api/eval/status', async (_req: Request, res: Response) => {
    const store = await loadStore();
    const now = Date.now();
    const activeCodes = store.accessCodes.filter((c) => isAccessCodeValid(c, now));
    const activeDomains = Array.from(new Set(activeCodes.map((c) => c.domainId))).sort();
    const latestExpiresAt =
      activeCodes.length > 0 ? Math.max(...activeCodes.map((c) => c.expiresAt)) : null;

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      evaluationInProgress: activeCodes.length > 0,
      activeDomains,
      latestExpiresAt,
    });
  });

  // --- Student Evaluation Flow ---
  app.post('/api/eval/start', async (req: Request, res: Response) => {
    const code = sanitizeText(req.body?.code, 24).toUpperCase();
    const firstName = sanitizeText(req.body?.firstName, 60);
    const lastName = sanitizeText(req.body?.lastName, 60);
    const studentClass = sanitizeText(req.body?.studentClass, 30);

    if (!firstName || !lastName || !studentClass || !code) {
      res.status(400).json({
        error: 'Merci de renseigner ton prénom, ton nom, ta classe et le code d’accès.',
      });
      return;
    }

    const store = await loadStore();
    const codeRecord = store.accessCodes.find((c) => c.code === code);
    if (!codeRecord) {
      res.status(404).json({
        error: 'Code d’accès introuvable. Vérifie le code donné par ton professeur.',
      });
      return;
    }

    if (codeRecord.revoked) {
      res.status(403).json({
        error: 'Ce code d’accès a été désactivé par ton professeur.',
      });
      return;
    }

    const now = Date.now();
    if (!isAccessCodeValid(codeRecord, now)) {
      res.status(403).json({
        error: 'Ce code d’accès a expiré (sa durée de validité de 1h10 est dépassée).',
      });
      return;
    }

    const questions = buildDomainEvaluationSession(codeRecord.domainId);
    const attemptId = crypto.randomUUID();
    const attempt: ServerActiveAttempt = {
      attemptId,
      code: codeRecord.code,
      domainId: codeRecord.domainId,
      student: { firstName, lastName, studentClass },
      startedAt: now,
      expiresAt: codeRecord.expiresAt,
      questions,
    };

    store.activeAttempts.push(attempt);
    await persistStore(store);

    res.json({
      attemptId,
      domainId: codeRecord.domainId,
      code: codeRecord.code,
      student: attempt.student,
      startedAt: now,
      expiresAt: codeRecord.expiresAt,
      questions: sanitizeQuestionsForStudent(questions),
    });
  });

  app.post('/api/eval/submit', async (req: Request, res: Response) => {
    const attemptId = sanitizeText(req.body?.attemptId, 80);
    const rawAnswers = req.body?.answersById;

    if (!attemptId || typeof rawAnswers !== 'object' || rawAnswers === null) {
      res.status(400).json({ error: 'Données de soumission invalides.' });
      return;
    }

    const store = await loadStore();
    const attempt = store.activeAttempts.find((a) => a.attemptId === attemptId);
    if (!attempt) {
      res.status(404).json({
        error: 'Session d’évaluation introuvable ou expirée. Demande un nouveau code au professeur.',
      });
      return;
    }

    // Idempotent return if already submitted
    if (attempt.submittedSubmissionId) {
      const existing = store.submissions.find((s) => s.id === attempt.submittedSubmissionId);
      if (existing) {
        res.json({
          submissionId: existing.id,
          domainId: existing.domainId,
          student: {
            firstName: existing.studentFirstName,
            lastName: existing.studentLastName,
            studentClass: existing.studentClass,
          },
          startedAt: existing.startedAt,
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
        });
        return;
      }
    }

    const answersById: Record<string, number | number[] | undefined> = {};
    for (const q of attempt.questions) {
      const val = (rawAnswers as Record<string, unknown>)[q.id];
      if (typeof val === 'number' && Number.isInteger(val)) {
        answersById[q.id] = val;
      } else if (Array.isArray(val) && val.every((x) => typeof x === 'number' && Number.isInteger(x))) {
        answersById[q.id] = val as number[];
      }
    }

    const submittedAt = Date.now();
    const durationSeconds = Math.max(1, Math.round((submittedAt - attempt.startedAt) / 1000));
    const grading = gradeEvaluationAttempt(attempt.domainId, attempt.questions, answersById);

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
    };

    attempt.submittedSubmissionId = submission.id;
    store.submissions.push(submission);
    await persistStore(store);

    res.json({
      submissionId: submission.id,
      domainId: submission.domainId,
      student: attempt.student,
      startedAt: submission.startedAt,
      submittedAt: submission.submittedAt,
      durationSeconds: submission.durationSeconds,
      result: grading,
    });
  });

  app.all('/api/{*splat}', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Route API introuvable.' });
  });

  // --- Serve Frontend (Vite in dev, dist/ in prod) ---
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Atelier Numérique 6e server running on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
