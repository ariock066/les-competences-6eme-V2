import type { CompetencyId, DomainId } from '../data/curriculum.ts';
import { ALL_EVALUATION_EXERCISES } from '../data/evalQuestions.ts';
import { EXERCISES, type ExerciseQuestion } from '../data/exercises.ts';

export const QUESTIONS_PER_PART = 15;
export const PART_VALIDATION_THRESHOLD = 12; // 12/15 = 80%
export const QUESTIONS_PER_DOMAIN = 45; // Default 3-part domain (3 parts x 15 questions)
export const EVALUATION_QUESTION_COUNT = 40;
export const TEACHER_CODE_DURATION_MS = 70 * 60 * 1000; // 1 heure 10 minutes
export const TOTAL_QUESTIONS = EXERCISES.length; // 225 (45 in D1 + 60 in D2 + 45 in D3 + 45 in D4 + 30 in D5)

export const ALL_COMPETENCY_IDS: CompetencyId[] = [
  '1.1',
  '1.2',
  '1.3',
  '2.1',
  '2.2',
  '2.3',
  '2.4',
  '3.1',
  '3.2',
  '3.3',
  '4.1',
  '4.2',
  '4.3',
  '5.1',
  '5.2',
];

export const DOMAIN_COMPETENCIES: Record<DomainId, CompetencyId[]> = {
  '1': ['1.1', '1.2', '1.3'],
  '2': ['2.1', '2.2', '2.3', '2.4'],
  '3': ['3.1', '3.2', '3.3'],
  '4': ['4.1', '4.2', '4.3'],
  '5': ['5.1', '5.2'],
};

export interface ProgressState {
  completedChapters: CompetencyId[];
  bestScoreByCompetency: Record<CompetencyId, number>;
  bestScore: number; // Total across all domains (out of 225)
  bestTotal: number;
  answeredCorrectIds: string[];
  attemptsCount: number;
  lastUpdated: string | null;
}

export const STORAGE_KEY = 'atelier-numerique-6e-crcn-v3';
export const LEGACY_STORAGE_KEY_V2 = 'atelier-numerique-6e-crcn-d3-v2';
export const THEME_STORAGE_KEY = 'atelier-numerique-6e-theme-v1';

export type ThemeMode = 'light' | 'dark';

export function createEmptyScoreMap(): Record<CompetencyId, number> {
  return {
    '1.1': 0,
    '1.2': 0,
    '1.3': 0,
    '2.1': 0,
    '2.2': 0,
    '2.3': 0,
    '2.4': 0,
    '3.1': 0,
    '3.2': 0,
    '3.3': 0,
    '4.1': 0,
    '4.2': 0,
    '4.3': 0,
    '5.1': 0,
    '5.2': 0,
  };
}

export const DEFAULT_PROGRESS: ProgressState = {
  completedChapters: [],
  bestScoreByCompetency: createEmptyScoreMap(),
  bestScore: 0,
  bestTotal: TOTAL_QUESTIONS,
  answeredCorrectIds: [],
  attemptsCount: 0,
  lastUpdated: null,
};

export function isChoiceCorrect(question: ExerciseQuestion, answer: number | number[]): boolean {
  if (question.type === 'order') {
    if (!Array.isArray(answer) || answer.length !== question.correctOrder.length) {
      return false;
    }
    return question.correctOrder.every((expectedIdx, pos) => answer[pos] === expectedIdx);
  }
  return typeof answer === 'number' && answer === question.correctIndex;
}

export function filterExercises(
  questions: ExerciseQuestion[],
  filter: 'all' | CompetencyId,
  domainId: DomainId = '3'
): ExerciseQuestion[] {
  if (filter === 'all') {
    const allowed = DOMAIN_COMPETENCIES[domainId];
    return questions.filter((q) => allowed.includes(q.competency));
  }
  return questions.filter((q) => q.competency === filter);
}

/**
 * Pure Fisher-Yates shuffle returning a new array without mutating input.
 */
export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export interface RandomizedSession {
  partOrder: CompetencyId[];
  questions: ExerciseQuestion[];
}

