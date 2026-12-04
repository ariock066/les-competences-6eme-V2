import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Clock,
  KeyRound,
  Lock,
  Send,
  ShieldAlert,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { getDomainMeta, type DomainId } from '../data/curriculum';
import {
  startStudentEvaluation,
  submitStudentEvaluation,
  type BackendMode,
  type SanitizedEvalQuestion,
} from '../utils/evaluationService';
import {
  EVALUATION_QUESTION_COUNT,
  formatRemainingDuration,
  type EvaluationGradingResult,
} from '../utils/learningEngine';
import type { AppRoute } from './TopNav';

export type { SanitizedEvalQuestion };

export interface ActiveEvaluationSession {
  attemptId: string;
  mode?: BackendMode;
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
  answersById: Record<string, number | number[]>;
  submittedAt?: number;
  durationSeconds?: number;
  gradingResult?: EvaluationGradingResult;
  correctionIndex?: number;
  correctionCompleted?: boolean;
}

interface EvaluationViewProps {
  activeSession: ActiveEvaluationSession | null;
  onSessionChange: (session: ActiveEvaluationSession | null) => void;
  onNavigate: (route: AppRoute) => void;
}

const TYPE_LABELS: Record<SanitizedEvalQuestion['type'], string> = {
  qcm: 'Question à choix multiple',
  boolean: 'Vrai ou Faux',
  scenario: 'Mise en situation',
  order: 'Tri et classement',
};

