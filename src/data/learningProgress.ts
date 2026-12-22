import {
  ALL_COURSE_NODES,
  PLAYABLE_COURSE_NODES,
  getNodeQuestionIds,
  getNodesForChapter,
  type CourseNode,
} from './courseGraph';

export const PROGRESS_STORAGE_KEY = 'organic_chem_course_progress_v2';
export const XP_PER_CORRECT_ANSWER = 15;
export const XP_NODE_COMPLETION_BONUS = 25;
/** Minimum accuracy required to mark a lesson/practice node Mastered (Completed) */
export const MASTERY_ACCURACY_THRESHOLD = 70;

export interface NodeProgressRecord {
  completed: boolean;
  bestAccuracy: number; // 0..100
  attempts: number;
  lastStepIndex: number;
  completedAt?: string;
}

export interface LearningProgress {
  xp: number;
  streakDays: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  /** Stable question IDs answered correctly on first try (or cleared in Mistake Review) */
  masteredQuestionIds: string[];
  /** Stable question IDs missed and awaiting spaced review */
  mistakeQueue: string[];
  /** Optional spaced review schedule (questionId -> YYYY-MM-DD next review date) */
  reviewDueDates: Record<string, string>;
  nodeProgress: Record<string, NodeProgressRecord>;
}

export function createInitialProgress(): LearningProgress {
  return {
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    masteredQuestionIds: [],
    mistakeQueue: [],
    reviewDueDates: {},
    nodeProgress: {},
  };
}

