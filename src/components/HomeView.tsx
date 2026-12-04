import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  EyeOff,
  FileCheck2,
  FolderTree,
  HeartPulse,
  Image as ImageIcon,
  Mail,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Trophy,
  Users,
  Wrench,
} from 'lucide-react';
import {
  getCompetenciesByDomain,
  getDomainMeta,
  type CompetencyId,
  type DomainId,
} from '../data/curriculum';
import {
  DOMAIN_COMPETENCIES,
  PART_VALIDATION_THRESHOLD,
  QUESTIONS_PER_PART,
  computeValidationSummary,
  type ProgressState,
} from '../utils/learningEngine';
import type { AppRoute } from './TopNav';

interface HomeViewProps {
  domainId: DomainId;
  progress: ProgressState;
  completionPercent: number;
  onNavigate: (route: AppRoute) => void;
}

const COMPETENCY_ICONS: Record<CompetencyId, typeof BookOpen> = {
  '1.1': Search,
  '1.2': FolderTree,
  '1.3': BarChart3,
  '2.1': Mail,
  '2.2': Share2,
  '2.3': Users,
  '2.4': Compass,
  '3.1': BookOpen,
  '3.2': ImageIcon,
  '3.3': FileCheck2,
  '4.1': ShieldCheck,
  '4.2': EyeOff,
  '4.3': HeartPulse,
  '5.1': Wrench,
  '5.2': SlidersHorizontal,
};

const DOMAIN_HERO_COPY: Record<
  DomainId,
  {
    headline: string;
    subtitle: string;
    primaryBtnLabel: string;
    firstCompetency: CompetencyId;
    trainingRoute: AppRoute;
    step2Text: string;
  }
> = {
  '1': {
    headline: 'Rechercher, vérifier, classer et traiter l’information',
    subtitle:
      'Maîtrise les trois compétences du Domaine 1 avec des exemples concrets du collège, des mini-ateliers pratiques et 3 exercices corrigés en ordre aléatoire.',
    primaryBtnLabel: 'Commencer par 1.1 Rechercher',
    firstCompetency: '1.1',
    trainingRoute: 'entrainement-1',
    step2Text:
      'Teste des opérateurs de recherche, range une arborescence de dossiers ou manipule des formules de tableur en direct.',
  },
  '2': {
    headline: 'Interagir, partager, collaborer et construire son identité numérique',
    subtitle:
      'Maîtrise les quatre compétences de communication et collaboration avec des cas concrets du collège, des ateliers pratiques et 4 exercices corrigés en ordre aléatoire.',
    primaryBtnLabel: 'Commencer par 2.1 Interagir',
    firstCompetency: '2.1',
    trainingRoute: 'entrainement-2',
    step2Text:
      'Choisis le bon canal de message, vérifie une rumeur avant de relayer, règle les droits d’un pad ou adapte ton pseudo.',
  },
  '3': {
    headline: 'Créer des documents clairs, illustrés et prêts à partager',
    subtitle:
      'Révise les trois compétences de création numérique avec des exemples concrets du collège, des ateliers interactifs et 3 exercices corrigés en ordre aléatoire.',
    primaryBtnLabel: 'Commencer par 3.1 Textuels',
    firstCompetency: '3.1',
    trainingRoute: 'entrainement-3',
    step2Text:
      'Compare un document brouillon et un texte structuré, inspecte une image ou choisis le bon format avant le quiz.',
  },
  '4': {
    headline: 'Sécuriser ses comptes, ses données, sa santé et la planète',
    subtitle:
      'Maîtrise les trois compétences de protection et sécurité numérique avec des situations du collège, des mini-ateliers pratiques et 3 exercices corrigés en ordre aléatoire.',
    primaryBtnLabel: 'Commencer par 4.1 Sécurité',
    firstCompetency: '4.1',
    trainingRoute: 'entrainement-4',
    step2Text:
      'Teste la solidité d’un mot de passe, règle la confidentialité d’un profil ou choisis un geste de sobriété avant le quiz.',
  },
  '5': {
    headline: 'Dépanner, configurer et faire évoluer son ordinateur',
    subtitle:
      'Maîtrise les deux compétences de l’environnement numérique avec des cas pratiques du collège, des ateliers de réglage et 2 exercices corrigés en ordre aléatoire.',
    primaryBtnLabel: 'Commencer par 5.1 Dépanner',
    firstCompetency: '5.1',
    trainingRoute: 'entrainement-5',
    step2Text:
      'Simule le diagnostic d’une panne fréquente puis configure un poste sûr, en AZERTY et aux formats ouverts.',
  },
};

