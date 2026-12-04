import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { CompetencyId, DomainId } from '../data/curriculum';

export type AppRoute =
  | 'landing'
  | 'domaine-1'
  | 'domaine-2'
  | 'domaine-3'
  | 'domaine-4'
  | 'domaine-5'
  | CompetencyId
  | 'entrainement-1'
  | 'entrainement-2'
  | 'entrainement-3'
  | 'entrainement-4'
  | 'entrainement-5'
  | 'evaluation'
  | 'professeur'
  | 'guide-github';

export interface EvaluationLockInfo {
  domainId: DomainId;
  studentName: string;
  studentClass: string;
}

interface TopNavProps {
  activeRoute: AppRoute;
  activeDomain: DomainId | null;
  onNavigate: (route: AppRoute) => void;
  totalScore: number;
  totalPossible: number;
  validatedPartsCount: number;
  validatedPartsTotal: number;
  ctaRoute: AppRoute;
  evaluationLock?: EvaluationLockInfo | null;
  globalEvaluationInProgress?: boolean;
}

function getNavItems(activeDomain: DomainId | null): { route: AppRoute; label: string }[] {
  if (activeDomain === '1') {
    return [
      { route: 'domaine-1', label: 'Domaine 1' },
      { route: '1.1', label: '1.1 Rechercher' },
      { route: '1.2', label: '1.2 Gérer' },
      { route: '1.3', label: '1.3 Traiter' },
      { route: 'entrainement-1', label: 'Entraînement' },
    ];
  }
  if (activeDomain === '2') {
    return [
      { route: 'domaine-2', label: 'Domaine 2' },
      { route: '2.1', label: '2.1 Interagir' },
      { route: '2.2', label: '2.2 Publier' },
      { route: '2.3', label: '2.3 Collaborer' },
      { route: '2.4', label: '2.4 Identité' },
      { route: 'entrainement-2', label: 'Entraînement' },
    ];
  }
  if (activeDomain === '3') {
    return [
      { route: 'domaine-3', label: 'Domaine 3' },
      { route: '3.1', label: '3.1 Textuels' },
      { route: '3.2', label: '3.2 Multimédia' },
      { route: '3.3', label: '3.3 Finalité & Licences' },
      { route: 'entrainement-3', label: 'Entraînement' },
    ];
  }
  if (activeDomain === '4') {
    return [
      { route: 'domaine-4', label: 'Domaine 4' },
      { route: '4.1', label: '4.1 Sécurité' },
      { route: '4.2', label: '4.2 Vie privée' },
      { route: '4.3', label: '4.3 Santé & Écologie' },
      { route: 'entrainement-4', label: 'Entraînement' },
    ];
  }
  if (activeDomain === '5') {
    return [
      { route: 'domaine-5', label: 'Domaine 5' },
      { route: '5.1', label: '5.1 Dépanner' },
      { route: '5.2', label: '5.2 Configurer & Évoluer' },
      { route: 'entrainement-5', label: 'Entraînement' },
    ];
  }
  return [
    { route: 'landing', label: 'Domaines (1–5)' },
    { route: 'domaine-1', label: '1. Information' },
    { route: 'domaine-2', label: '2. Communication' },
    { route: 'domaine-3', label: '3. Création' },
    { route: 'domaine-4', label: '4. Sécurité' },
    { route: 'domaine-5', label: '5. Environnement' },
  ];
}

export function TopNav({
  activeRoute,
  activeDomain,
  onNavigate,
  totalScore,
  totalPossible,
  validatedPartsCount,
  validatedPartsTotal,
  ctaRoute,
  evaluationLock = null,
  globalEvaluationInProgress = false,
}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = getNavItems(activeDomain);

  const handleNav = (route: AppRoute) => {
    if (evaluationLock) return;
    onNavigate(route);
    setMobileOpen(false);
  };

  if (evaluationLock) {
    return (
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm transition-colors">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
            Atelier 6e
          </span>
          <p className="hidden md:block text-xs font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap truncate">
            Mode Évaluation · Domaine {evaluationLock.domainId} · Leçons verrouillées
          </p>
          <span className="text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0">
            {evaluationLock.studentName} · {evaluationLock.studentClass}
          </span>
        </div>
      </header>
    );
  }

  if (globalEvaluationInProgress) {
    return (
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm transition-colors">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
          <a
            href="#landing"
            onClick={(e) => {
              e.preventDefault();
              handleNav('landing');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
          >
            Atelier 6e
          </a>
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 truncate">
            Évaluation en cours · Accès aux cours verrouillé
          </p>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 xl:gap-6 px-4 py-3 sm:px-6">
        {/* Zone 1: Brand wordmark (single text element, returns to 1–5 Landing) */}
        <a
          href="#landing"
          onClick={(e) => {
            e.preventDefault();
            handleNav('landing');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
        >
          Atelier 6e
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded ${
                  isActive
                    ? 'text-blue-700 dark:text-blue-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-blue-600 dark:bg-blue-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(ctaRoute)}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-blue-700 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            <span className="tabular-nums">
              {totalScore}/{totalPossible} pts · {validatedPartsCount}/{validatedPartsTotal} validées
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu de navigation'}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[40px] min-w-[40px] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {activeDomain !== null && (
              <button
                type="button"
                onClick={() => handleNav('landing')}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] cursor-pointer"
              >
                <span>← Tous les domaines (1–5)</span>
              </button>
            )}
            {navItems.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium min-h-[44px] cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-blue-700 dark:text-blue-400">En cours</span>
                  )}
                </button>
              );
            })}
            <div className="mt-2 border-t border-slate-100 dark:border-slate-800 pt-2 text-xs text-slate-500 dark:text-slate-400 px-3 tabular-nums">
              Score : {totalScore}/{totalPossible} · {validatedPartsCount}/{validatedPartsTotal}{' '}
              parties validées
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
