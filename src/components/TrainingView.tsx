import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  getCompetenciesByDomain,
  getDomainMeta,
  type CompetencyId,
  type DomainId,
} from '../data/curriculum';
import { EXERCISES, type ExerciseQuestion } from '../data/exercises';
import {
  DOMAIN_COMPETENCIES,
  PART_VALIDATION_THRESHOLD,
  QUESTIONS_PER_PART,
  buildRandomizedSession,
  computeScoreSummary,
  computeValidationSummary,
  getInitialOrderIndices,
  isChoiceCorrect,
  type ProgressState,
  type RandomizedSession,
} from '../utils/learningEngine';

interface TrainingViewProps {
  domainId: DomainId;
  progress: ProgressState;
  onRecordQuizResult: (
    sessionQuestions: ExerciseQuestion[],
    resultsById: Record<string, boolean>
  ) => void;
}

type FilterOption = 'all' | CompetencyId;

const TYPE_LABELS: Record<ExerciseQuestion['type'], string> = {
  qcm: 'Question à choix multiple',
  boolean: 'Vrai ou Faux',
  scenario: 'Mise en situation',
  order: 'Tri et classement',
};

function getInitialOrderDraft(q: ExerciseQuestion | undefined): number[] {
  if (!q) return [0, 1, 2, 3];
  return getInitialOrderIndices(q);
}

