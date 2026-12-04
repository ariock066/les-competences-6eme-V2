import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FolderKanban,
  KeyRound,
  Lock,
  MessageSquare,
  ShieldCheck,
  Trophy,
  Wrench,
} from 'lucide-react';
import { CRCN_DOMAINS, type DomainId } from '../data/curriculum';
import {
  ALL_COMPETENCY_IDS,
  computeValidationSummary,
  type ProgressState,
} from '../utils/learningEngine';
import type { AppRoute } from './TopNav';

interface LandingViewProps {
  progress: ProgressState;
  onNavigate: (route: AppRoute) => void;
}

export function LandingView({ progress, onNavigate }: LandingViewProps) {
  const val1 = computeValidationSummary(progress, '1');
  const val2 = computeValidationSummary(progress, '2');
  const val3 = computeValidationSummary(progress, '3');
  const val4 = computeValidationSummary(progress, '4');
  const val5 = computeValidationSummary(progress, '5');

  const combinedScore =
    val1.totalScore + val2.totalScore + val3.totalScore + val4.totalScore + val5.totalScore;
  const combinedTotal =
    val1.totalPossible +
    val2.totalPossible +
    val3.totalPossible +
    val4.totalPossible +
    val5.totalPossible;
  const combinedValidated =
    val1.validatedPartsCount +
    val2.validatedPartsCount +
    val3.validatedPartsCount +
    val4.validatedPartsCount +
    val5.validatedPartsCount;
  const combinedPercent =
    combinedTotal > 0 ? Math.round((combinedScore / combinedTotal) * 100) : 0;

  return (
    <div className="space-y-12">
      {/* Compact Hero Header */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Classe de 6e · Référentiel national CRCN / Pix · Domaines 1 à 5
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Choisis ton domaine de compétence numérique à réviser
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Entraîne-toi sur les{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                5 domaines complets du CRCN / Pix
              </strong>{' '}
              pour la 6e :{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Information et données (1)
              </strong>
              ,{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Communication (2)
              </strong>
              ,{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Création de contenus (3)
              </strong>
              ,{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Protection et sécurité (4)
              </strong>{' '}
              et{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Environnement numérique (5)
              </strong>{' '}
              avec {ALL_COMPETENCY_IDS.length} cours illustrés, des ateliers pratiques et{' '}
              {ALL_COMPETENCY_IDS.length} exercices corrigés.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('domaine-1')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <Database className="h-4 w-4" />
                <span>Domaine 1 · Information</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('domaine-2')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-900 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <MessageSquare className="h-4 w-4 text-sky-400" />
                <span>Domaine 2 · Communication</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('domaine-3')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <FolderKanban className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <span>Domaine 3 · Création</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('domaine-4')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Domaine 4 · Sécurité</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('domaine-5')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <Wrench className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <span>Domaine 5 · Environnement</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Combined Progress Box */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-4 lg:col-span-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Progression globale (D1 à D5)
              </span>
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                {combinedPercent}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                style={{ width: `${combinedPercent}%` }}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-200 dark:border-slate-800 pt-3 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">Domaine 1</p>
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {val1.totalScore}/{val1.totalPossible}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Domaine 2</p>
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {val2.totalScore}/{val2.totalPossible}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Domaine 3</p>
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {val3.totalScore}/{val3.totalPossible}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Domaine 4</p>
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {val4.totalScore}/{val4.totalPossible}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Domaine 5</p>
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {val5.totalScore}/{val5.totalPossible}
                </p>
              </div>
              <div>
                <p className="text-blue-700 dark:text-blue-400 font-medium">Total</p>
                <p className="font-mono text-sm font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                  {combinedScore}/{combinedTotal}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              {combinedValidated}/15 compétences validées (seuil 12/15 par partie)
            </p>
          </div>
        </div>
      </section>

      {/* 5 CRCN Domain Cards (1, 2, 3, 4, 5) */}
      <section aria-labelledby="domains-heading" className="space-y-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="domains-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Les 5 domaines du référentiel CRCN / Pix
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Sélectionne le numéro de compétence que tu souhaites travailler aujourd’hui.
            </p>
          </div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            5 domaines complets · {ALL_COMPETENCY_IDS.length} exercices corrigés
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CRCN_DOMAINS.map((domain) => {
            const isActiveDomain =
              domain.available &&
              (domain.number === '1' ||
                domain.number === '2' ||
                domain.number === '3' ||
                domain.number === '4' ||
                domain.number === '5');
            const domainValidation = isActiveDomain
              ? computeValidationSummary(progress, domain.number as DomainId)
              : null;
            const trainingRoute: AppRoute =
              domain.number === '1'
                ? 'entrainement-1'
                : domain.number === '2'
                  ? 'entrainement-2'
                  : domain.number === '5'
                    ? 'entrainement-5'
                    : domain.number === '4'
                      ? 'entrainement-4'
                      : 'entrainement-3';
            const totalPartsInDomain = domain.competencyIds?.length ?? 3;

            return (
              <article
                key={domain.number}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  domain.available
                    ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-700'
                    : 'border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-slate-900/50'
                }`}
              >
                <div className="space-y-4">
                  {/* Number + Availability Header */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-3xl font-bold tabular-nums ${
                        domain.available
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      0{domain.number}
                    </span>

                    {domain.available ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Disponible</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Lock className="h-3.5 w-3.5" />
                        <span>Bientôt disponible</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3
                      className={`font-display text-xl font-bold ${
                        domain.available
                          ? 'text-slate-900 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {domain.number}. {domain.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        domain.available
                          ? 'text-slate-600 dark:text-slate-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {domain.description}
                    </p>
                  </div>

                  <ul
                    className={`space-y-1.5 border-t pt-3 text-xs ${
                      domain.available
                        ? 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                        : 'border-slate-200/70 dark:border-slate-800/70 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {domain.competenciesSummary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-3">
                  {domain.available && domain.route && domainValidation ? (
                    <>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                        <span>
                          Score :{' '}
                          <strong className="text-slate-900 dark:text-white">
                            {domainValidation.totalScore}/{domainValidation.totalPossible}
                          </strong>
                        </span>
                        <span>
                          {domainValidation.validatedPartsCount}/{totalPartsInDomain} validées
                        </span>
                      </div>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => onNavigate(domain.route!)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
                        >
                          <span>Travailler le domaine {domain.number}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(trainingRoute)}
                          title={`Lancer le quiz du domaine ${domain.number}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer min-h-[44px]"
                        >
                          <Trophy className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                          <span>Quiz</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 px-4 py-2.5 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                      Module en préparation pour les 6e
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Evaluation Mode (40 questions per domain) & Teacher Access */}
      <section
        aria-labelledby="evaluation-band-heading"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Contrôle bilan de domaine · 40 questions · Leçons verrouillées
            </p>
            <h2
              id="evaluation-band-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Mode Évaluation & Tableau Professeur
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              En classe, utilise le code temporaire (1h10) donné par ton professeur pour passer
              l’évaluation complète d’un domaine (40 questions, score en % et correction avec
              feedback). Pendant l’évaluation, aucune leçon n’est consultable.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('evaluation')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Passer une évaluation</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('professeur')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <KeyRound className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <span>Espace Professeur</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
