import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpenCheck,
  Check,
  Dices,
  Dumbbell,
  GraduationCap,
  Layers,
  List,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_COURSE_NODES,
  filterNodesByQuery,
  getChapterById,
  getCourseNodeById,
  getUnitById,
  getUnitsForChapter,
  type CourseNode,
  type CourseUnit,
} from '../data/courseGraph';
import {
  getOverallProgressSummary,
  getRecommendedNextNode,
  getUnitCompletionStats,
  type LearningProgress,
} from '../data/learningProgress';
import { buildBoundedIsoLayout } from '../data/pathGeometry';
import { TEACH_LESSONS } from '../data/teachLessonsData';
import { LESSON_WORKED_EXAMPLES } from '../data/workedExamplesLessons';
import { playSoftClick } from '../utils/soundEngine';

export type MasteryFilter = 'all' | 'in-progress' | 'mastered' | 'unstarted';

export interface IsometricCoursePathProps {
  progress: LearningProgress;
  chapterId?: string;
  initialUnitFilter?: string;
  pathSeed: number;
  searchQuery: string;
  targetNodeId?: string | null;
  scrollRequestId?: number;
  onClearSearch: () => void;
  onStartRandomDrill: () => void;
  onOpenNode: (nodeId: string, startStepIndex?: number) => void;
  onOpenMistakeReview: () => void;
}

interface IsoPedestalProps {
  kind: CourseNode['kind'];
  state: 'completed' | 'active' | 'available';
  selected: boolean;
  compact?: boolean;
  uid: string;
}

/**
 * Cubedex Dual-Layer Sculpted Isometric Pedestal:
 * Warm parchment (or velvet plum in dark mode) outer diamond deck +
 * elevated Crimson (active/available) or Teal (mastered) inner tile + crisp white icon.
 */
const IsoPedestalVisual: React.FC<IsoPedestalProps> = ({
  kind,
  state,
  selected,
  compact = false,
  uid,
}) => {
  const isCompleted = state === 'completed';
  const isActive = state === 'active';
  const beamColor = isCompleted ? '#0F9D8A' : '#C81E3A';
  const gradId = `iso-tile-${uid}`;

  const topGradStart = isCompleted
    ? '#17B8A2'
    : isActive
      ? '#E12D4B'
      : '#C81E3A';
  const topGradEnd = isCompleted ? '#0D8575' : '#9F1730';
  const leftBevel = isCompleted ? '#0A6458' : '#7D1024';
  const rightBevel = isCompleted ? '#0C7567' : '#8F142B';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center select-none ${
        compact ? 'h-[76px] w-[104px]' : 'h-[96px] w-[134px]'
      }`}
    >
      {/* Subtle upward atmospheric beam */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${
          compact ? '-top-6 h-14 w-[58px]' : '-top-8 h-18 w-[72px]'
        }`}
        style={{
          background: `linear-gradient(to top, ${beamColor}2E 0%, ${beamColor}10 52%, transparent 100%)`,
          clipPath: 'polygon(14% 100%, 86% 100%, 92% 0%, 8% 0%)',
        }}
      />

      <svg
        viewBox="0 0 134 96"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={topGradStart} />
            <stop offset="100%" stopColor={topGradEnd} />
          </linearGradient>
        </defs>

        {/* Ambient shadow */}
        <path
          d="M 67 27 L 116 55 Q 121 58 116 61 L 67 89 L 18 61 Q 13 58 18 55 Z"
          fill="rgba(43, 24, 30, 0.14)"
          transform="translate(0, 7)"
        />

        {/* Layer 1: Outer Diamond 3D Side Bevels (theme-reactive via CSS vars) */}
        <path
          d="M 15 53 L 67 83 L 67 91 L 15 61 Z"
          style={{ fill: 'var(--bg-well)' }}
        />
        <path
          d="M 119 53 L 67 83 L 67 91 L 119 61 Z"
          style={{ fill: 'var(--border-strong)' }}
        />

        {/* Layer 1: Outer Diamond Deck */}
        <path
          d="M 63 23 Q 67 21 71 23 L 116 49 Q 121 52 116 55 L 71 81 Q 67 83 63 81 L 18 55 Q 13 52 18 49 Z"
          style={{
            fill: 'var(--bg-elevated)',
            stroke: selected
              ? isCompleted
                ? 'var(--accent-teal)'
                : 'var(--accent-crimson)'
              : 'var(--border-strong)',
          }}
          strokeWidth={selected ? '2.4' : '1.4'}
        />

        {/* Layer 2: Elevated Inner Diamond 3D Side Bevels */}
        <path d="M 33 46 L 67 66 L 67 74 L 33 54 Z" fill={leftBevel} />
        <path d="M 101 46 L 67 66 L 67 74 L 101 54 Z" fill={rightBevel} />

        {/* Layer 2: Elevated Inner Diamond Tile */}
        <path
          d="M 63 27 Q 67 25 71 27 L 98 43 Q 102 45.5 98 48 L 71 64 Q 67 66 63 64 L 36 48 Q 32 45.5 36 43 Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="1.4"
        />
      </svg>

      {/* Crisp Centered White Icon */}
      <span
        className={`pointer-events-none absolute flex items-center justify-center text-white ${
          compact ? 'top-[27px]' : 'top-[35px]'
        }`}
      >
        {isCompleted ? (
          <Check className={compact ? 'h-4 w-4 stroke-[2.75]' : 'h-5 w-5 stroke-[2.75]'} />
        ) : kind === 'practice' ? (
          <Dumbbell className={compact ? 'h-3.5 w-3.5 -rotate-12' : 'h-4.5 w-4.5 -rotate-12'} />
        ) : kind === 'checkpoint' ? (
          <Award className={compact ? 'h-3.5 w-3.5' : 'h-4.5 w-4.5'} />
        ) : (
          <GraduationCap className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        )}
      </span>
    </div>
  );
};