export function EvaluationView({
  activeSession,
  onSessionChange,
  onNavigate,
}: EvaluationViewProps) {
  // Entry form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);

  // Active exam state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmEarlySubmit, setConfirmEarlySubmit] = useState(false);
  const [confirmAbandon, setConfirmAbandon] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const autoSubmittedRef = useRef(false);

  useEffect(() => {
    if (!activeSession || activeSession.gradingResult) return;
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeSession]);

  useEffect(() => {
    setCurrentIndex(0);
    setConfirmEarlySubmit(false);
    setConfirmAbandon(false);
    setSubmitError(null);
    autoSubmittedRef.current = false;
  }, [activeSession?.attemptId]);

  const handleStartEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    setStartError(null);

    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanClass = studentClass.trim();
    const cleanCode = accessCode.trim().toUpperCase();

    if (!cleanFirst || !cleanLast || !cleanClass || !cleanCode) {
      setStartError('Remplis ton prénom, ton nom, ta classe et le code d’accès du professeur.');
      return;
    }

    setStarting(true);
    const res = await startStudentEvaluation({
      firstName: cleanFirst,
      lastName: cleanLast,
      studentClass: cleanClass,
      code: cleanCode,
    });
    setStarting(false);

    if (!res.ok || !res.attempt) {
      setStartError(res.error || 'Impossible de démarrer l’évaluation avec ce code.');
      return;
    }

    setNowMs(Date.now());
    onSessionChange({
      attemptId: res.attempt.attemptId,
      mode: res.mode,
      domainId: res.attempt.domainId,
      code: res.attempt.code,
      student: res.attempt.student,
      startedAt: res.attempt.startedAt,
      expiresAt: res.attempt.expiresAt,
      questions: res.attempt.questions,
      answersById: {},
    });
  };

  const submitEvaluation = async () => {
    if (!activeSession || submitting || activeSession.gradingResult) return;
    setSubmitting(true);
    setSubmitError(null);

    const res = await submitStudentEvaluation({
      attemptId: activeSession.attemptId,
      mode: activeSession.mode ?? 'server',
      answersById: activeSession.answersById,
    });
    setSubmitting(false);

    if (!res.ok || !res.result) {
      setSubmitError(res.error || 'Impossible d’enregistrer ta copie.');
      return;
    }

    onSessionChange({
      ...activeSession,
      submittedAt: res.submittedAt,
      durationSeconds: res.durationSeconds,
      gradingResult: res.result,
    });
  };

  // Auto-submit if 1h10 access window expires while exam is open
  useEffect(() => {
    if (!activeSession || activeSession.gradingResult) return;
    if (nowMs >= activeSession.expiresAt && !autoSubmittedRef.current) {
      autoSubmittedRef.current = true;
      void submitEvaluation();
    }
  });

  // -------------------------------------------------------------------------
  // PHASE 1: STUDENT IDENTIFICATION & CODE ENTRY
  // -------------------------------------------------------------------------
  if (!activeSession) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Identification Form */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                Mode Évaluation · Contrôle complet de domaine (40 questions)
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Identification de l’élève
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Saisis ton identité et le code temporaire donné par ton professeur pour lancer
                l’évaluation du domaine sélectionné.
              </p>
            </div>

            {startError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-4 text-sm text-red-900 dark:text-red-100"
              >
                <XCircle className="h-5 w-5 shrink-0 text-red-700 dark:text-red-400 mt-0.5" />
                <span>{startError}</span>
              </div>
            )}

            <form onSubmit={handleStartEvaluation} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="eval-first-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Prénom
                  </label>
                  <input
                    id="eval-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ex : Camille"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[44px]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="eval-last-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Nom
                  </label>
                  <input
                    id="eval-last-name"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Ex : Dupont"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="eval-class"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Classe
                  </label>
                  <input
                    id="eval-class"
                    type="text"
                    required
                    list="classes-6e-suggestions"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    placeholder="Ex : 6e B"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[44px]"
                  />
                  <datalist id="classes-6e-suggestions">
                    <option value="6e A" />
                    <option value="6e B" />
                    <option value="6e C" />
                    <option value="6e D" />
                    <option value="6e E" />
                    <option value="6e F" />
                  </datalist>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="eval-code"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Code d’accès (donné par le professeur)
                  </label>
                  <input
                    id="eval-code"
                    type="text"
                    required
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                    placeholder="Ex : D3-7K9M"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-mono text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white placeholder:text-slate-400 placeholder:font-sans placeholder:tracking-normal focus:border-blue-600 focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                  type="submit"
                  disabled={starting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 disabled:opacity-60 cursor-pointer min-h-[44px]"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>
                    {starting
                      ? 'Vérification du code…'
                      : `Commencer l’évaluation (${EVALUATION_QUESTION_COUNT} questions)`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('landing')}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer py-2"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Retour aux révisions</span>
                </button>
              </div>
            </form>
          </section>

          {/* Evaluation Rules & Teacher Access Card */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Règles de l’évaluation
              </h2>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400 mt-1" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">40 questions</strong> couvrant
                    toutes les compétences du domaine choisi par ton professeur.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400 mt-1" />
                  <span>
                    Le code d’accès reste actif pendant{' '}
                    <strong className="text-slate-900 dark:text-white">1 heure 10 minutes</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400 mt-1" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">
                      Leçons verrouillées :
                    </strong>{' '}
                    pendant toute l’évaluation, aucune fiche de cours ne peut être consultée.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Send className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400 mt-1" />
                  <span>
                    À la fin, tu obtiens ton{' '}
                    <strong className="text-slate-900 dark:text-white">score en %</strong> et la{' '}
                    <strong className="text-slate-900 dark:text-white">
                      correction complète avec feedback
                    </strong>
                    , tandis que ton résultat est transmis au tableau du professeur.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-5 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Espace Professeur
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Générer un code (1h10) et consulter les résultats
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('professeur')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
              >
                <KeyRound className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                <span>Tableau prof</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  const domainMeta = getDomainMeta(activeSession.domainId);

  // -------------------------------------------------------------------------
  // PHASE 3: STUDENT CORRECTION & FEEDBACK VIEW (1 question at a time, forward-only)
  // -------------------------------------------------------------------------
  if (activeSession.gradingResult) {
    const result = activeSession.gradingResult;
    const reviews = result.reviews;
    const rawCorrectionIndex = activeSession.correctionIndex ?? 0;
    const correctionIndex =
      reviews.length > 0 ? Math.min(Math.max(0, rawCorrectionIndex), reviews.length - 1) : 0;
    const isCorrectionCompleted =
      Boolean(activeSession.correctionCompleted) || reviews.length === 0;
    const currentReview = !isCorrectionCompleted ? reviews[correctionIndex] : undefined;

    const durationMin = Math.floor((activeSession.durationSeconds ?? 0) / 60);
    const durationSec = (activeSession.durationSeconds ?? 0) % 60;

    const handleAdvanceCorrection = () => {
      if (correctionIndex + 1 < reviews.length) {
        onSessionChange({
          ...activeSession,
          correctionIndex: correctionIndex + 1,
        });
      } else {
        onSessionChange({
          ...activeSession,
          correctionCompleted: true,
        });
      }
    };

    return (
      <div className="space-y-8">
        {/* Summary Score & General Feedback */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                Correction de l’évaluation · Domaine {activeSession.domainId} : {domainMeta.title}
              </p>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {activeSession.student.firstName} {activeSession.student.lastName} ·{' '}
                {activeSession.student.studentClass}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                Code utilisé : {activeSession.code} · Durée : {durationMin} min{' '}
                {String(durationSec).padStart(2, '0')} s · Copie enregistrée
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/70 dark:bg-blue-950/40 px-6 py-4 text-center shrink-0">
              <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">Score final</p>
              <p
                data-testid="eval-score-percent"
                className="font-mono text-4xl font-bold text-blue-950 dark:text-white tabular-nums"
              >
                {result.percentage} %
              </p>
              <p className="font-mono text-xs text-blue-800 dark:text-blue-300 tabular-nums">
                {result.totalCorrect} / {result.totalQuestions} bonnes réponses
              </p>
            </div>
          </div>

          {/* Formative Overall Feedback */}
          <div
            role="status"
            className={`rounded-xl border p-4 text-sm leading-relaxed ${
              result.percentage >= 70
                ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                : result.percentage >= 50
                  ? 'border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100'
                  : 'border-red-200 dark:border-red-800 bg-red-50/70 dark:bg-red-950/40 text-red-950 dark:text-red-100'
            }`}
          >
            <p className="font-semibold mb-1">Feedback général :</p>
            <p>{result.generalFeedback}</p>
          </div>

          {/* Per-competency breakdown in % */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-100 dark:border-slate-800 pt-5">
            {Object.entries(result.byCompetency).map(([compId, stat]) => (
              <div
                key={compId}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    Compétence {compId}
                  </span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                    {stat.percentage} %
                  </span>
                </div>
                <p className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  {stat.correct} / {stat.total} réussies
                </p>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      stat.percentage >= 70
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : stat.percentage >= 50
                          ? 'bg-amber-500'
                          : 'bg-red-600'
                    }`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isCorrectionCompleted
                ? 'Tu as terminé la consultation de ta correction.'
                : 'Lis attentivement le feedback de chaque question avant de passer à la suivante (retour en arrière impossible).'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSessionChange(null);
                onNavigate('landing');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
            >
              <span>Quitter le mode évaluation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Single-Question Forward-Only Correction + Feedback */}
        <section className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Correction question par question
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5 mt-0.5">
                <Lock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <span>Une seule question affichée à la fois · Retour en arrière impossible</span>
              </p>
            </div>

            {!isCorrectionCompleted && (
              <span
                data-testid="correction-progress-counter"
                className="font-mono text-sm font-bold text-slate-700 dark:text-slate-200 tabular-nums"
              >
                Question {correctionIndex + 1} / {reviews.length}
              </span>
            )}
          </div>

          {isCorrectionCompleted ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Consultation de la correction terminée
                </h3>
                <p className="mx-auto max-w-lg text-sm text-slate-600 dark:text-slate-300">
                  Tu as parcouru les {reviews.length} questions de ton évaluation. Les questions
                  précédentes ne sont plus affichées afin de préserver la confidentialité de
                  l’épreuve en classe.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSessionChange(null);
                  onNavigate('landing');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
              >
                <span>Quitter le mode évaluation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            currentReview && (
              <article
                key={currentReview.questionId}
                data-testid="single-correction-card"
                className={`rounded-2xl border p-6 sm:p-8 space-y-5 ${
                  currentReview.isCorrect
                    ? 'border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-slate-900'
                    : 'border-red-200 dark:border-red-900/70 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                    style={{ width: `${((correctionIndex + 1) / reviews.length) * 100}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      Question {correctionIndex + 1} / {reviews.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      Compétence {currentReview.competency}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentReview.context}</span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      currentReview.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {currentReview.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Bonne réponse</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        <span>À revoir</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {currentReview.prompt}
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div
                    className={`rounded-xl border p-3.5 ${
                      currentReview.isCorrect
                        ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                        : 'border-red-200 dark:border-red-800 bg-red-50/70 dark:bg-red-950/40 text-red-950 dark:text-red-100'
                    }`}
                  >
                    <p className="font-semibold mb-1">Ta réponse :</p>
                    <p>{currentReview.studentAnswerLabel}</p>
                  </div>

                  {!currentReview.isCorrect && (
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 p-3.5 text-emerald-950 dark:text-emerald-100">
                      <p className="font-semibold mb-1">Réponse attendue :</p>
                      <p>{currentReview.correctAnswerLabel}</p>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-sm text-slate-700 dark:text-slate-200">
                  <span className="font-semibold text-slate-900 dark:text-white">Feedback : </span>
                  {currentReview.feedback}
                </div>

                <div className="flex flex-col gap-3 border-t border-slate-100 dark:border-slate-800 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {correctionIndex + 1 < reviews.length
                      ? 'Une fois passée, cette question ne pourra plus être réaffichée.'
                      : 'C’est la dernière question de ta correction.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleAdvanceCorrection}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
                  >
                    <span>
                      {correctionIndex + 1 < reviews.length
                        ? `Question suivante (${correctionIndex + 2} / ${reviews.length})`
                        : 'Terminer la correction'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )
          )}
        </section>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // PHASE 2: ACTIVE 40-QUESTION LOCKED EVALUATION
  // -------------------------------------------------------------------------
  const questions = activeSession.questions;
  const currentQuestion = questions[currentIndex];
  const remainingMs = Math.max(0, activeSession.expiresAt - nowMs);
  const isTimeLow = remainingMs > 0 && remainingMs < 5 * 60 * 1000;
  const answeredCount = questions.filter((q) => activeSession.answersById[q.id] !== undefined).length;

  const currentAnswer = currentQuestion ? activeSession.answersById[currentQuestion.id] : undefined;
  const currentOrderList: number[] =
    currentQuestion?.type === 'order'
      ? Array.isArray(currentAnswer)
        ? currentAnswer
        : currentQuestion.initialOrder ?? [0, 1, 2, 3]
      : [];

  const setQuestionAnswer = (questionId: string, value: number | number[]) => {
    onSessionChange({
      ...activeSession,
      answersById: {
        ...activeSession.answersById,
        [questionId]: value,
      },
    });
  };

  const handleMoveOrderItem = (pos: number, direction: -1 | 1) => {
    if (!currentQuestion || currentQuestion.type !== 'order') return;
    const target = pos + direction;
    if (target < 0 || target >= currentOrderList.length) return;
    const next = [...currentOrderList];
    const tmp = next[pos];
    next[pos] = next[target];
    next[target] = tmp;
    setQuestionAnswer(currentQuestion.id, next);
  };

  return (
    <div className="space-y-6">
      {/* Locked Mode Notice & Timer Strip */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Lock className="h-3.5 w-3.5" />
              <span>
                Mode Évaluation verrouillé · Domaine {activeSession.domainId} : {domainMeta.title}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Élève :{' '}
              <strong className="text-slate-900 dark:text-white">
                {activeSession.student.firstName} {activeSession.student.lastName}
              </strong>{' '}
              ({activeSession.student.studentClass}) · L’accès aux leçons est désactivé pendant
              l’épreuve.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
            <span className="text-slate-700 dark:text-slate-200">
              Répondues :{' '}
              <strong>
                {answeredCount}/{questions.length}
              </strong>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 font-semibold ${
                isTimeLow
                  ? 'text-red-700 dark:text-red-400'
                  : 'text-slate-800 dark:text-slate-100'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>
                {isTimeLow ? 'Temps bientôt écoulé : ' : 'Temps restant : '}
                {formatRemainingDuration(remainingMs)}
              </span>
            </span>
          </div>
        </div>
      </section>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-4 text-sm text-red-900 dark:text-red-100"
        >
          <ShieldAlert className="h-5 w-5 shrink-0 text-red-700 dark:text-red-400 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Main Question Card */}
        {currentQuestion && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 lg:col-span-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    Compétence {currentQuestion.competency}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{TYPE_LABELS[currentQuestion.type]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.context}</span>
                </div>
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                  Question {currentIndex + 1} / {questions.length}
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
              {currentQuestion.prompt}
            </h2>

            {currentQuestion.type === 'order' && currentQuestion.items ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Utilise Monter / Descendre pour placer les étapes du n°1 (en haut) au n°
                  {currentQuestion.items.length} (en bas), puis confirme ton ordre.
                </p>
                <ol className="space-y-2">
                  {currentOrderList.map((itemIdx, pos) => (
                    <li
                      key={itemIdx}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-3.5 text-sm text-slate-800 dark:text-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                          {pos + 1}.
                        </span>
                        <span>{currentQuestion.items![itemIdx]}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveOrderItem(pos, -1)}
                          disabled={pos === 0}
                          aria-label={`Monter l’élément ${pos + 1}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveOrderItem(pos, 1)}
                          disabled={pos === currentOrderList.length - 1}
                          aria-label={`Descendre l’élément ${pos + 1}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ol>
                {currentAnswer === undefined && (
                  <button
                    type="button"
                    onClick={() => setQuestionAnswer(currentQuestion.id, currentOrderList)}
                    className="inline-flex items-center gap-2 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 px-3.5 py-2 text-xs font-semibold text-blue-800 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-blue-900/50 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Valider cet ordre tel quel</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2.5" role="radiogroup" aria-label="Choix de réponse">
                {(currentQuestion.options ?? []).map((option, idx) => {
                  const isSelected = currentAnswer === idx;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setQuestionAnswer(currentQuestion.id, idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] cursor-pointer ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-100 font-medium'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{option}</span>
                      {isSelected && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Question Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed min-h-[44px]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Précédente</span>
              </button>

              {currentIndex + 1 < questions.length ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
                >
                  <span>Question suivante</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => {
                    if (answeredCount < questions.length) {
                      setConfirmEarlySubmit(true);
                    } else {
                      void submitEvaluation();
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 dark:bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:hover:bg-emerald-500 disabled:opacity-60 cursor-pointer min-h-[44px]"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Correction en cours…' : 'Terminer et voir ma correction'}</span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Right Column: 40-Question Grid & Submission Controls */}
        <aside className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5 lg:col-span-4">
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Plan des {questions.length} questions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clique sur un numéro pour revenir vérifier ou modifier ta réponse.
            </p>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 gap-2 sm:gap-1.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = activeSession.answersById[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Question ${idx + 1}${isAnswered ? ', répondue' : ', sans réponse'}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`h-9 rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-blue-700 text-white ring-2 ring-blue-300 dark:ring-blue-500'
                      : isAnswered
                        ? 'border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                        : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
            <span>Encadré vert : répondue</span>
            <span>Gris : à faire</span>
          </div>

          {!confirmEarlySubmit ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                if (answeredCount < questions.length) {
                  setConfirmEarlySubmit(true);
                } else {
                  void submitEvaluation();
                }
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-blue-500 disabled:opacity-60 cursor-pointer min-h-[44px]"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? 'Correction…' : 'Terminer et voir ma correction'}</span>
            </button>
          ) : (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 space-y-2.5 text-xs text-amber-950 dark:text-amber-100">
              <p className="font-semibold">
                Il reste {questions.length - answeredCount} question(s) sans réponse. Envoyer ta
                copie maintenant ?
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void submitEvaluation()}
                  className="rounded-lg bg-amber-700 px-3 py-2 font-semibold text-white hover:bg-amber-800 cursor-pointer"
                >
                  Oui, envoyer ma copie
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmEarlySubmit(false)}
                  className="rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-3 py-2 font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                >
                  Continuer
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
            {!confirmAbandon ? (
              <button
                type="button"
                onClick={() => setConfirmAbandon(true)}
                className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
              >
                Abandonner l’évaluation
              </button>
            ) : (
              <div className="space-y-2 text-xs">
                <p className="text-red-700 dark:text-red-400 font-medium">
                  Quitter sans enregistrer ta copie ?
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSessionChange(null);
                      onNavigate('landing');
                    }}
                    className="font-semibold text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                  >
                    Oui, abandonner
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAbandon(false)}
                    className="font-medium text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
