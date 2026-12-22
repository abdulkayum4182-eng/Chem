/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  GooddexHeaderBar,
  type AppViewMode,
} from './components/GooddexHeaderBar';
import { HomeDashboard } from './components/HomeDashboard';
import { IsometricCoursePath } from './components/IsometricCoursePath';
import { LessonPlayer } from './components/LessonPlayer';
import { MistakeReviewView } from './components/MistakeReviewView';
import {
  ReferenceNotesView,
  type NotesTab,
} from './components/ReferenceNotesView';
import { SettingsModal } from './components/SettingsModal';
import {
  getSavedExplanationCount,
  removeAllSavedExplanations,
} from './data/chemistryExplainEngine';
import {
  ALL_COURSE_NODES,
  getChapterIdForUnit,
  getCourseNodeById,
  type CourseNode,
} from './data/courseGraph';
import {
  completeCourseNode,
  createInitialProgress,
  getRecommendedNextNode,
  loadSavedProgress,
  recordNodeProgressStep,
  recordQuestionAttempt,
  saveProgress,
  type LearningProgress,
  type QuestionAttemptOptions,
} from './data/learningProgress';
import { parsePageParam } from './data/reductionDeckData';
import {
  clearHighlightsAndPins,
  deleteAnnotation,
  loadStudyAnnotations,
  saveStudyAnnotations,
  toggleStepBookmark,
  type StudyAnnotationsState,
} from './data/studyAnnotations';
import {
  loadColorMode,
  loadPathLayoutSeed,
  saveColorMode,
  savePathLayoutSeed,
  type ThemeColorMode,
} from './utils/storageEngine';

interface InitialRoute {
  view: AppViewMode;
  activeNodeId: string | null;
  notesTab: NotesTab;
  inspect3d: boolean;
}

function readInitialRoute(): InitialRoute {
  if (typeof window === 'undefined') {
    return { view: 'home', activeNodeId: null, notesTab: 1, inspect3d: false };
  }
  const params = new URLSearchParams(window.location.search);
  const lessonParam = params.get('lesson');
  if (lessonParam) {
    const found = getCourseNodeById(lessonParam);
    if (found && found.availability === 'available') {
      return {
        view: 'home',
        activeNodeId: found.id,
        notesTab: 1,
        inspect3d: false,
      };
    }
  }
  const hasLegacyPage = params.has('page') || params.get('inspect3d') === '1';
  if (hasLegacyPage) {
    return {
      view: 'notes',
      activeNodeId: null,
      notesTab: parsePageParam(window.location.search),
      inspect3d: params.get('inspect3d') === '1',
    };
  }
  return { view: 'home', activeNodeId: null, notesTab: 1, inspect3d: false };
}