interface LessonInspectorContentProps {
  node: CourseNode;
  progress: LearningProgress;
  onOpenNode: (nodeId: string, startStepIndex?: number) => void;
  onCloseMobile?: () => void;
}

const LessonInspectorContent: React.FC<LessonInspectorContentProps> = ({
  node,
  progress,
  onOpenNode,
  onCloseMobile,
}) => {
  const unit = getUnitById(node.unitId);
  const rec = progress.nodeProgress[node.id];
  const isCompleted = Boolean(rec?.completed);
  const savedStepIndex =
    !isCompleted && rec && rec.lastStepIndex > 0
      ? Math.min(rec.lastStepIndex, Math.max(0, node.steps.length - 1))
      : 0;
  const isMidLesson = savedStepIndex > 0;

  const questionSteps = node.steps
    .map((step, index) => ({ step, index }))
    .filter((item) => item.step.type === 'question');

  type SyllabusBlock =
    | { kind: 'concept'; key: string; title: string; beats: number; startIndex: number }
    | {
        kind: 'worked-example';
        key: string;
        weId: string;
        title: string;
        startIndex: number;
      }
    | {
        kind: 'questions';
        key: string;
        count: number;
        startIndex: number;
      };

  const syllabusBlocks: SyllabusBlock[] = [];
  node.steps.forEach((step, idx) => {
    if (step.type === 'concept') {
      const t = TEACH_LESSONS[step.teachLessonId];
      syllabusBlocks.push({
        kind: 'concept',
        key: step.id,
        title: t?.title ?? 'Core Concept',
        beats: t?.beats.length ?? 3,
        startIndex: idx,
      });
    } else if (step.type === 'worked-example') {
      const we = LESSON_WORKED_EXAMPLES[step.workedExampleId];
      syllabusBlocks.push({
        kind: 'worked-example',
        key: step.id,
        weId: step.workedExampleId,
        title: we?.title ?? 'Guided Example',
        startIndex: idx,
      });
    } else {
      const last = syllabusBlocks[syllabusBlocks.length - 1];
      if (last && last.kind === 'questions') {
        last.count += 1;
      } else {
        syllabusBlocks.push({
          kind: 'questions',
          key: step.id,
          count: 1,
          startIndex: idx,
        });
      }
    }
  });

  const masteredSet = new Set(progress.masteredQuestionIds);
  const masteredHere = questionSteps.filter(
    (q) => q.step.type === 'question' && masteredSet.has(q.step.questionId)
  ).length;

  const kindLabel =
    node.kind === 'practice'
      ? 'Practice'
      : node.kind === 'checkpoint'
        ? 'Checkpoint'
        : 'Lesson';

  return (
    <div data-testid="path-inspector-panel" data-selected-node={node.id}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold text-[var(--accent-crimson)]">
            Unit {unit?.index ?? 1} · {kindLabel} {node.code}
            {isCompleted && ` · Mastered (${rec?.bestAccuracy ?? 100}%)`}
            {isMidLesson && ` · Step ${savedStepIndex + 1}`}
          </p>
          <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
            {node.title}
          </h2>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close lesson details"
            className="theme-circle-btn cursor-pointer rounded-full p-2 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
        {node.subtitle}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] font-semibold text-[var(--text-muted)] tabular-nums">
        <span>~{node.estimatedMinutes} min</span>
        {questionSteps.length > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-[var(--accent-teal)]">
              {masteredHere}/{questionSteps.length} problems solved
            </span>
          </>
        )}
      </div>

      {node.reagents.length > 0 && (
        <p className="mt-2 text-[11.5px] font-medium text-[var(--text-secondary)]">
          <span className="font-bold text-[var(--text-primary)]">Key reagents:</span>{' '}
          {node.reagents.join(' · ')}
        </p>
      )}

      {/* Clean Student Lesson Outline */}
      <div className="theme-viewport-well mt-4 space-y-2 rounded-2xl p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-primary)]">
          <span>Inside This Lesson</span>
          <span className="font-mono tabular-nums text-[var(--text-muted)]">
            {node.steps.length} steps
          </span>
        </div>

        <div className="space-y-1.5">
          {syllabusBlocks.map((block) => {
            if (block.kind === 'concept') {
              return (
                <button
                  key={block.key}
                  type="button"
                  onClick={() => {
                    playSoftClick();
                    onOpenNode(node.id, block.startIndex);
                  }}
                  className="theme-btn flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--accent-crimson)]" />
                    <span className="truncate font-semibold text-[var(--text-primary)]">
                      Learn: {block.title}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-[var(--accent-crimson)] tabular-nums">
                    {block.beats} ideas
                  </span>
                </button>
              );
            }
            if (block.kind === 'worked-example') {
              return (
                <button
                  key={block.key}
                  type="button"
                  data-testid={`inspector-jump-${block.weId}`}
                  onClick={() => {
                    playSoftClick();
                    onOpenNode(node.id, block.startIndex);
                  }}
                  className="theme-btn flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--accent-teal)]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]" />
                    <span className="truncate font-semibold text-[var(--text-primary)]">
                      Guided Example: {block.title}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-[var(--accent-teal)] tabular-nums">
                    Step {block.startIndex + 1}
                  </span>
                </button>
              );
            }
            return (
              <button
                key={block.key}
                type="button"
                onClick={() => {
                  playSoftClick();
                  onOpenNode(node.id, block.startIndex);
                }}
                className="theme-btn flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent-amber)]" />
                  <span className="truncate font-semibold text-[var(--text-primary)]">
                    Practice: {block.count}{' '}
                    {block.count === 1 ? 'Problem' : 'Problems'}
                  </span>
                </span>
                <span className="shrink-0 text-[10.5px] font-bold text-[var(--text-muted)]">
                  Start
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="mt-5">
        <button
          type="button"
          data-testid="inspector-start-btn"
          onClick={() => {
            playSoftClick();
            onOpenNode(node.id, savedStepIndex);
          }}
          className="theme-btn-primary flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
        >
          <Play className="h-4 w-4 fill-current" />
          <span>
            {isMidLesson
              ? `Resume Step ${savedStepIndex + 1} of ${node.steps.length}`
              : isCompleted
                ? `Review ${node.code}`
                : `Start ${kindLabel} ${node.code}`}
          </span>
        </button>
      </div>
    </div>
  );
};

export const IsometricCoursePath: React.FC<IsometricCoursePathProps> = ({
  progress,
  chapterId = 'chem-ape',
  initialUnitFilter = 'all',
  pathSeed,
  searchQuery,
  targetNodeId,
  scrollRequestId = 0,
  onClearSearch,
  onStartRandomDrill,
  onOpenNode,
  onOpenMistakeReview,
}) => {
  const [selectedUnitFilter, setSelectedUnitFilter] =
    useState<string>(initialUnitFilter);
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');
  const [viewLayout, setViewLayout] = useState<'path' | 'outline'>(() => {
    if (typeof window === 'undefined') return 'path';
    return window.localStorage.getItem('gooddex_path_layout_mode') === 'outline'
      ? 'outline'
      : 'path';
  });
  const [showScrollTopArrow, setShowScrollTopArrow] = useState(false);

  const handleSetViewLayout = (mode: 'path' | 'outline') => {
    playSoftClick();
    setViewLayout(mode);
    try {
      window.localStorage.setItem('gooddex_path_layout_mode', mode);
    } catch {
      // ignore quota/private mode
    }
  };

  const savedReturnScrollRef = useRef<number | null>(null);

  // Live measured width of the path column so BOTH desktop & mobile zig-zag stay 100% bounded!
  const stageColumnRef = useRef<HTMLDivElement | null>(null);
  const [measuredStageWidth, setMeasuredStageWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return 580;
    return Math.max(310, Math.min(640, window.innerWidth - 36));
  });

  useEffect(() => {
    const el = stageColumnRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = Math.floor(el.getBoundingClientRect().width);
      if (w >= 280) {
        setMeasuredStageWidth(Math.min(660, w));
      }
    };

    updateWidth();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const recommendedNode = useMemo(
    () => getRecommendedNextNode(progress),
    [progress]
  );

  const lastActiveNodeId = useMemo(() => {
    const inProgress = ALL_COURSE_NODES.find((node) => {
      if (node.availability !== 'available') return false;
      const rec = progress.nodeProgress[node.id];
      return Boolean(rec && !rec.completed && rec.lastStepIndex > 0);
    });
    return inProgress ? inProgress.id : recommendedNode.id;
  }, [progress.nodeProgress, recommendedNode.id]);

  const activeChapter = useMemo(() => getChapterById(chapterId), [chapterId]);
  const chapterUnits = useMemo(
    () => getUnitsForChapter(chapterId),
    [chapterId]
  );

  const liveUnits: CourseUnit[] = useMemo(
    () =>
      chapterUnits
        .map((u) => ({
          ...u,
          nodes: u.nodes.filter((n) => n.availability === 'available'),
        }))
        .filter((u) => u.nodes.length > 0),
    [chapterUnits]
  );

  const comingSoonUnits = useMemo(
    () =>
      chapterUnits.filter(
        (u) => !u.nodes.some((n) => n.availability === 'available')
      ),
    [chapterUnits]
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    targetNodeId || lastActiveNodeId
  );
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);

  useEffect(() => {
    const validFilter =
      initialUnitFilter === 'all' ||
      liveUnits.some((u) => u.id === initialUnitFilter)
        ? initialUnitFilter
        : 'all';
    setSelectedUnitFilter(validFilter);
    const chapterNodeIds = new Set(
      liveUnits.flatMap((u) => u.nodes.map((n) => n.id))
    );
    if (targetNodeId && chapterNodeIds.has(targetNodeId)) {
      setSelectedNodeId(targetNodeId);
    } else if (validFilter !== 'all') {
      const unit = liveUnits.find((u) => u.id === validFilter);
      if (unit && unit.nodes.length > 0) {
        setSelectedNodeId(unit.nodes[0].id);
      }
    } else if (!chapterNodeIds.has(selectedNodeId)) {
      const firstPlayable = liveUnits
        .flatMap((u) => u.nodes)
        .find((n) => n.availability === 'available');
      if (firstPlayable) setSelectedNodeId(firstPlayable.id);
    }
  }, [initialUnitFilter, liveUnits, selectedNodeId, targetNodeId]);

  const summary = useMemo(
    () => getOverallProgressSummary(progress),
    [progress]
  );

  const filteredNodeIds = useMemo(() => {
    const playable = ALL_COURSE_NODES.filter(
      (n) => n.availability === 'available'
    );
    const byQuery = filterNodesByQuery(playable, searchQuery);
    const byMastery = byQuery.filter((node) => {
      if (masteryFilter === 'all') return true;
      const rec = progress.nodeProgress[node.id];
      const isMastered = Boolean(rec?.completed);
      const isInProgress = !isMastered && Boolean(rec && rec.lastStepIndex > 0);
      if (masteryFilter === 'mastered') return isMastered;
      if (masteryFilter === 'in-progress') return isInProgress;
      return !isMastered && !isInProgress;
    });
    return new Set(byMastery.map((n) => n.id));
  }, [searchQuery, masteryFilter, progress.nodeProgress]);

  const visibleUnits: CourseUnit[] = useMemo(() => {
    return liveUnits
      .filter((u) => selectedUnitFilter === 'all' || u.id === selectedUnitFilter)
      .map((u) => ({
        ...u,
        nodes: u.nodes.filter((n) => filteredNodeIds.has(n.id)),
      }))
      .filter((u) => u.nodes.length > 0);
  }, [filteredNodeIds, liveUnits, selectedUnitFilter]);

  const selectedNode: CourseNode = useMemo(() => {
    const chapterNodes = liveUnits.flatMap((u) => u.nodes);
    const found = chapterNodes.find(
      (n) => n.id === selectedNodeId && n.availability === 'available'
    );
    if (found) return found;
    if (chapterNodes.some((n) => n.id === recommendedNode.id)) {
      return recommendedNode;
    }
    return (
      chapterNodes.find((n) => n.availability === 'available') ?? recommendedNode
    );
  }, [liveUnits, selectedNodeId, recommendedNode]);

  const isCompactStage = measuredStageWidth < 460;

  const evaluateScrollArrow = React.useCallback(() => {
    const sixthNode = document.querySelector<HTMLElement>(
      '[data-path-order="5"]'
    );
    if (sixthNode) {
      const rect = sixthNode.getBoundingClientRect();
      setShowScrollTopArrow(
        window.scrollY > 180 && rect.top <= window.innerHeight * 0.85
      );
    } else {
      setShowScrollTopArrow(window.scrollY > 560);
    }
  }, []);

  // Scroll smoothly JUST ABOVE the last/target lesson when navigating from Home/Chapter
  useEffect(() => {
    const focusId = targetNodeId || lastActiveNodeId;
    if (!focusId) return;
    setSelectedNodeId(focusId);

    let raf2 = 0;
    let t1 = 0;
    let t2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const targetEl = document.querySelector<HTMLElement>(
          `[data-testid="path-node-${focusId}"]`
        );
        if (!targetEl) return;
        const rect = targetEl.getBoundingClientRect();
        const scrollTop = Math.max(0, rect.top + window.scrollY - 136);
        savedReturnScrollRef.current = scrollTop;
        window.scrollTo({ top: scrollTop, behavior: 'smooth' });
        t1 = window.setTimeout(evaluateScrollArrow, 400);
        t2 = window.setTimeout(evaluateScrollArrow, 850);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [scrollRequestId, targetNodeId, lastActiveNodeId, evaluateScrollArrow]);

  // Show upward scroll arrow smoothly once scrolled 6+ lessons below the top
  useEffect(() => {
    evaluateScrollArrow();
    window.addEventListener('scroll', evaluateScrollArrow, { passive: true });
    window.addEventListener('scrollend', evaluateScrollArrow, { passive: true });
    window.addEventListener('resize', evaluateScrollArrow, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluateScrollArrow);
      window.removeEventListener('scrollend', evaluateScrollArrow);
      window.removeEventListener('resize', evaluateScrollArrow);
    };
  }, [visibleUnits, pathSeed, evaluateScrollArrow]);

  const handleScrollToTop = () => {
    playSoftClick();
    savedReturnScrollRef.current = window.scrollY;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(evaluateScrollArrow, 750);
  };

  const handleTopContinueScroll = () => {
    playSoftClick();
    if (
      savedReturnScrollRef.current !== null &&
      savedReturnScrollRef.current >= 120
    ) {
      window.scrollTo({
        top: savedReturnScrollRef.current,
        behavior: 'smooth',
      });
      return;
    }
    const focusId = lastActiveNodeId || selectedNode.id;
    const targetEl = document.querySelector<HTMLElement>(
      `[data-testid="path-node-${focusId}"]`
    );
    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      const dest = Math.max(0, rect.top + window.scrollY - 136);
      window.scrollTo({ top: dest, behavior: 'smooth' });
    }
  };

  let runningNodeOrder = 0;

  return (
    <div
      data-testid="isometric-course-path"
      className="relative min-h-[calc(100dvh-64px)] w-full overflow-x-clip"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-4 pt-5 pb-28 sm:px-8 sm:pt-7">
        {/* Row 1: Unit Filter Pills */}
        <div
          className="-mx-2 flex items-center gap-1.5 overflow-x-auto px-2 py-1"
          role="group"
          aria-label="Filter course units"
        >
          <button
            type="button"
            onClick={() => {
              playSoftClick();
              setSelectedUnitFilter('all');
            }}
            aria-pressed={selectedUnitFilter === 'all'}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
              selectedUnitFilter === 'all'
                ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-xs'
                : 'theme-btn text-[var(--text-secondary)]'
            }`}
          >
            All Units
          </button>
          {liveUnits.map((unit) => (
            <button
              key={unit.id}
              type="button"
              onClick={() => {
                playSoftClick();
                setSelectedUnitFilter(unit.id);
                if (unit.nodes[0]) setSelectedNodeId(unit.nodes[0].id);
              }}
              aria-pressed={selectedUnitFilter === unit.id}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                selectedUnitFilter === unit.id
                  ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-xs'
                  : 'theme-btn text-[var(--text-secondary)]'
              }`}
            >
              Unit {unit.index}
            </button>
          ))}
        </div>

        {/* Row 2: Mastery Filter Pill Well + Top Continue & Random Drill */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
          <div
            className="theme-pill-well inline-flex flex-wrap items-center gap-1 rounded-full p-1"
            role="group"
            aria-label="Filter lessons by mastery status"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'in-progress', label: 'In Progress' },
                { id: 'mastered', label: 'Mastered' },
                { id: 'unstarted', label: 'Unstarted' },
              ] as const
            ).map((tab) => {
              const active = masteryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`mastery-filter-${tab.id}`}
                  aria-pressed={active}
                  onClick={() => {
                    playSoftClick();
                    setMasteryFilter(tab.id);
                  }}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-bold transition-all ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Path vs Outline View Toggle */}
            <div
              className="theme-pill-well inline-flex items-center gap-0.5 rounded-full p-1"
              role="group"
              aria-label="Course view layout"
            >
              <button
                type="button"
                data-testid="path-layout-path"
                aria-pressed={viewLayout === 'path'}
                onClick={() => handleSetViewLayout('path')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-bold whitespace-nowrap transition-all ${
                  viewLayout === 'path'
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Path</span>
              </button>
              <button
                type="button"
                data-testid="path-layout-outline"
                aria-pressed={viewLayout === 'outline'}
                onClick={() => handleSetViewLayout('outline')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-bold whitespace-nowrap transition-all ${
                  viewLayout === 'outline'
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Outline</span>
              </button>
            </div>

            {viewLayout === 'path' && (
              <button
                type="button"
                data-testid="path-top-continue-btn"
                onClick={handleTopContinueScroll}
                className="theme-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                <span>Continue</span>
              </button>
            )}

            <button
              type="button"
              data-testid="random-drill-btn"
              onClick={() => {
                playSoftClick();
                onStartRandomDrill();
              }}
              className="theme-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-[var(--accent-crimson)]"
            >
              <Dices className="h-3.5 w-3.5" />
              <span>Random Drill</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Workspace: Bounded Unpredictable Zig-Zag Path (8 cols) + Sticky Inspector (4 cols) */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div ref={stageColumnRef} className="min-w-0 lg:col-span-8">
            {visibleUnits.length === 0 ? (
              <div className="theme-card rounded-[26px] p-8 text-center">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  No lessons matched your active filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClearSearch();
                    setSelectedUnitFilter('all');
                    setMasteryFilter('all');
                  }}
                  className="theme-btn mt-4 cursor-pointer rounded-full px-4 py-2 text-xs font-bold text-[var(--accent-crimson)]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {visibleUnits.map((unit) => {
                  const unitStats = getUnitCompletionStats(unit.nodes, progress);
                  const layout = buildBoundedIsoLayout(
                    unit.id,
                    unit.nodes.map((n) => n.title),
                    measuredStageWidth,
                    pathSeed
                  );

                  return (
                    <section
                      key={unit.id}
                      aria-labelledby={`path-unit-${unit.id}`}
                      className="relative"
                    >
                      {/* Editorial Unit Header */}
                      <div className="mb-5 flex flex-col justify-between gap-1.5 border-b border-[var(--border-subtle)] pb-3 sm:flex-row sm:items-end">
                        <div>
                          <p className="font-mono text-xs font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
                            Unit {unit.index} · {unit.pdfScope}
                          </p>
                          <h1
                            id={`path-unit-${unit.id}`}
                            className="mt-0.5 text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                          >
                            {unit.title}
                          </h1>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-semibold text-[var(--text-muted)] tabular-nums whitespace-nowrap">
                          {unitStats.completedCount}/{unitStats.playableCount}{' '}
                          mastered
                        </span>
                      </div>

                      {/* Conditional Stage: Editorial Outline List OR Bounded Isometric Zig-Zag Path */}
                      {viewLayout === 'outline' ? (
                        <div
                          data-testid={`outline-stage-${unit.id}`}
                          className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        >
                          {unit.nodes.map((node) => {
                            const rec = progress.nodeProgress[node.id];
                            const isCompleted = Boolean(rec?.completed);
                            const isInProgress =
                              !isCompleted &&
                              Boolean(rec && rec.lastStepIndex > 0);
                            const isSelected = selectedNode.id === node.id;
                            const kindLabel =
                              node.kind === 'practice'
                                ? 'Practice'
                                : node.kind === 'checkpoint'
                                  ? 'Checkpoint'
                                  : 'Lesson';
                            const qCount = node.steps.filter(
                              (s) => s.type === 'question'
                            ).length;

                            return (
                              <div
                                key={node.id}
                                data-testid={`outline-row-${node.id}`}
                                onClick={() => {
                                  playSoftClick();
                                  setSelectedNodeId(node.id);
                                }}
                                className={`flex flex-col gap-2.5 px-4 py-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                                  isSelected
                                    ? 'bg-[var(--accent-crimson-soft)]/55'
                                    : 'hover:bg-[var(--surface-hover)]/50'
                                }`}
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] font-semibold text-[var(--text-muted)] tabular-nums">
                                    <span
                                      className={`font-bold ${
                                        isCompleted
                                          ? 'text-[var(--accent-teal)]'
                                          : 'text-[var(--accent-crimson)]'
                                      }`}
                                    >
                                      {node.code}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{kindLabel}</span>
                                    <span aria-hidden="true">·</span>
                                    <span>~{node.estimatedMinutes} min</span>
                                    {qCount > 0 && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span>{qCount} problems</span>
                                      </>
                                    )}
                                    {isCompleted && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-bold text-[var(--accent-teal)]">
                                          Mastered {rec?.bestAccuracy ?? 100}%
                                        </span>
                                      </>
                                    )}
                                    {isInProgress && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-bold text-[var(--accent-amber)]">
                                          Step {(rec?.lastStepIndex ?? 0) + 1}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                  <h3 className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                                    {node.title}
                                  </h3>
                                  {node.reagents.length > 0 && (
                                    <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                                      {node.reagents.join(' · ')}
                                    </p>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    playSoftClick();
                                    onOpenNode(
                                      node.id,
                                      !isCompleted ? (rec?.lastStepIndex ?? 0) : 0
                                    );
                                  }}
                                  className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap ${
                                    isCompleted
                                      ? 'theme-btn text-[var(--accent-teal)]'
                                      : 'theme-btn-primary'
                                  }`}
                                >
                                  <Play className="h-3.5 w-3.5 fill-current" />
                                  <span>
                                    {isInProgress
                                      ? 'Resume'
                                      : isCompleted
                                        ? 'Review'
                                        : 'Start'}
                                  </span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                      /* UNIFIED BOUNDED UNPREDICTABLE ZIG-ZAG STAGE (Desktop, Tablet & Mobile) */
                      <div
                        data-testid={`iso-stage-${unit.id}`}
                        data-path-seed={pathSeed}
                        className="relative mx-auto overflow-hidden"
                        style={{
                          width: layout.stageWidth,
                          height: layout.stageHeight,
                        }}
                      >
                        {/* Continuous Dual-Rail 30° Isometric SVG Track */}
                        <svg
                          viewBox={`0 0 ${layout.stageWidth} ${layout.stageHeight}`}
                          className="pointer-events-none absolute inset-0 h-full w-full"
                          aria-hidden="true"
                        >
                          <path
                            d={layout.pathD}
                            fill="none"
                            style={{ stroke: 'var(--bg-well)' }}
                            strokeWidth={isCompactStage ? '13' : '16'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d={layout.pathD}
                            fill="none"
                            style={{ stroke: 'var(--bg-elevated)' }}
                            strokeWidth={isCompactStage ? '7' : '8.5'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d={layout.pathD}
                            fill="none"
                            style={{ stroke: 'var(--accent-crimson)' }}
                            strokeOpacity="0.72"
                            strokeWidth={isCompactStage ? '2.6' : '3.2'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>

                        {/* Bounded Pedestals + Independently Clamped Floating Pill Plaques */}
                        {unit.nodes.map((node, idx) => {
                          const pos = layout.nodes[idx];
                          if (!pos) return null;

                          const orderIndex = runningNodeOrder++;
                          const rec = progress.nodeProgress[node.id];
                          const isCompleted = Boolean(rec?.completed);
                          const isRecommended = node.id === recommendedNode.id;
                          const isLastLesson = node.id === lastActiveNodeId;
                          const isSelected = selectedNode.id === node.id;

                          const state: IsoPedestalProps['state'] = isCompleted
                            ? 'completed'
                            : isRecommended
                              ? 'active'
                              : 'available';

                          const dotColor = isCompleted
                            ? 'var(--accent-teal)'
                            : 'var(--accent-crimson)';

                          const handleSelectNode = () => {
                            playSoftClick();
                            setSelectedNodeId(node.id);
                            if (
                              typeof window !== 'undefined' &&
                              window.innerWidth < 1024
                            ) {
                              setMobileInspectorOpen(true);
                            }
                          };

                          return (
                            <React.Fragment key={node.id}>
                              {/* 3D Isometric Pedestal Tile */}
                              <div
                                data-path-order={orderIndex}
                                className="absolute z-10 flex flex-col items-center"
                                style={{
                                  left: pos.x,
                                  top: pos.y,
                                  transform: isCompactStage
                                    ? 'translate(-50%, -44px)'
                                    : 'translate(-50%, -54px)',
                                }}
                              >
                                {isLastLesson && (
                                  <span
                                    aria-hidden="true"
                                    className={`animate-last-lesson-ring pointer-events-none absolute rounded-2xl border-2 border-[var(--accent-crimson)]/65 ${
                                      isCompactStage
                                        ? 'top-[10px] h-[58px] w-[58px]'
                                        : 'top-[12px] h-[74px] w-[74px]'
                                    }`}
                                  />
                                )}
                                <button
                                  type="button"
                                  data-testid={`path-node-${node.id}`}
                                  data-last-lesson={isLastLesson ? 'true' : undefined}
                                  onClick={handleSelectNode}
                                  onDoubleClick={() =>
                                    onOpenNode(node.id, rec?.lastStepIndex ?? 0)
                                  }
                                  aria-pressed={isSelected}
                                  aria-label={`${node.code} ${node.title}`}
                                  className="group relative flex cursor-pointer flex-col items-center rounded-2xl focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
                                >
                                  <div className="transition-transform duration-200 group-hover:-translate-y-1">
                                    <IsoPedestalVisual
                                      kind={node.kind}
                                      state={state}
                                      selected={isSelected}
                                      compact={isCompactStage}
                                      uid={node.id}
                                    />
                                  </div>
                                </button>
                              </div>

                              {/* Independently Clamped Floating Pill Plaque (NEVER clips outside stageWidth) */}
                              <button
                                type="button"
                                data-testid={`path-plaque-${node.id}`}
                                onClick={handleSelectNode}
                                onDoubleClick={() =>
                                  onOpenNode(node.id, rec?.lastStepIndex ?? 0)
                                }
                                aria-label={`Inspect ${node.title}`}
                                style={{
                                  left: pos.x + pos.plaqueShiftX,
                                  top: pos.y + (isCompactStage ? 28 : 34),
                                  transform: 'translateX(-50%)',
                                  maxWidth: `${pos.plaqueMaxWidth}px`,
                                }}
                                className={`absolute z-20 flex w-max cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                                  isSelected
                                    ? 'border-[var(--accent-crimson)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card-hover)] ring-2 ring-[var(--accent-crimson)]/15'
                                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)]'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: dotColor }}
                                />
                                <span className="truncate text-[12.5px] font-bold text-[var(--text-primary)] sm:text-[13px]">
                                  {node.title}
                                </span>
                                {isLastLesson && (
                                  <span className="shrink-0 rounded-full bg-[var(--accent-crimson-soft)] px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold tracking-wide text-[var(--accent-crimson)] uppercase">
                                    Last
                                  </span>
                                )}
                              </button>
                            </React.Fragment>
                          );
                        })}
                      </div>
                      )}
                    </section>
                  );
                })}

                {selectedUnitFilter === 'all' &&
                  masteryFilter === 'all' &&
                  searchQuery.trim() === '' &&
                  comingSoonUnits.length > 0 && (
                    <section
                      aria-label="More chapters coming soon"
                      className="theme-card rounded-[24px] p-5"
                    >
                      <p className="font-mono text-xs font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                        More Units Coming Soon
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {comingSoonUnits.map((u) => (
                          <div
                            key={u.id}
                            className="theme-viewport-well rounded-2xl px-4 py-3"
                          >
                            <p className="font-mono text-[11px] font-bold text-[var(--text-muted)]">
                              Unit {u.index}
                            </p>
                            <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
                              {u.title}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
              </div>
            )}
          </div>

          {/* Right Column (Desktop Sticky): Clean Lesson Inspector */}
          <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
            <div className="theme-card rounded-[28px] p-6">
              <LessonInspectorContent
                node={selectedNode}
                progress={progress}
                onOpenNode={onOpenNode}
              />

              {summary.mistakeCount > 0 && (
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={onOpenMistakeReview}
                    data-testid="path-review-mistakes-btn"
                    className="flex w-full cursor-pointer items-center justify-between text-xs font-bold text-[var(--accent-crimson)] hover:opacity-80"
                  >
                    <span>
                      Review {summary.mistakeCount} missed{' '}
                      {summary.mistakeCount === 1 ? 'problem' : 'problems'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Mobile Bottom Sheet Lesson Inspector */}
        {mobileInspectorOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-3 backdrop-blur-xs lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={`Lesson details for ${selectedNode.title}`}
            onClick={() => setMobileInspectorOpen(false)}
          >
            <div
              className="theme-modal animate-modal-spring overscroll-contain max-h-[82dvh] w-full max-w-[520px] overflow-y-auto rounded-[28px] p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <LessonInspectorContent
                node={selectedNode}
                progress={progress}
                onOpenNode={(id, idx) => {
                  setMobileInspectorOpen(false);
                  onOpenNode(id, idx);
                }}
                onCloseMobile={() => setMobileInspectorOpen(false)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Smooth Floating Upward Arrow (appears when scrolled 6+ lessons below top) */}
      <button
        type="button"
        data-testid="path-scroll-top-btn"
        onClick={handleScrollToTop}
        aria-label="Scroll to top controls"
        aria-hidden={!showScrollTopArrow}
        tabIndex={showScrollTopArrow ? 0 : -1}
        className={`theme-circle-btn fixed right-5 bottom-6 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full shadow-lg transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
          showScrollTopArrow
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5 text-[var(--accent-crimson)]" />
      </button>
    </div>
  );
};