/**
 * Shuffles options for 'qcm' and 'scenario' questions and updates `correctIndex`
 * to match the new position of the correct answer.
 * Keeps 'boolean' ('Vrai' / 'Faux') in natural order.
 */
export function randomizeQuestionOptions(
  question: ExerciseQuestion,
  rng: () => number = Math.random
): ExerciseQuestion {
  if (question.type === 'qcm' || question.type === 'scenario') {
    const tagged = question.options.map((text, idx) => ({
      text,
      isCorrect: idx === question.correctIndex,
    }));
    const shuffled = shuffleArray(tagged, rng);
    return {
      ...question,
      options: shuffled.map((item) => item.text),
      correctIndex: shuffled.findIndex((item) => item.isCorrect),
    };
  }
  return question;
}

/**
 * Returns an initial shuffled index array for 'order' questions that is
 * guaranteed not to match `correctOrder` already.
 */
export function getInitialOrderIndices(
  question: ExerciseQuestion,
  rng: () => number = Math.random
): number[] {
  if (question.type !== 'order') {
    return [0, 1, 2, 3];
  }
  const base = question.items.map((_, idx) => idx);
  if (base.length <= 1) return base;

  let candidate = shuffleArray(base, rng);
  let guard = 0;
  while (
    candidate.every((val, pos) => val === question.correctOrder[pos]) &&
    guard < 10
  ) {
    candidate = shuffleArray(base, rng);
    guard += 1;
  }
  // Deterministic swap fallback if rng produced solved order repeatedly
  if (candidate.every((val, pos) => val === question.correctOrder[pos])) {
    const tmp = candidate[0];
    candidate[0] = candidate[1];
    candidate[1] = tmp;
  }
  return candidate;
}

/**
 * Builds a randomized quiz session for a specific domain (or single competency):
 * - When filter === 'all', shuffles the order of the parts of `domainId` (3 parts in D1/D3/D4, 4 parts in D2, 2 parts in D5)
 *   AND shuffles all 15 questions inside each part.
 * - When filter is a specific part, shuffles the 15 questions of that part.
 * - Randomizes the answer choices of every QCM / scenario question.
 */
export function buildRandomizedSession(
  questions: ExerciseQuestion[],
  filter: 'all' | CompetencyId,
  rng: () => number = Math.random,
  domainId: DomainId = '3'
): RandomizedSession {
  if (filter !== 'all') {
    const partQuestions = shuffleArray(
      questions.filter((q) => q.competency === filter),
      rng
    ).map((q) => randomizeQuestionOptions(q, rng));
    return {
      partOrder: [filter],
      questions: partQuestions,
    };
  }

  const partOrder = shuffleArray<CompetencyId>(DOMAIN_COMPETENCIES[domainId], rng);
  const orderedQuestions: ExerciseQuestion[] = [];

  for (const partId of partOrder) {
    const partQuestions = shuffleArray(
      questions.filter((q) => q.competency === partId),
      rng
    ).map((q) => randomizeQuestionOptions(q, rng));
    orderedQuestions.push(...partQuestions);
  }

  return {
    partOrder,
    questions: orderedQuestions,
  };
}

export interface PartValidationStatus {
  competency: CompetencyId;
  bestScore: number;
  total: number;
  percentage: number;
  validated: boolean;
}

export interface TotalValidationSummary {
  domainId: DomainId;
  byPart: Record<CompetencyId, PartValidationStatus>;
  validatedPartsCount: number;
  totalScore: number;
  totalPossible: number;
  totalPercentage: number;
  allValidated: boolean;
}

export function computeValidationSummary(
  state: ProgressState,
  domainId: DomainId = '3'
): TotalValidationSummary {
  const byPart = {} as Record<CompetencyId, PartValidationStatus>;

  for (const part of ALL_COMPETENCY_IDS) {
    const total = EXERCISES.filter((q) => q.competency === part).length || QUESTIONS_PER_PART;
    const score = Math.min(total, Math.max(0, state.bestScoreByCompetency[part] ?? 0));
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const validated = score >= PART_VALIDATION_THRESHOLD;
    byPart[part] = {
      competency: part,
      bestScore: score,
      total,
      percentage,
      validated,
    };
  }

  const domainParts = DOMAIN_COMPETENCIES[domainId];
  let validatedPartsCount = 0;
  let totalScore = 0;
  let totalPossible = 0;

  for (const part of domainParts) {
    const status = byPart[part];
    if (status.validated) {
      validatedPartsCount += 1;
    }
    totalScore += status.bestScore;
    totalPossible += status.total;
  }

  const totalPercentage = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

  return {
    domainId,
    byPart,
    validatedPartsCount,
    totalScore,
    totalPossible,
    totalPercentage,
    allValidated: validatedPartsCount === domainParts.length,
  };
}