export function TrainingView({ domainId, progress, onRecordQuizResult }: TrainingViewProps) {
  const domainMeta = getDomainMeta(domainId);
  const domainCompetencies = useMemo(() => getCompetenciesByDomain(domainId), [domainId]);
  const domainPartIds = DOMAIN_COMPETENCIES[domainId];

  const domainTotalQuestions = domainPartIds.length * QUESTIONS_PER_PART;

  const filterLabels: { id: FilterOption; label: string }[] = useMemo(
    () => [
      { id: 'all', label: `Tout réviser (${domainTotalQuestions})` },
      ...domainCompetencies.map((c) => ({
        id: c.id,
        label: `${c.shortTitle} (${QUESTIONS_PER_PART})`,
      })),
    ],
    [domainCompetencies, domainTotalQuestions]
  );

  const [filter, setFilter] = useState<FilterOption>('all');
  const [session, setSession] = useState<RandomizedSession>(() =>
    buildRandomizedSession(EXERCISES, 'all', Math.random, domainId)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [orderDraft, setOrderDraft] = useState<number[]>(() =>
    getInitialOrderDraft(session.questions[0])
  );
  const [submitted, setSubmitted] = useState(false);
  const [resultsById, setResultsById] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  // Reset cleanly if domainId switches without remounting
  useEffect(() => {
    const nextSession = buildRandomizedSession(EXERCISES, 'all', Math.random, domainId);
    setFilter('all');
    setSession(nextSession);
    setCurrentIndex(0);
    setSelectedChoice(null);
    setOrderDraft(getInitialOrderDraft(nextSession.questions[0]));
    setSubmitted(false);
    setResultsById({});
    setFinished(false);
  }, [domainId]);

  const questions = session.questions;
  const currentQuestion = questions[currentIndex];
  const validation = useMemo(
    () => computeValidationSummary(progress, domainId),
    [progress, domainId]
  );

  const resetSession = (nextFilter: FilterOption) => {
    const nextSession = buildRandomizedSession(EXERCISES, nextFilter, Math.random, domainId);
    setFilter(nextFilter);
    setSession(nextSession);
    setCurrentIndex(0);
    setSelectedChoice(null);
    setOrderDraft(getInitialOrderDraft(nextSession.questions[0]));
    setSubmitted(false);
    setResultsById({});
    setFinished(false);
  };

  const handleMoveItem = (pos: number, direction: -1 | 1) => {
    if (submitted) return;
    const target = pos + direction;
    if (target < 0 || target >= orderDraft.length) return;
    const next = [...orderDraft];
    const tmp = next[pos];
    next[pos] = next[target];
    next[target] = tmp;
    setOrderDraft(next);
  };

  const canValidate = currentQuestion?.type === 'order' ? true : selectedChoice !== null;

  const handleValidate = () => {
    if (!currentQuestion || submitted) return;
    const answer = currentQuestion.type === 'order' ? orderDraft : selectedChoice;
    if (answer === null) return;

    const correct = isChoiceCorrect(currentQuestion, answer);
    setResultsById((prev) => ({ ...prev, [currentQuestion.id]: correct }));
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      const nextQ = questions[currentIndex + 1];
      setCurrentIndex(currentIndex + 1);
      setSelectedChoice(null);
      setOrderDraft(getInitialOrderDraft(nextQ));
      setSubmitted(false);
    } else {
      onRecordQuizResult(questions, resultsById);
      setFinished(true);
    }
  };

  const summary = useMemo(
    () => computeScoreSummary(questions, resultsById),
    [questions, resultsById]
  );

  const isCurrentCorrect = currentQuestion ? resultsById[currentQuestion.id] === true : false;

  return (
    <div className="space-y-8">
      {/* Header & Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Entraînement Domaine {domainId} ({domainMeta.title}) · 15 questions par partie ·
              Ordre aléatoire
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Valide tes compétences du Domaine {domainId}
            </h1>
          </div>
          <p className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            Score total enregistré : {validation.totalScore}/{validation.totalPossible} (
            {validation.totalPercentage}%)
          </p>
        </div>

        {/* Saved Validation Scores Strip */}
        <div
          className={`grid grid-cols-2 gap-3 ${
            domainPartIds.length === 2
              ? 'sm:grid-cols-3'
              : domainPartIds.length === 4
                ? 'sm:grid-cols-3 lg:grid-cols-5'
                : 'sm:grid-cols-4'
          }`}
        >
          {domainPartIds.map((compId) => {
            const part = validation.byPart[compId];
            return (
              <div
                key={compId}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">
                    Partie {compId}
                  </span>
                  <span
                    className={`font-semibold ${
                      part.validated
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {part.validated ? 'Validée' : `${PART_VALIDATION_THRESHOLD}/15`}
                  </span>
                </div>
                <p className="font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums">
                  {part.bestScore} / {part.total}
                </p>
              </div>
            );
          })}
          <div className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/50 dark:bg-blue-950/30 px-3.5 py-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-blue-900 dark:text-blue-300">Total</span>
              <span className="font-semibold text-blue-800 dark:text-blue-300 tabular-nums">
                {validation.validatedPartsCount}/{domainPartIds.length} validées
              </span>
            </div>
            <p className="font-mono text-base font-bold text-blue-950 dark:text-white tabular-nums">
              {validation.totalScore} / {validation.totalPossible}
            </p>
          </div>
        </div>

        {/* Filter Bar & Random Order Readout */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filtrer les exercices par compétence"
            className="inline-flex flex-wrap gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1"
          >
            {filterLabels.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => resetSession(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Shuffle className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
            <span>
              Ordre tiré :{' '}
              <strong className="font-mono text-slate-700 dark:text-slate-200">
                {session.partOrder.join(' → ')}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Finished Summary Screen */}
      {finished ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-400">
                <Trophy className="h-5 w-5" />
                <span>Série terminée</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl tabular-nums">
                Score de la série : {summary.totalCorrect} / {summary.totalQuestions} (
                {summary.percentage}%)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {summary.percentage >= 80
                  ? 'Bravo ! Tu as atteint ou dépassé les 80% de réussite pour valider ces notions.'
                  : summary.percentage >= 50
                    ? 'Bon entraînement ! Relis les fiches de cours correspondantes pour viser au moins 12/15 par partie.'
                    : 'C’est un bon début pour repérer les pièges. Revois les fiches de cours puis relance une série mélangée !'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => resetSession(filter)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Recommencer (nouvel ordre)</span>
            </button>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 border-t border-slate-100 dark:border-slate-800 pt-6 ${
              session.partOrder.length === 1
                ? 'sm:grid-cols-2'
                : session.partOrder.length === 2
                  ? 'sm:grid-cols-3'
                  : session.partOrder.length === 4
                    ? 'sm:grid-cols-3 lg:grid-cols-5'
                    : 'sm:grid-cols-4'
            }`}
          >
            {session.partOrder.map((compId) => {
              const stat = summary.byCompetency[compId];
              if (stat.total === 0) return null;
              return (
                <div
                  key={compId}
                  className={`rounded-xl border p-4 space-y-1 ${
                    stat.validated
                      ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600 dark:text-slate-400">
                      Partie {compId}
                    </span>
                    <span
                      className={`font-semibold ${
                        stat.validated
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {stat.validated
                        ? 'Validée'
                        : `Seuil ${PART_VALIDATION_THRESHOLD}/${QUESTIONS_PER_PART}`}
                    </span>
                  </div>
                  <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                    {stat.correct} / {stat.total} ({stat.percentage}%)
                  </p>
                </div>
              );
            })}

            <div className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/50 dark:bg-blue-950/30 p-4 space-y-1">
              <p className="text-xs font-semibold text-blue-900 dark:text-blue-300">
                Meilleur total Domaine {domainId}
              </p>
              <p className="font-mono text-xl font-bold text-blue-950 dark:text-white tabular-nums">
                {validation.totalScore} / {validation.totalPossible} ({validation.totalPercentage}%)
              </p>
            </div>
          </div>
        </section>
      ) : (
        currentQuestion && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
            {/* Question Metadata & Progress */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    Partie {currentQuestion.competency}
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
                  style={{
                    width: `${((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question Prompt */}
            <h2 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
              {currentQuestion.prompt}
            </h2>

            {/* Question Body */}
            {currentQuestion.type === 'order' ? (
              <div className="space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Utilise les boutons Monter / Descendre pour placer les éléments dans le bon ordre
                  (du n°1 en haut au n°{currentQuestion.items.length} en bas).
                </p>
                <ol className="space-y-2">
                  {orderDraft.map((itemIdx, pos) => {
                    const expectedIdx = currentQuestion.correctOrder[pos];
                    const posCorrect = submitted && itemIdx === expectedIdx;
                    const posWrong = submitted && itemIdx !== expectedIdx;

                    return (
                      <li
                        key={itemIdx}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-sm ${
                          posCorrect
                            ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                            : posWrong
                              ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/50 text-red-950 dark:text-red-100'
                              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                            {pos + 1}.
                          </span>
                          <span>{currentQuestion.items[itemIdx]}</span>
                        </div>

                        {!submitted && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveItem(pos, -1)}
                              disabled={pos === 0}
                              aria-label={`Monter l’élément ${pos + 1}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveItem(pos, 1)}
                              disabled={pos === orderDraft.length - 1}
                              aria-label={`Descendre l’élément ${pos + 1}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>

                {submitted && !isCurrentCorrect && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-4 text-xs text-slate-700 dark:text-slate-200 space-y-1">
                    <p className="font-semibold text-slate-900 dark:text-white">Ordre attendu :</p>
                    <ol className="list-decimal pl-4 space-y-0.5">
                      {currentQuestion.correctOrder.map((idx) => (
                        <li key={idx}>{currentQuestion.items[idx]}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2.5" role="radiogroup" aria-label="Choix de réponse">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedChoice === idx;
                  const isRightOption = idx === currentQuestion.correctIndex;

                  let styleClass =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800';

                  if (!submitted && isSelected) {
                    styleClass =
                      'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-100 font-medium';
                  } else if (submitted && isRightOption) {
                    styleClass =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100 font-medium';
                  } else if (submitted && isSelected && !isRightOption) {
                    styleClass =
                      'border-red-400 bg-red-50 dark:bg-red-950/60 text-red-950 dark:text-red-100';
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={submitted}
                      onClick={() => setSelectedChoice(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] ${styleClass} ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{option}</span>
                      {submitted && isRightOption && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      )}
                      {submitted && isSelected && !isRightOption && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Immediate Pedagogical Explanation */}
            {submitted && (
              <div
                role="status"
                className={`rounded-xl border p-4 space-y-1.5 ${
                  isCurrentCorrect
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                    : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-red-950 dark:text-red-100'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                      <span>Bravo, c’est juste !</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-red-700 dark:text-red-400" />
                      <span>Pas tout à fait… Voici pourquoi :</span>
                    </>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => resetSession(filter)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer py-2"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Mélanger et recommencer</span>
              </button>

              {!submitted ? (
                <button
                  type="button"
                  onClick={handleValidate}
                  disabled={!canValidate}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500 cursor-pointer disabled:cursor-not-allowed min-h-[44px]"
                >
                  <span>Valider ma réponse</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? 'Question suivante'
                      : 'Voir mon score'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </section>
        )
      )}
    </div>
  );
}