export function getTodayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(dateKey: string, days: number): string {
  const base = new Date(`${dateKey}T00:00:00Z`);
  if (Number.isNaN(base.getTime())) return dateKey;
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

function dayDiff(fromDate: string, toDate: string): number {
  const a = new Date(`${fromDate}T00:00:00Z`).getTime();
  const b = new Date(`${toDate}T00:00:00Z`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 999;
  return Math.round((b - a) / (24 * 60 * 60 * 1000));
}

export function touchDailyStreak(
  progress: LearningProgress,
  todayKey: string = getTodayKey()
): LearningProgress {
  if (progress.lastActiveDate === todayKey) {
    return progress;
  }
  if (!progress.lastActiveDate) {
    return {
      ...progress,
      streakDays: 1,
      lastActiveDate: todayKey,
    };
  }
  const diff = dayDiff(progress.lastActiveDate, todayKey);
  if (diff === 1) {
    return {
      ...progress,
      streakDays: progress.streakDays + 1,
      lastActiveDate: todayKey,
    };
  }
  if (diff <= 0) {
    return progress;
  }
  return {
    ...progress,
    streakDays: 1,
    lastActiveDate: todayKey,
  };
}

export interface QuestionAttemptOptions {
  /** True when the learner just clicked "Try Again" immediately after a wrong check on the same card */
  isImmediateRetry?: boolean;
  /** True when solving inside a dedicated Mistake Review session */
  isReviewSession?: boolean;
  todayKey?: string;
}

export function recordQuestionAttempt(
  progress: LearningProgress,
  questionId: string,
  isCorrect: boolean,
  todayKeyOrOptions: string | QuestionAttemptOptions = getTodayKey()
): { next: LearningProgress; xpAwarded: number } {
  const opts: QuestionAttemptOptions =
    typeof todayKeyOrOptions === 'string'
      ? { todayKey: todayKeyOrOptions }
      : todayKeyOrOptions;
  const todayKey = opts.todayKey ?? getTodayKey();
  const isImmediateRetry = Boolean(opts.isImmediateRetry);

  const touched = touchDailyStreak(progress, todayKey);
  const alreadyMastered = touched.masteredQuestionIds.includes(questionId);

  if (isCorrect) {
    // Immediate retry after seeing the wrong answer teaches the concept,
    // but keeps the question in mistakeQueue for genuine later recall!
    if (isImmediateRetry) {
      return {
        xpAwarded: 5,
        next: {
          ...touched,
          xp: touched.xp + 5,
        },
      };
    }

    const xpAwarded = alreadyMastered ? 5 : XP_PER_CORRECT_ANSWER;
    const masteredQuestionIds = alreadyMastered
      ? touched.masteredQuestionIds
      : [...touched.masteredQuestionIds, questionId];
    const mistakeQueue = touched.mistakeQueue.filter((id) => id !== questionId);
    const nextReviewDueDates = { ...touched.reviewDueDates };
    delete nextReviewDueDates[questionId];

    return {
      xpAwarded,
      next: {
        ...touched,
        xp: touched.xp + xpAwarded,
        masteredQuestionIds,
        mistakeQueue,
        reviewDueDates: nextReviewDueDates,
      },
    };
  }

  const mistakeQueue = touched.mistakeQueue.includes(questionId)
    ? touched.mistakeQueue
    : [...touched.mistakeQueue, questionId];
  return {
    xpAwarded: 0,
    next: {
      ...touched,
      mistakeQueue,
      reviewDueDates: {
        ...touched.reviewDueDates,
        [questionId]: addDays(todayKey, 1),
      },
    },
  };
}

export function recordNodeProgressStep(
  progress: LearningProgress,
  nodeId: string,
  stepIndex: number
): LearningProgress {
  const prev = progress.nodeProgress[nodeId];
  return {
    ...progress,
    nodeProgress: {
      ...progress.nodeProgress,
      [nodeId]: {
        completed: prev?.completed ?? false,
        bestAccuracy: prev?.bestAccuracy ?? 0,
        attempts: prev?.attempts ?? 0,
        lastStepIndex: stepIndex,
        completedAt: prev?.completedAt,
      },
    },
  };
}

export function completeCourseNode(
  progress: LearningProgress,
  nodeId: string,
  accuracyPercent: number,
  todayKey: string = getTodayKey()
): { next: LearningProgress; bonusXp: number; passedMastery: boolean } {
  const touched = touchDailyStreak(progress, todayKey);
  const prev = touched.nodeProgress[nodeId];
  const clamped = Math.max(0, Math.min(100, Math.round(accuracyPercent)));
  const passedMastery = clamped >= MASTERY_ACCURACY_THRESHOLD;
  const nowCompleted = Boolean(prev?.completed) || passedMastery;
  const isFirstCompletion = !prev?.completed && passedMastery;
  const bonusXp = isFirstCompletion ? XP_NODE_COMPLETION_BONUS : 0;

  return {
    bonusXp,
    passedMastery,
    next: {
      ...touched,
      xp: touched.xp + bonusXp,
      nodeProgress: {
        ...touched.nodeProgress,
        [nodeId]: {
          completed: nowCompleted,
          bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, clamped),
          attempts: (prev?.attempts ?? 0) + 1,
          lastStepIndex: 0,
          completedAt: nowCompleted ? (prev?.completedAt ?? todayKey) : prev?.completedAt,
        },
      },
    },
  };
}

export function getRecommendedNextNode(
  progress: LearningProgress
): CourseNode {
  for (const node of PLAYABLE_COURSE_NODES) {
    if (!progress.nodeProgress[node.id]?.completed) {
      return node;
    }
  }
  return PLAYABLE_COURSE_NODES[PLAYABLE_COURSE_NODES.length - 1];
}

export function getUnitCompletionStats(
  unitNodes: readonly CourseNode[],
  progress: LearningProgress
): {
  playableCount: number;
  completedCount: number;
  totalQuestions: number;
  masteredQuestions: number;
} {
  const playable = unitNodes.filter((n) => n.availability === 'available');
  const completedCount = playable.filter(
    (n) => progress.nodeProgress[n.id]?.completed
  ).length;
  const qIds = playable.flatMap((n) => getNodeQuestionIds(n));
  const masteredSet = new Set(progress.masteredQuestionIds);
  const masteredQuestions = qIds.filter((id) => masteredSet.has(id)).length;
  return {
    playableCount: playable.length,
    completedCount,
    totalQuestions: qIds.length,
    masteredQuestions,
  };
}

export function getOverallProgressSummary(progress: LearningProgress): {
  completedNodes: number;
  playableNodes: number;
  totalPlannedNodes: number;
  masteredQuestions: number;
  playableQuestions: number;
  mistakeCount: number;
} {
  const stats = getUnitCompletionStats(PLAYABLE_COURSE_NODES, progress);
  return {
    completedNodes: stats.completedCount,
    playableNodes: stats.playableCount,
    totalPlannedNodes: ALL_COURSE_NODES.length,
    masteredQuestions: stats.masteredQuestions,
    playableQuestions: stats.totalQuestions,
    mistakeCount: progress.mistakeQueue.length,
  };
}

export function getChapterProgressSummary(
  chapterId: string,
  progress: LearningProgress
): {
  completedNodes: number;
  playableNodes: number;
  masteredQuestions: number;
  playableQuestions: number;
} {
  const nodes = getNodesForChapter(chapterId, true);
  const stats = getUnitCompletionStats(nodes, progress);
  return {
    completedNodes: stats.completedCount,
    playableNodes: stats.playableCount,
    masteredQuestions: stats.masteredQuestions,
    playableQuestions: stats.totalQuestions,
  };
}

export function getRecommendedNextNodeForChapter(
  chapterId: string,
  progress: LearningProgress
): CourseNode | null {
  const playable = getNodesForChapter(chapterId, true);
  if (playable.length === 0) return null;
  for (const node of playable) {
    if (!progress.nodeProgress[node.id]?.completed) {
      return node;
    }
  }
  return playable[playable.length - 1];
}

export function loadSavedProgress(
  storageKey: string = PROGRESS_STORAGE_KEY
): LearningProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastActiveDate:
        typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      masteredQuestionIds: Array.isArray(parsed.masteredQuestionIds)
        ? parsed.masteredQuestionIds.filter((x): x is string => typeof x === 'string')
        : [],
      mistakeQueue: Array.isArray(parsed.mistakeQueue)
        ? parsed.mistakeQueue.filter((x): x is string => typeof x === 'string')
        : [],
      reviewDueDates:
        parsed.reviewDueDates && typeof parsed.reviewDueDates === 'object'
          ? parsed.reviewDueDates
          : {},
      nodeProgress:
        parsed.nodeProgress && typeof parsed.nodeProgress === 'object'
          ? parsed.nodeProgress
          : {},
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(
  progress: LearningProgress,
  storageKey: string = PROGRESS_STORAGE_KEY
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}