export interface ScoreBreakdown {
  totalCorrect: number;
  totalQuestions: number;
  percentage: number;
  byCompetency: Record<
    CompetencyId,
    { correct: number; total: number; percentage: number; validated: boolean }
  >;
}

export function computeScoreSummary(
  questions: ExerciseQuestion[],
  resultsById: Record<string, boolean>
): ScoreBreakdown {
  const counts = {} as Record<CompetencyId, { correct: number; total: number }>;
  for (const id of ALL_COMPETENCY_IDS) {
    counts[id] = { correct: 0, total: 0 };
  }

  let totalCorrect = 0;

  for (const q of questions) {
    counts[q.competency].total += 1;
    if (resultsById[q.id] === true) {
      totalCorrect += 1;
      counts[q.competency].correct += 1;
    }
  }

  const byCompetency = {} as ScoreBreakdown['byCompetency'];
  for (const part of ALL_COMPETENCY_IDS) {
    const { correct, total } = counts[part];
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    byCompetency[part] = {
      correct,
      total,
      percentage,
      validated: total >= QUESTIONS_PER_PART && correct >= PART_VALIDATION_THRESHOLD,
    };
  }

  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return {
    totalCorrect,
    totalQuestions,
    percentage,
    byCompetency,
  };
}

export function toggleChapterCompletion(
  state: ProgressState,
  chapterId: CompetencyId
): ProgressState {
  const exists = state.completedChapters.includes(chapterId);
  const completedChapters = exists
    ? state.completedChapters.filter((id) => id !== chapterId)
    : [...state.completedChapters, chapterId];

  return {
    ...state,
    completedChapters,
    lastUpdated: new Date().toISOString(),
  };
}

export function recordQuizResult(
  state: ProgressState,
  sessionQuestions: ExerciseQuestion[],
  resultsById: Record<string, boolean>
): ProgressState {
  const summary = computeScoreSummary(sessionQuestions, resultsById);
  const correctIds = Object.entries(resultsById)
    .filter(([, ok]) => ok)
    .map(([id]) => id);
  const uniqueCorrect = Array.from(new Set([...state.answeredCorrectIds, ...correctIds]));

  const nextByCompetency = { ...state.bestScoreByCompetency };
  for (const part of ALL_COMPETENCY_IDS) {
    const partStat = summary.byCompetency[part];
    if (partStat.total > 0) {
      nextByCompetency[part] = Math.max(nextByCompetency[part] ?? 0, partStat.correct);
    }
  }

  const nextTotalBest = ALL_COMPETENCY_IDS.reduce(
    (sum, part) => sum + (nextByCompetency[part] ?? 0),
    0
  );

  return {
    ...state,
    bestScoreByCompetency: nextByCompetency,
    bestScore: Math.max(state.bestScore, nextTotalBest),
    bestTotal: EXERCISES.length,
    answeredCorrectIds: uniqueCorrect,
    attemptsCount: state.attemptsCount + 1,
    lastUpdated: new Date().toISOString(),
  };
}

export function serializeProgress(state: ProgressState): string {
  return JSON.stringify(state);
}

