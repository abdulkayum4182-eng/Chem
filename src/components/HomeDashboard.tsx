import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Flame,
  Layers,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ALL_COURSE_NODES,
  COURSE_CHAPTERS,
  filterNodesByQuery,
  getChapterById,
  getChapterIdForUnit,
  getNodesForChapter,
  getUnitById,
  getUnitsForChapter,
} from '../data/courseGraph';
import {
  getChapterProgressSummary,
  getOverallProgressSummary,
  getRecommendedNextNode,
  getUnitCompletionStats,
  type LearningProgress,
} from '../data/learningProgress';
import { playSoftClick } from '../utils/soundEngine';

export interface HomeDashboardProps {
  progress: LearningProgress;
  searchQuery: string;
  savedAnnotationsCount: number;
  onClearSearch: () => void;
  onOpenNode: (nodeId: string, startStepIndex?: number) => void;
  onOpenCoursePath: (
    unitId?: string,
    targetNodeId?: string,
    chapterId?: string
  ) => void;
  onOpenMistakeReview: () => void;
  onOpenReferenceNotes: (openPins?: boolean) => void;
}

type SubjectKey = 'phy' | 'chem' | 'maths';

interface SubjectCourseItem {
  id: string;
  subject: SubjectKey;
  title: string;
  subtitle: string;
  icon:
    | 'phenol'
    | 'goc'
    | 'halo'
    | 'carbonyl'
    | 'field'
    | 'circuit'
    | 'optics'
    | 'calculus'
    | 'matrix'
    | 'vector';
  live?: boolean;
  previewTopics?: readonly string[];
}

const SUBJECT_COURSES: readonly SubjectCourseItem[] = [
  {
    id: 'chem-ape',
    subject: 'chem',
    title: 'Alcohols, Phenols and Ethers',
    subtitle: 'Grignard reagents, hydride reductions, deoxygenation & oxidations',
    icon: 'phenol',
    live: true,
  },
  {
    id: 'chem-goc',
    subject: 'chem',
    title: 'General Organic Chemistry',
    subtitle: 'Electronic effects, aromaticity, acidity & reaction intermediates',
    icon: 'goc',
    previewTopics: [
      'Inductive, resonance & hyperconjugation effects',
      'Carbocation, carbanion & free-radical stability',
      'Acid-base strength & ortho effect patterns',
    ],
  },
  {
    id: 'chem-halo',
    subject: 'chem',
    title: 'Haloalkanes and Haloarenes',
    subtitle: 'SN1, SN2, E1, E2 stereochemistry & aryl halide reactivity',
    icon: 'halo',
    previewTopics: [
      'Nucleophilic substitution kinetics & Walden inversion',
      'Saytzeff vs. Hofmann elimination selectivity',
      'Benzyne & nucleophilic aromatic substitution',
    ],
  },
  {
    id: 'chem-carbonyl',
    subject: 'chem',
    title: 'Aldehydes, Ketones & Acids',
    subtitle: 'Nucleophilic addition, aldol condensation & Cannizzaro mechanisms',
    icon: 'carbonyl',
    previewTopics: [
      'Aldol, Perkin, Knoevenagel & haloform pathways',
      'Acyl substitution reactivity order',
      'Decarboxylation & Hell–Volhard–Zelinsky reactions',
    ],
  },
  {
    id: 'phy-electro',
    subject: 'phy',
    title: 'Electrostatics',
    subtitle: "Coulomb's law, electric fields, Gauss's theorem & capacitors",
    icon: 'field',
    previewTopics: [
      'Field lines, flux symmetry & Gaussian surfaces',
      'Electrostatic potential & equipotential geometry',
      'Dielectrics & energy stored in capacitor networks',
    ],
  },
  {
    id: 'phy-current',
    subject: 'phy',
    title: 'Current Electricity',
    subtitle: "Drift velocity, Kirchhoff's laws, Wheatstone bridge & RC circuits",
    icon: 'circuit',
    previewTopics: [
      'Equivalent resistance via symmetry & nodal methods',
      'Cell combinations, potentiometer & meter bridge',
      'Transient charging and discharging in RC loops',
    ],
  },
  {
    id: 'phy-optics',
    subject: 'phy',
    title: 'Ray Optics & Instruments',
    subtitle: 'Spherical mirrors, refraction, thin lenses & prism dispersion',
    icon: 'optics',
    previewTopics: [
      'Total internal reflection & minimum deviation in prisms',
      'Lens maker formula & silvered lens combinations',
      'Microscopes & astronomical telescope magnification',
    ],
  },
  {
    id: 'maths-calc',
    subject: 'maths',
    title: 'Differential Calculus',
    subtitle: 'Limits, continuity, differentiability & maxima–minima curves',
    icon: 'calculus',
    previewTopics: [
      'Standard limits, L’Hôpital & series expansions',
      'Mean value theorems & monotonicity intervals',
      'Curvature, inflection points & optimization',
    ],
  },
  {
    id: 'maths-matrix',
    subject: 'maths',
    title: 'Matrices & Determinants',
    subtitle: 'Matrix algebra, adjoints, Cramer’s rule & linear systems',
    icon: 'matrix',
    previewTopics: [
      'Determinant row operations & cofactor properties',
      'Inverse, orthogonal & idempotent matrix identities',
      'Consistency conditions for systems of equations',
    ],
  },
  {
    id: 'maths-vec',
    subject: 'maths',
    title: 'Vectors & 3D Geometry',
    subtitle: 'Dot & cross products, skew lines, planes & shortest distances',
    icon: 'vector',
    previewTopics: [
      'Scalar & vector triple product geometry',
      'Direction cosines & angle between lines and planes',
      'Image of a point & shortest distance between skew lines',
    ],
  },
];

