import { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Compass,
  Database,
  Eye,
  FileText,
  FolderTree,
  Globe,
  HardDrive,
  Mail,
  MessageSquare,
  Network,
  Presentation,
  Search,
  Share2,
  Users,
  Video,
} from 'lucide-react';
import type { CompetencyId } from '../data/curriculum';

export function Sandbox11() {
  const operators = [
    {
      id: 'quotes',
      badge: '"..."',
      label: 'Expression exacte',
      query: '"château de Chambord" plan',
      effect:
        'Force le moteur à chercher les mots exacts dans cet ordre précis, sans mélanger avec d’autres châteaux.',
    },
    {
      id: 'minus',
      badge: '-mot',
      label: 'Exclure un sens',
      query: 'jaguar habitat naturel -voiture -marque',
      effect:
        'Supprime tous les résultats commerciaux liés à la marque automobile pour ne garder que l’animal étudié en SVT.',
    },
    {
      id: 'site',
      badge: 'site:',
      label: 'Cibler un site fiable',
      query: 'droits de l’enfant site:gouv.fr',
      effect:
        'Limite la recherche aux sites officiels en .gouv.fr (ministères, institutions) pour éviter les blogs douteux.',
    },
  ];

  const [selectedOp, setSelectedOp] = useState(operators[0].id);
  const [sourceChoice, setSourceChoice] = useState<number | null>(null);
  const currentOp = operators.find((o) => o.id === selectedOp) ?? operators[0];

  const results = [
    {
      title: 'Annonce · Promo kit volcans plastique 29,90 € — boutique-jouets.example',
      ok: false,
      msg: 'Piège : la mention « Annonce » indique un lien sponsorisé (publicité payée), pas une fiche documentaire fiable.',
    },
    {
      title: 'MonExposeSuper.blog — « Les volcans expliqués » (sans auteur ni date)',
      ok: false,
      msg: 'Prudence : aucun auteur identifié, aucune date ni source citée. Il faut absolument vérifier ailleurs.',
    },
    {
      title: 'Muséum national d’Histoire naturelle — Dossier volcans (mis à jour 2025, sources citées)',
      ok: true,
      msg: 'Exact ! Institution scientifique reconnue, date récente et sources indiquées : c’est une source fiable à retenir.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Construire une requête précise & repérer la source fiable
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Clique sur un opérateur de recherche pour voir comment il filtre les résultats, puis
          choisis le lien fiable.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {operators.map((op) => (
          <button
            key={op.id}
            type="button"
            onClick={() => setSelectedOp(op.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedOp === op.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <code className="font-mono font-bold">{op.badge}</code>
            <span>{op.label}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-2.5">
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5">
          <Search className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
          <code className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
            {currentOp.query}
          </code>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">{currentOp.effect}</p>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Défi express : quel résultat cliques-tu en priorité pour ton exposé de SVT ?
        </p>
        <div className="space-y-2">
          {results.map((opt, idx) => (
            <button
              key={opt.title}
              type="button"
              onClick={() => setSourceChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                sourceChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.title}
            </button>
          ))}
        </div>
        {sourceChoice !== null && (
          <p
            className={`text-xs font-medium ${
              results[sourceChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {results[sourceChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox12() {
  const habits = [
    {
      id: 'tree',
      label: 'Arborescence claire',
      icon: FolderTree,
      path: 'Documents > College_6e > Histoire > 2026-03_expose-grece_6eB.odt',
      tip: 'Classer du général (College_6e) vers le précis (Matière > fichier) évite de tout entasser sur le Bureau.',
    },
    {
      id: 'backup',
      label: 'Double sauvegarde',
      icon: HardDrive,
      path: '1. Dossier local du PC   +   2. Nuage de l’ENT (ou clé USB)',
      tip: 'Si l’ordinateur tombe en panne ou si la clé USB est oubliée, ta deuxième copie sur l’ENT sauve tout ton exposé.',
    },
    {
      id: 'db',
      label: 'Base documentaire (e-sidoc)',
      icon: Database,
      path: 'Portail CDI e-sidoc : filtre Thème + Auteur + Disponible au CDI',
      tip: 'Contrairement à un dossier en vrac, une base de données range chaque notice par champs précis pour trouver en 2 secondes.',
    },
  ];

  const [selectedHabit, setSelectedHabit] = useState(habits[0].id);
  const [nameChoice, setNameChoice] = useState<number | null>(null);
  const currentHabit = habits.find((h) => h.id === selectedHabit) ?? habits[0];
  const HabitIcon = currentHabit.icon;

  const filenameOptions = [
    {
      label: 'Document1 (2).odt',
      ok: false,
      msg: 'Trop vague : dans deux semaines, impossible de savoir de quelle matière ni de quel devoir il s’agit.',
    },
    {
      label: 'exposé*svt?volcans!!final.odt',
      ok: false,
      msg: 'Risqué : les caractères * et ? sont interdits sur plusieurs systèmes et les accents peuvent poser souci lors d’un envoi.',
    },
    {
      label: '2026-04_svt-volcans_Lina-6eB.odt',
      ok: true,
      msg: 'Parfait ! Date au format AAAA-MM, matière, sujet, prénom/classe sans accents ni caractères interdits : tri facile garanti.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Organiser ses dossiers & nommer un fichier sans piège
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Explore les trois réflexes d’organisation des données puis choisis le meilleur nom de
          fichier.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {habits.map((h) => {
          const Icon = h.icon;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedHabit(h.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
                selectedHabit === h.id
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{h.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-800 dark:text-blue-400">
          <HabitIcon className="h-4 w-4 shrink-0" />
          <code className="font-mono break-all">{currentHabit.path}</code>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">{currentHabit.tip}</p>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Défi express : quel nom de fichier choisis-tu pour rendre ton exposé de SVT ?
        </p>
        <div className="space-y-2">
          {filenameOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setNameChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left font-mono text-xs transition-colors cursor-pointer min-h-[42px] ${
                nameChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {nameChoice !== null && (
          <p
            className={`text-xs font-medium ${
              filenameOptions[nameChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {filenameOptions[nameChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox13() {
  const [rows, setRows] = useState([
    { name: 'Lina', pages: 120 },
    { name: 'Yanis', pages: 85 },
    { name: 'Chloé', pages: 155 },
    { name: 'Noah', pages: 100 },
  ]);
  const [chartChoice, setChartChoice] = useState<number | null>(null);

  const values = rows.map((r) => r.pages);
  const sum = values.reduce((acc, v) => acc + v, 0);
  const avg = Math.round((sum / values.length) * 10) / 10;
  const maxVal = Math.max(...values);

  const handlePageChange = (idx: number, raw: string) => {
    const parsed = Number.parseInt(raw, 10);
    const safe = Number.isNaN(parsed) ? 0 : Math.min(999, Math.max(0, parsed));
    setRows((prev) => prev.map((row, i) => (i === idx ? { ...row, pages: safe } : row)));
  };

  const chartOptions = [
    {
      label: 'Diagramme en barres (colonnes)',
      ok: true,
      msg: 'Bravo ! Les barres comparent d’un coup d’œil le nombre de pages lues par chaque élève.',
    },
    {
      label: 'Courbe temporelle',
      ok: false,
      msg: 'Une courbe sert à montrer l’évolution d’une grandeur au fil du temps (mois par mois), pas à comparer 4 élèves différents.',
    },
    {
      label: 'Nuage de mots',
      ok: false,
      msg: 'Un nuage de mots ne permet pas de lire ni de comparer des valeurs numériques précises.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Tableur en direct (=SOMME, =MOYENNE, =MAX)
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Modifie les nombres de la colonne B pour observer le recalcul automatique des formules,
          puis choisis le bon graphique.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800 font-mono text-xs text-slate-700 dark:text-slate-200">
            <tr>
              <th className="w-10 border-b border-r border-slate-200 dark:border-slate-700 px-3 py-2 text-center">
                #
              </th>
              <th className="border-b border-r border-slate-200 dark:border-slate-700 px-3 py-2">
                A · Élève
              </th>
              <th className="border-b border-slate-200 dark:border-slate-700 px-3 py-2">
                B · Pages lues (nombre)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
            <tr className="bg-slate-50/70 dark:bg-slate-950/60 font-semibold text-slate-700 dark:text-slate-200">
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 text-center font-mono text-xs text-slate-500">
                1
              </td>
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2">Élève</td>
              <td className="px-3 py-2">Pages lues</td>
            </tr>
            {rows.map((row, idx) => (
              <tr key={row.name}>
                <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 text-center font-mono text-xs text-slate-500">
                  {idx + 2}
                </td>
                <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 font-medium text-slate-900 dark:text-white">
                  {row.name}
                </td>
                <td className="px-3 py-1.5">
                  <label className="sr-only" htmlFor={`sandbox13-cell-${idx}`}>
                    Pages lues par {row.name}
                  </label>
                  <input
                    id={`sandbox13-cell-${idx}`}
                    type="number"
                    min={0}
                    max={999}
                    value={row.pages}
                    onChange={(e) => handlePageChange(idx, e.target.value)}
                    className="w-24 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums focus:border-blue-600 focus:outline-none"
                  />
                </td>
              </tr>
            ))}
            <tr className="bg-blue-50/70 dark:bg-blue-950/30">
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 text-center font-mono text-xs text-slate-500">
                6
              </td>
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
                =SOMME(B2:B5)
              </td>
              <td
                data-testid="sandbox13-sum"
                className="px-3 py-2 font-mono font-bold text-blue-900 dark:text-blue-300 tabular-nums"
              >
                {sum}
              </td>
            </tr>
            <tr className="bg-blue-50/40 dark:bg-blue-950/20">
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 text-center font-mono text-xs text-slate-500">
                7
              </td>
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
                =MOYENNE(B2:B5)
              </td>
              <td
                data-testid="sandbox13-avg"
                className="px-3 py-2 font-mono font-bold text-blue-900 dark:text-blue-300 tabular-nums"
              >
                {avg}
              </td>
            </tr>
            <tr className="bg-slate-50 dark:bg-slate-950/60">
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 text-center font-mono text-xs text-slate-500">
                8
              </td>
              <td className="border-r border-slate-200 dark:border-slate-800 px-3 py-2 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                =MAX(B2:B5)
              </td>
              <td
                data-testid="sandbox13-max"
                className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-white tabular-nums"
              >
                {maxVal}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
          <BarChart3 className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
          <span>Défi express : quel graphique représente le mieux ce tableau ?</span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {chartOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setChartChoice(idx)}
              className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer min-h-[42px] ${
                chartChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {chartChoice !== null && (
          <p
            className={`text-xs font-medium ${
              chartOptions[chartChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {chartOptions[chartChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox21() {
  const situations = [
    {
      id: 'prof',
      label: 'Demander un délai au professeur d’histoire',
      tool: 'Messagerie de l’ENT (e-mail)',
      icon: Mail,
      detail:
        'Un e-mail permet d’écrire un message structuré (objet clair, formule de politesse, signature avec nom et classe) que le professeur peut lire quand il est disponible.',
    },
    {
      id: 'binome',
      label: 'Prévenir ton binôme que tu arrives au CDI dans 3 min',
      tool: 'Messagerie instantanée (tchat)',
      icon: MessageSquare,
      detail:
        'Un tchat rapide sert aux échanges courts en temps réel entre camarades déjà connectés.',
    },
    {
      id: 'oral',
      label: 'Répéter un exposé oral à deux depuis la maison',
      tool: 'Visioconférence (micro + partage d’écran)',
      icon: Video,
      detail:
        'La visio permet de s’entendre en direct et de montrer ses diapositives à tour de rôle, en coupant le micro quand on n’a pas la parole.',
    },
  ];

  const [selectedId, setSelectedId] = useState(situations[0].id);
  const [subjectChoice, setSubjectChoice] = useState<number | null>(null);
  const current = situations.find((s) => s.id === selectedId) ?? situations[0];
  const CurrentIcon = current.icon;

  const subjectOptions = [
    {
      label: 'slt c urgen reponds vite !!!',
      ok: false,
      msg: 'Trop familier et imprécis : l’enseignant ne sait pas de quelle classe ni de quel devoir il s’agit.',
    },
    {
      label: '6eB — Demande de précision pour l’exposé sur la Grèce antique',
      ok: true,
      msg: 'Parfait ! L’objet indique tout de suite ta classe et le sujet exact du message.',
    },
    {
      label: 'Question',
      ok: false,
      msg: 'Un mot seul dans l’objet ne suffit pas à résumer le contenu du message.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Choisir le bon canal & rédiger un objet d’e-mail clair
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Clique sur une situation du collège pour voir l’outil adapté, puis choisis le meilleur
          objet de message ENT.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {situations.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedId === s.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-blue-800 dark:text-blue-400">
          <CurrentIcon className="h-4 w-4 shrink-0" />
          <span>Outil recommandé : {current.tool}</span>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">{current.detail}</p>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Défi express : quel objet écris-tu dans un e-mail ENT envoyé à ton professeur ?
        </p>
        <div className="space-y-2">
          {subjectOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setSubjectChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                subjectChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {subjectChoice !== null && (
          <p
            className={`text-xs font-medium ${
              subjectOptions[subjectChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {subjectOptions[subjectChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox22() {
  const [checkSource, setCheckSource] = useState(false);
  const [checkDate, setCheckDate] = useState(false);
  const [checkConsent, setCheckConsent] = useState(false);
  const [relayChoice, setRelayChoice] = useState<number | null>(null);

  const readyCount = [checkSource, checkDate, checkConsent].filter(Boolean).length;

  const checks = [
    {
      label: 'Vérifier qui a écrit l’info (auteur, média fiable ou source officielle)',
      hint: 'Une publication sans auteur sérieux peut être une rumeur ou une infox.',
      active: checkSource,
      toggle: () => setCheckSource((v) => !v),
    },
    {
      label: 'Contrôler la date et recouper avec une deuxième source sérieuse',
      hint: 'Une vieille actualité ou un montage sorti de son contexte trompe souvent les lecteurs.',
      active: checkDate,
      toggle: () => setCheckDate((v) => !v),
    },
    {
      label: 'Vérifier le droit à l’image et la politesse du texte avant de publier',
      hint: 'Aucun nom ou visage de camarade sans accord, et zéro moquerie en commentaire.',
      active: checkConsent,
      toggle: () => setCheckConsent((v) => !v),
    },
  ];

  const relayOptions = [
    {
      label: 'Partager tout de suite la rumeur « Collège fermé demain pour neige » sur le groupe de classe',
      ok: false,
      msg: 'Piège ! Si l’image est fausse ou date de 2021, tu propages une infox et paniques tes camarades.',
    },
    {
      label: 'Vérifier d’abord sur l’ENT officiel du collège avant de relayer quoi que ce soit',
      ok: true,
      msg: 'Exact ! Face à une annonce surprenante, on remonte toujours à la source officielle avant de partager.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Mini-atelier : Vérifier avant de publier ou de relayer
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Active les 3 contrôles essentiels avant de publier un billet sur le blog du collège.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-blue-700 dark:text-blue-400 tabular-nums">
          <Share2 className="h-3.5 w-3.5" />
          {readyCount} / 3 vérifiés
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {checks.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.toggle}
            aria-pressed={item.active}
            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
              item.active
                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                {item.label}
              </span>
              <span
                className={`shrink-0 font-mono text-[11px] font-bold ${
                  item.active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.active ? 'OK' : 'À FAIRE'}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{item.hint}</p>
          </button>
        ))}
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Test rapide : un camarade t’envoie une capture annonçant que le collège ferme demain. Que fais-tu ?
        </p>
        <div className="space-y-2">
          {relayOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setRelayChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                relayChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {relayChoice !== null && (
          <p
            className={`text-xs font-medium ${
              relayOptions[relayChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {relayOptions[relayChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox23() {
  const roles = [
    {
      id: 'lecture',
      label: 'Lecture seule',
      who: 'Toute la classe ou un parent qui consulte la fiche finie',
      canDo: 'Peut lire et télécharger, mais ne peut ni écrire ni effacer le texte.',
    },
    {
      id: 'commentaire',
      label: 'Commentaire / Suggestion',
      who: 'Le professeur qui corrige ou un camarade relecteur',
      canDo: 'Peut proposer une remarque dans la marge sans modifier directement ton travail.',
    },
    {
      id: 'edition',
      label: 'Édition (Modification)',
      who: 'Uniquement les membres de ton groupe de projet',
      canDo: 'Peut écrire, corriger et ajouter des parties dans le même document partagé.',
    },
  ];

  const [selectedRole, setSelectedRole] = useState(roles[0].id);
  const [versionChoice, setVersionChoice] = useState<number | null>(null);
  const current = roles.find((r) => r.id === selectedRole) ?? roles[0];

  const versionOptions = [
    {
      label: 'Ouvrir l’historique des versions pour restaurer la page d’il y a 10 minutes',
      ok: true,
      msg: 'Bravo ! L’éditeur en ligne conserve toutes les versions : on récupère le texte exact en deux clics.',
    },
    {
      label: 'Créer un 8e fichier « expose_final_v8_nouveau.odt » envoyé par e-mail',
      ok: false,
      msg: 'Non : multiplier les copies fait perdre du temps et crée des conflits entre vos deux textes.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Droits de partage & historique des versions
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Compare les trois niveaux d’autorisation d’un document collaboratif puis résous un incident d’équipe.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelectedRole(r.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedRole === r.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>{r.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Pour qui ?</p>
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-400">{current.who}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Ce qu’il permet</p>
          <p className="text-sm text-slate-800 dark:text-slate-200">{current.canDo}</p>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Incident : un coéquipier a supprimé par erreur toute la conclusion du pad partagé. Que fais-tu ?
        </p>
        <div className="space-y-2">
          {versionOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setVersionChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                versionChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {versionChoice !== null && (
          <p
            className={`text-xs font-medium ${
              versionOptions[versionChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {versionOptions[versionChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox24() {
  const contexts = [
    {
      id: 'ent',
      label: 'Espace scolaire (ENT / devoir officiel)',
      identity: 'Prénom + Nom réels de l’élève',
      why: 'Le professeur et la vie scolaire doivent t’identifier avec exactitude dans cet espace protégé.',
    },
    {
      id: 'jeu',
      label: 'Jeu en ligne ou forum public de passionnés',
      identity: 'Pseudonyme neutre + avatar illustré (sans nom ni âge)',
      why: 'Un pseudo protège ta vie privée tout en te permettant de participer respectueusement.',
    },
    {
      id: 'club',
      label: 'Journal ou projet citoyen public du collège',
      identity: 'Prénom seul ou pseudo de rédacteur validé par les parents et le collège',
      why: 'On valorise son travail positif (e-réputation) sans divulguer son adresse ou son nom complet au grand public.',
    },
  ];

  const [selectedCtx, setSelectedCtx] = useState(contexts[0].id);
  const [traceChoice, setTraceChoice] = useState<number | null>(null);
  const current = contexts.find((c) => c.id === selectedCtx) ?? contexts[0];

  const traceOptions = [
    {
      label: 'Une photo où un ami t’a identifié avec ton prénom sans te demander',
      ok: true,
      msg: 'Exact ! C’est une trace subie (laissée par quelqu’un d’autre) : tu as le droit de demander qu’il la retire.',
    },
    {
      label: 'Un commentaire de félicitations que tu as toi-même publié sur le blog du CDI',
      ok: false,
      msg: 'Cela est une trace volontaire : c’est toi qui as choisi de publier ce message.',
    },
    {
      label: 'Les cookies publicitaires enregistrés discrètement par un site de jeu',
      ok: false,
      msg: 'C’est une trace involontaire (technique), créée automatiquement pendant ta navigation.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Adapter son identité numérique & repérer ses traces
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Choisis un contexte en ligne pour afficher la bonne identité à utiliser, puis repère une trace subie.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {contexts.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedCtx(c.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedCtx === c.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Identité adaptée</p>
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-400">
            {current.identity}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Raison</p>
          <p className="text-sm text-slate-800 dark:text-slate-200">{current.why}</p>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Défi express : laquelle de ces traces numériques est une « trace subie » ?
        </p>
        <div className="space-y-2">
          {traceOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setTraceChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                traceChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {traceChoice !== null && (
          <p
            className={`text-xs font-medium ${
              traceOptions[traceChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {traceOptions[traceChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox31() {
  const [structured, setStructured] = useState(false);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const tools = [
    {
      id: 'diapo',
      label: 'Diaporama',
      icon: Presentation,
      isCorrect: true,
      feedback:
        'Exact ! Un diaporama permet d’afficher de grands mots-clés et des schémas visibles du fond de la classe pendant ton oral.',
    },
    {
      id: 'texte',
      label: 'Traitement de texte',
      icon: FileText,
      isCorrect: false,
      feedback:
        'Presque : le traitement de texte sert à rendre un dossier écrit complet. Pour parler devant la classe, un diaporama est plus lisible.',
    },
    {
      id: 'carte',
      label: 'Carte mentale',
      icon: Network,
      isCorrect: false,
      feedback:
        'La carte mentale est parfaite au brouillon pour classer tes idées, mais un diaporama est plus adapté pour projeter étape par étape.',
    },
    {
      id: 'web',
      label: 'Blog / Page web',
      icon: Globe,
      isCorrect: false,
      feedback:
        'Une page web sert plutôt à publier un article lisible à la maison sur l’ENT ou le site du collège.',
    },
  ];

  const activeTool = tools.find((t) => t.id === selectedTool);

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Mini-atelier : Compare un brouillon et un exposé structuré
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Bascule l’affichage pour voir comment les styles de titres et les listes changent tout.
          </p>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1 self-start">
          <button
            type="button"
            onClick={() => setStructured(false)}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              !structured
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Version brouillon
          </button>
          <button
            type="button"
            onClick={() => setStructured(true)}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              structured
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Version structurée
          </button>
        </div>
      </div>

      {/* Live Document Preview */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5">
        {!structured ? (
          <div className="space-y-2 text-sm text-slate-800 dark:text-slate-200">
            <p className="text-center font-bold uppercase tracking-widest text-pink-600 dark:text-pink-400 underline">
              LA ROME ANTIQUE EXPOSE HISTOIRE 6E
            </p>
            <p className="leading-snug text-emerald-700 dark:text-emerald-400">
              La ville de Rome a été fondée selon la légende en 753 avant J.-C. par Romulus. Au
              début c’est une royauté puis une république et ensuite un empire. Les Romains ont
              construit des aqueducs pour amener l’eau dans les villes et des thermes pour se laver
              et des amphithéâtres comme le Colisée pour les spectacles.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              Constats : trop de couleurs, majuscules fatigantes, aucun sous-titre ni liste pour
              repérer les inventions romaines.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-slate-800 dark:text-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                La Rome antique — Exposé d’histoire
              </h4>
              <span className="font-mono text-xs text-blue-700 dark:text-blue-400">
                Style : Titre principal
              </span>
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-blue-800 dark:text-blue-300">
                1. De la fondation à l’Empire{' '}
                <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                  (Titre 1)
                </span>
              </p>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Selon la légende, Rome est fondée en{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  753 av. J.-C.
                </strong>{' '}
                par Romulus. La cité devient successivement une royauté, une république puis un
                vaste empire.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-blue-800 dark:text-blue-300">
                2. Trois grandes constructions romaines{' '}
                <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                  (Titre 1)
                </span>
              </p>
              <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700 dark:text-slate-300">
                <li>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    Les aqueducs :
                  </strong>{' '}
                  acheminent l’eau potable vers les villes.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    Les thermes :
                  </strong>{' '}
                  bains publics ouverts aux habitants.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    Le Colisée :
                  </strong>{' '}
                  grand amphithéâtre dédié aux spectacles.
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Quick tool picker */}
      <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Défi express : tu dois présenter cet exposé à l’oral devant la classe pendant 4 minutes.
          Quel outil choisis-tu ?
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            const isSelected = selectedTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedTool(tool.id)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                  isSelected
                    ? tool.isCorrect
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                      : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>
        {activeTool && (
          <div
            className={`flex items-start gap-2.5 rounded-lg border p-3 text-sm ${
              activeTool.isCorrect
                ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200'
            }`}
          >
            {activeTool.isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
            )}
            <p>{activeTool.feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Sandbox32() {
  const [sharp, setSharp] = useState(true);
  const [showCaption, setShowCaption] = useState(true);
  const [altChoice, setAltChoice] = useState<number | null>(null);

  const altOptions = [
    {
      label: 'image_svt_final_v2.png',
      ok: false,
      msg: 'Non : un nom de fichier n’explique pas ce que montre l’image à une personne malvoyante.',
    },
    {
      label: 'Schéma d’une feuille verte montrant l’entrée de lumière et la fabrication de sève',
      ok: true,
      msg: 'Bravo ! C’est court, précis et utile pour comprendre la notion même sans voir l’image.',
    },
    {
      label: 'Image très jolie prise en cours de SVT',
      ok: false,
      msg: 'Trop vague : le lecteur d’écran ne sait pas ce qui est dessiné sur le schéma.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Inspecteur qualité & accessibilité d’un média
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Teste l’effet de la résolution et de la légende sur ce schéma de SVT, puis choisis le bon
          texte alternatif.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Visual SVG Leaf Diagram Card */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
          <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-white p-4">
            <svg
              viewBox="0 0 320 180"
              role="img"
              aria-label="Schéma pédagogique d’une feuille captant la lumière du soleil"
              className={`h-40 w-full transition-all ${sharp ? '' : 'blur-[3px] scale-105'}`}
            >
              <rect width="320" height="180" fill="#F8FAFC" rx="8" />
              <circle cx="54" cy="44" r="22" fill="#FBBF24" />
              <path d="M84 52 L118 70" stroke="#D97706" strokeWidth="3" strokeDasharray="4 4" />
              <path
                d="M120 120 C125 65, 200 45, 260 80 C245 130, 175 150, 120 120 Z"
                fill="#10B981"
                stroke="#047857"
                strokeWidth="3"
              />
              <path d="M120 120 Q185 102 252 82" stroke="#ECFDF5" strokeWidth="2.5" fill="none" />
              <text x="18" y="84" fill="#92400E" fontSize="11" fontWeight="600">
                Lumière
              </text>
              <text x="155" y="158" fill="#065F46" fontSize="11" fontWeight="600">
                Feuille (photosynthèse)
              </text>
            </svg>
          </div>

          {showCaption ? (
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="font-semibold text-slate-800 dark:text-slate-100">Légende :</strong>{' '}
              La feuille capte la lumière pour produire sa matière organique.{' '}
              <span className="text-slate-500 dark:text-slate-400">
                Crédit : Atelier SVT 6e (CC BY)
              </span>
            </p>
          ) : (
            <p className="text-xs text-amber-800 dark:text-amber-300">
              Sans légende ni crédit, le lecteur ne sait ni ce que représente le schéma ni d’où il
              vient.
            </p>
          )}
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              1. Qualité du fichier
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSharp(true)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer min-h-[40px] ${
                  sharp
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                Image nette (haute résolution)
              </button>
              <button
                type="button"
                onClick={() => setSharp(false)}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer min-h-[40px] ${
                  !sharp
                    ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                Vignette étirée (floue)
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              2. Légende et crédit
            </p>
            <button
              type="button"
              onClick={() => setShowCaption((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer min-h-[40px]"
            >
              <Eye className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <span>
                {showCaption ? 'Masquer la légende et le crédit' : 'Afficher la légende et le crédit'}
              </span>
            </button>
          </div>

          <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              3. Quel texte alternatif (« alt ») aides-tu le lecteur d’écran à lire ?
            </p>
            <div className="space-y-1.5">
              {altOptions.map((opt, idx) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setAltChoice(idx)}
                  className={`block w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer min-h-[40px] ${
                    altChoice === idx
                      ? opt.ok
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                        : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {altChoice !== null && (
              <p
                className={`text-xs font-medium ${
                  altOptions[altChoice].ok
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {altOptions[altChoice].msg}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Sandbox33() {
  const scenarios = [
    {
      id: 'rendu',
      label: 'Rendre un exposé fini au professeur',
      bestFormat: '.pdf',
      bestLicence: 'Droit d’auteur scolaire (ou CC BY pour partager)',
      why: 'Le PDF fige les titres, les polices et les images sur tous les ordinateurs et imprimantes.',
    },
    {
      id: 'binome',
      label: 'Écrire un diaporama à deux ce soir',
      bestFormat: '.odp ou .pptx (modifiable)',
      bestLicence: 'Travail en cours (privé entre coéquipiers)',
      why: 'Un format modifiable permet à ton camarade d’ajouter ses diapositives et corriger le texte.',
    },
    {
      id: 'blog',
      label: 'Publier une photo du club photo sur le site du collège',
      bestFormat: '.jpg ou .png (légère pour le web)',
      bestLicence: 'CC BY-NC (citer l’élève, pas d’usage commercial)',
      why: 'Une image optimisée charge vite en ligne et la licence CC BY-NC explique clairement les droits de réutilisation.',
    },
  ];

  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const current = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  return (
    <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Choisir le bon format et la bonne licence
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Sélectionne une situation de classe pour voir le format de fichier et la licence
          recommandés.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedId === s.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Format conseillé</p>
          <p className="font-mono text-base font-semibold text-blue-800 dark:text-blue-400">
            {current.bestFormat}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Statut / Licence adaptée
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {current.bestLicence}
          </p>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300 sm:col-span-2 border-t border-slate-200 dark:border-slate-800 pt-3">
          <strong className="font-semibold text-slate-900 dark:text-white">Pourquoi ?</strong>{' '}
          {current.why}
        </p>
      </div>
    </div>
  );
}

export function Sandbox41() {
  const [selectedPw, setSelectedPw] = useState<'weak' | 'medium' | 'strong'>('weak');
  const [phishingChoice, setPhishingChoice] = useState<number | null>(null);

  const passwords = {
    weak: {
      value: 'Lucas2014',
      label: 'Faible (piraté en < 1 seconde)',
      detail: 'Contient ton prénom et ton année de naissance : les programmes pirates testent cela en premier.',
      color: 'text-red-700 dark:text-red-400',
      bar: 'w-1/4 bg-red-600',
    },
    medium: {
      value: 'MonChatGris',
      label: 'Moyen (trop court et sans symbole)',
      detail: 'Pas d’informations personnelles, mais il manque des chiffres, des symboles et au moins 12 caractères.',
      color: 'text-amber-700 dark:text-amber-400',
      bar: 'w-2/4 bg-amber-500',
    },
    strong: {
      value: 'M0nChat!Dort#2H',
      label: 'Robuste (≥ 12 caractères variés + unique)',
      detail: 'Parfait ! Phrase facile à mémoriser pour toi, avec majuscules, minuscules, chiffres et symboles.',
      color: 'text-emerald-700 dark:text-emerald-400',
      bar: 'w-full bg-emerald-600',
    },
  };

  const phishingChecks = [
    {
      label: 'Cliquer sur le lien pour vérifier si ton compte va fermer',
      ok: false,
      msg: 'Piège ! Le faux lien « ent-secours-6e.xyz » mène vers une page pirate destinée à voler ton mot de passe.',
    },
    {
      label: 'Ne pas cliquer, prévenir un adulte et ouvrir toi-même le site officiel du collège',
      ok: true,
      msg: 'Exact ! Face à un message urgent ou suspect, on ne clique jamais sur le lien et on vérifie directement sur le site officiel.',
    },
    {
      label: 'Répondre au message avec ton mot de passe actuel pour prouver ton identité',
      ok: false,
      msg: 'Jamais ! Un service officiel ne te demandera jamais ton mot de passe par e-mail ou par SMS.',
    },
  ];

  const currentPw = passwords[selectedPw];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Testeur de mot de passe & détecteur de phishing
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Compare trois mots de passe pour ton ENT puis choisis le bon réflexe face à un e-mail piège.
        </p>
      </div>

      {/* Password Evaluator */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'weak', label: 'Exemple 1 : Prénom + année' },
              { id: 'medium', label: 'Exemple 2 : Mots simples' },
              { id: 'strong', label: 'Exemple 3 : Phrase de passe' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPw(item.id)}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer min-h-[40px] ${
                selectedPw === item.id
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <code className="font-mono text-base font-bold text-slate-900 dark:text-white">
              {currentPw.value}
            </code>
            <span className={`text-xs font-semibold ${currentPw.color}`}>{currentPw.label}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className={`h-full rounded-full transition-all ${currentPw.bar}`} />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">{currentPw.detail}</p>
        </div>
      </div>

      {/* Phishing Inspector */}
      <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/50 dark:bg-amber-950/30 p-4 text-xs space-y-1">
          <p className="font-mono text-slate-700 dark:text-slate-300">
            De : <strong className="text-slate-900 dark:text-white">support@ent-secours-6e.xyz</strong>
          </p>
          <p className="font-semibold text-slate-900 dark:text-white">
            Objet : URGENT ! Votre compte ENT sera effacé dans 1 heure
          </p>
          <p className="text-slate-700 dark:text-slate-300">
            « Cliquez vite sur http://ent-secours-6e.xyz/login pour retaper votre mot de passe. »
          </p>
        </div>

        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Quelle réaction adoptes-tu ?
        </p>
        <div className="space-y-2">
          {phishingChecks.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setPhishingChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                phishingChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {phishingChoice !== null && (
          <p
            className={`text-xs font-medium ${
              phishingChecks[phishingChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {phishingChecks[phishingChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox42() {
  const [privateProfile, setPrivateProfile] = useState(false);
  const [disableGps, setDisableGps] = useState(false);
  const [rejectAdCookies, setRejectAdCookies] = useState(false);
  const [askConsent, setAskConsent] = useState(false);

  const safeCount = [privateProfile, disableGps, rejectAdCookies, askConsent].filter(Boolean).length;

  const toggles = [
    {
      label: 'Passer le profil de jeu / réseau en mode « Privé »',
      hint: 'Seuls les amis validés voient ton pseudo et tes publications.',
      active: privateProfile,
      toggle: () => setPrivateProfile((v) => !v),
    },
    {
      label: 'Couper la géolocalisation automatique sur les photos et jeux',
      hint: 'Empêche des inconnus de repérer la position de ton collège ou de ta maison.',
      active: disableGps,
      toggle: () => setDisableGps((v) => !v),
    },
    {
      label: 'Cliquer sur « Continuer sans accepter » pour les cookies publicitaires',
      hint: 'Limite le pistage publicitaire d’un site à l’autre.',
      active: rejectAdCookies,
      toggle: () => setRejectAdCookies((v) => !v),
    },
    {
      label: 'Demander l’accord des camarades (et parents) avant de publier une photo',
      hint: 'Respecte le droit à l’image et la vie privée des autres.',
      active: askConsent,
      toggle: () => setAskConsent((v) => !v),
    },
  ];

  return (
    <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Mini-atelier : Réglages de confidentialité d’un collégien
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Active les 4 réglages protecteurs pour sécuriser ce profil et respecter la vie privée de chacun.
          </p>
        </div>
        <span
          className={`font-mono text-xs font-bold tabular-nums ${
            safeCount === 4
              ? 'text-emerald-700 dark:text-emerald-400'
              : 'text-blue-700 dark:text-blue-400'
          }`}
        >
          {safeCount} / 4 réglages activés
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {toggles.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.toggle}
            aria-pressed={item.active}
            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
              item.active
                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                {item.label}
              </span>
              <span
                className={`shrink-0 font-mono text-[11px] font-bold ${
                  item.active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.active ? 'ACTIF' : 'INACTIF'}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{item.hint}</p>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-xs text-slate-700 dark:text-slate-300">
        {safeCount === 4 ? (
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            Bravo ! Ce profil est protégé : vie privée maîtrisée, traces limitées et droit à l’image des camarades respecté.
          </span>
        ) : (
          <span>
            Il reste {4 - safeCount} réglage(s) à activer pour passer de « profil exposé » à « profil bien protégé ».
          </span>
        )}
      </div>
    </div>
  );
}

export function Sandbox43() {
  const situations = [
    {
      id: 'sommeil',
      label: '21 h 30 avant une journée de cours',
      bestAction: 'Couper les écrans 1 h avant le coucher et charger le téléphone hors de la chambre',
      benefit: 'Santé & sommeil : évite la lumière bleue et les notifications qui empêchent de bien dormir.',
    },
    {
      id: 'inclusion',
      label: 'Relire un long texte difficile en histoire',
      bestAction: 'Activer le zoom 125 %, l’espacement des lignes ou la synthèse vocale',
      benefit: 'Accessibilité & bien-être : soulage la fatigue des yeux et aide les élèves dyslexiques ou malvoyants.',
    },
    {
      id: 'planete',
      label: 'Écouter de la musique en révisant chez soi',
      bestAction: 'Utiliser le Wi-Fi et lancer l’audio seul au lieu d’une vidéo 4K en 5G',
      benefit: 'Écologie numérique : réduit fortement la consommation d’énergie sur le réseau et dans les data centers.',
    },
  ];

  const [selectedId, setSelectedId] = useState(situations[0].id);
  const current = situations.find((s) => s.id === selectedId) ?? situations[0];

  return (
    <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Réflexes santé, accessibilité et sobriété numérique
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Choisis une situation du quotidien pour découvrir le geste le plus sain et écologique.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {situations.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedId === s.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Meilleur réflexe recommandé
          </p>
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-400">
            {current.bestAction}
          </p>
        </div>
        <p className="border-t border-slate-200 dark:border-slate-800 pt-3 text-sm text-slate-700 dark:text-slate-300">
          <strong className="font-semibold text-slate-900 dark:text-white">Bénéfice :</strong>{' '}
          {current.benefit}
        </p>
      </div>
    </div>
  );
}

export function Sandbox51() {
  const symptoms = [
    {
      id: 'wifi',
      label: '« Aucun accès Internet » au collège',
      firstCheck: 'Vérifier que le mode Avion est désactivé et que le Wi-Fi est bien connecté au réseau de la salle.',
      secondStep: 'Si le Wi-Fi est coupé partout ou demande un identifiant absent, prévenir le professeur ou l’assistant informatique.',
    },
    {
      id: 'freeze',
      label: 'Un logiciel figé qui ne répond plus',
      firstCheck: 'Attendre quelques secondes, puis ouvrir le Gestionnaire des tâches (Ctrl + Maj + Échap) pour fermer uniquement l’application bloquée.',
      secondStep: 'Si tout le système reste bloqué, redémarrer proprement le poste et prévenir un adulte si le souci revient.',
    },
    {
      id: 'usb',
      label: 'Clé USB ou son absent en exposé',
      firstCheck: 'Vérifier le branchement physique (port USB, câble casque/enceinte) puis sélectionner la bonne sortie audio ou lecteur.',
      secondStep: 'Tester un autre port USB ou vérifier que le fichier n’est pas resté dans la Corbeille ou les Téléchargements.',
    },
  ];

  const [selectedId, setSelectedId] = useState(symptoms[0].id);
  const [diagChoice, setDiagChoice] = useState<number | null>(null);
  const current = symptoms.find((s) => s.id === selectedId) ?? symptoms[0];

  const diagOptions = [
    {
      label: 'Débrancher brutalement la prise électrique de l’unité centrale dès qu’une fenêtre bloque',
      ok: false,
      msg: 'Mauvais réflexe : couper l’alimentation brutalement risque d’endommager le disque et de perdre les fichiers non enregistrés.',
    },
    {
      label: 'Observer le message d’erreur, vérifier les branchements simples puis fermer l’application bloquée',
      ok: true,
      msg: 'Exact ! On commence toujours par observer la cause simple (branchement, volume, Wi-Fi) avant d’agir ou de demander de l’aide.',
    },
    {
      label: 'Télécharger un logiciel « miracle de réparation » trouvé au hasard sur une publicité',
      ok: false,
      msg: 'Piège ! Les faux utilitaires gratuits de réparation contiennent souvent des logiciels publicitaires ou virus.',
    },
  ];

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Mini-atelier : Simulateur de dépannage étape par étape
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Choisis une panne fréquente au collège pour afficher le bon diagnostic, puis valide la méthode sûre.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {symptoms.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
              selectedId === s.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Étape 1 · Vérification immédiate
          </p>
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-400">
            {current.firstCheck}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Étape 2 · Si le problème persiste
          </p>
          <p className="text-sm text-slate-800 dark:text-slate-200">{current.secondStep}</p>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-4">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Défi express : quel est le bon réflexe général face à une panne informatique ?
        </p>
        <div className="space-y-2">
          {diagOptions.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setDiagChoice(idx)}
              className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer min-h-[42px] ${
                diagChoice === idx
                  ? opt.ok
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold'
                    : 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {diagChoice !== null && (
          <p
            className={`text-xs font-medium ${
              diagOptions[diagChoice].ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-800 dark:text-amber-300'
            }`}
          >
            {diagOptions[diagChoice].msg}
          </p>
        )}
      </div>
    </div>
  );
}

export function Sandbox52() {
  const [officialSource, setOfficialSource] = useState(false);
  const [azertyLayout, setAzertyLayout] = useState(false);
  const [openFormat, setOpenFormat] = useState(false);
  const [organizedFolders, setOrganizedFolders] = useState(false);

  const readyCount = [officialSource, azertyLayout, openFormat, organizedFolders].filter(
    Boolean
  ).length;

  const choices = [
    {
      label: 'Télécharger LibreOffice uniquement depuis son site officiel ou le magasin intégré',
      hint: 'Évite les sites publicitaires qui ajoutent des logiciels indésirables lors de l’installation.',
      active: officialSource,
      toggle: () => setOfficialSource((v) => !v),
    },
    {
      label: 'Régler le clavier du système sur « Français (AZERTY) » dans les Paramètres',
      hint: 'Permet de taper les accents et la ponctuation française sans confusion (plus de A à la place de Q).',
      active: azertyLayout,
      toggle: () => setAzertyLayout((v) => !v),
    },
    {
      label: 'Enregistrer les devoirs dans un format ouvert et standard (.odt, .pdf)',
      hint: 'Garantit que tes camarades et professeurs pourront ouvrir ton fichier sur n’importe quel ordinateur.',
      active: openFormat,
      toggle: () => setOpenFormat((v) => !v),
    },
    {
      label: 'Classer les fichiers dans des dossiers par matière (6e > Histoire, SVT, Techno)',
      hint: 'Un espace numérique bien rangé fait gagner du temps et évite de perdre des documents.',
      active: organizedFolders,
      toggle: () => setOrganizedFolders((v) => !v),
    },
  ];

  return (
    <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Mini-atelier : Configurer un ordinateur prêt pour le collège
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Active les 4 bonnes pratiques d’installation, de réglage et d’organisation pour adapter ton poste.
          </p>
        </div>
        <span
          className={`font-mono text-xs font-bold tabular-nums ${
            readyCount === 4
              ? 'text-emerald-700 dark:text-emerald-400'
              : 'text-blue-700 dark:text-blue-400'
          }`}
        >
          {readyCount} / 4 réglages prêts
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {choices.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.toggle}
            aria-pressed={item.active}
            className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
              item.active
                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                {item.label}
              </span>
              <span
                className={`shrink-0 font-mono text-[11px] font-bold ${
                  item.active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.active ? 'PRÊT' : 'À RÉGLER'}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{item.hint}</p>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-xs text-slate-700 dark:text-slate-300">
        {readyCount === 4 ? (
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            Bravo ! Ton environnement numérique est sûr, confortable, compatible et organisé pour travailler sereinement toute l’année.
          </span>
        ) : (
          <span>
            Il reste {4 - readyCount} réglage(s) à activer pour obtenir un poste de travail parfaitement adapté au collège.
          </span>
        )}
      </div>
    </div>
  );
}

export function CompetencySandbox({ id }: { id: CompetencyId }) {
  if (id === '1.1') return <Sandbox11 />;
  if (id === '1.2') return <Sandbox12 />;
  if (id === '1.3') return <Sandbox13 />;
  if (id === '2.1') return <Sandbox21 />;
  if (id === '2.2') return <Sandbox22 />;
  if (id === '2.3') return <Sandbox23 />;
  if (id === '2.4') return <Sandbox24 />;
  if (id === '3.1') return <Sandbox31 />;
  if (id === '3.2') return <Sandbox32 />;
  if (id === '3.3') return <Sandbox33 />;
  if (id === '4.1') return <Sandbox41 />;
  if (id === '4.2') return <Sandbox42 />;
  if (id === '4.3') return <Sandbox43 />;
  if (id === '5.1') return <Sandbox51 />;
  return <Sandbox52 />;
}