export function deserializeProgress(raw: string | null): ProgressState {
  if (!raw) {
    return {
      ...DEFAULT_PROGRESS,
      bestScoreByCompetency: createEmptyScoreMap(),
    };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const completedChapters = Array.isArray(parsed.completedChapters)
      ? parsed.completedChapters.filter((id): id is CompetencyId =>
          ALL_COMPETENCY_IDS.includes(id as CompetencyId)
        )
      : [];
    const answeredCorrectIds = Array.isArray(parsed.answeredCorrectIds)
      ? parsed.answeredCorrectIds.filter((id): id is string => typeof id === 'string')
      : [];

    const rawByComp = parsed.bestScoreByCompetency;
    const bestScoreByCompetency = createEmptyScoreMap();
    for (const id of ALL_COMPETENCY_IDS) {
      const val = rawByComp?.[id];
      if (typeof val === 'number' && val >= 0) {
        bestScoreByCompetency[id] = Math.min(QUESTIONS_PER_PART, val);
      }
    }

    const summedScore = ALL_COMPETENCY_IDS.reduce(
      (sum, part) => sum + bestScoreByCompetency[part],
      0
    );

    return {
      completedChapters,
      bestScoreByCompetency,
      bestScore:
        typeof parsed.bestScore === 'number' && parsed.bestScore >= 0
          ? Math.max(parsed.bestScore, summedScore)
          : summedScore,
      bestTotal: EXERCISES.length,
      answeredCorrectIds,
      attemptsCount:
        typeof parsed.attemptsCount === 'number' && parsed.attemptsCount >= 0
          ? parsed.attemptsCount
          : 0,
      lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : null,
    };
  } catch {
    return {
      ...DEFAULT_PROGRESS,
      bestScoreByCompetency: createEmptyScoreMap(),
    };
  }
}

export function computeOverallCompletionPercent(
  state: ProgressState,
  domainId: DomainId = '3'
): number {
  const domainParts = DOMAIN_COMPETENCIES[domainId];
  const completedInDomain = domainParts.filter((id) =>
    state.completedChapters.includes(id)
  ).length;
  const chapterRatio = completedInDomain / domainParts.length;
  const validation = computeValidationSummary(state, domainId);
  const quizRatio =
    validation.totalPossible > 0 ? validation.totalScore / validation.totalPossible : 0;
  return Math.round((chapterRatio * 0.4 + quizRatio * 0.6) * 100);
}

// =========================================================================
// MODE ÉVALUATION DE DOMAINE (40 questions, score en %, feedback)
// =========================================================================

export interface EvaluationQuestionReview {
  questionId: string;
  competency: CompetencyId;
  context: string;
  prompt: string;
  type: ExerciseQuestion['type'];
  isCorrect: boolean;
  answered: boolean;
  studentAnswerLabel: string;
  correctAnswerLabel: string;
  feedback: string;
}

export interface EvaluationGradingResult {
  totalCorrect: number;
  totalQuestions: number;
  percentage: number;
  generalFeedback: string;
  byCompetency: Record<
    string,
    { correct: number; total: number; percentage: number }
  >;
  reviews: EvaluationQuestionReview[];
}

export function getEvaluationPoolForDomain(domainId: DomainId): ExerciseQuestion[] {
  const allowed = DOMAIN_COMPETENCIES[domainId];
  return ALL_EVALUATION_EXERCISES.filter((q) => allowed.includes(q.competency));
}

/**
 * Builds an evaluation session of exactly 40 unique questions covering all
 * competencies of `domainId` in balanced proportions, shuffled across the domain.
 */
export function buildDomainEvaluationSession(
  domainId: DomainId,
  rng: () => number = Math.random
): ExerciseQuestion[] {
  const parts = DOMAIN_COMPETENCIES[domainId];
  const pool = getEvaluationPoolForDomain(domainId);

  const baseQuota = Math.floor(EVALUATION_QUESTION_COUNT / parts.length);
  let remainder = EVALUATION_QUESTION_COUNT % parts.length;
  const shuffledParts = shuffleArray(parts, rng);

  const selected: ExerciseQuestion[] = [];
  for (const partId of shuffledParts) {
    const quota = baseQuota + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;

    const partPool = shuffleArray(
      pool.filter((q) => q.competency === partId),
      rng
    );
    selected.push(...partPool.slice(0, quota));
  }

  return shuffleArray(selected, rng).map((q) => randomizeQuestionOptions(q, rng));
}