/** Geometric Crimson & Teal Phenol Hero Vector Art matching Cubedex aesthetic */
const HeroPhenolArt: React.FC = () => (
  <svg
    viewBox="0 0 156 156"
    className="h-24 w-24 shrink-0 sm:h-32 sm:w-32"
    aria-hidden="true"
  >
    <line
      x1="78"
      y1="52"
      x2="78"
      y2="34"
      style={{ stroke: 'var(--accent-crimson)' }}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <line
      x1="88"
      y1="23"
      x2="104"
      y2="16"
      style={{ stroke: 'var(--accent-crimson)' }}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle
      cx="78"
      cy="26"
      r="7.5"
      style={{ fill: 'var(--bg-elevated)', stroke: 'var(--accent-crimson)' }}
      strokeWidth="3.2"
    />
    <circle cx="106" cy="15" r="5" style={{ fill: 'var(--accent-teal)' }} />

    <polygon
      points="78,52 108,69 108,103 78,120 48,103 48,69"
      style={{
        fill: 'var(--accent-crimson-soft)',
        stroke: 'var(--accent-crimson)',
      }}
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <line
      x1="78"
      y1="61"
      x2="99"
      y2="73"
      style={{ stroke: 'var(--accent-crimson)' }}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <line
      x1="99"
      y1="99"
      x2="78"
      y2="111"
      style={{ stroke: 'var(--accent-crimson)' }}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <line
      x1="57"
      y1="73"
      x2="57"
      y2="99"
      style={{ stroke: 'var(--accent-crimson)' }}
      strokeWidth="2.6"
      strokeLinecap="round"
    />

    {[
      [108, 69, 127, 58],
      [108, 103, 127, 114],
      [78, 120, 78, 141],
      [48, 103, 29, 114],
      [48, 69, 29, 58],
    ].map(([x1, y1, x2, y2], idx) => (
      <g key={idx}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          style={{ stroke: 'var(--accent-crimson)' }}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx={x2} cy={y2} r="4.8" style={{ fill: 'var(--accent-teal)' }} />
      </g>
    ))}
  </svg>
);

