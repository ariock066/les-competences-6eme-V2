import { useState } from 'react';
import { ArrowLeft, Check, Copy, FolderGit2, Globe } from 'lucide-react';
import type { AppRoute } from './TopNav';

interface GithubGuideViewProps {
  onNavigate: (route: AppRoute) => void;
}

const GIT_COMMANDS = `git init
git add .
git commit -m "Mise en ligne Atelier Numerique 6e CRCN"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO/atelier-crcn-6e.git
git push -u origin main`;

export function GithubGuideView({ onNavigate }: GithubGuideViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GIT_COMMANDS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer py-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retour au choix des domaines (1–5)</span>
        </button>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-2">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Hébergement gratuit · GitHub Pages
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Publier ce site gratuitement sur GitHub Pages
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Ce projet fonctionne sans base de données ni serveur payant : la progression est
            sauvegardée directement dans le navigateur de l’élève (
            <code className="font-mono text-xs">localStorage</code>) et un workflow automatique
            prépare le site statique à chaque <code className="font-mono text-xs">git push</code>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white">
            <FolderGit2 className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            <h2 className="font-display text-lg font-bold">1. Envoyer le code sur GitHub</h2>
          </div>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>
              Crée un nouveau dépôt public sur GitHub (par exemple{' '}
              <code className="font-mono text-xs">atelier-crcn-6e</code>).
            </li>
            <li>
              Ouvre un terminal dans le dossier du projet et lance les commandes ci-dessous en
              remplaçant <code className="font-mono text-xs">TON-PSEUDO</code> :
            </li>
          </ol>

          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900 dark:bg-slate-950 p-4 text-slate-100">
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed">
              <code>{GIT_COMMANDS}</code>
            </pre>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700 cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? 'Commandes copiées' : 'Copier les commandes'}</span>
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white">
            <Globe className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            <h2 className="font-display text-lg font-bold">2. Activer GitHub Pages</h2>
          </div>
          <ol className="list-decimal pl-5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              Sur GitHub, ouvre ton dépôt puis clique sur <strong>Settings</strong> (Paramètres).
            </li>
            <li>
              Dans le menu de gauche, clique sur <strong>Pages</strong>.
            </li>
            <li>
              Sous <strong>Build and deployment → Source</strong>, choisis{' '}
              <strong>GitHub Actions</strong>.
            </li>
            <li>
              Le fichier <code className="font-mono text-xs">.github/workflows/pages.yml</code> déjà
              présent dans le projet construit automatiquement le dossier{' '}
              <code className="font-mono text-xs">dist/</code> et met le site en ligne en 1 minute.
            </li>
            <li>
              Partage ensuite le lien{' '}
              <code className="font-mono text-xs">https://ton-pseudo.github.io/atelier-crcn-6e/</code>{' '}
              aux élèves !
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
