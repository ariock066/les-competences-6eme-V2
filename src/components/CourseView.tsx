import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lightbulb,
  ListOrdered,
} from 'lucide-react';
import {
  COMPETENCIES,
  COURSE_CONTENT,
  getCompetenciesByDomain,
  getDomainIdForCompetency,
  type CompetencyId,
  type CourseExampleDiagram,
  type CourseLessonSection,
} from '../data/curriculum';
import { PART_VALIDATION_THRESHOLD, QUESTIONS_PER_PART } from '../utils/learningEngine';
import { CompetencySandbox } from './InteractiveSandboxes';
import type { AppRoute } from './TopNav';

interface CourseViewProps {
  competencyId: CompetencyId;
  isCompleted: boolean;
  partBestScore: number;
  onToggleComplete: (id: CompetencyId) => void;
  onNavigate: (route: AppRoute) => void;
}

type ReadingMode = 'full' | 'step';

function LessonSectionCard({ section }: { section: CourseLessonSection }) {
  return (
    <article
      id={`section-${section.id}`}
      className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5"
    >
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
        {section.title}
      </h2>

      <div className="space-y-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        {section.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 space-y-2.5">
        <p className="text-xs font-semibold text-slate-900 dark:text-white">
          Règles pratiques à appliquer :
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {section.keyPoints.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      </div>

      {section.table && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {section.table.caption}
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100">
                <tr>
                  {section.table.headers.map((header) => (
                    <th
                      key={header}
                      className="px-4 py-3 border-b border-slate-200 dark:border-slate-700"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                {section.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, cellIdx) => (
                      <td
                        key={`${row[0]}-${cellIdx}`}
                        className={`px-4 py-3 align-top ${
                          cellIdx === 0 ? 'font-semibold text-slate-900 dark:text-white' : ''
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-blue-800 dark:text-blue-400">
            Exemple concret au collège :
          </span>{' '}
          {section.collegeExample}
        </p>

        {section.exampleImage && <ExampleFigure image={section.exampleImage} />}
        {section.exampleDiagram && <ExampleDiagramFigure diagram={section.exampleDiagram} />}
      </div>
    </article>
  );
}

function ExampleFigure({
  image,
}: {
  image: NonNullable<CourseLessonSection['exampleImage']>;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image.src]);

  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
      <div className="relative aspect-[4/3] max-h-80 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        {!failed ? (
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-slate-500 dark:text-slate-400">
            <BookOpen className="h-8 w-8 text-blue-700 dark:text-blue-400" />
            <p className="text-xs font-medium max-w-sm">{image.alt}</p>
          </div>
        )}
      </div>
      <figcaption className="border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300">
        {image.caption}
      </figcaption>
    </figure>
  );
}

function ExampleDiagramFigure({ diagram }: { diagram: CourseExampleDiagram }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5">
        {diagram.kind === '1.1-operateurs-recherche' && (
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label={diagram.alt}
            className="h-auto w-full"
          >
            <rect width="640" height="240" rx="12" fill="#F8FAFC" />
            <rect x="20" y="24" width="184" height="192" rx="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <text x="112" y="54" textAnchor="middle" fill="#1E3A8A" fontSize="15" fontWeight="700">
              &quot;...&quot;
            </text>
            <text x="112" y="78" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="600">
              Expression exacte
            </text>
            <rect x="34" y="96" width="156" height="32" rx="6" fill="#FFFFFF" stroke="#BFDBFE" />
            <text x="112" y="116" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">
              &quot;château de Chambord&quot;
            </text>
            <text x="112" y="158" textAnchor="middle" fill="#334155" fontSize="11">
              Cherche ces mots collés
            </text>
            <text x="112" y="176" textAnchor="middle" fill="#334155" fontSize="11">
              dans le même ordre
            </text>

            <rect x="228" y="24" width="184" height="192" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <text x="320" y="54" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="700">
              -mot
            </text>
            <text x="320" y="78" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="600">
              Exclure un terme
            </text>
            <rect x="242" y="96" width="156" height="32" rx="6" fill="#FFFFFF" stroke="#FDE68A" />
            <text x="320" y="116" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">
              jaguar -voiture
            </text>
            <text x="320" y="158" textAnchor="middle" fill="#334155" fontSize="11">
              Écarte les résultats liés
            </text>
            <text x="320" y="176" textAnchor="middle" fill="#334155" fontSize="11">
              à l’automobile
            </text>

            <rect x="436" y="24" width="184" height="192" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
            <text x="528" y="54" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="700">
              site:
            </text>
            <text x="528" y="78" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="600">
              Cibler un domaine
            </text>
            <rect x="450" y="96" width="156" height="32" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
            <text x="528" y="116" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">
              volcans site:gouv.fr
            </text>
            <text x="528" y="158" textAnchor="middle" fill="#334155" fontSize="11">
              Affiche uniquement des
            </text>
            <text x="528" y="176" textAnchor="middle" fill="#334155" fontSize="11">
              pages officielles
            </text>
          </svg>
        )}

        {diagram.kind === '1.2-arborescence-stockage' && (
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label={diagram.alt}
            className="h-auto w-full"
          >
            <rect width="640" height="240" rx="12" fill="#F8FAFC" />
            {/* Left tree */}
            <rect x="24" y="22" width="330" height="196" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="42" y="48" fill="#0F172A" fontSize="13" fontWeight="700">
              Arborescence de dossiers claire
            </text>
            <rect x="42" y="64" width="132" height="28" rx="6" fill="#1D4ED8" />
            <text x="108" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              College_6e
            </text>
            <line x1="68" y1="92" x2="68" y2="190" stroke="#94A3B8" strokeWidth="2" />
            <line x1="68" y1="116" x2="96" y2="116" stroke="#94A3B8" strokeWidth="2" />
            <line x1="68" y1="152" x2="96" y2="152" stroke="#94A3B8" strokeWidth="2" />
            <line x1="68" y1="188" x2="96" y2="188" stroke="#94A3B8" strokeWidth="2" />

            <rect x="96" y="102" width="106" height="26" rx="6" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="149" y="119" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="600">
              Histoire
            </text>
            <rect x="96" y="138" width="106" height="26" rx="6" fill="#ECFDF5" stroke="#10B981" />
            <text x="149" y="155" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="600">
              SVT
            </text>
            <rect x="96" y="174" width="106" height="26" rx="6" fill="#FFFBEB" stroke="#D97706" />
            <text x="149" y="191" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="600">
              Maths
            </text>

            <text x="212" y="155" fill="#065F46" fontSize="10" fontWeight="600">
              2026-04_volcans.odt
            </text>

            {/* Right backup */}
            <rect x="378" y="22" width="238" height="196" rx="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <text x="497" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="700">
              Règle : Double sauvegarde
            </text>
            <rect x="404" y="68" width="186" height="44" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="497" y="88" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
              Support 1 · PC de la maison
            </text>
            <text x="497" y="104" textAnchor="middle" fill="#475569" fontSize="10">
              Travail rapide hors ligne
            </text>
            <text x="497" y="132" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
              + copie sécurisée
            </text>
            <rect x="404" y="146" width="186" height="50" rx="8" fill="#FFFFFF" stroke="#10B981" />
            <text x="497" y="168" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">
              Support 2 · Nuage de l’ENT
            </text>
            <text x="497" y="184" textAnchor="middle" fill="#475569" fontSize="10">
              Accessible aussi au collège !
            </text>
          </svg>
        )}

        {diagram.kind === '1.3-tableur-formules' && (
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label={diagram.alt}
            className="h-auto w-full"
          >
            <rect width="640" height="240" rx="12" fill="#F8FAFC" />
            {/* Spreadsheet Left */}
            <rect x="24" y="24" width="330" height="192" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="24" y="24" width="330" height="32" rx="10" fill="#E2E8F0" />
            <text x="52" y="45" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
              #
            </text>
            <text x="148" y="45" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
              Colonne A (Élève)
            </text>
            <text x="284" y="45" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
              Colonne B (Pages)
            </text>

            {/* Grid rows */}
            <line x1="80" y1="24" x2="80" y2="216" stroke="#CBD5E1" />
            <line x1="216" y1="24" x2="216" y2="216" stroke="#CBD5E1" />
            <line x1="24" y1="88" x2="354" y2="88" stroke="#E2E8F0" />
            <line x1="24" y1="120" x2="354" y2="120" stroke="#E2E8F0" />
            <line x1="24" y1="152" x2="354" y2="152" stroke="#E2E8F0" />
            <line x1="24" y1="184" x2="354" y2="184" stroke="#CBD5E1" />

            <text x="52" y="76" textAnchor="middle" fill="#64748B" fontSize="11">2</text>
            <text x="148" y="76" textAnchor="middle" fill="#1E293B" fontSize="11">Lina</text>
            <text x="284" y="76" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">120</text>

            <text x="52" y="108" textAnchor="middle" fill="#64748B" fontSize="11">3</text>
            <text x="148" y="108" textAnchor="middle" fill="#1E293B" fontSize="11">Yanis</text>
            <text x="284" y="108" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">85</text>

            <text x="52" y="140" textAnchor="middle" fill="#64748B" fontSize="11">4</text>
            <text x="148" y="140" textAnchor="middle" fill="#1E293B" fontSize="11">Chloé</text>
            <text x="284" y="140" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">155</text>

            <text x="52" y="172" textAnchor="middle" fill="#64748B" fontSize="11">5</text>
            <text x="148" y="172" textAnchor="middle" fill="#1E293B" fontSize="11">Noah</text>
            <text x="284" y="172" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">100</text>

            <rect x="216" y="184" width="138" height="32" fill="#EFF6FF" />
            <text x="52" y="204" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">6</text>
            <text x="148" y="204" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">
              Total B2:B5
            </text>
            <text x="284" y="204" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700">
              460
            </text>

            {/* Right Formula Callouts */}
            <rect x="378" y="24" width="238" height="192" rx="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <text x="497" y="52" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="700">
              Formules clés (démarrent par =)
            </text>
            <rect x="398" y="70" width="198" height="38" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="497" y="94" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700">
              =SOMME(B2:B5) → 460
            </text>
            <rect x="398" y="118" width="198" height="38" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="497" y="142" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">
              =MOYENNE(B2:B5) → 115
            </text>
            <rect x="398" y="166" width="198" height="38" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="497" y="190" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">
              =MAX(B2:B5) → 155
            </text>
          </svg>
        )}

        {diagram.kind === '2.2-public-prive' && (
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label={diagram.alt}
            className="h-auto w-full"
          >
            <rect width="640" height="240" rx="12" fill="#F8FAFC" />
            {/* 3 Audience Zones */}
            <rect x="20" y="24" width="184" height="192" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
            <text x="112" y="54" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="700">
              1. Espace privé
            </text>
            <text x="112" y="82" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="600">
              1 à quelques personnes
            </text>
            <text x="112" y="114" textAnchor="middle" fill="#1E293B" fontSize="11">
              • Message direct à un ami
            </text>
            <text x="112" y="136" textAnchor="middle" fill="#1E293B" fontSize="11">
              • Groupe familial fermé
            </text>
            <text x="112" y="180" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">
              Règle : respect &amp; accord
            </text>

            <rect x="228" y="24" width="184" height="192" rx="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <text x="320" y="54" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="700">
              2. Espace scolaire
            </text>
            <text x="320" y="82" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="600">
              Classe &amp; professeurs
            </text>
            <text x="320" y="114" textAnchor="middle" fill="#1E293B" fontSize="11">
              • Messagerie de l’ENT
            </text>
            <text x="320" y="136" textAnchor="middle" fill="#1E293B" fontSize="11">
              • Forum du cours / club
            </text>
            <text x="320" y="180" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">
              Règle : langage poli
            </text>

            <rect x="436" y="24" width="184" height="192" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <text x="528" y="54" textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="700">
              3. Espace public
            </text>
            <text x="528" y="82" textAnchor="middle" fill="#B45309" fontSize="12" fontWeight="600">
              Visible par tout Internet
            </text>
            <text x="528" y="114" textAnchor="middle" fill="#1E293B" fontSize="11">
              • Blog ouvert / vidéo publique
            </text>
            <text x="528" y="136" textAnchor="middle" fill="#1E293B" fontSize="11">
              • Indexé dans les recherches
            </text>
            <text x="528" y="180" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="700">
              Règle : source vérifiée !
            </text>
          </svg>
        )}

        {diagram.kind === '2.3-historique-versions' && (
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label={diagram.alt}
            className="h-auto w-full"
          >
            <rect width="640" height="240" rx="12" fill="#F8FAFC" />
            <text x="32" y="38" fill="#0F172A" fontSize="14" fontWeight="700">
              Historique automatique du document collaboratif (Exposé 6e)
            </text>
            <line x1="60" y1="108" x2="580" y2="108" stroke="#CBD5E1" strokeWidth="4" />

            {/* Version 1 */}
            <circle cx="95" cy="108" r="14" fill="#2563EB" />
            <text x="95" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              v1
            </text>
            <rect x="35" y="134" width="120" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="95" y="156" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="700">
              16h00 · Lina
            </text>
            <text x="95" y="176" textAnchor="middle" fill="#475569" fontSize="11">
              Plan &amp; partie 1
            </text>

            {/* Version 2 */}
            <circle cx="255" cy="108" r="14" fill="#10B981" />
            <text x="255" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              v2
            </text>
            <rect x="190" y="134" width="130" height="68" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
            <text x="255" y="156" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">
              16h15 · Yanis
            </text>
            <text x="255" y="176" textAnchor="middle" fill="#047857" fontSize="11">
              Conclusion intacte
            </text>

            {/* Version 3 (Error) */}
            <circle cx="415" cy="108" r="14" fill="#EF4444" />
            <text x="415" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              v3
            </text>
            <rect x="350" y="134" width="130" height="68" rx="8" fill="#FEF2F2" stroke="#EF4444" />
            <text x="415" y="156" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">
              16h22 · Erreur !
            </text>
            <text x="415" y="176" textAnchor="middle" fill="#B91C1C" fontSize="11">
              Paragraphe effacé
            </text>

            {/* Version 4 (Restore) */}
            <circle cx="555" cy="108" r="14" fill="#0F172A" />
            <text x="555" y="113" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              v4
            </text>
            <rect x="495" y="134" width="125" height="68" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            <text x="557" y="156" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">
              Restauration v2
            </text>
            <text x="557" y="176" textAnchor="middle" fill="#1D4ED8" fontSize="11">
              Travail sauvé !
            </text>
            <path d="M555 86 C 500 54, 310 54, 255 86" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 4" />
            <text x="405" y="54" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">
              1 clic pour revenir à la v2
            </text>
          </svg>
        )}

        {diagram.kind === '2.4-traces-identite' && (
          <svg
            viewBox="0 0 640 240"
            role="img"
            aria-label={diagram.alt}
            className="h-auto w-full"
          >
            <rect width="640" height="240" rx="12" fill="#F8FAFC" />
            {/* 3 Trace Pillars */}
            <rect x="24" y="24" width="182" height="114" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <text x="115" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="700">
              Traces volontaires
            </text>
            <text x="115" y="72" textAnchor="middle" fill="#1E293B" fontSize="11">
              Ce que tu choisis de publier :
            </text>
            <text x="115" y="92" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="600">
              articles, commentaires, pseudo
            </text>
            <text x="115" y="114" textAnchor="middle" fill="#475569" fontSize="11">
              (Tu les maîtrises directement)
            </text>

            <rect x="229" y="24" width="182" height="114" rx="10" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
            <text x="320" y="48" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">
              Traces involontaires
            </text>
            <text x="320" y="72" textAnchor="middle" fill="#1E293B" fontSize="11">
              Créées pendant la navigation :
            </text>
            <text x="320" y="92" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
              adresse IP, cookies, clics
            </text>
            <text x="320" y="114" textAnchor="middle" fill="#475569" fontSize="11">
              (À limiter via réglages)
            </text>

            <rect x="434" y="24" width="182" height="114" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <text x="525" y="48" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="700">
              Traces subies
            </text>
            <text x="525" y="72" textAnchor="middle" fill="#1E293B" fontSize="11">
              Publiées par d’autres sur toi :
            </text>
            <text x="525" y="92" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="600">
              photo taguée, mention
            </text>
            <text x="525" y="114" textAnchor="middle" fill="#475569" fontSize="11">
              (Droit au retrait si besoin)
            </text>

            {/* Convergence into Identity */}
            <path d="M115 138 L270 172" stroke="#3B82F6" strokeWidth="2" />
            <path d="M320 138 L320 170" stroke="#64748B" strokeWidth="2" />
            <path d="M525 138 L370 172" stroke="#D97706" strokeWidth="2" />
            <rect x="130" y="172" width="380" height="46" rx="10" fill="#0F172A" />
            <text x="320" y="199" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
              Identité numérique &amp; e-réputation visible en ligne
            </text>
          </svg>
        )}
      </div>
      <figcaption className="border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}

export function CourseView({
  competencyId,
  isCompleted,
  partBestScore,
  onToggleComplete,
  onNavigate,
}: CourseViewProps) {
  const domainId = getDomainIdForCompetency(competencyId);
  const domainCompetencies = getCompetenciesByDomain(domainId);
  const meta = COMPETENCIES.find((c) => c.id === competencyId)!;
  const content = COURSE_CONTENT[competencyId];
  const isPartValidated = partBestScore >= PART_VALIDATION_THRESHOLD;

  const homeRoute: AppRoute =
    domainId === '1'
      ? 'domaine-1'
      : domainId === '2'
        ? 'domaine-2'
        : domainId === '5'
          ? 'domaine-5'
          : domainId === '4'
            ? 'domaine-4'
            : 'domaine-3';
  const trainingRoute: AppRoute =
    domainId === '1'
      ? 'entrainement-1'
      : domainId === '2'
        ? 'entrainement-2'
        : domainId === '5'
          ? 'entrainement-5'
          : domainId === '4'
            ? 'entrainement-4'
            : 'entrainement-3';

  const [readingMode, setReadingMode] = useState<ReadingMode>('full');
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const navItems = useMemo(
    () => [
      ...content.sections.map((s) => ({ id: s.id, label: s.shortNavTitle })),
      { id: `${competencyId}-atelier`, label: '7. Atelier pratique' },
      { id: `${competencyId}-synthese`, label: '8. À retenir & Pièges' },
    ],
    [content.sections, competencyId]
  );

  const [activeSectionId, setActiveSectionId] = useState<string>(navItems[0].id);

  // Reset step & active anchor when switching chapters
  useEffect(() => {
    setActiveStepIndex(0);
    setActiveSectionId(navItems[0].id);
  }, [competencyId, navItems]);

  const handleSelectNavItem = (itemId: string, index: number) => {
    setActiveSectionId(itemId);
    setActiveStepIndex(index);
    if (readingMode === 'full') {
      const target = document.getElementById(`section-${itemId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const currentIdx = domainCompetencies.findIndex((c) => c.id === competencyId);
  const prevCourseRoute: AppRoute | null =
    currentIdx > 0 ? domainCompetencies[currentIdx - 1].id : null;
  const nextComp =
    currentIdx >= 0 && currentIdx < domainCompetencies.length - 1
      ? domainCompetencies[currentIdx + 1]
      : null;
  const nextRoute: AppRoute = nextComp ? nextComp.id : trainingRoute;
  const domainTotalQuestions = domainCompetencies.length * QUESTIONS_PER_PART;
  const nextLabel = nextComp
    ? `Passer à ${nextComp.shortTitle}`
    : `Passer à l’entraînement (${domainTotalQuestions} questions)`;

  const renderSandboxSection = () => (
    <section
      id={`section-${competencyId}-atelier`}
      aria-label="Atelier pratique"
      className="scroll-mt-24"
    >
      <CompetencySandbox id={competencyId} />
    </section>
  );

  const renderSynthesisSection = () => (
    <section
      id={`section-${competencyId}-synthese`}
      className="scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <div className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/50 dark:bg-blue-950/30 p-6 space-y-4">
        <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300">
          <Lightbulb className="h-5 w-5 text-blue-700 dark:text-blue-400 shrink-0" />
          <h2 className="font-display text-lg font-bold">À retenir</h2>
        </div>
        <ul className="space-y-3">
          {content.toRemember.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
            >
              <BookmarkCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/50 dark:bg-amber-950/30 p-6 space-y-4">
        <div className="flex items-center gap-2 text-amber-950 dark:text-amber-300">
          <AlertTriangle className="h-5 w-5 text-amber-700 dark:text-amber-400 shrink-0" />
          <h2 className="font-display text-lg font-bold">Pièges fréquents</h2>
        </div>
        <ul className="space-y-3.5">
          {content.commonTraps.map((item) => (
            <li key={item.trap} className="space-y-1 text-sm leading-relaxed">
              <p className="font-semibold text-slate-900 dark:text-white">
                Piège : {item.trap}
              </p>
              <p className="text-slate-700 dark:text-slate-300">Astuce : {item.fix}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

  return (
    <div className="space-y-8">
      {/* Header & Objectives */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate(homeRoute)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer py-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Retour au Domaine {domainId}</span>
          </button>

          {/* Quick switcher between the chapters of the active domain */}
          <div
            role="group"
            aria-label="Changer de chapitre de cours"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1"
          >
            {domainCompetencies.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onNavigate(c.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  c.id === competencyId
                    ? 'bg-blue-700 dark:bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400 tabular-nums">
                Domaine {domainId} · Compétence {meta.code} · {meta.durationLabel} ·{' '}
                {content.sections.length} notions · Quiz : {partBestScore}/{QUESTIONS_PER_PART} (
                {isPartValidated
                  ? 'Validée'
                  : `seuil ${PART_VALIDATION_THRESHOLD}/${QUESTIONS_PER_PART}`}
                )
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {meta.fullTitle}
              </h1>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {content.intro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(competencyId)}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                isCompleted
                  ? 'border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                  : 'bg-blue-700 dark:bg-blue-600 text-white hover:bg-blue-800 dark:hover:bg-blue-500'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isCompleted ? 'Chapitre lu' : `Marquer ${meta.code} comme lu`}</span>
            </button>
          </div>

          {/* Learning Objectives + Reading Mode Switch */}
          <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-slate-800 pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Objectifs de ce cours :
              </p>
              <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                {content.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              role="group"
              aria-label="Mode de lecture du cours"
              className="inline-flex self-start rounded-xl bg-slate-100 dark:bg-slate-800 p-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => setReadingMode('full')}
                aria-pressed={readingMode === 'full'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  readingMode === 'full'
                    ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Vue complète</span>
              </button>
              <button
                type="button"
                onClick={() => setReadingMode('step')}
                aria-pressed={readingMode === 'step'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  readingMode === 'step'
                    ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ListOrdered className="h-3.5 w-3.5" />
                <span>Étape par étape</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigable Course Layout: Sticky Sommaire + Main Lesson Stream */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Navigable Sommaire */}
        <aside className="lg:col-span-4">
          <nav
            aria-label={`Sommaire du cours ${meta.code}`}
            className="lg:sticky lg:top-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                <BookOpen className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <span>Sommaire du chapitre {meta.code}</span>
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {navItems.length} étapes
              </span>
            </div>

            <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {navItems.map((item, idx) => {
                const isSelected =
                  readingMode === 'step'
                    ? activeStepIndex === idx
                    : activeSectionId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectNavItem(item.id, idx)}
                      aria-current={isSelected ? 'step' : undefined}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer min-h-[40px] ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isSelected && (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => onNavigate(trainingRoute)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer min-h-[40px]"
              >
                <span>Tester mes acquis au quiz</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </nav>
        </aside>

        {/* Course Content Area */}
        <div className="space-y-6 lg:col-span-8">
          {readingMode === 'full' ? (
            <>
              {content.sections.map((section) => (
                <LessonSectionCard key={section.id} section={section} />
              ))}
              {renderSandboxSection()}
              {renderSynthesisSection()}
            </>
          ) : (
            <div className="space-y-5">
              {/* Step-by-step progress header */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3 text-xs">
                <span className="font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  Étape {activeStepIndex + 1} sur {navItems.length}
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  {navItems[activeStepIndex]?.label}
                </span>
              </div>

              {activeStepIndex < content.sections.length && (
                <LessonSectionCard section={content.sections[activeStepIndex]} />
              )}
              {activeStepIndex === content.sections.length && renderSandboxSection()}
              {activeStepIndex === content.sections.length + 1 && renderSynthesisSection()}

              {/* Step Previous / Next controls */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeStepIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed min-h-[40px]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Étape précédente</span>
                </button>

                {activeStepIndex < navItems.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIndex((prev) => Math.min(navItems.length - 1, prev + 1))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 cursor-pointer min-h-[40px]"
                  >
                    <span>Étape suivante</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isCompleted) onToggleComplete(competencyId);
                      onNavigate(nextRoute);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 dark:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:hover:bg-emerald-500 cursor-pointer min-h-[40px]"
                  >
                    <span>{nextLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Course-to-Course Navigation */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 dark:border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {prevCourseRoute && (
            <button
              type="button"
              onClick={() => onNavigate(prevCourseRoute)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Chapitre {prevCourseRoute}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleComplete(competencyId)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
              isCompleted
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {isCompleted
                ? 'Chapitre marqué comme lu (cliquer pour annuler)'
                : `Marquer ${meta.code} comme lu`}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate(nextRoute)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:hover:bg-blue-500 cursor-pointer min-h-[44px]"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
