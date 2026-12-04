import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ClipboardCheck, KeyRound, Moon, Sun } from 'lucide-react';
import { CourseView } from './components/CourseView';
import { EvaluationInProgressView } from './components/EvaluationInProgressView';
import {
  EvaluationView,
  type ActiveEvaluationSession,
} from './components/EvaluationView';
import { GithubGuideView } from './components/GithubGuideView';
import { HomeView } from './components/HomeView';
import { LandingView } from './components/LandingView';
import { TeacherDashboardView } from './components/TeacherDashboardView';
import { TopNav, type AppRoute } from './components/TopNav';
import {
  fetchEvaluationStatus,
  type BackendMode,
  type EvaluationGlobalStatus,
} from './utils/evaluationService';
import { TrainingView } from './components/TrainingView';
import { getDomainIdForCompetency, type CompetencyId, type DomainId } from './data/curriculum';
import type { ExerciseQuestion } from './data/exercises';
import {
  DEFAULT_PROGRESS,
  LEGACY_STORAGE_KEY_V2,
  STORAGE_KEY,
  THEME_STORAGE_KEY,
  computeOverallCompletionPercent,
  computeValidationSummary,
  createEmptyScoreMap,
  deserializeProgress,
  recordQuizResult,
  serializeProgress,
  toggleChapterCompletion,
  type ProgressState,
  type ThemeMode,
} from './utils/learningEngine';

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (
    cleaned === 'landing' ||
    cleaned === 'domaine-1' ||
    cleaned === 'domaine-2' ||
    cleaned === 'domaine-3' ||
    cleaned === 'domaine-4' ||
    cleaned === 'domaine-5' ||
    cleaned === '1.1' ||
    cleaned === '1.2' ||
    cleaned === '1.3' ||
    cleaned === '2.1' ||
    cleaned === '2.2' ||
    cleaned === '2.3' ||
    cleaned === '2.4' ||
    cleaned === '3.1' ||
    cleaned === '3.2' ||
    cleaned === '3.3' ||
    cleaned === '4.1' ||
    cleaned === '4.2' ||
    cleaned === '4.3' ||
    cleaned === '5.1' ||
    cleaned === '5.2' ||
    cleaned === 'entrainement-1' ||
    cleaned === 'entrainement-2' ||
    cleaned === 'entrainement-3' ||
    cleaned === 'entrainement-4' ||
    cleaned === 'entrainement-5' ||
    cleaned === 'evaluation' ||
    cleaned === 'professeur' ||
    cleaned === 'guide-github'
  ) {
    return cleaned;
  }
  if (cleaned === 'entrainement') return 'entrainement-3';
  if (cleaned === 'accueil' || cleaned === 'domaines' || cleaned === '') return 'landing';
  return 'landing';
}

function getActiveDomainForRoute(route: AppRoute): DomainId | null {
  if (
    route === 'domaine-1' ||
    route === '1.1' ||
    route === '1.2' ||
    route === '1.3' ||
    route === 'entrainement-1'
  ) {
    return '1';
  }
  if (
    route === 'domaine-2' ||
    route === '2.1' ||
    route === '2.2' ||
    route === '2.3' ||
    route === '2.4' ||
    route === 'entrainement-2'
  ) {
    return '2';
  }
  if (
    route === 'domaine-3' ||
    route === '3.1' ||
    route === '3.2' ||
    route === '3.3' ||
    route === 'entrainement-3'
  ) {
    return '3';
  }
  if (
    route === 'domaine-4' ||
    route === '4.1' ||
    route === '4.2' ||
    route === '4.3' ||
    route === 'entrainement-4'
  ) {
    return '4';
  }
  if (
    route === 'domaine-5' ||
    route === '5.1' ||
    route === '5.2' ||
    route === 'entrainement-5'
  ) {
    return '5';
  }
  return null;
}