export function HomeView({ domainId, progress, completionPercent, onNavigate }: HomeViewProps) {
  const domainMeta = getDomainMeta(domainId);
  const competencies = getCompetenciesByDomain(domainId);
  const copy = DOMAIN_HERO_COPY[domainId];
  const validation = computeValidationSummary(progress, domainId);
  const completedInDomain = DOMAIN_COMPETENCIES[domainId].filter((id) =>
    progress.completedChapters.includes(id)
  ).length;

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="space-y-4">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Classe de 6e · Référentiel CRCN / Pix · Domaine {domainId} : {domainMeta.title}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {copy.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {copy.subtitle}
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate(copy.firstCompetency)}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <span>{copy.primaryBtnLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(copy.trainingRoute)}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <Trophy className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <span>Lancer l’entraînement ({validation.totalPossible} questions)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('evaluation')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <ClipboardCheck className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <span>Évaluation (40 questions)</span>
              </button>
            </div>

            {/* Compact Progress Strip */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  Ta progression dans le domaine {domainId}
                </span>
                <span className="font-mono tabular-nums">
                  {completedInDomain}/{competencies.length} cours · Score total :{' '}
                  {validation.totalScore}/{validation.totalPossible} ({validation.totalPercentage}%)
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={completionPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Progression globale dans le domaine ${domainId}`}
                className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              >
                <div
                  className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 lg:col-span-5">
          <img
            src={domainMeta.heroImage}
            alt={domainMeta.heroImageAlt}
            referrerPolicy="no-referrer"
            className="h-64 w-full object-cover lg:h-full"
          />
        </div>
      </section>

      {/* Validation Scoreboard by Part + Total */}
      <section aria-labelledby="validation-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="validation-heading"
              className="font-display text-xl font-bold text-slate-900 dark:text-white"
            >
              Tableau de validation par partie
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Obtiens au moins {PART_VALIDATION_THRESHOLD}/{QUESTIONS_PER_PART} (80%) à chaque
              partie pour la valider.
            </p>
          </div>
          <p className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {validation.validatedPartsCount}/{competencies.length} parties validées
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            competencies.length === 2
              ? 'lg:grid-cols-3'
              : competencies.length === 4
                ? 'lg:grid-cols-5'
                : 'lg:grid-cols-4'
          }`}
        >
          {competencies.map((comp) => {
            const part = validation.byPart[comp.id];
            return (
              <div
                key={comp.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2 text-xs">
                  <span className="font-medium leading-snug text-slate-600 dark:text-slate-400">
                    {comp.shortTitle}
                  </span>
                  <span
                    className={`font-semibold whitespace-nowrap shrink-0 ${
                      part.validated
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {part.validated ? 'Validée' : 'À valider'}
                  </span>
                </div>
                <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {part.bestScore} / {part.total}
                </p>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all ${
                      part.validated
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-blue-700 dark:bg-blue-500'
                    }`}
                    style={{ width: `${part.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}

          <div className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/50 dark:bg-blue-950/30 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-blue-900 dark:text-blue-300">Score total</span>
              <span className="font-semibold text-blue-800 dark:text-blue-300 tabular-nums">
                {validation.allValidated ? 'Domaine validé' : `${validation.totalPercentage}%`}
              </span>
            </div>
            <p className="font-mono text-2xl font-bold text-blue-950 dark:text-white tabular-nums">
              {validation.totalScore} / {validation.totalPossible}
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-blue-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all"
                style={{ width: `${validation.totalPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Competency Modules */}
      <section aria-labelledby="competences-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="competences-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Les {competencies.length} compétences du Domaine {domainId}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Lis chaque fiche de cours, teste l’atelier interactif puis valide les 15 questions de
              la partie.
            </p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            15 questions par partie · {competencies.length} exercices au total
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            competencies.length === 2 || competencies.length === 4
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
          }`}
        >
          {competencies.map((comp) => {
            const Icon = COMPETENCY_ICONS[comp.id];
            const isCourseDone = progress.completedChapters.includes(comp.id);
            const partValidation = validation.byPart[comp.id];

            return (
              <article
                key={comp.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                      <Icon className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                      <span>Compétence {comp.code}</span>
                    </span>
                    <span className="tabular-nums">
                      {isCourseDone ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Cours lu</span>
                        </span>
                      ) : (
                        comp.durationLabel
                      )}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {comp.fullTitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {comp.summary}
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs text-slate-500 dark:text-slate-400">
                    <p>
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        Au collège :
                      </span>{' '}
                      {comp.collegeExample}
                    </p>
                    <p className="font-mono tabular-nums">
                      Score quiz :{' '}
                      <strong className="text-slate-800 dark:text-slate-200">
                        {partValidation.bestScore}/{partValidation.total}
                      </strong>{' '}
                      ·{' '}
                      {partValidation.validated
                        ? 'Partie validée'
                        : `Seuil ${PART_VALIDATION_THRESHOLD}/${partValidation.total}`}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(comp.id)}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
                      partValidation.validated
                        ? 'border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                        : 'bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{isCourseDone ? 'Revoir la fiche' : 'Ouvrir le cours'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How to use this app in 3 simple steps */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
              01. Comprendre
            </p>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Des fiches illustrées sans jargon
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Chaque notion est expliquée avec des exemples concrets de 6e, des tableaux
              comparatifs et les pièges à éviter.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
              02. Manipuler
            </p>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Un mini-atelier par chapitre
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {copy.step2Text}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
              03. Valider
            </p>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              15 questions aléatoires par partie
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              L’ordre des parties, des questions et des réponses change à chaque essai. Vise au
              moins 12/15 par partie pour tout valider !
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
