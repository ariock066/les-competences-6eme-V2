import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { CRCN_DOMAINS, getDomainMeta, type DomainId } from '../data/curriculum';
import {
  clearTeacherEvaluations,
  clearTeacherSubmissions,
  deleteTeacherSubmission,
  fetchTeacherDashboard,
  generateTeacherCode,
  revokeAllActiveTeacherCodes,
  revokeTeacherCode,
  teacherLogin,
  type AccessCodeRecord,
  type BackendMode,
  type StudentSubmissionRecord,
} from '../utils/evaluationService';
import { formatRemainingDuration, isAccessCodeValid } from '../utils/learningEngine';
import type { AppRoute } from './TopNav';

interface TeacherDashboardViewProps {
  teacherToken: string | null;
  backendMode: BackendMode;
  onLoginSuccess: (token: string, mode: BackendMode) => void;
  onLogout: () => void;
  onNavigate: (route: AppRoute) => void;
  onEvaluationStatusChanged?: () => void;
}

export function TeacherDashboardView({
  teacherToken,
  backendMode,
  onLoginSuccess,
  onLogout,
  onNavigate,
  onEvaluationStatusChanged,
}: TeacherDashboardViewProps) {
  // Login state
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Dashboard state
  const [codes, setCodes] = useState<AccessCodeRecord[]>([]);
  const [submissions, setSubmissions] = useState<StudentSubmissionRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<DomainId>('1');
  const [generatingCode, setGeneratingCode] = useState(false);
  const [latestGeneratedCode, setLatestGeneratedCode] = useState<AccessCodeRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Table filters & inspection
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainId>('all');
  const [classFilter, setClassFilter] = useState('all');
  const [inspectedSubmission, setInspectedSubmission] =
    useState<StudentSubmissionRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearResults, setConfirmClearResults] = useState(false);
  const [clearingResults, setClearingResults] = useState(false);
  const [closingEvaluation, setClosingEvaluation] = useState(false);
  const [confirmClearEvaluations, setConfirmClearEvaluations] = useState(false);
  const [clearDriveCsvOnReset, setClearDriveCsvOnReset] = useState(false);
  const [clearingEvaluations, setClearingEvaluations] = useState(false);

  useEffect(() => {
    if (!teacherToken) return;
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, [teacherToken]);

  const fetchDashboard = useCallback(async () => {
    if (!teacherToken) return;
    setLoading(true);
    setDashboardError(null);
    const res = await fetchTeacherDashboard(teacherToken, backendMode);
    if (res.unauthorized) {
      setLoading(false);
      onLogout();
      return;
    }
    if (!res.ok) {
      setDashboardError(res.error || 'Impossible de charger le tableau professeur.');
    } else {
      setCodes(res.codes);
      setSubmissions(res.submissions);
    }
    setLoading(false);
  }, [teacherToken, backendMode, onLogout]);

  useEffect(() => {
    if (teacherToken) {
      void fetchDashboard();
    }
  }, [teacherToken, fetchDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const trimmed = passcode.trim();
    if (!trimmed) {
      setLoginError('Saisis le code d’accès professeur.');
      return;
    }

    setLoggingIn(true);
    const res = await teacherLogin(trimmed);
    setLoggingIn(false);

    if (!res.ok || !res.token) {
      setLoginError(res.error || 'Code professeur incorrect.');
      return;
    }
    setPasscode('');
    onLoginSuccess(res.token, res.mode);
  };

  const handleGenerateCode = async () => {
    if (!teacherToken || generatingCode) return;
    setGeneratingCode(true);
    setDashboardError(null);
    const res = await generateTeacherCode(teacherToken, backendMode, selectedDomain);
    setGeneratingCode(false);

    if (res.unauthorized) {
      onLogout();
      return;
    }
    if (!res.ok || !res.codeRecord) {
      setDashboardError(res.error || 'Impossible de générer le code.');
      return;
    }
    const record = res.codeRecord;
    setNowMs(Date.now());
    setLatestGeneratedCode(record);
    setCodes((prev) => [record, ...prev]);
    onEvaluationStatusChanged?.();
  };

  const handleRevokeCode = async (code: string) => {
    if (!teacherToken) return;
    const res = await revokeTeacherCode(teacherToken, backendMode, code);
    if (res.unauthorized) {
      onLogout();
      return;
    }
    if (!res.ok) {
      setDashboardError(res.error || 'Impossible de désactiver ce code.');
      return;
    }
    setCodes((prev) => prev.map((c) => (c.code === code ? { ...c, revoked: true } : c)));
    if (latestGeneratedCode?.code === code) {
      setLatestGeneratedCode((prev) => (prev ? { ...prev, revoked: true } : null));
    }
    onEvaluationStatusChanged?.();
  };

  const handleCloseActiveEvaluation = async () => {
    if (!teacherToken || closingEvaluation) return;
    setClosingEvaluation(true);
    setDashboardError(null);
    const res = await revokeAllActiveTeacherCodes(teacherToken, backendMode);
    setClosingEvaluation(false);
    if (res.unauthorized) {
      onLogout();
      return;
    }
    if (!res.ok) {
      setDashboardError(res.error || 'Impossible de clôturer l’évaluation.');
      return;
    }
    const now = Date.now();
    setCodes((prev) =>
      prev.map((c) => (isAccessCodeValid(c, now) ? { ...c, revoked: true } : c))
    );
    setLatestGeneratedCode((prev) =>
      prev && isAccessCodeValid(prev, now) ? { ...prev, revoked: true } : prev
    );
    onEvaluationStatusChanged?.();
  };

  const handleClearEvaluations = async () => {
    if (!teacherToken || clearingEvaluations) return;
    setClearingEvaluations(true);
    setDashboardError(null);
    const res = await clearTeacherEvaluations(teacherToken, backendMode, {
      clearDriveCsv: clearDriveCsvOnReset,
    });
    setClearingEvaluations(false);

    if (res.unauthorized) {
      onLogout();
      return;
    }
    if (!res.ok) {
      setDashboardError(res.error || 'Impossible d’effacer les évaluations.');
      return;
    }

    setCodes([]);
    setLatestGeneratedCode(null);
    if (clearDriveCsvOnReset) {
      setSubmissions([]);
      setInspectedSubmission(null);
    }
    setConfirmClearEvaluations(false);
    setClearDriveCsvOnReset(false);
    onEvaluationStatusChanged?.();
  };

  const handleDeleteSubmission = async (id: string) => {
    if (!teacherToken) return;
    const res = await deleteTeacherSubmission(teacherToken, backendMode, id);
    if (res.unauthorized) {
      onLogout();
      return;
    }
    if (!res.ok) {
      setDashboardError(res.error || 'Impossible de supprimer ce résultat.');
      return;
    }
    setSubmissions((prev) => prev.filter((s) => s.id !== id));
    setConfirmDeleteId(null);
    if (inspectedSubmission?.id === id) {
      setInspectedSubmission(null);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Clipboard fallback not needed
    }
  };

  const availableClasses = useMemo(() => {
    const unique = new Set(submissions.map((s) => s.studentClass).filter(Boolean));
    return Array.from(unique).sort((a, b) => a.localeCompare(b, 'fr'));
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((s) => {
      if (domainFilter !== 'all' && s.domainId !== domainFilter) return false;
      if (classFilter !== 'all' && s.studentClass !== classFilter) return false;
      if (q) {
        const haystack =
          `${s.studentLastName} ${s.studentFirstName} ${s.studentClass} ${s.code}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [submissions, domainFilter, classFilter, searchQuery]);

  const statsSummary = useMemo(() => {
    if (filteredSubmissions.length === 0) {
      return { count: 0, averagePercent: 0, passRatePercent: 0 };
    }
    const sum = filteredSubmissions.reduce((acc, s) => acc + s.percentage, 0);
    const passed = filteredSubmissions.filter((s) => s.percentage >= 50).length;
    return {
      count: filteredSubmissions.length,
      averagePercent: Math.round(sum / filteredSubmissions.length),
      passRatePercent: Math.round((passed / filteredSubmissions.length) * 100),
    };
  }, [filteredSubmissions]);

  const handleClearResults = async () => {
    if (!teacherToken || clearingResults) return;
    setClearingResults(true);
    setDashboardError(null);
    const isFiltered = filteredSubmissions.length < submissions.length;
    const idsToDelete = isFiltered ? filteredSubmissions.map((s) => s.id) : undefined;

    const res = await clearTeacherSubmissions(teacherToken, backendMode, idsToDelete);
    setClearingResults(false);

    if (res.unauthorized) {
      onLogout();
      return;
    }
    if (!res.ok) {
      setDashboardError(res.error || 'Impossible d’effacer les résultats.');
      return;
    }
    if (idsToDelete) {
      const deletedSet = new Set(idsToDelete);
      setSubmissions((prev) => prev.filter((s) => !deletedSet.has(s.id)));
      if (inspectedSubmission && deletedSet.has(inspectedSubmission.id)) {
        setInspectedSubmission(null);
      }
    } else {
      setSubmissions([]);
      setInspectedSubmission(null);
    }
    setConfirmClearResults(false);
  };

  const handleExportCsv = () => {
    const headers = [
      'Nom',
      'Prenom',
      'Classe',
      'Domaine',
      'Code',
      'Score (%)',
      'Bonnes reponses',
      'Total questions',
      'Detail competences',
      'Date',
      'Duree (s)',
    ];
    const rows = filteredSubmissions.map((s) => [
      s.studentLastName,
      s.studentFirstName,
      s.studentClass,
      `Domaine ${s.domainId}`,
      s.code,
      `${s.percentage}%`,
      String(s.scoreCorrect),
      String(s.scoreTotal),
      Object.entries(s.byCompetency)
        .map(([comp, stat]) => `${comp}: ${stat.percentage}%`)
        .join(' | '),
      new Date(s.submittedAt).toLocaleString('fr-FR'),
      String(s.durationSeconds),
    ]);
    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
      .join('\n');

    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tableau-resultats-crcn-6e-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // -------------------------------------------------------------------------
  // LOGIN GATE
  // -------------------------------------------------------------------------
  if (!teacherToken) {
    return (
      <div className="mx-auto max-w-lg py-6">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Accès réservé à l’enseignant</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Tableau Professeur
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Saisis ton code professeur pour générer des codes d’accès élèves (validité 1h10) et
              consulter le tableau des résultats en %.
            </p>
          </div>

          {loginError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-3.5 text-sm text-red-900 dark:text-red-100"
            >
              <XCircle className="h-5 w-5 shrink-0 text-red-700 dark:text-red-400 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="teacher-passcode"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Code professeur
              </label>
              <div className="relative">
                <input
                  id="teacher-passcode"
                  type={showPasscode ? 'text' : 'password'}
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Saisis le code professeur"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 pr-11 font-mono text-sm text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none min-h-[44px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  aria-label={showPasscode ? 'Masquer le code' : 'Afficher le code'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 disabled:opacity-60 cursor-pointer min-h-[44px]"
              >
                <KeyRound className="h-4 w-4" />
                <span>{loggingIn ? 'Vérification…' : 'Ouvrir le tableau professeur'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer py-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Retour à l’accueil</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // AUTHENTICATED TEACHER DASHBOARD
  // -------------------------------------------------------------------------
  const activeCodesCount = codes.filter((c) => isAccessCodeValid(c, nowMs)).length;

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Espace Professeur · Gestion des évaluations CRCN 6e
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Codes d’accès (1h10) & Tableau des résultats
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void fetchDashboard()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer min-h-[40px]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer min-h-[40px]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      {backendMode === 'static' && (
        <div
          role="status"
          className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/70 dark:bg-blue-950/40 px-4 py-3 text-xs leading-relaxed text-blue-950 dark:text-blue-100"
        >
          <strong>Mode autonome (hébergement statique type GitHub Pages) :</strong> les codes d’accès
          générés (1h10) sont vérifiables sur tous les ordinateurs des élèves. Les résultats sont
          synchronisés avec ton fichier CSV sur Google Drive (et conservés localement sur ce poste).
        </div>
      )}

      {activeCodesCount > 0 && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-3.5 text-xs text-amber-950 dark:text-amber-100 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <Lock className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400 mt-0.5" />
            <div>
              <p className="font-semibold">
                Évaluation en cours : les cours sont verrouillés sur tout le site
              </p>
              <p className="text-amber-900/90 dark:text-amber-200/90">
                Tant qu’un code d’accès est actif ({activeCodesCount} en cours), les élèves qui se
                connectent voient le message de blocage à la place de la page d’accueil.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={closingEvaluation}
            onClick={() => void handleCloseActiveEvaluation()}
            className="inline-flex items-center justify-center rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {closingEvaluation
              ? 'Déblocage…'
              : 'Clôturer l’évaluation et débloquer les cours'}
          </button>
        </div>
      )}

      {dashboardError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-4 text-sm text-red-900 dark:text-red-100"
        >
          <XCircle className="h-5 w-5 shrink-0 text-red-700 dark:text-red-400 mt-0.5" />
          <span>{dashboardError}</span>
        </div>
      )}

      {/* Section 1: Code Generator (1h10 duration) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              1. Générer un code d’accès élève (durée : 1h10)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Choisis le domaine de l’évaluation (40 questions). Le code généré donne accès à cet
              exercice pendant 1 heure 10 minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              {activeCodesCount} code(s) actif(s)
            </span>
            {codes.length > 0 && (
              <button
                type="button"
                onClick={() => setConfirmClearEvaluations(true)}
                disabled={clearingEvaluations}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 dark:border-red-900/70 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Effacer les évaluations</span>
              </button>
            )}
          </div>
        </div>

        {confirmClearEvaluations && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-4 text-xs text-red-950 dark:text-red-100 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2">
              <p className="font-semibold">
                Effacer l’historique des codes d’évaluation et déverrouiller les cours ?
              </p>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={clearDriveCsvOnReset}
                  onChange={(e) => setClearDriveCsvOnReset(e.target.checked)}
                  className="rounded border-red-300"
                />
                <span>Vider aussi les résultats enregistrés dans le CSV sur Google Drive</span>
              </label>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={clearingEvaluations}
                onClick={() => void handleClearEvaluations()}
                className="rounded-lg bg-red-700 px-3.5 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
              >
                {clearingEvaluations ? 'Suppression…' : 'Confirmer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmClearEvaluations(false);
                  setClearDriveCsvOnReset(false);
                }}
                className="rounded-lg border border-red-300 dark:border-red-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Domain Selector */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          {CRCN_DOMAINS.map((dom) => {
            const domainId = dom.number as DomainId;
            const active = selectedDomain === domainId;
            return (
              <button
                key={domainId}
                type="button"
                onClick={() => setSelectedDomain(domainId)}
                aria-pressed={active}
                className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <p className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                  Domaine {domainId}
                </p>
                <p className="text-xs font-semibold leading-snug mt-0.5">{dom.title}</p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => void handleGenerateCode()}
            disabled={generatingCode}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 dark:bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 disabled:opacity-60 cursor-pointer min-h-[44px]"
          >
            <Plus className="h-4 w-4" />
            <span>
              {generatingCode
                ? 'Génération…'
                : `Générer un code pour le Domaine ${selectedDomain} (1h10)`}
            </span>
          </button>

          {latestGeneratedCode && (
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 px-4 py-3">
              <div>
                <p className="text-xs text-blue-800 dark:text-blue-300">
                  Code généré (Domaine {latestGeneratedCode.domainId})
                </p>
                <p
                  data-testid="generated-teacher-code"
                  className="font-mono text-2xl font-bold tracking-wider text-blue-950 dark:text-white"
                >
                  {latestGeneratedCode.code}
                </p>
              </div>
              <div className="text-xs text-blue-900 dark:text-blue-200 font-mono tabular-nums">
                <p>
                  Reste :{' '}
                  {latestGeneratedCode.revoked
                    ? 'Désactivé'
                    : formatRemainingDuration(latestGeneratedCode.expiresAt - nowMs)}
                </p>
                <p>
                  Expire à{' '}
                  {new Date(latestGeneratedCode.expiresAt).toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyCode(latestGeneratedCode.code)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 dark:border-blue-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-blue-900 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {copiedCode === latestGeneratedCode.code ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Codes History Table */}
        {codes.length > 0 && (
          <div className="overflow-x-auto border-t border-slate-100 dark:border-slate-800 pt-4">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Code</th>
                  <th className="py-2 pr-4 font-semibold">Domaine</th>
                  <th className="py-2 pr-4 font-semibold">Créé à</th>
                  <th className="py-2 pr-4 font-semibold">Temps restant (1h10)</th>
                  <th className="py-2 pr-4 font-semibold">Statut</th>
                  <th className="py-2 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {codes.slice(0, 10).map((c) => {
                  const valid = isAccessCodeValid(c, nowMs);
                  const remaining = c.expiresAt - nowMs;
                  const meta = getDomainMeta(c.domainId);
                  return (
                    <tr key={c.code} className="text-slate-700 dark:text-slate-200">
                      <td className="py-2.5 pr-4 font-mono font-bold text-slate-900 dark:text-white">
                        {c.code}
                      </td>
                      <td className="py-2.5 pr-4">
                        Domaine {c.domainId} · {meta.shortTitle}
                      </td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">
                        {new Date(c.createdAt).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums">
                        {c.revoked ? '—' : formatRemainingDuration(remaining)}
                      </td>
                      <td className="py-2.5 pr-4 font-semibold">
                        {valid ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                            <Clock className="h-3.5 w-3.5" />
                            <span>Actif</span>
                          </span>
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400">
                            {c.revoked ? 'Désactivé' : 'Expiré'}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 text-right">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => void handleCopyCode(c.code)}
                            className="font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                          >
                            {copiedCode === c.code ? 'Copié' : 'Copier'}
                          </button>
                          {valid && (
                            <button
                              type="button"
                              onClick={() => void handleRevokeCode(c.code)}
                              className="font-medium text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                            >
                              Désactiver
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Section 2: Student Results Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              2. Tableau des résultats des élèves
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Suivi des évaluations passées (40 questions par domaine, score exprimé en %).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredSubmissions.length === 0}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed min-h-[40px]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exporter le tableau (CSV)</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmClearResults(true)}
              disabled={filteredSubmissions.length === 0 || clearingResults}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 dark:border-red-900/70 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed min-h-[40px]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Effacer les résultats</span>
            </button>
          </div>
        </div>

        {confirmClearResults && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-4 text-xs text-red-950 dark:text-red-100 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="font-semibold">
              {filteredSubmissions.length < submissions.length
                ? `Effacer définitivement les ${filteredSubmissions.length} résultat(s) affiché(s) par le filtre ?`
                : `Effacer définitivement tous les résultats (${submissions.length} copie(s)) ?`}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={clearingResults}
                onClick={() => void handleClearResults()}
                className="rounded-lg bg-red-700 px-3.5 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
              >
                {clearingResults ? 'Suppression…' : 'Oui, tout effacer'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearResults(false)}
                className="rounded-lg border border-red-300 dark:border-red-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Copies affichées</p>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {statsSummary.count}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Score moyen</p>
            <p className="font-mono text-2xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
              {statsSummary.averagePercent} %
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Copies ≥ 50 %</p>
            <p className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {statsSummary.passRatePercent} %
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              aria-label="Rechercher un élève"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher élève ou code…"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none min-h-[40px]"
            />
          </div>

          <select
            aria-label="Filtrer par domaine"
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value as 'all' | DomainId)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none min-h-[40px]"
          >
            <option value="all">Tous les domaines (1–5)</option>
            {CRCN_DOMAINS.map((d) => (
              <option key={d.number} value={d.number}>
                Domaine {d.number} · {d.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrer par classe"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none min-h-[40px]"
          >
            <option value="all">Toutes les classes</option>
            {availableClasses.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        {filteredSubmissions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Aucun résultat élève enregistré pour ces critères pour le moment.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-semibold">Élève</th>
                  <th className="py-2.5 pr-4 font-semibold">Classe</th>
                  <th className="py-2.5 pr-4 font-semibold">Domaine</th>
                  <th className="py-2.5 pr-4 font-semibold">Code</th>
                  <th className="py-2.5 pr-4 font-semibold">Score (%)</th>
                  <th className="py-2.5 pr-4 font-semibold">Détail compétences</th>
                  <th className="py-2.5 pr-4 font-semibold">Date</th>
                  <th className="py-2.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredSubmissions.map((s) => (
                  <tr key={s.id} className="text-slate-700 dark:text-slate-200 align-top">
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                      <span>
                        {s.studentLastName.toUpperCase()} {s.studentFirstName}
                      </span>
                      {s.source === 'drive' && (
                        <span className="ml-2 inline-block rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                          Drive
                        </span>
                      )}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">{s.studentClass}</td>
                    <td className="py-3 pr-4 whitespace-nowrap">Domaine {s.domainId}</td>
                    <td className="py-3 pr-4 font-mono whitespace-nowrap">{s.code}</td>
                    <td className="py-3 pr-4 font-mono tabular-nums whitespace-nowrap">
                      <span
                        className={`font-bold ${
                          s.percentage >= 70
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : s.percentage >= 50
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {s.percentage} %
                      </span>{' '}
                      <span className="text-slate-500 dark:text-slate-400">
                        ({s.scoreCorrect}/{s.scoreTotal})
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums">
                      {Object.entries(s.byCompetency)
                        .map(([comp, stat]) => `${comp}: ${stat.percentage}%`)
                        .join(' · ')}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums whitespace-nowrap text-slate-500 dark:text-slate-400">
                      {new Date(s.submittedAt).toLocaleString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setInspectedSubmission(s)}
                          className="font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          Voir copie
                        </button>
                        {s.source !== 'drive' &&
                          (confirmDeleteId !== s.id ? (
                            <button
                              type="button"
                              aria-label={`Supprimer le résultat de ${s.studentFirstName} ${s.studentLastName}`}
                              onClick={() => setConfirmDeleteId(s.id)}
                              className="text-slate-400 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleDeleteSubmission(s.id)}
                                className="font-semibold text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                              >
                                Confirmer
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-slate-500 hover:underline cursor-pointer"
                              >
                                Annuler
                              </button>
                            </span>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Detailed Copy Inspection Modal */}
      {inspectedSubmission && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-copy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Copie détaillée · Domaine {inspectedSubmission.domainId} · Code{' '}
                  {inspectedSubmission.code}
                </p>
                <h3
                  id="modal-copy-title"
                  className="font-display text-xl font-bold text-slate-900 dark:text-white"
                >
                  {inspectedSubmission.studentLastName.toUpperCase()}{' '}
                  {inspectedSubmission.studentFirstName} ({inspectedSubmission.studentClass}) —{' '}
                  <span className="font-mono">{inspectedSubmission.percentage} %</span> (
                  {inspectedSubmission.scoreCorrect}/{inspectedSubmission.scoreTotal})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedSubmission(null)}
                aria-label="Fermer la copie"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm text-slate-700 dark:text-slate-200">
              {inspectedSubmission.generalFeedback}
            </p>

            {inspectedSubmission.reviews.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <p className="font-semibold text-slate-900 dark:text-white">
                  Synthèse récupérée depuis le fichier CSV sur Google Drive
                </p>
                <p>
                  Le détail question par question n’est pas enregistré dans le CSV, mais voici le
                  résumé par compétence :{' '}
                  <span className="font-mono">
                    {Object.entries(inspectedSubmission.byCompetency)
                      .map(([comp, stat]) => `${comp}: ${stat.percentage}%`)
                      .join(' · ') || 'Aucun détail disponible'}
                  </span>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {inspectedSubmission.reviews.map((r, idx) => (
                  <div
                    key={r.questionId}
                    className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${
                      r.isCorrect
                        ? 'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20'
                        : 'border-red-200 dark:border-red-900/70 bg-red-50/40 dark:bg-red-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      <span className="text-slate-900 dark:text-white">
                        Q{idx + 1} · Compétence {r.competency}
                      </span>
                      <span
                        className={
                          r.isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }
                      >
                        {r.isCorrect ? 'Juste' : 'Faux'}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{r.prompt}</p>
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Réponse élève :</strong> {r.studentAnswerLabel}
                    </p>
                    {!r.isCorrect && (
                      <p className="text-emerald-800 dark:text-emerald-300">
                        <strong>Attendu :</strong> {r.correctAnswerLabel}
                      </p>
                    )}
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong>Feedback :</strong> {r.feedback}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
