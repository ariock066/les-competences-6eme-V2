import { ClipboardCheck, Clock, KeyRound, Lock, ShieldAlert } from 'lucide-react';
import { getDomainMeta, type DomainId } from '../data/curriculum';
import type { AppRoute } from './TopNav';

interface EvaluationInProgressViewProps {
  activeDomains: DomainId[];
  latestExpiresAt: number | null;
  onNavigate: (route: AppRoute) => void;
}

export function EvaluationInProgressView({
  activeDomains,
  latestExpiresAt,
  onNavigate,
}: EvaluationInProgressViewProps) {
  const domainLabels = activeDomains.map((id) => {
    const meta = getDomainMeta(id);
    return `Domaine ${id} · ${meta.title}`;
  });

  return (
    <div className="mx-auto max-w-2xl py-6 sm:py-10">
      <section
        role="status"
        aria-labelledby="eval-in-progress-heading"
        className="rounded-2xl border border-amber-200 dark:border-amber-900/70 bg-white dark:bg-slate-900 p-6 sm:p-10 space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Accès aux cours temporairement verrouillé
            </p>
            <h1
              id="eval-in-progress-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              Une évaluation est actuellement en cours
            </h1>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Les fiches de cours, les domaines et les exercices d’entraînement sont masqués sur
          l’ensemble du site pendant le déroulement du contrôle en classe. Dès que l’évaluation sera
          terminée par ton professeur, les révisions redeviendront accessibles ici.
        </p>

        {(domainLabels.length > 0 || latestExpiresAt !== null) && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2 text-xs">
            {domainLabels.length > 0 && (
              <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                <ShieldAlert className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400 mt-0.5" />
                <span>
                  <strong className="text-slate-900 dark:text-white">
                    Évaluation active :
                  </strong>{' '}
                  {domainLabels.join(' · ')}
                </span>
              </div>
            )}
            {latestExpiresAt !== null && (
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Fin prévue de la session à{' '}
                  {new Date(latestExpiresAt).toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-slate-100 dark:border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => onNavigate('evaluation')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Accéder à l’évaluation</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('professeur')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer min-h-[44px]"
          >
            <KeyRound className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
            <span>Espace Professeur</span>
          </button>
        </div>
      </section>
    </div>
  );
}