export function formatAnswerLabel(
  question: ExerciseQuestion,
  answer: number | number[] | undefined
): string {
  if (answer === undefined) {
    return 'Aucune réponse sélectionnée';
  }
  if (question.type === 'order') {
    if (!Array.isArray(answer) || answer.length !== question.items.length) {
      return 'Ordre incomplet';
    }
    return answer.map((idx, pos) => `${pos + 1}. ${question.items[idx] ?? ''}`).join(' → ');
  }
  if (typeof answer !== 'number' || answer < 0 || answer >= question.options.length) {
    return 'Aucune réponse sélectionnée';
  }
  return question.options[answer];
}

export function formatCorrectAnswerLabel(question: ExerciseQuestion): string {
  if (question.type === 'order') {
    return question.correctOrder
      .map((idx, pos) => `${pos + 1}. ${question.items[idx] ?? ''}`)
      .join(' → ');
  }
  return question.options[question.correctIndex] ?? '';
}

export function buildGeneralEvaluationFeedback(
  percentage: number,
  domainId: DomainId,
  byCompetency: Record<string, { correct: number; total: number; percentage: number }>
): string {
  const weakParts = Object.entries(byCompetency)
    .filter(([, stat]) => stat.total > 0 && stat.percentage < 65)
    .map(([comp]) => comp);

  const reviewTip =
    weakParts.length > 0
      ? ` Pense à retravailler en priorité ${weakParts.length > 1 ? 'les compétences' : 'la compétence'} ${weakParts.join(', ')} du domaine ${domainId}.`
      : ` Toutes les compétences du domaine ${domainId} sont bien maîtrisées.`;

  if (percentage >= 85) {
    return `Excellent bilan (${percentage} %) ! Tu maîtrises solidement l'ensemble du domaine ${domainId}.${reviewTip}`;
  }
  if (percentage >= 70) {
    return `Très bon travail (${percentage} %) ! L'essentiel du domaine ${domainId} est acquis, relis le feedback des quelques erreurs ci-dessous pour perfectionner tes réflexes.${reviewTip}`;
  }
  if (percentage >= 50) {
    return `Résultat encourageant (${percentage} %). Plusieurs notions du domaine ${domainId} sont comprises, mais des pièges restent à consolider grâce à la correction détaillée.${reviewTip}`;
  }
  return `Score de ${percentage} % : cette évaluation montre les points à reprendre calmement dans le domaine ${domainId}. Lis attentivement chaque feedback ci-dessous pour progresser.${reviewTip}`;
}

export function gradeEvaluationAttempt(
  domainId: DomainId,
  questions: ExerciseQuestion[],
  answersById: Record<string, number | number[] | undefined>
): EvaluationGradingResult {
  const byCompetency: Record<string, { correct: number; total: number; percentage: number }> = {};
  for (const partId of DOMAIN_COMPETENCIES[domainId]) {
    byCompetency[partId] = { correct: 0, total: 0, percentage: 0 };
  }

  let totalCorrect = 0;
  const reviews: EvaluationQuestionReview[] = questions.map((q) => {
    const answer = answersById[q.id];
    const answered = answer !== undefined;
    const isCorrect = answered && isChoiceCorrect(q, answer);

    if (!byCompetency[q.competency]) {
      byCompetency[q.competency] = { correct: 0, total: 0, percentage: 0 };
    }
    byCompetency[q.competency].total += 1;
    if (isCorrect) {
      totalCorrect += 1;
      byCompetency[q.competency].correct += 1;
    }

    return {
      questionId: q.id,
      competency: q.competency,
      context: q.context,
      prompt: q.prompt,
      type: q.type,
      isCorrect,
      answered,
      studentAnswerLabel: formatAnswerLabel(q, answer),
      correctAnswerLabel: formatCorrectAnswerLabel(q),
      feedback: q.explanation,
    };
  });

  for (const partId of Object.keys(byCompetency)) {
    const stat = byCompetency[partId];
    stat.percentage = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
  }

  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const generalFeedback = buildGeneralEvaluationFeedback(percentage, domainId, byCompetency);

  return {
    totalCorrect,
    totalQuestions,
    percentage,
    generalFeedback,
    byCompetency,
    reviews,
  };
}

export function generateCodeString(
  domainId: DomainId,
  rng: () => number = Math.random
): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    const idx = Math.floor(rng() * alphabet.length);
    suffix += alphabet[idx];
  }
  return `D${domainId}-${suffix}`;
}