const CourseCircleGlyph: React.FC<{ icon: SubjectCourseItem['icon'] }> = ({
  icon,
}) => (
  <div
    aria-hidden="true"
    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-well)]"
  >
    <svg viewBox="0 0 36 36" className="h-7 w-7">
      {icon === 'phenol' && (
        <>
          <line x1="18" y1="10" x2="18" y2="5.5" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.9" />
          <circle cx="18" cy="4.5" r="2.2" style={{ fill: 'var(--bg-elevated)', stroke: 'var(--accent-crimson)' }} strokeWidth="1.7" />
          <polygon
            points="18,10 25.5,14.3 25.5,22.8 18,27.1 10.5,22.8 10.5,14.3"
            fill="none"
            style={{ stroke: 'var(--accent-crimson)' }}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="13" r="1.9" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="28" cy="24" r="1.9" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="8" cy="13" r="1.9" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="8" cy="24" r="1.9" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="18" cy="31" r="1.9" style={{ fill: 'var(--accent-teal)' }} />
        </>
      )}
      {icon === 'goc' && (
        <>
          <polygon
            points="18,10 25,14 25,22 18,26 11,22 11,14"
            fill="none"
            style={{ stroke: 'var(--accent-crimson)' }}
            strokeWidth="1.9"
          />
          <circle cx="18" cy="6" r="2.1" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="18" cy="30" r="2.1" style={{ fill: 'var(--accent-crimson)' }} />
          <circle cx="7.5" cy="12" r="2" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="28.5" cy="12" r="2" style={{ fill: 'var(--accent-crimson)' }} />
          <circle cx="7.5" cy="24" r="2" style={{ fill: 'var(--accent-crimson)' }} />
          <circle cx="28.5" cy="24" r="2" style={{ fill: 'var(--accent-teal)' }} />
        </>
      )}
      {icon === 'halo' && (
        <>
          <polyline
            points="7,23 14,15 21,21 28,13"
            fill="none"
            style={{ stroke: 'var(--accent-crimson)' }}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="13" r="3" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="14" cy="15" r="2.2" style={{ fill: 'var(--text-primary)' }} />
        </>
      )}
      {icon === 'carbonyl' && (
        <>
          <line x1="9" y1="25" x2="18" y2="19" style={{ stroke: 'var(--text-muted)' }} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="27" y1="25" x2="18" y2="19" style={{ stroke: 'var(--accent-teal)' }} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16.2" y1="19" x2="16.2" y2="9" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="19.8" y1="19" x2="19.8" y2="9" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="18" cy="7.5" r="2.2" style={{ fill: 'var(--accent-crimson)' }} />
        </>
      )}
      {icon === 'field' && (
        <>
          <circle cx="18" cy="18" r="5" style={{ fill: 'var(--accent-crimson)' }} />
          <circle cx="18" cy="18" r="10.5" fill="none" style={{ stroke: 'var(--accent-teal)' }} strokeWidth="1.8" strokeDasharray="3 3" />
          <line x1="18" y1="4" x2="18" y2="9" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="27" x2="18" y2="32" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="4" y1="18" x2="9" y2="18" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="27" y1="18" x2="32" y2="18" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {icon === 'circuit' && (
        <>
          <polyline
            points="5,18 10,18 12.5,12 16.5,24 20.5,12 24,24 26.5,18 31,18"
            fill="none"
            style={{ stroke: 'var(--accent-crimson)' }}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="18" r="2" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="31" cy="18" r="2" style={{ fill: 'var(--accent-teal)' }} />
        </>
      )}
      {icon === 'optics' && (
        <>
          <polygon
            points="18,8 28,26 8,26"
            style={{ fill: 'var(--accent-crimson-soft)', stroke: 'var(--accent-crimson)' }}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="4" y1="19" x2="14" y2="16" style={{ stroke: 'var(--accent-teal)' }} strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="16" x2="32" y2="21" style={{ stroke: 'var(--accent-amber)' }} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {icon === 'calculus' && (
        <>
          <path
            d="M 7 26 C 12 26 14 10 19 10 C 24 10 25 22 30 14"
            fill="none"
            style={{ stroke: 'var(--accent-crimson)' }}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <line x1="12" y1="10" x2="26" y2="10" style={{ stroke: 'var(--accent-teal)' }} strokeWidth="1.8" strokeDasharray="2.5 2.5" />
          <circle cx="19" cy="10" r="2.4" style={{ fill: 'var(--accent-teal)' }} />
        </>
      )}
      {icon === 'matrix' && (
        <>
          <path d="M 11 9 H 8 V 27 H 11" fill="none" style={{ stroke: 'var(--text-muted)' }} strokeWidth="2" strokeLinecap="round" />
          <path d="M 25 9 H 28 V 27 H 25" fill="none" style={{ stroke: 'var(--text-muted)' }} strokeWidth="2" strokeLinecap="round" />
          <circle cx="14.5" cy="14" r="2" style={{ fill: 'var(--accent-crimson)' }} />
          <circle cx="21.5" cy="14" r="2" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="14.5" cy="22" r="2" style={{ fill: 'var(--accent-teal)' }} />
          <circle cx="21.5" cy="22" r="2" style={{ fill: 'var(--accent-crimson)' }} />
        </>
      )}
      {icon === 'vector' && (
        <>
          <line x1="8" y1="27" x2="26" y2="10" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="2.3" strokeLinecap="round" />
          <polyline points="19,10 26,10 26,17" fill="none" style={{ stroke: 'var(--accent-crimson)' }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="8" y1="27" x2="27" y2="27" style={{ stroke: 'var(--accent-teal)' }} strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="27" r="2.3" style={{ fill: 'var(--text-muted)' }} />
        </>
      )}
    </svg>
  </div>
);

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  progress,
  searchQuery,
  savedAnnotationsCount,
  onClearSearch,
  onOpenNode,
  onOpenCoursePath,
  onOpenMistakeReview,
  onOpenReferenceNotes,
}) => {
  const [activeSubject, setActiveSubject] = useState<SubjectKey>('chem');
  const [previewCourse, setPreviewCourse] = useState<SubjectCourseItem | null>(
    null
  );

  const summary = useMemo(
    () => getOverallProgressSummary(progress),
    [progress]
  );

  const activeResumeChapterId = useMemo(() => {
    const inProgressNode = ALL_COURSE_NODES.find((node) => {
      if (node.availability !== 'available') return false;
      const rec = progress.nodeProgress[node.id];
      return Boolean(rec && !rec.completed && rec.lastStepIndex > 0);
    });
    const node = inProgressNode ?? getRecommendedNextNode(progress);
    return getChapterIdForUnit(node.unitId);
  }, [progress]);

  const activeChapter = useMemo(
    () => getChapterById(activeResumeChapterId) ?? COURSE_CHAPTERS[0],
    [activeResumeChapterId]
  );

  const liveUnits = useMemo(
    () =>
      getUnitsForChapter(activeChapter.id).filter((u) =>
        u.nodes.some((n) => n.availability === 'available')
      ),
    [activeChapter.id]
  );

  const activeResumeInfo = useMemo(() => {
    const inProgressNode = ALL_COURSE_NODES.find((node) => {
      if (node.availability !== 'available') return false;
      const rec = progress.nodeProgress[node.id];
      return Boolean(rec && !rec.completed && rec.lastStepIndex > 0);
    });
    if (inProgressNode) {
      const savedIdx = Math.min(
        Math.max(0, progress.nodeProgress[inProgressNode.id].lastStepIndex),
        Math.max(0, inProgressNode.steps.length - 1)
      );
      return {
        node: inProgressNode,
        savedStepIndex: savedIdx,
        isMidLesson: true,
      };
    }
    return {
      node: getRecommendedNextNode(progress),
      savedStepIndex: 0,
      isMidLesson: false,
    };
  }, [progress]);

  const resumeNode = activeResumeInfo.node;

  const searchMatches = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return filterNodesByQuery(
      ALL_COURSE_NODES.filter((n) => n.availability === 'available'),
      searchQuery
    ).slice(0, 8);
  }, [searchQuery]);

  const visibleCourses = useMemo(
    () => SUBJECT_COURSES.filter((c) => c.subject === activeSubject),
    [activeSubject]
  );

  const heroProgressPct = activeResumeInfo.isMidLesson
    ? Math.round(
        ((activeResumeInfo.savedStepIndex + 1) /
          Math.max(1, resumeNode.steps.length)) *
          100
      )
    : summary.playableNodes > 0
      ? Math.round((summary.completedNodes / summary.playableNodes) * 100)
      : 0;

  const hasStartedAny =
    progress.xp > 0 || Object.keys(progress.nodeProgress).length > 0;

  return (
    <div
      data-testid="home-dashboard"
      className="mx-auto w-full max-w-[1140px] px-4 pt-5 pb-20 sm:px-8 sm:pt-7"
    >
      {searchQuery.trim().length > 0 && (
        <div
          data-testid="home-search-results"
          className="theme-card mb-6 rounded-[24px] p-4"
        >
          <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>
              {searchMatches.length > 0
                ? `${searchMatches.length} matching ${searchMatches.length === 1 ? 'lesson' : 'lessons'}`
                : `No lessons matched “${searchQuery}”`}
            </span>
            <button
              type="button"
              onClick={onClearSearch}
              className="cursor-pointer font-semibold text-[var(--accent-crimson)] hover:underline"
            >
              Clear
            </button>
          </div>

          {searchMatches.length > 0 ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {searchMatches.map((node) => {
                const u = getUnitById(node.unitId);
                return (
                  <button
                    key={node.id}
                    type="button"
                    data-testid={`home-search-result-${node.id}`}
                    onClick={() =>
                      onOpenNode(
                        node.id,
                        progress.nodeProgress[node.id]?.lastStepIndex ?? 0
                      )
                    }
                    className="theme-btn flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-bold text-[var(--accent-crimson)]">
                        {node.code} · {u?.title}
                      </div>
                      <p className="mt-0.5 truncate text-sm font-bold text-[var(--text-primary)]">
                        {node.title}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-muted)]">
              Try searching for Grignard, NaBH₄, Reimer–Tiemann, Kolbe, Popoff, or PCC.
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN: Study Hub */}
        <div className="space-y-6 lg:col-span-7">

          {/* Hero CONTINUE Card */}
          <section
            data-testid="home-resume-card"
            aria-label="Continue active lesson"
            className="theme-card rounded-[28px] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-[var(--accent-crimson-soft)] px-3.5 py-1 font-mono text-[11px] font-extrabold tracking-wider text-[var(--accent-crimson)] uppercase">
                  Continue
                </span>

                <h1
                  className="mt-3 text-[25px] leading-tight font-extrabold tracking-tight text-[var(--text-primary)] sm:text-[30px]"
                  style={{ textWrap: 'balance' }}
                >
                  {resumeNode.title}
                </h1>

                <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)] sm:text-[15px]">
                  {activeChapter.title}
                </p>
              </div>

              <HeroPhenolArt />
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div
                className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-well)]"
                role="progressbar"
                aria-valuenow={heroProgressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Course progress"
              >
                <div
                  className="h-full rounded-full bg-[var(--accent-crimson)] transition-all duration-300"
                  style={{
                    width: `${Math.max(heroProgressPct, hasStartedAny ? 12 : 8)}%`,
                  }}
                />
              </div>

              <button
                type="button"
                data-testid="home-resume-cta"
                onClick={() => {
                  playSoftClick();
                  onOpenCoursePath('all', resumeNode.id, activeChapter.id);
                }}
                aria-label={`Locate ${resumeNode.title} on chapter path`}
                className="theme-btn-primary flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full"
              >
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </section>

          {/* 3 Subject Selector Pills */}
          <div
            role="tablist"
            aria-label="Choose subject"
            className="grid grid-cols-3 gap-3.5"
          >
            {(
              [
                { id: 'phy', label: 'Phy' },
                { id: 'chem', label: 'Chem' },
                { id: 'maths', label: 'Maths' },
              ] as const
            ).map((subject) => {
              const isSelected = activeSubject === subject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`home-subject-${subject.id}`}
                  onClick={() => {
                    playSoftClick();
                    setActiveSubject(subject.id);
                  }}
                  className={`cursor-pointer rounded-full border py-3 text-center text-sm font-bold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-md'
                      : 'theme-btn text-[var(--text-primary)]'
                  }`}
                >
                  {subject.label}
                </button>
              );
            })}
          </div>

          {/* Stacked Tactile Subject Course Cards */}
          <div className="space-y-3.5" aria-label="Courses">
            {visibleCourses.map((course) => {
              const chapterMeta = getChapterById(course.id);
              const chapterPlayableNodes = chapterMeta
                ? getNodesForChapter(course.id, true)
                : [];
              const hasLiveNodes = chapterPlayableNodes.length > 0;
              const isLive = Boolean(course.live) || hasLiveNodes;
              const chapterStats = hasLiveNodes
                ? getChapterProgressSummary(course.id, progress)
                : null;
              const chapterUnitCount = chapterMeta
                ? getUnitsForChapter(course.id).filter((u) =>
                    u.nodes.some((n) => n.availability === 'available')
                  ).length
                : 0;
              const liveSubtitle = chapterStats
                ? `${chapterUnitCount} ${chapterUnitCount === 1 ? 'Unit' : 'Units'} · ${chapterStats.completedNodes}/${chapterStats.playableNodes} lessons completed`
                : course.subtitle;
              const plannedPreview = chapterMeta?.plannedUnits;

              return (
                <button
                  key={course.id}
                  type="button"
                  data-testid={`home-course-${course.id}`}
                  onClick={() => {
                    playSoftClick();
                    if (isLive) {
                      onOpenCoursePath('all', undefined, course.id);
                    } else if (plannedPreview) {
                      setPreviewCourse({
                        ...course,
                        previewTopics: plannedPreview.map(
                          (pu) => `${pu.code}: ${pu.title} — ${pu.scope}`
                        ),
                      });
                    } else {
                      setPreviewCourse(course);
                    }
                  }}
                  className="theme-card group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[22px] px-4 py-3.5 text-left transition-all hover:-translate-y-0.5 sm:px-5 sm:py-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <CourseCircleGlyph icon={course.icon} />
                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-[15px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-crimson)] sm:text-base">
                        {course.title}
                      </h2>
                      <p className="mt-0.5 truncate text-xs font-medium text-[var(--text-secondary)]">
                        {isLive ? liveSubtitle : course.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4.5 w-4.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-crimson)]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Progress Overview + Live Chapter Units */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
          <div className="theme-card rounded-[28px] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                Your Progress
              </h2>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--accent-amber)] tabular-nums">
                <Flame className="h-3.5 w-3.5" />
                {progress.streakDays}d streak
              </span>
            </div>

            <div className="theme-viewport-well mt-4 grid grid-cols-3 gap-3 rounded-2xl p-3.5 text-center font-mono tabular-nums">
              <div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                  XP
                </div>
                <div
                  data-testid="home-xp-value"
                  className="mt-0.5 text-lg font-extrabold text-[var(--accent-crimson)]"
                >
                  {progress.xp}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                  Lessons
                </div>
                <div className="mt-0.5 text-lg font-extrabold text-[var(--text-primary)]">
                  {summary.completedNodes}/{summary.playableNodes}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                  To Review
                </div>
                <div
                  className={`mt-0.5 text-lg font-extrabold ${
                    summary.mistakeCount > 0
                      ? 'text-[var(--accent-crimson)]'
                      : 'text-[var(--accent-teal)]'
                  }`}
                >
                  {summary.mistakeCount}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <button
                type="button"
                data-testid="home-explore-path-btn"
                onClick={() => {
                  playSoftClick();
                  onOpenCoursePath('all', resumeNode.id);
                }}
                className="theme-btn-primary flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold"
              >
                <Layers className="h-4 w-4" />
                <span>Explore Course Path</span>
              </button>

              {summary.mistakeCount > 0 ? (
                <button
                  type="button"
                  data-testid="home-review-mistakes-btn"
                  onClick={() => {
                    playSoftClick();
                    onOpenMistakeReview();
                  }}
                  className="theme-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold text-[var(--accent-crimson)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Review Mistakes ({summary.mistakeCount})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    onOpenReferenceNotes(savedAnnotationsCount > 0);
                  }}
                  className="theme-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold text-[var(--text-primary)]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                  <span>
                    {savedAnnotationsCount > 0
                      ? `My Pins & Reaction Notes (${savedAnnotationsCount})`
                      : 'Open Reaction Notes'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="theme-card rounded-[28px] p-5">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-mono text-xs font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                {activeChapter.title}
              </h3>
              <span className="font-mono text-xs font-bold text-[var(--accent-teal)] tabular-nums">
                {(() => {
                  const cs = getChapterProgressSummary(activeChapter.id, progress);
                  return `${cs.masteredQuestions}/${cs.playableQuestions} solved`;
                })()}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {liveUnits.map((unit) => {
                const stats = getUnitCompletionStats(unit.nodes, progress);
                const playableUnitNodes = unit.nodes.filter(
                  (n) => n.availability === 'available'
                );
                const unitInProgress = playableUnitNodes.find((n) => {
                  const rec = progress.nodeProgress[n.id];
                  return Boolean(rec && !rec.completed && rec.lastStepIndex > 0);
                });
                const unitNext = playableUnitNodes.find(
                  (n) => !progress.nodeProgress[n.id]?.completed
                );
                const unitTarget =
                  unitInProgress ??
                  unitNext ??
                  playableUnitNodes[playableUnitNodes.length - 1];
                const pct =
                  stats.playableCount > 0
                    ? Math.round(
                        (stats.completedCount / stats.playableCount) * 100
                      )
                    : 0;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    data-testid={`home-unit-row-${unit.id}`}
                    onClick={() => {
                      playSoftClick();
                      onOpenCoursePath(unit.id, unitTarget?.id, activeChapter.id);
                    }}
                    className="theme-viewport-well group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-all hover:border-[var(--accent-crimson)]/40"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold">
                        <span className="text-[var(--accent-crimson)]">
                          Unit {unit.index}
                        </span>
                        <span className="text-[var(--text-muted)]">·</span>
                        <span className="text-[var(--text-muted)] tabular-nums">
                          {stats.completedCount}/{stats.playableCount} done
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-crimson)]">
                        {unit.title}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-bold text-[var(--text-muted)] tabular-nums group-hover:text-[var(--accent-crimson)]">
                      {pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* Course Preview Modal */}
      {previewCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCourse.title} course preview`}
          onClick={() => setPreviewCourse(null)}
        >
          <div
            data-testid="course-preview-modal"
            className="theme-modal animate-modal-spring w-full max-w-[460px] rounded-[28px] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <CourseCircleGlyph icon={previewCourse.icon} />
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
                    Coming Soon
                  </p>
                  <h2 className="mt-0.5 text-lg font-extrabold text-[var(--text-primary)]">
                    {previewCourse.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCourse(null)}
                aria-label="Close course preview"
                className="theme-circle-btn cursor-pointer rounded-full p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {previewCourse.subtitle}
            </p>

            {previewCourse.previewTopics && (
              <div className="theme-viewport-well mt-4 rounded-2xl p-4">
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  Planned Topics
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {previewCourse.previewTopics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[var(--accent-crimson)] tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setPreviewCourse(null);
                  setActiveSubject('chem');
                  onOpenCoursePath('all', resumeNode.id);
                }}
                className="theme-btn-primary flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold"
              >
                <span>Open Alcohols, Phenols &amp; Ethers</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