function isCompetencyRoute(route: AppRoute): route is CompetencyId {
  return (
    route === '1.1' ||
    route === '1.2' ||
    route === '1.3' ||
    route === '2.1' ||
    route === '2.2' ||
    route === '2.3' ||
    route === '2.4' ||
    route === '3.1' ||
    route === '3.2' ||
    route === '3.3' ||
    route === '4.1' ||
    route === '4.2' ||
    route === '4.3' ||
    route === '5.1' ||
    route === '5.2'
  );
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'dark' || stored === 'light') return stored;
  return 'light';
}

function loadInitialProgress(): ProgressState {
  if (typeof window === 'undefined') {
    return {
      ...DEFAULT_PROGRESS,
      bestScoreByCompetency: createEmptyScoreMap(),
    };
  }
  const current = window.localStorage.getItem(STORAGE_KEY);
  if (current) {
    return deserializeProgress(current);
  }
  const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY_V2);
  if (legacy) {
    return deserializeProgress(legacy);
  }
  return deserializeProgress(null);
}

const EVAL_SESSION_STORAGE_KEY = 'atelier-6e-eval-session-v1';

function loadInitialEvaluationSession(): ActiveEvaluationSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(EVAL_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveEvaluationSession;
    if (
      parsed &&
      typeof parsed.attemptId === 'string' &&
      Array.isArray(parsed.questions) &&
      parsed.questions.length > 0
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [evaluationSession, setEvaluationSession] = useState<ActiveEvaluationSession | null>(
    loadInitialEvaluationSession
  );
  const [teacherAuth, setTeacherAuth] = useState<{ token: string; mode: BackendMode } | null>(
    null
  );

  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return 'landing';
    if (loadInitialEvaluationSession() !== null) return 'evaluation';
    return parseHashRoute(window.location.hash);
  });

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [progress, setProgress] = useState<ProgressState>(loadInitialProgress);
  const [confirmReset, setConfirmReset] = useState(false);
  const [globalEvalStatus, setGlobalEvalStatus] = useState<EvaluationGlobalStatus | null>(null);

  const isEvaluationLocked = evaluationSession !== null;
  const isGlobalEvaluationInProgress = Boolean(globalEvalStatus?.evaluationInProgress);
  const isRouteBlockedByEval =
    isGlobalEvaluationInProgress && route !== 'evaluation' && route !== 'professeur';

  const refreshGlobalEvalStatus = useCallback(async () => {
    const status = await fetchEvaluationStatus();
    if (status !== null) {
      setGlobalEvalStatus(status);
    } else {
      setGlobalEvalStatus((prev) =>
        prev ?? { evaluationInProgress: false, activeDomains: [], latestExpiresAt: null }
      );
    }
  }, []);

  useEffect(() => {
    void refreshGlobalEvalStatus();
    const interval = window.setInterval(() => {
      void refreshGlobalEvalStatus();
    }, 10_000);
    const onFocusOrVisibility = () => {
      if (document.visibilityState !== 'hidden') {
        void refreshGlobalEvalStatus();
      }
    };
    window.addEventListener('focus', onFocusOrVisibility);
    document.addEventListener('visibilitychange', onFocusOrVisibility);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', onFocusOrVisibility);
      document.removeEventListener('visibilitychange', onFocusOrVisibility);
    };
  }, [refreshGlobalEvalStatus]);

  useEffect(() => {
    try {
      if (evaluationSession) {
        window.sessionStorage.setItem(
          EVAL_SESSION_STORAGE_KEY,
          JSON.stringify(evaluationSession)
        );
      } else {
        window.sessionStorage.removeItem(EVAL_SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [evaluationSession]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      if (evaluationSession !== null) {
        if (window.location.hash !== '#evaluation') {
          window.location.hash = '#evaluation';
        }
        setRoute('evaluation');
        return;
      }
      const next = parseHashRoute(window.location.hash);
      if (
        globalEvalStatus?.evaluationInProgress &&
        next !== 'evaluation' &&
        next !== 'professeur' &&
        next !== 'landing'
      ) {
        if (window.location.hash !== '#landing') {
          window.location.hash = '#landing';
        }
        setRoute('landing');
        return;
      }
      setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [evaluationSession, globalEvalStatus?.evaluationInProgress]);

  useEffect(() => {
    if (isEvaluationLocked && route !== 'evaluation') {
      setRoute('evaluation');
      if (typeof window !== 'undefined' && window.location.hash !== '#evaluation') {
        window.location.hash = '#evaluation';
      }
    }
  }, [isEvaluationLocked, route]);

  useEffect(() => {
    if (
      !isEvaluationLocked &&
      isGlobalEvaluationInProgress &&
      route !== 'evaluation' &&
      route !== 'professeur' &&
      route !== 'landing'
    ) {
      setRoute('landing');
      if (typeof window !== 'undefined' && window.location.hash !== '#landing') {
        window.location.hash = '#landing';
      }
    }
  }, [isEvaluationLocked, isGlobalEvaluationInProgress, route]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeProgress(progress));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [progress]);

  const navigate = (nextRoute: AppRoute) => {
    if (isEvaluationLocked && nextRoute !== 'evaluation') {
      return;
    }
    const targetRoute: AppRoute =
      isGlobalEvaluationInProgress &&
      nextRoute !== 'evaluation' &&
      nextRoute !== 'professeur'
        ? 'landing'
        : nextRoute;
    setRoute(targetRoute);
    if (typeof window !== 'undefined') {
      window.location.hash = `#${targetRoute}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleChapter = (id: CompetencyId) => {
    setProgress((prev) => toggleChapterCompletion(prev, id));
  };

  const handleRecordQuizResult = (
    sessionQuestions: ExerciseQuestion[],
    resultsById: Record<string, boolean>
  ) => {
    setProgress((prev) => recordQuizResult(prev, sessionQuestions, resultsById));
  };

  const handleResetProgress = () => {
    setProgress({
      ...DEFAULT_PROGRESS,
      bestScoreByCompetency: createEmptyScoreMap(),
    });
    setConfirmReset(false);
  };

  const activeDomain = getActiveDomainForRoute(route);
  const val1 = computeValidationSummary(progress, '1');
  const val2 = computeValidationSummary(progress, '2');
  const val3 = computeValidationSummary(progress, '3');
  const val4 = computeValidationSummary(progress, '4');
  const val5 = computeValidationSummary(progress, '5');

  const topNavTotalScore =
    activeDomain === '1'
      ? val1.totalScore
      : activeDomain === '2'
        ? val2.totalScore
        : activeDomain === '3'
          ? val3.totalScore
          : activeDomain === '4'
            ? val4.totalScore
            : activeDomain === '5'
              ? val5.totalScore
              : val1.totalScore +
                val2.totalScore +
                val3.totalScore +
                val4.totalScore +
                val5.totalScore;
  const topNavTotalPossible =
    activeDomain === '1'
      ? val1.totalPossible
      : activeDomain === '2'
        ? val2.totalPossible
        : activeDomain === '3'
          ? val3.totalPossible
          : activeDomain === '4'
            ? val4.totalPossible
            : activeDomain === '5'
              ? val5.totalPossible
              : val1.totalPossible +
                val2.totalPossible +
                val3.totalPossible +
                val4.totalPossible +
                val5.totalPossible;
  const topNavValidatedCount =
    activeDomain === '1'
      ? val1.validatedPartsCount
      : activeDomain === '2'
        ? val2.validatedPartsCount
        : activeDomain === '3'
          ? val3.validatedPartsCount
          : activeDomain === '4'
            ? val4.validatedPartsCount
            : activeDomain === '5'
              ? val5.validatedPartsCount
              : val1.validatedPartsCount +
                val2.validatedPartsCount +
                val3.validatedPartsCount +
                val4.validatedPartsCount +
                val5.validatedPartsCount;
  const topNavValidatedTotal =
    activeDomain === '2' ? 4 : activeDomain === '5' ? 2 : activeDomain !== null ? 3 : 15;
  const topNavCtaRoute: AppRoute =
    activeDomain === '1'
      ? 'entrainement-1'
      : activeDomain === '2'
        ? 'entrainement-2'
        : activeDomain === '5'
          ? 'entrainement-5'
          : activeDomain === '4'
            ? 'entrainement-4'
            : activeDomain === '3'
              ? 'entrainement-3'
              : 'domaine-1';

  const evaluationLockInfo = evaluationSession
    ? {
        domainId: evaluationSession.domainId,
        studentName: `${evaluationSession.student.firstName} ${evaluationSession.student.lastName}`,
        studentClass: evaluationSession.student.studentClass,
      }
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <TopNav
        activeRoute={route}
        activeDomain={activeDomain}
        onNavigate={navigate}
        totalScore={topNavTotalScore}
        totalPossible={topNavTotalPossible}
        validatedPartsCount={topNavValidatedCount}
        validatedPartsTotal={topNavValidatedTotal}
        ctaRoute={topNavCtaRoute}
        evaluationLock={evaluationLockInfo}
        globalEvaluationInProgress={isGlobalEvaluationInProgress}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Workspace Toolbar: Domain Switcher / Eval & Teacher links + Light/Dark Switch */}
        <div
          className={`mb-6 flex flex-wrap items-center gap-3 ${
            !isEvaluationLocked &&
            ((!isGlobalEvaluationInProgress && (activeDomain !== null || route !== 'landing')) ||
              (isGlobalEvaluationInProgress && (route === 'evaluation' || route === 'professeur')))
              ? 'justify-between'
              : 'justify-end'
          }`}
        >
          {!isEvaluationLocked &&
            !isGlobalEvaluationInProgress &&
            (activeDomain !== null || route !== 'landing') && (
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Accueil Domaines (1–5)</span>
              </button>
            )}

          {!isEvaluationLocked &&
            isGlobalEvaluationInProgress &&
            (route === 'evaluation' || route === 'professeur') && (
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Accueil</span>
              </button>
            )}

          <div className="flex flex-wrap items-center gap-2.5">
            {!isEvaluationLocked && (
              <>
                <button
                  type="button"
                  onClick={() => navigate('evaluation')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    route === 'evaluation'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                >
                  <ClipboardCheck className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                  <span>Évaluation (40 Q)</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('professeur')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    route === 'professeur'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                >
                  <KeyRound className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                  <span>Espace Professeur</span>
                </button>
              </>
            )}

            <div
              role="group"
              aria-label="Choix du thème d’affichage"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1"
            >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                theme === 'light'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>Clair</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>Sombre</span>
            </button>
            </div>
          </div>
        </div>

        {isEvaluationLocked ? (
          <EvaluationView
            activeSession={evaluationSession}
            onSessionChange={setEvaluationSession}
            onNavigate={navigate}
          />
        ) : globalEvalStatus === null && route !== 'evaluation' && route !== 'professeur' ? (
          <div className="mx-auto max-w-xl py-16 text-center text-sm text-slate-500 dark:text-slate-400">
            Vérification du statut des évaluations en cours…
          </div>
        ) : isRouteBlockedByEval ? (
          <EvaluationInProgressView
            activeDomains={globalEvalStatus?.activeDomains ?? []}
            latestExpiresAt={globalEvalStatus?.latestExpiresAt ?? null}
            onNavigate={navigate}
          />
        ) : (
          <>
            {route === 'landing' && <LandingView progress={progress} onNavigate={navigate} />}

            {route === 'domaine-1' && (
              <HomeView
                domainId="1"
                progress={progress}
                completionPercent={computeOverallCompletionPercent(progress, '1')}
                onNavigate={navigate}
              />
            )}

            {route === 'domaine-2' && (
              <HomeView
                domainId="2"
                progress={progress}
                completionPercent={computeOverallCompletionPercent(progress, '2')}
                onNavigate={navigate}
              />
            )}

            {route === 'domaine-3' && (
              <HomeView
                domainId="3"
                progress={progress}
                completionPercent={computeOverallCompletionPercent(progress, '3')}
                onNavigate={navigate}
              />
            )}

            {route === 'domaine-4' && (
              <HomeView
                domainId="4"
                progress={progress}
                completionPercent={computeOverallCompletionPercent(progress, '4')}
                onNavigate={navigate}
              />
            )}

            {route === 'domaine-5' && (
              <HomeView
                domainId="5"
                progress={progress}
                completionPercent={computeOverallCompletionPercent(progress, '5')}
                onNavigate={navigate}
              />
            )}

            {isCompetencyRoute(route) && (
              <CourseView
                competencyId={route}
                isCompleted={progress.completedChapters.includes(route)}
                partBestScore={progress.bestScoreByCompetency[route]}
                onToggleComplete={handleToggleChapter}
                onNavigate={navigate}
              />
            )}

            {route === 'entrainement-1' && (
              <TrainingView
                key="training-1"
                domainId="1"
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
              />
            )}

            {route === 'entrainement-2' && (
              <TrainingView
                key="training-2"
                domainId="2"
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
              />
            )}

            {route === 'entrainement-3' && (
              <TrainingView
                key="training-3"
                domainId="3"
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
              />
            )}

            {route === 'entrainement-4' && (
              <TrainingView
                key="training-4"
                domainId="4"
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
              />
            )}

            {route === 'entrainement-5' && (
              <TrainingView
                key="training-5"
                domainId="5"
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
              />
            )}

            {route === 'evaluation' && (
              <EvaluationView
                activeSession={evaluationSession}
                onSessionChange={setEvaluationSession}
                onNavigate={navigate}
              />
            )}

            {route === 'professeur' && (
              <TeacherDashboardView
                teacherToken={teacherAuth?.token ?? null}
                backendMode={teacherAuth?.mode ?? 'server'}
                onLoginSuccess={(token, mode) => setTeacherAuth({ token, mode })}
                onLogout={() => setTeacherAuth(null)}
                onNavigate={navigate}
                onEvaluationStatusChanged={() => void refreshGlobalEvalStatus()}
              />
            )}

            {route === 'guide-github' && <GithubGuideView onNavigate={navigate} />}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            Atelier Numérique 6e · Référentiel CRCN / Pix —{' '}
            {isEvaluationLocked
              ? `Mode Évaluation verrouillé · Domaine ${evaluationSession.domainId}`
              : isGlobalEvaluationInProgress
                ? 'Évaluation en cours · Accès aux cours verrouillé'
                : activeDomain === '1' ||
                    (isCompetencyRoute(route) && getDomainIdForCompetency(route) === '1')
                  ? 'Domaine 1 : Information et données'
                  : activeDomain === '2' ||
                      (isCompetencyRoute(route) && getDomainIdForCompetency(route) === '2')
                    ? 'Domaine 2 : Communication et collaboration'
                    : activeDomain === '5' ||
                        (isCompetencyRoute(route) && getDomainIdForCompetency(route) === '5')
                      ? 'Domaine 5 : Environnement numérique'
                      : activeDomain === '4' ||
                          (isCompetencyRoute(route) && getDomainIdForCompetency(route) === '4')
                        ? 'Domaine 4 : Protection et sécurité'
                        : activeDomain === '3'
                          ? 'Domaine 3 : Création de contenus'
                          : 'Tous les domaines 1 à 5 disponibles'}
          </p>

          {!isEvaluationLocked && (
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#professeur"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('professeur');
                }}
                className="font-medium text-slate-700 dark:text-slate-300 underline-offset-4 hover:text-blue-700 dark:hover:text-blue-400 hover:underline"
              >
                Tableau Professeur
              </a>

              {!isGlobalEvaluationInProgress && (
                <>
                  <a
                    href="#guide-github"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('guide-github');
                    }}
                    className="font-medium text-slate-700 dark:text-slate-300 underline-offset-4 hover:text-blue-700 dark:hover:text-blue-400 hover:underline"
                  >
                    Guide GitHub Pages
                  </a>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="font-medium text-slate-600 dark:text-slate-400 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                    >
                      Réinitialiser mes progrès
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 dark:text-slate-300">
                        Effacer la progression ?
                      </span>
                      <button
                        type="button"
                        onClick={handleResetProgress}
                        className="font-semibold text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                      >
                        Oui, effacer
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="font-medium text-slate-600 dark:text-slate-400 hover:underline cursor-pointer"
                      >
                        Annuler
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