export function isAccessCodeValid(
  record: { expiresAt: number; revoked?: boolean },
  nowMs: number = Date.now()
): boolean {
  return !record.revoked && nowMs < record.expiresAt;
}

export function formatRemainingDuration(remainingMs: number): string {
  if (remainingMs <= 0) return 'Expiré';
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// =========================================================================
// PURE-TS SHA-256 & STATELESS SIGNED CODES (for GitHub Pages / static hosts)
// =========================================================================

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((val) => val.toString(16).padStart(8, '0'))
    .join('');
}

const SIGNED_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const SIGNED_CODE_EPOCH_MS = Date.UTC(2025, 0, 1, 0, 0, 0);
const SIGNED_CODE_TICK_MS = 30_000; // 30-second precision (~31.9 years in 5 base-32 chars)
const SIGNED_CODE_PEPPER = 'atelier6e-signed-code-v1';

function encodeBase32(value: number, length: number): string {
  let current = Math.max(0, Math.floor(value));
  let out = '';
  for (let i = 0; i < length; i++) {
    out = SIGNED_CODE_ALPHABET[current % 32] + out;
    current = Math.floor(current / 32);
  }
  return out;
}

function decodeBase32(encoded: string): number | null {
  let value = 0;
  for (const ch of encoded) {
    const idx = SIGNED_CODE_ALPHABET.indexOf(ch);
    if (idx === -1) return null;
    value = value * 32 + idx;
  }
  return value;
}

function computeSignedCodeTag(domainId: DomainId, body6: string): string {
  const digest = sha256Hex(`${SIGNED_CODE_PEPPER}:${domainId}:${body6}`);
  const num = parseInt(digest.slice(0, 8), 16) >>> 0;
  return encodeBase32(num % (32 * 32 * 32), 3);
}

export interface SignedAccessCodeInfo {
  code: string;
  domainId: DomainId;
  createdAt: number;
  expiresAt: number;
  revoked: boolean;
}

/**
 * Generates a self-contained 1h10 access code (`D{domainId}-{exp5}{nonce1}-{sig3}`)
 * that any student browser can verify on static hosts (like GitHub Pages) without a server.
 */
export function createSignedAccessCode(
  domainId: DomainId,
  nowMs: number = Date.now(),
  rng: () => number = Math.random
): SignedAccessCodeInfo {
  const rawExpiresAt = nowMs + TEACHER_CODE_DURATION_MS;
  const expTick = Math.max(1, Math.ceil((rawExpiresAt - SIGNED_CODE_EPOCH_MS) / SIGNED_CODE_TICK_MS));
  const expiresAt = SIGNED_CODE_EPOCH_MS + expTick * SIGNED_CODE_TICK_MS;
  const exp5 = encodeBase32(expTick, 5);
  const nonce1 = SIGNED_CODE_ALPHABET[Math.floor(rng() * SIGNED_CODE_ALPHABET.length)];
  const body6 = `${exp5}${nonce1}`;
  const sig3 = computeSignedCodeTag(domainId, body6);

  return {
    code: `D${domainId}-${body6}-${sig3}`,
    domainId,
    createdAt: nowMs,
    expiresAt,
    revoked: false,
  };
}

/**
 * Parses and verifies a stateless signed access code. Returns null if malformed or tampered.
 */
export function parseSignedAccessCode(
  rawCode: string
): { domainId: DomainId; expiresAt: number } | null {
  const normalized = rawCode.trim().toUpperCase();
  const match = /^D([1-5])-([A-HJ-NP-Z2-9]{6})-([A-HJ-NP-Z2-9]{3})$/.exec(normalized);
  if (!match) return null;

  const domainId = match[1] as DomainId;
  const body6 = match[2];
  const providedSig = match[3];
  const expectedSig = computeSignedCodeTag(domainId, body6);
  if (providedSig !== expectedSig) {
    return null;
  }

  const expTick = decodeBase32(body6.slice(0, 5));
  if (expTick === null || expTick <= 0) {
    return null;
  }

  return {
    domainId,
    expiresAt: SIGNED_CODE_EPOCH_MS + expTick * SIGNED_CODE_TICK_MS,
  };
}