function AppShell() {
  const initial = useMemo(() => readInitialRoute(), []);
  const [colorMode, setColorMode] = useState<ThemeColorMode>(() =>
    loadColorMode()
  );
  const [pathSeed, setPathSeed] = useState<number>(() => loadPathLayoutSeed());
  const [progress, setProgress] = useState<LearningProgress>(() =>
    loadSavedProgress()
  );
  const [annotationsState, setAnnotationsState] =
    useState<StudyAnnotationsState>(() => loadStudyAnnotations());
  const [savedExplanationCount, setSavedExplanationCount] = useState<number>(
    () => getSavedExplanationCount()
  );

  const [viewMode, setViewMode] = useState<AppViewMode>(initial.view);
  const [notesInitialTab, setNotesInitialTab] = useState<NotesTab>(
    initial.notesTab
  );
  const [pathUnitFilter, setPathUnitFilter] = useState<string>('all');
  const [activeChapterId, setActiveChapterId] = useState<string>('chem-ape');
  const [homeSearchQuery, setHomeSearchQuery] = useState('');
  const [pathSearchQuery, setPathSearchQuery] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pathTargetNodeId, setPathTargetNodeId] = useState<string | null>(null);
  const [pathScrollRequestId, setPathScrollRequestId] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(
    initial.activeNodeId
  );
  const [activeStartStep, setActiveStartStep] = useState<number>(0);
  const [reviewQuestionIds, setReviewQuestionIds] = useState<string[] | null>(
    null
  );

  useEffect(() => {
    saveColorMode(colorMode);
  }, [colorMode]);

  useEffect(() => {
    savePathLayoutSeed(pathSeed);
  }, [pathSeed]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveStudyAnnotations(annotationsState);
  }, [annotationsState]);

  const refreshSavedExplanationCount = () => {
    setSavedExplanationCount(getSavedExplanationCount());
  };

  const handleChangeColorMode = (mode: ThemeColorMode) => {
    setColorMode(mode);
  };

  const handleToggleColorMode = () => {
    setColorMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleDeleteAnnotation = (annotationId: string) => {
    setAnnotationsState((prev) => deleteAnnotation(prev, annotationId));
  };

  const handleToggleBookmark = (payload: {
    lessonId: string;
    lessonTitle: string;
    stepIndex: number;
    stepLabel: string;
  }) => {
    setAnnotationsState((prev) => toggleStepBookmark(prev, payload).state);
  };

  const handleRemoveSavedExplanations = () => {
    removeAllSavedExplanations();
    refreshSavedExplanationCount();
  };

  const handleClearHighlightsAndPins = () => {
    setAnnotationsState((prev) => clearHighlightsAndPins(prev));
  };

  const handleReloadFromBackup = () => {
    setColorMode(loadColorMode());
    setPathSeed(loadPathLayoutSeed());
    setProgress(loadSavedProgress());
    setAnnotationsState(loadStudyAnnotations());
    refreshSavedExplanationCount();
  };

  const resumeTarget = useMemo(() => {
    const inProgress = ALL_COURSE_NODES.find((node) => {
      if (node.availability !== 'available') return false;
      const rec = progress.nodeProgress[node.id];
      return Boolean(rec && !rec.completed && rec.lastStepIndex > 0);
    });
    if (inProgress) {
      return {
        node: inProgress,
        stepIndex: progress.nodeProgress[inProgress.id].lastStepIndex,
        isMidLesson: true,
      };
    }
    return {
      node: getRecommendedNextNode(progress),
      stepIndex: 0,
      isMidLesson: false,
    };
  }, [progress]);

  const activeNode: CourseNode | null = useMemo(() => {
    if (reviewQuestionIds && reviewQuestionIds.length > 0) {
      return {
        id: `review-${reviewQuestionIds.join('-')}`,
        unitId: 'unit-1',
        kind: 'practice',
        availability: 'available',
        code: 'Review',
        title: 'Review Session',
        subtitle: 'Revisit missed problems until you master them.',
        estimatedMinutes: Math.max(2, reviewQuestionIds.length),
        reagents: [],
        pdfRange: 'Review Set',
        steps: reviewQuestionIds.map((questionId) => ({
          type: 'question',
          id: `review-step-${questionId}`,
          questionId,
        })),
      };
    }
    if (!activeNodeId) return null;
    const found = getCourseNodeById(activeNodeId);
    return found && found.availability === 'available' ? found : null;
  }, [activeNodeId, reviewQuestionIds]);

  const handleOpenNode = (nodeId: string, startStepIndex?: number) => {
    const saved = progress.nodeProgress[nodeId]?.lastStepIndex ?? 0;
    const nextStart =
      typeof startStepIndex === 'number' ? startStepIndex : saved;
    setReviewQuestionIds(null);
    setActiveNodeId(nodeId);
    setActiveStartStep(nextStart);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleStartRandomDrill = () => {
    const playable = ALL_COURSE_NODES.filter(
      (n) => n.availability === 'available'
    );
    if (playable.length === 0) return;
    const unmastered = playable.filter((n) => !progress.nodeProgress[n.id]?.completed);
    const pool = unmastered.length > 0 ? unmastered : playable;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const firstQuestionIdx = picked.steps.findIndex((s) => s.type === 'question');
    handleOpenNode(picked.id, firstQuestionIdx >= 0 ? firstQuestionIdx : 0);
  };

  const handleStartReview = (ids: string[]) => {
    if (ids.length === 0) return;
    setActiveNodeId(null);
    setActiveStartStep(0);
    setReviewQuestionIds([...ids]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleExitPlayer = () => {
    const wasReview = Boolean(reviewQuestionIds);
    setActiveNodeId(null);
    setReviewQuestionIds(null);
    refreshSavedExplanationCount();
    if (wasReview) {
      setViewMode('mistakes');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleStepChange = (stepIndex: number) => {
    if (!activeNodeId || reviewQuestionIds) return;
    setProgress((prev) => recordNodeProgressStep(prev, activeNodeId, stepIndex));
  };

  const handleRecordQuestionResult = (
    questionId: string,
    isCorrect: boolean,
    options?: QuestionAttemptOptions
  ): number => {
    const res = recordQuestionAttempt(progress, questionId, isCorrect, options);
    setProgress(res.next);
    return res.xpAwarded;
  };

  const handleCompleteNode = (
    nodeId: string,
    accuracyPercent: number
  ): { bonusXp: number; passedMastery: boolean } => {
    const res = completeCourseNode(progress, nodeId, accuracyPercent);
    setProgress(res.next);
    return { bonusXp: res.bonusXp, passedMastery: res.passedMastery };
  };

  const handleResetProgress = () => {
    setProgress(createInitialProgress());
  };

  const handleOpenCoursePath = (
    unitId?: string,
    targetNodeId?: string,
    chapterId?: string
  ) => {
    const resolvedChapter =
      chapterId ??
      (unitId && unitId !== 'all' ? getChapterIdForUnit(unitId) : activeChapterId);
    setActiveChapterId(resolvedChapter);
    setPathUnitFilter(unitId ?? 'all');
    setPathTargetNodeId(targetNodeId ?? resumeTarget.node.id);
    setPathScrollRequestId((prev) => prev + 1);
    setViewMode('path');
  };

  const handleOpenReferenceNotes = (openPins = false) => {
    setNotesInitialTab(openPins ? 'pins' : 1);
    setViewMode('notes');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigateMenu = (target: 'home' | 'mistakes' | 'notes') => {
    if (target === 'notes') {
      setNotesInitialTab(
        annotationsState.annotations.length > 0 ||
          annotationsState.bookmarks.length > 0
          ? 'pins'
          : 1
      );
    }
    setViewMode(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (activeNode) {
    return (
      <LessonPlayer
        node={activeNode}
        initialStepIndex={activeStartStep}
        isReviewSession={Boolean(reviewQuestionIds)}
        annotationsState={annotationsState}
        onToggleBookmark={handleToggleBookmark}
        onStepChange={handleStepChange}
        onRecordQuestionResult={handleRecordQuestionResult}
        onCompleteNode={handleCompleteNode}
        onExit={handleExitPlayer}
        onOpenNextNode={(nextId) => handleOpenNode(nextId, 0)}
      />
    );
  }

  const headerSearch =
    viewMode === 'home'
      ? {
          id: 'home-search-input',
          testId: 'home-search-input',
          value: homeSearchQuery,
          onChange: setHomeSearchQuery,
          placeholder: 'Search lessons, reagents, or mechanisms…',
          ariaLabel: 'Search lessons, topics, or reagents',
        }
      : viewMode === 'path'
        ? {
            id: 'path-reagent-search',
            testId: 'path-reagent-search',
            value: pathSearchQuery,
            onChange: setPathSearchQuery,
            placeholder: 'Filter reagent or topic…',
            ariaLabel: 'Filter reagent or topic',
          }
        : undefined;

  const headerViewTitle =
    viewMode === 'mistakes'
      ? 'Review Mistakes'
      : viewMode === 'notes'
        ? 'Reaction Notes & Pins'
        : undefined;

  return (
    <div className="gooddex-dot-canvas flex min-h-dvh w-full flex-col">
      <GooddexHeaderBar
        activeView={viewMode}
        mistakeCount={progress.mistakeQueue.length}
        annotationsCount={annotationsState.annotations.length}
        colorMode={colorMode}
        search={headerSearch}
        viewTitle={headerViewTitle}
        onToggleColorMode={handleToggleColorMode}
        onNavigateMenu={handleNavigateMenu}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="flex-1">
        {viewMode === 'home' && (
          <HomeDashboard
            progress={progress}
            searchQuery={homeSearchQuery}
            savedAnnotationsCount={annotationsState.annotations.length}
            onClearSearch={() => setHomeSearchQuery('')}
            onOpenNode={handleOpenNode}
            onOpenCoursePath={handleOpenCoursePath}
            onOpenMistakeReview={() => handleNavigateMenu('mistakes')}
            onOpenReferenceNotes={handleOpenReferenceNotes}
          />
        )}

        {viewMode === 'path' && (
          <IsometricCoursePath
            progress={progress}
            chapterId={activeChapterId}
            initialUnitFilter={pathUnitFilter}
            pathSeed={pathSeed}
            searchQuery={pathSearchQuery}
            targetNodeId={pathTargetNodeId}
            scrollRequestId={pathScrollRequestId}
            onClearSearch={() => setPathSearchQuery('')}
            onStartRandomDrill={handleStartRandomDrill}
            onOpenNode={handleOpenNode}
            onOpenMistakeReview={() => handleNavigateMenu('mistakes')}
          />
        )}

        {viewMode === 'mistakes' && (
          <MistakeReviewView
            mistakeIds={progress.mistakeQueue}
            onStartReviewAll={() => handleStartReview(progress.mistakeQueue)}
            onStartSingleQuestion={(qId) => handleStartReview([qId])}
            onReturnToPath={() => handleOpenCoursePath(pathUnitFilter)}
          />
        )}

        {viewMode === 'notes' && (
          <ReferenceNotesView
            key={`${notesInitialTab}-${annotationsState.annotations.length}`}
            initialPage={notesInitialTab}
            initial3DOpen={initial.inspect3d}
            annotationsState={annotationsState}
            onJumpToLessonStep={(lessonId, stepIndex) =>
              handleOpenNode(lessonId, stepIndex)
            }
            onDeleteAnnotation={handleDeleteAnnotation}
            onRemoveBookmark={(lessonId, stepIndex) =>
              handleToggleBookmark({
                lessonId,
                lessonTitle: '',
                stepIndex,
                stepLabel: '',
              })
            }
          />
        )}
      </main>

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        colorMode={colorMode}
        savedExplanationCount={savedExplanationCount}
        savedAnnotationsCount={annotationsState.annotations.length}
        mistakeCount={progress.mistakeQueue.length}
        onChangeColorMode={handleChangeColorMode}
        onRemoveSavedExplanations={handleRemoveSavedExplanations}
        onClearHighlightsAndPins={handleClearHighlightsAndPins}
        onReloadFromBackup={handleReloadFromBackup}
        onResetProgress={handleResetProgress}
        onOpenMistakeReview={() => handleNavigateMenu('mistakes')}
        onOpenReferenceNotes={handleOpenReferenceNotes}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
