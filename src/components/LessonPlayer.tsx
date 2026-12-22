import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { MechanismCanvas } from '../mechanism/MechanismCanvas';
import { ChemVisualStage } from '../mechanism/ChemVisualStage';
import {
  getMcqSolutionMechanism,
  getMcqVisual,
} from '../mechanism/mechanismRegistry';
import {
  collectTextbookChemSpecs,
  collectTextbookVisualKeys,
} from '../data/textbookBlocks';
import { TextbookBlocks } from './TextbookBlocks';
import {
  QUESTION_BY_ID,
  getNextPlayableNode,
  getNodeWorkedExampleIds,
  getUnitById,
  type CourseNode,
  type LessonStep,
} from '../data/courseGraph';
import {
  MASTERY_ACCURACY_THRESHOLD,
  type QuestionAttemptOptions,
} from '../data/learningProgress';
import {
  evaluateNumericalAttempt,
  toggleOptionSelection,
  type McqOptionLetter,
  type McqQuestion,
} from '../data/mcqQuestionsData';
import {
  buildShuffledQuestionView,
  evaluateShuffledAttempt,
} from '../data/pedagogyEngine';
import {
  isStepBookmarked,
  type StudyAnnotationsState,
} from '../data/studyAnnotations';
import { TEACH_LESSONS } from '../data/teachLessonsData';
import { LESSON_WORKED_EXAMPLES } from '../data/workedExamplesLessons';
import {
  playCorrectSound,
  playPinSound,
  playSoftClick,
  playWrongSound,
} from '../utils/soundEngine';
import { AnnotatedText } from './AnnotatedText';
import { McqVisual } from './McqVisualsPartB';
import { TeachThemView } from './TeachThemView';
import { WorkedExampleStepView } from './WorkedExampleStepView';

export interface LessonPlayerProps {
  /** Either a standard course node or a synthetic review session */
  node: CourseNode;
  /** Optional saved or requested starting step index (0-based) */
  initialStepIndex?: number;
  isReviewSession?: boolean;
  annotationsState: StudyAnnotationsState;
  onToggleBookmark: (payload: {
    lessonId: string;
    lessonTitle: string;
    stepIndex: number;
    stepLabel: string;
  }) => void;
  onStepChange?: (stepIndex: number) => void;
  onRecordQuestionResult: (
    questionId: string,
    isCorrect: boolean,
    options?: QuestionAttemptOptions
  ) => number;
  onCompleteNode: (
    nodeId: string,
    accuracyPercent: number
  ) => { bonusXp: number; passedMastery: boolean };
  onExit: () => void;
  onOpenNextNode?: (nextNodeId: string) => void;
}

interface StepAttempt {
  selectedLetters: McqOptionLetter[];
  numericalInput: string;
  submitted: boolean;
  isCorrect: boolean;
  hadPriorWrongAttempt: boolean;
  firstTryCorrect: boolean | null;
  xpAwarded: number;
  hintVisible: boolean;
  whyOpen: boolean;
}

function emptyAttempt(): StepAttempt {
  return {
    selectedLetters: [],
    numericalInput: '',
    submitted: false,
    isCorrect: false,
    hadPriorWrongAttempt: false,
    firstTryCorrect: null,
    xpAwarded: 0,
    hintVisible: false,
    whyOpen: false,
  };
}

function clampStepIndex(raw: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, Math.floor(raw)));
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  node,
  initialStepIndex = 0,
  isReviewSession = false,
  annotationsState,
  onToggleBookmark,
  onStepChange,
  onRecordQuestionResult,
  onCompleteNode,
  onExit,
  onOpenNextNode,
}) => {
  const totalSteps = node.steps.length;
  const clampedInitial = clampStepIndex(initialStepIndex, totalSteps);

  const [stepIndex, setStepIndex] = useState(clampedInitial);
  const [maxReachedStep, setMaxReachedStep] = useState(clampedInitial);
  const [revealedBeatsByStep, setRevealedBeatsByStep] = useState<
    Record<string, number>
  >({});
  const [solvedWorkedExamples, setSolvedWorkedExamples] = useState<
    Record<string, boolean>
  >({});
  const [attemptsByStep, setAttemptsByStep] = useState<
    Record<string, StepAttempt>
  >({});
  const [sessionXp, setSessionXp] = useState(0);
  const [finished, setFinished] = useState(false);
  const [completionBonus, setCompletionBonus] = useState(0);
  const [passedMastery, setPassedMastery] = useState(true);
  const [examplePeekOpen, setExamplePeekOpen] = useState(false);
  const [activePeekExampleId, setActivePeekExampleId] = useState<string | null>(
    null
  );
  const [solutionNotesOpen, setSolutionNotesOpen] = useState(false);

  const whyPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const start = clampStepIndex(initialStepIndex, node.steps.length);
    setStepIndex(start);
    setMaxReachedStep(start);
    setRevealedBeatsByStep({});
    setSolvedWorkedExamples({});
    setAttemptsByStep({});
    setSessionXp(0);
    setFinished(false);
    setCompletionBonus(0);
    setPassedMastery(true);
    setExamplePeekOpen(false);
    setActivePeekExampleId(null);
    setSolutionNotesOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [node.id, initialStepIndex, node.steps.length]);

  const navigateToStep = (nextIdx: number) => {
    const clamped = clampStepIndex(nextIdx, totalSteps);
    setStepIndex(clamped);
    setMaxReachedStep((prev) => Math.max(prev, clamped));
    setExamplePeekOpen(false);
    setSolutionNotesOpen(false);
    onStepChange?.(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unit = getUnitById(node.unitId);
  const accentHex = unit?.accentHex ?? '#C81E3A';
  const currentStep: LessonStep | undefined = node.steps[stepIndex];

  const lessonAnnotations = useMemo(
    () => annotationsState.annotations.filter((a) => a.lessonId === node.id),
    [annotationsState.annotations, node.id]
  );

  const byBlock = (blockId: string) =>
    lessonAnnotations.filter((a) => a.blockId === blockId);

  const lessonWorkedExampleIds = useMemo(
    () => getNodeWorkedExampleIds(node),
    [node]
  );

  const relevantWorkedExampleId = useMemo(() => {
    if (lessonWorkedExampleIds.length === 0) return null;
    for (let i = stepIndex; i >= 0; i--) {
      const s = node.steps[i];
      if (s?.type === 'worked-example') {
        return s.workedExampleId;
      }
    }
    return lessonWorkedExampleIds[0];
  }, [lessonWorkedExampleIds, node.steps, stepIndex]);

  const questionStepIds = useMemo(
    () => node.steps.filter((s) => s.type === 'question').map((s) => s.id),
    [node.steps]
  );
  const currentQuestionNumber =
    currentStep?.type === 'question'
      ? questionStepIds.indexOf(currentStep.id) + 1
      : 0;
  const totalQuestionsInNode = questionStepIds.length;

  const activeTeachLesson =
    currentStep?.type === 'concept'
      ? TEACH_LESSONS[currentStep.teachLessonId] ?? null
      : null;

  const activeWorkedExample =
    currentStep?.type === 'worked-example'
      ? LESSON_WORKED_EXAMPLES[currentStep.workedExampleId] ?? null
      : null;

  const activeQuestion: McqQuestion | null =
    currentStep?.type === 'question'
      ? QUESTION_BY_ID[currentStep.questionId] ?? null
      : null;

  const shuffledView = useMemo(() => {
    if (!activeQuestion || activeQuestion.mode === 'numerical') return null;
    return buildShuffledQuestionView(activeQuestion);
  }, [activeQuestion]);

  const currentRevealedBeats =
    currentStep?.type === 'concept'
      ? revealedBeatsByStep[currentStep.id] ?? 1
      : 1;
  const totalTeachBeats = activeTeachLesson?.beats.length ?? 1;
  const hasMoreTeachBeats =
    currentStep?.type === 'concept' && currentRevealedBeats < totalTeachBeats;

  const isWorkedExampleLocked =
    currentStep?.type === 'worked-example' &&
    !solvedWorkedExamples[currentStep.id];

  const currentAttempt: StepAttempt = currentStep
    ? attemptsByStep[currentStep.id] ?? emptyAttempt()
    : emptyAttempt();

  const showColor = currentAttempt.submitted || currentAttempt.whyOpen;

  const currentStepTypeLabel =
    currentStep?.type === 'concept'
      ? 'Learn'
      : currentStep?.type === 'worked-example'
        ? 'Guided Example'
        : `Problem ${currentQuestionNumber || 1}`;

  const stepBookmarked = isStepBookmarked(annotationsState, node.id, stepIndex);

  const evaluation = useMemo(() => {
    if (!activeQuestion || !shuffledView || !currentAttempt.submitted) {
      return null;
    }
    return evaluateShuffledAttempt(
      activeQuestion,
      shuffledView,
      currentAttempt.selectedLetters
    );
  }, [
    activeQuestion,
    shuffledView,
    currentAttempt.selectedLetters,
    currentAttempt.submitted,
  ]);

  const updateAttempt = (updater: (prev: StepAttempt) => StepAttempt) => {
    if (!currentStep) return;
    setAttemptsByStep((prev) => ({
      ...prev,
      [currentStep.id]: updater(prev[currentStep.id] ?? emptyAttempt()),
    }));
  };

  const handleToggleOption = (displayLetter: McqOptionLetter) => {
    if (!activeQuestion || currentAttempt.submitted) return;
    playSoftClick();
    updateAttempt((prev) => ({
      ...prev,
      selectedLetters: toggleOptionSelection(
        prev.selectedLetters,
        displayLetter,
        activeQuestion.mode
      ),
    }));
  };

  const isNumericalReady =
    activeQuestion?.mode === 'numerical' &&
    currentAttempt.numericalInput.trim().length > 0 &&
    Number.isFinite(Number(currentAttempt.numericalInput.trim()));
  const canCheckQuestion =
    activeQuestion?.mode === 'numerical'
      ? Boolean(isNumericalReady)
      : currentAttempt.selectedLetters.length > 0;

  const handleCheck = () => {
    if (!activeQuestion || !canCheckQuestion) {
      return;
    }

    let isCorrect = false;
    if (activeQuestion.mode === 'numerical') {
      isCorrect = evaluateNumericalAttempt(
        activeQuestion,
        currentAttempt.numericalInput
      ).isCorrect;
    } else {
      if (!shuffledView || currentAttempt.selectedLetters.length === 0) {
        return;
      }
      isCorrect = evaluateShuffledAttempt(
        activeQuestion,
        shuffledView,
        currentAttempt.selectedLetters
      ).isCorrect;
    }

    if (isCorrect) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
    const isImmediateRetry = currentAttempt.hadPriorWrongAttempt;
    const earned = onRecordQuestionResult(activeQuestion.id, isCorrect, {
      isImmediateRetry,
      isReviewSession,
    });
    if (earned > 0) {
      setSessionXp((x) => x + earned);
    }
    updateAttempt((prev) => ({
      ...prev,
      submitted: true,
      isCorrect,
      hadPriorWrongAttempt: prev.hadPriorWrongAttempt || !isCorrect,
      firstTryCorrect:
        prev.firstTryCorrect === null ? isCorrect : prev.firstTryCorrect,
      xpAwarded: earned,
      whyOpen: !isCorrect,
    }));

    if (!isCorrect) {
      requestAnimationFrame(() => {
        whyPanelRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      });
    }
  };

  const handleRetryCurrent = () => {
    playSoftClick();
    updateAttempt((prev) => ({
      ...emptyAttempt(),
      hadPriorWrongAttempt: true,
      firstTryCorrect: prev.firstTryCorrect,
      hintVisible: prev.hintVisible,
    }));
  };

  const handleAdvanceTeachOrContinue = () => {
    if (isWorkedExampleLocked) return;
    playSoftClick();

    if (currentStep?.type === 'concept' && hasMoreTeachBeats) {
      setRevealedBeatsByStep((prev) => ({
        ...prev,
        [currentStep.id]: Math.min(
          totalTeachBeats,
          (prev[currentStep.id] ?? 1) + 1
        ),
      }));
      return;
    }

    if (stepIndex < totalSteps - 1) {
      navigateToStep(stepIndex + 1);
      return;
    }

    const questionSteps = node.steps.filter((s) => s.type === 'question');
    const firstTryCorrectCount = questionSteps.filter(
      (s) => attemptsByStep[s.id]?.firstTryCorrect === true
    ).length;
    const accuracy =
      questionSteps.length > 0
        ? Math.round((firstTryCorrectCount / questionSteps.length) * 100)
        : 100;

    if (!isReviewSession) {
      const res = onCompleteNode(node.id, accuracy);
      setCompletionBonus(res.bonusXp);
      setPassedMastery(res.passedMastery);
      setSessionXp((x) => x + res.bonusXp);
    } else {
      setPassedMastery(true);
    }
    setFinished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartLesson = () => {
    playSoftClick();
    setStepIndex(0);
    setMaxReachedStep(0);
    setRevealedBeatsByStep({});
    setSolvedWorkedExamples({});
    setAttemptsByStep({});
    setSessionXp(0);
    setFinished(false);
    setCompletionBonus(0);
    setPassedMastery(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === 'Escape' && examplePeekOpen) {
        setExamplePeekOpen(false);
        return;
      }
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (activeQuestion && !currentAttempt.submitted && !examplePeekOpen) {
        if (e.key.toLowerCase() === 'h') {
          e.preventDefault();
          playSoftClick();
          updateAttempt((prev) => ({ ...prev, hintVisible: !prev.hintVisible }));
          return;
        }
        const map: Record<string, McqOptionLetter> = {
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
          a: 'A',
          b: 'B',
          c: 'C',
          d: 'D',
        };
        const letter = map[e.key.toLowerCase()];
        if (letter) {
          handleToggleOption(letter);
          return;
        }
      }

      if (e.key === 'Enter' && !examplePeekOpen) {
        if (currentStep?.type === 'concept') {
          e.preventDefault();
          handleAdvanceTeachOrContinue();
        } else if (
          currentStep?.type === 'worked-example' &&
          !isWorkedExampleLocked
        ) {
          e.preventDefault();
          handleAdvanceTeachOrContinue();
        } else if (activeQuestion) {
          if (
            !currentAttempt.submitted &&
            currentAttempt.selectedLetters.length > 0
          ) {
            e.preventDefault();
            handleCheck();
          } else if (currentAttempt.submitted) {
            e.preventDefault();
            handleAdvanceTeachOrContinue();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const nextNode = !isReviewSession ? getNextPlayableNode(node.id) : null;

  const peekExampleToShow = useMemo(() => {
    const chosenId = activePeekExampleId ?? relevantWorkedExampleId;
    if (!chosenId) return null;
    return LESSON_WORKED_EXAMPLES[chosenId] ?? null;
  }, [activePeekExampleId, relevantWorkedExampleId]);

  if (finished) {
    const questionSteps = node.steps.filter((s) => s.type === 'question');
    const firstTryCorrectCount = questionSteps.filter(
      (s) => attemptsByStep[s.id]?.firstTryCorrect === true
    ).length;
    const missedCount = questionSteps.length - firstTryCorrectCount;
    const accuracy =
      questionSteps.length > 0
        ? Math.round((firstTryCorrectCount / questionSteps.length) * 100)
        : 100;

    return (
      <div
        data-testid="lesson-complete-screen"
        className="gooddex-dot-canvas mx-auto flex min-h-dvh w-full flex-col items-center justify-center px-4 py-12"
      >
        <div className="theme-card animate-modal-spring w-full max-w-[640px] rounded-[28px] p-7 text-center sm:p-10">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-sm"
            style={{
              backgroundColor: passedMastery ? '#0F9D8A' : '#D97706',
            }}
          >
            {passedMastery ? (
              <Trophy className="h-8 w-8" />
            ) : (
              <RotateCcw className="h-7 w-7" />
            )}
          </div>

          <p
            className={`mt-5 font-mono text-xs font-bold ${
              passedMastery ? 'text-[var(--accent-teal)]' : 'text-[#D97706]'
            }`}
          >
            {isReviewSession
              ? 'Review Complete'
              : passedMastery
                ? `Lesson ${node.code} Mastered`
                : `Keep Practicing · ${MASTERY_ACCURACY_THRESHOLD}% Needed to Master`}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {node.title}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {passedMastery
              ? missedCount === 0
                ? 'Clean sweep — every problem solved accurately on the first try.'
                : `Lesson mastered! ${missedCount} missed ${missedCount === 1 ? 'problem was' : 'problems were'} saved in Review so you can revisit them anytime.`
              : `You scored ${accuracy}% on first tries (need ${MASTERY_ACCURACY_THRESHOLD}% to master this lesson). Missed problems are saved in Review—try another round once you review them.`}
          </p>

          <div className="theme-viewport-well mt-6 grid grid-cols-3 gap-3 rounded-2xl p-4 font-mono tabular-nums">
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                1st-Try Accuracy
              </div>
              <div
                className={`mt-1 text-xl font-bold ${
                  passedMastery ? 'text-[var(--accent-teal)]' : 'text-[#D97706]'
                }`}
              >
                {accuracy}%
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                First-Try Hits
              </div>
              <div className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                {firstTryCorrectCount}/{questionSteps.length}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                XP Earned
              </div>
              <div className="mt-1 text-xl font-bold text-[var(--accent-crimson)]">
                +{sessionXp}
              </div>
            </div>
          </div>

          {completionBonus > 0 && (
            <p className="mt-3 text-xs font-semibold text-[var(--accent-teal)]">
              Includes +{completionBonus} XP mastery bonus
            </p>
          )}

          {(() => {
            const ruleItems = node.steps.flatMap((s) => {
              if (s.type === 'concept') {
                const t = TEACH_LESSONS[s.teachLessonId];
                return t?.ruleSummary
                  ? [{ label: t.title, rule: t.ruleSummary }]
                  : [];
              }
              return [];
            });
            if (ruleItems.length === 0) return null;
            return (
              <div
                data-testid="lesson-complete-rules"
                className="theme-viewport-well mt-6 rounded-2xl p-4 text-left"
              >
                <p className="font-mono text-[11px] font-bold tracking-wide text-[var(--accent-teal)] uppercase">
                  Rules Learned
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {ruleItems.map((item, idx) => (
                    <li key={idx}>
                      <strong className="font-bold text-[var(--text-primary)]">
                        {item.label}:
                      </strong>{' '}
                      {item.rule}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onExit}
              data-testid="complete-back-to-path-btn"
              className="theme-btn cursor-pointer rounded-2xl px-5 py-3 text-sm font-semibold text-[var(--text-primary)]"
            >
              Back to Course
            </button>
            {!passedMastery && !isReviewSession ? (
              <button
                type="button"
                onClick={handleRestartLesson}
                data-testid="complete-retry-lesson-btn"
                className="theme-btn-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Retry Lesson {node.code}</span>
              </button>
            ) : (
              nextNode &&
              onOpenNextNode && (
                <button
                  type="button"
                  onClick={() => onOpenNextNode(nextNode.id)}
                  data-testid="complete-next-lesson-btn"
                  className="theme-btn-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold"
                >
                  <span>
                    Next: {nextNode.code} {nextNode.title}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="lesson-player"
      className="gooddex-dot-canvas flex min-h-dvh w-full flex-col"
    >
      {/* Focused Top Segmented Step Bar + Step Bookmark Ribbon */}
      <header className="pt-safe sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[920px] items-center gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={onExit}
            data-testid="lesson-exit-btn"
            aria-label="Exit lesson"
            className="theme-circle-btn flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Segmented Clickable Step Progress Bar */}
          <div
            className="flex flex-1 items-center gap-1.5"
            role="navigation"
            aria-label="Lesson steps"
          >
            {node.steps.map((step, idx) => {
              const isCurrent = idx === stepIndex;
              const attempt = attemptsByStep[step.id];
              const isDone =
                idx < stepIndex ||
                (step.type === 'question' && Boolean(attempt?.submitted));
              const canClick =
                idx <= maxReachedStep ||
                step.type === 'concept' ||
                step.type === 'worked-example';

              let segmentColor = 'bg-[var(--border-strong)]';
              if (isCurrent) {
                segmentColor =
                  step.type === 'worked-example'
                    ? 'bg-[var(--accent-teal)]'
                    : 'bg-[var(--accent-crimson)]';
              } else if (step.type === 'question' && attempt?.submitted) {
                segmentColor = attempt.isCorrect
                  ? 'bg-[var(--accent-teal)]'
                  : 'bg-[var(--accent-crimson)]';
              } else if (isDone) {
                segmentColor = 'bg-[var(--accent-teal)]/75';
              }

              const label =
                step.type === 'concept'
                  ? `Step ${idx + 1}: Learn`
                  : step.type === 'worked-example'
                    ? `Step ${idx + 1}: Guided Example`
                    : `Step ${idx + 1}: Practice Problem`;

              return (
                <div
                  key={step.id}
                  className="flex flex-1 flex-col items-center gap-1"
                >
                  <button
                    type="button"
                    disabled={!canClick}
                    onClick={() => canClick && navigateToStep(idx)}
                    title={label}
                    aria-label={label}
                    aria-current={isCurrent ? 'step' : undefined}
                    data-testid={`lesson-segment-${idx}`}
                    className={`h-2.5 w-full rounded-full transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${segmentColor} ${
                      canClick ? 'cursor-pointer hover:opacity-90' : 'cursor-default'
                    } ${isCurrent ? 'scale-y-115' : ''}`}
                  />
                  {isCurrent &&
                    step.type === 'concept' &&
                    totalTeachBeats > 1 && (
                      <div
                        className="flex items-center justify-center gap-1"
                        aria-label={`Concept beat ${currentRevealedBeats} of ${totalTeachBeats}`}
                      >
                        {Array.from({ length: totalTeachBeats }).map((_, bi) => {
                          const revealed = bi < currentRevealedBeats;
                          return (
                            <span
                              key={bi}
                              className={`h-1 rounded-full transition-all duration-150 ${
                                revealed
                                  ? 'w-2.5 bg-[var(--accent-crimson)]'
                                  : 'w-1.5 bg-[var(--border-strong)]/60'
                              }`}
                            />
                          );
                        })}
                      </div>
                    )}
                </div>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-[var(--text-secondary)] tabular-nums whitespace-nowrap">
            <span className="hidden text-[var(--accent-crimson)] sm:inline">
              {currentStepTypeLabel}
            </span>
            <span
              data-testid="lesson-step-counter"
              className="text-[var(--text-primary)]"
            >
              {stepIndex + 1} / {totalSteps}
            </span>
            {sessionXp > 0 && (
              <span className="font-bold text-[var(--accent-teal)]">
                +{sessionXp} XP
              </span>
            )}

            <button
              type="button"
              data-testid="lesson-bookmark-btn"
              aria-pressed={stepBookmarked}
              aria-label={
                stepBookmarked ? 'Remove step bookmark' : 'Bookmark this step'
              }
              title={
                stepBookmarked ? 'Remove step bookmark' : 'Bookmark this step'
              }
              onClick={() => {
                playPinSound();
                onToggleBookmark({
                  lessonId: node.id,
                  lessonTitle: `${node.code} ${node.title}`,
                  stepIndex,
                  stepLabel: currentStepTypeLabel,
                });
              }}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition-all ${
                stepBookmarked
                  ? 'border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]'
                  : 'theme-circle-btn'
              }`}
            >
              {stepBookmarked ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Lesson Stage (wider desktop container for split Worked Example & visual Practice cards) */}
      <main
        className={`mx-auto w-full flex-1 px-3.5 pt-4 pb-40 sm:px-6 sm:pt-6 ${
          currentStep?.type === 'worked-example' ||
          (currentStep?.type === 'question' &&
            Boolean(activeQuestion?.promptVisualKey))
            ? 'max-w-[1120px]'
            : 'max-w-[860px]'
        }`}
      >
        {currentStep?.type === 'concept' && activeTeachLesson && (
          <TeachThemView
            lesson={activeTeachLesson}
            revealedBeats={currentRevealedBeats}
            accentHex={accentHex}
            annotations={lessonAnnotations}
          />
        )}

        {currentStep?.type === 'worked-example' && activeWorkedExample && (
          <WorkedExampleStepView
            example={activeWorkedExample}
            accentHex={accentHex}
            annotations={lessonAnnotations}
            onSolved={() =>
              setSolvedWorkedExamples((prev) => ({
                ...prev,
                [currentStep.id]: true,
              }))
            }
          />
        )}

        {currentStep?.type === 'question' &&
          activeQuestion &&
          (activeQuestion.mode === 'numerical' || shuffledView) && (
          <article
            data-testid="lesson-question-card"
            data-question-id={activeQuestion.id}
            data-colored={showColor ? 'true' : 'false'}
            className="theme-card rounded-[26px] p-4 sm:p-6 lg:p-7"
          >
            {/* Desktop Two-Column Split when a prompt diagram is present */}
            <div
              className={
                activeQuestion.promptVisualKey
                  ? 'grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-7'
                  : ''
              }
            >
              {/* Left Column: Question Header, Prompt & Skeletal SVG Stage */}
              <div
                className={
                  activeQuestion.promptVisualKey
                    ? 'min-w-0 lg:sticky lg:top-20 lg:col-span-6'
                    : ''
                }
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[var(--text-muted)]">
                    <span
                      data-testid="lesson-problem-number"
                      className="font-bold text-[var(--text-primary)] tabular-nums"
                    >
                      Problem {currentQuestionNumber} of {totalQuestionsInNode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeQuestion.mode === 'numerical'
                        ? 'Numerical Value'
                        : activeQuestion.mode === 'multiple'
                          ? 'Multiple Correct (Select all that apply)'
                          : 'Single Correct'}
                    </span>
                    {isReviewSession && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-[var(--accent-crimson)]">
                          Review
                        </span>
                      </>
                    )}
                  </div>

                  <h1
                    data-block-id={`q-${activeQuestion.id}-prompt`}
                    className="mt-2 max-w-[76ch] whitespace-pre-line text-base font-extrabold leading-snug tracking-tight text-[var(--text-primary)] sm:text-lg"
                  >
                    <AnnotatedText
                      text={activeQuestion.prompt}
                      annotations={byBlock(`q-${activeQuestion.id}-prompt`)}
                    />
                  </h1>
                </div>

                {activeQuestion.promptWriteup && activeQuestion.promptWriteup.length > 0 && (
                  <div className="mt-3.5">
                    <TextbookBlocks
                      blocks={activeQuestion.promptWriteup}
                      colored={showColor}
                      testId="lesson-prompt-writeup"
                    />
                  </div>
                )}

                {/* Exact-Orientation Skeletal SVG Stage */}
                {activeQuestion.promptVisualKey && (
                  <div
                    data-testid="lesson-prompt-visual"
                    data-colored={showColor ? 'true' : 'false'}
                    className="chem-svg-plate theme-viewport-well mt-3.5 overflow-hidden rounded-[20px] p-2.5 sm:p-4"
                  >
                    <McqVisual
                      visualKey={activeQuestion.promptVisualKey}
                      colored={showColor}
                    />
                  </div>
                )}

                {/* Text-Only Hint Disclosure */}
                {currentAttempt.hintVisible && (
                  <div
                    data-testid="lesson-hint-box"
                    data-block-id={`q-${activeQuestion.id}-hint`}
                    className="mt-3.5 rounded-2xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-[var(--accent-amber)]">
                      <Lightbulb className="h-3.5 w-3.5" />
                      <span>Hint</span>
                    </div>
                    <p className="mt-1 whitespace-pre-line">
                      <AnnotatedText
                        text={activeQuestion.hint}
                        annotations={byBlock(`q-${activeQuestion.id}-hint`)}
                      />
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Numerical Entry or Shuffled Answer Option Grid */}
              <div
                className={
                  activeQuestion.promptVisualKey
                    ? 'min-w-0 lg:col-span-6'
                    : ''
                }
              >
            {activeQuestion.mode === 'numerical' ? (
              <div
                className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-5 ${
                  activeQuestion.promptVisualKey ? 'lg:mt-0' : 'mt-5'
                }`}
              >
                <label
                  htmlFor="lesson-numerical-input"
                  className="block text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]"
                >
                  Enter Integer / Numerical Answer
                </label>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <input
                    id="lesson-numerical-input"
                    data-testid="lesson-numerical-input"
                    type="text"
                    inputMode="decimal"
                    value={currentAttempt.numericalInput}
                    disabled={currentAttempt.submitted}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^-?\d*\.?\d*$/.test(val)) {
                        updateAttempt((prev) => ({
                          ...prev,
                          numericalInput: val,
                        }));
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !currentAttempt.submitted && canCheckQuestion) {
                        e.preventDefault();
                        handleCheck();
                      }
                    }}
                    placeholder="Type value..."
                    className={`w-48 rounded-xl border px-4 py-2.5 font-mono text-base font-bold outline-none transition-colors ${
                      currentAttempt.submitted
                        ? currentAttempt.isCorrect
                          ? 'border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]'
                          : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] focus:border-[var(--accent-crimson)]'
                    }`}
                  />
                  {activeQuestion.numericalUnit && (
                    <span className="font-mono text-sm font-bold text-[var(--text-secondary)]">
                      {activeQuestion.numericalUnit}
                    </span>
                  )}
                  {currentAttempt.submitted && (
                    <span
                      data-testid="lesson-numerical-result"
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        currentAttempt.isCorrect
                          ? 'text-[var(--accent-teal)]'
                          : 'text-[var(--accent-crimson)]'
                      }`}
                    >
                      {currentAttempt.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Matches {activeQuestion.numericalAnswer}</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          <span>
                            Expected answer: {activeQuestion.numericalAnswer}
                            {activeQuestion.numericalUnit
                              ? ` ${activeQuestion.numericalUnit}`
                              : ''}
                          </span>
                        </>
                      )}
                    </span>
                  )}
                </div>
              </div>
            ) : shuffledView ? (
              <div
                className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
                  activeQuestion.promptVisualKey ? 'lg:mt-0' : 'mt-5'
                }`}
                role="group"
                aria-label={`Answer choices for Problem ${currentQuestionNumber}`}
              >
                {shuffledView.items.map(({ displayLetter, option }) => {
                  const isSelected =
                    currentAttempt.selectedLetters.includes(displayLetter);
                  const fbState = evaluation
                    ? evaluation.optionStates[displayLetter]
                    : null;
                  const hasVisual = Boolean(option.visualKey);
                  const showVisualTextLabels = currentAttempt.submitted;

                  let stateStyle = 'theme-btn';
                  let badgeText: string | null = null;
                  let badgeColor = '';

                  if (fbState === 'correct') {
                    stateStyle =
                      'border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] ring-1 ring-[var(--accent-teal)]';
                    badgeText = 'Correct';
                    badgeColor = 'text-[var(--accent-teal)]';
                  } else if (fbState === 'wrong') {
                    stateStyle =
                      'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] ring-1 ring-[var(--accent-crimson)]';
                    badgeText = 'Wrong';
                    badgeColor = 'text-[var(--accent-crimson)]';
                  } else if (fbState === 'missed') {
                    stateStyle =
                      'border-dashed border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] ring-1 ring-[var(--accent-teal)]/50';
                    badgeText = 'Missed Correct';
                    badgeColor = 'text-[var(--accent-teal)]';
                  } else if (isSelected) {
                    stateStyle =
                      'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] ring-1 ring-[var(--accent-crimson)]';
                  }

                  return (
                    <button
                      key={displayLetter}
                      type="button"
                      data-testid={`lesson-opt-${displayLetter}`}
                      onClick={() => handleToggleOption(displayLetter)}
                      disabled={currentAttempt.submitted}
                      aria-pressed={isSelected}
                      aria-label={
                        hasVisual && !showVisualTextLabels
                          ? `Option ${displayLetter}`
                          : `Option ${displayLetter}: ${option.label}`
                      }
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                        currentAttempt.submitted
                          ? 'cursor-default'
                          : 'cursor-pointer'
                      } ${stateStyle}`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-xs font-bold ${
                              activeQuestion.mode === 'multiple'
                                ? 'rounded-md'
                                : 'rounded-full'
                            } ${
                              isSelected
                                ? 'border-[var(--accent-fill)] bg-[var(--accent-fill)] text-white'
                                : 'border-[var(--border-strong)] bg-[var(--bg-well)] text-[var(--text-primary)]'
                            }`}
                          >
                            {activeQuestion.mode === 'multiple' ? (
                              isSelected ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : null
                            ) : (
                              displayLetter
                            )}
                          </span>
                          {activeQuestion.mode === 'multiple' && (
                            <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                              ({displayLetter})
                            </span>
                          )}
                          {!hasVisual && (
                            <span className="text-sm font-semibold text-[var(--text-primary)]">
                              {option.label}
                            </span>
                          )}
                        </div>

                        {badgeText && (
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-bold whitespace-nowrap ${badgeColor}`}
                          >
                            {fbState === 'wrong' ? (
                              <XCircle className="h-3.5 w-3.5" />
                            ) : (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                            {badgeText}
                          </span>
                        )}
                      </div>

                      {option.visualKey && (
                        <div className="chem-svg-plate my-2.5 flex w-full items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--mcq-plate-fill)] px-2 py-2">
                          <McqVisual
                            visualKey={option.visualKey}
                            colored={showColor}
                          />
                        </div>
                      )}

                      {hasVisual && showVisualTextLabels && (
                        <div
                          data-testid={`lesson-opt-label-${displayLetter}`}
                          className="mt-1"
                        >
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            {option.label}
                          </p>
                          {option.sublabel && (
                            <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">
                              {option.sublabel}
                            </p>
                          )}
                        </div>
                      )}

                      {!hasVisual && showColor && option.sublabel && (
                        <p className="mt-1.5 pl-8 text-xs text-[var(--text-secondary)]">
                          {option.sublabel}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : null}
              </div>
            </div>

            {/* Expandable "Why?" Mechanism Deep-Dive */}
            {currentAttempt.submitted && currentAttempt.whyOpen && (
              <div
                ref={whyPanelRef}
                data-testid="lesson-why-panel"
                className="wv-beat-enter mt-6 scroll-mt-20 border-t border-[var(--border-subtle)] pt-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    {activeQuestion.title}
                  </h2>
                  <span
                    data-testid="lesson-why-answer-key"
                    className="font-mono text-xs font-bold text-[var(--accent-teal)]"
                  >
                    {activeQuestion.mode === 'numerical'
                      ? `Answer: ${activeQuestion.numericalAnswer}${activeQuestion.numericalUnit ? ` ${activeQuestion.numericalUnit}` : ''}`
                      : `Correct: ${shuffledView ? shuffledView.correctDisplayLetters.map((l) => `(${l})`).join(', ') : ''}`}
                  </span>
                </div>

                <p
                  data-block-id={`q-${activeQuestion.id}-verdict`}
                  className="mt-1.5 whitespace-pre-line text-sm font-semibold text-[var(--text-primary)]"
                >
                  <AnnotatedText
                    text={activeQuestion.verdict}
                    annotations={byBlock(`q-${activeQuestion.id}-verdict`)}
                  />
                </p>

                {(() => {
                  const mcqVisual =
                    getMcqVisual(activeQuestion.solutionVisualKey) ??
                    getMcqVisual(activeQuestion.id);
                  const mcqMech = mcqVisual
                    ? null
                    : getMcqSolutionMechanism(activeQuestion.solutionVisualKey) ??
                      getMcqSolutionMechanism(activeQuestion.id);

                  const fluidWriteup = activeQuestion.solutionWriteup;
                  if (fluidWriteup && fluidWriteup.length > 0) {
                    const embeddedKeys = collectTextbookVisualKeys(fluidWriteup);
                    const embeddedSpecs = collectTextbookChemSpecs(fluidWriteup);
                    const alreadyHasVisual =
                      embeddedSpecs.length > 0 ||
                      (activeQuestion.solutionVisualKey
                        ? embeddedKeys.includes(activeQuestion.solutionVisualKey)
                        : false);
                    const hasTrapCallout = fluidWriteup.some(
                      (b) => b.kind === 'callout' && b.tone === 'trap'
                    );

                    return (
                      <div className="mt-3.5 space-y-4">
                        {!alreadyHasVisual && mcqVisual && (
                          <ChemVisualStage
                            spec={mcqVisual}
                            testId="mcq-solution-visual-stage"
                          />
                        )}
                        {!alreadyHasVisual && !mcqVisual && mcqMech && (
                          <MechanismCanvas
                            scene={mcqMech}
                            variant="mcq-solution"
                            activeRowIndex={null}
                            testId="mcq-solution-mechanism-canvas"
                          />
                        )}
                        {!alreadyHasVisual && !mcqVisual && !mcqMech && activeQuestion.solutionVisualKey && (
                          <div className="chem-svg-plate theme-viewport-well overflow-hidden rounded-[20px] p-3 sm:p-4">
                            <McqVisual
                              visualKey={activeQuestion.solutionVisualKey}
                              colored={true}
                            />
                          </div>
                        )}

                        <TextbookBlocks
                          blocks={fluidWriteup}
                          colored={true}
                          testId="lesson-solution-fluid-writeup"
                        />

                        {!hasTrapCallout && activeQuestion.trapNote && (
                          <div
                            data-block-id={`q-${activeQuestion.id}-trap`}
                            className="rounded-2xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] p-3.5"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-amber)]">
                              <Lightbulb className="h-3.5 w-3.5" />
                              <span>Common Trap</span>
                            </div>
                            <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[var(--text-secondary)]">
                              <AnnotatedText
                                text={activeQuestion.trapNote}
                                annotations={byBlock(`q-${activeQuestion.id}-trap`)}
                              />
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  }

                  if (mcqVisual || mcqMech) {
                    return (
                      <div className="mt-3.5 space-y-4">
                        {mcqVisual ? (
                          <ChemVisualStage
                            spec={mcqVisual}
                            testId="mcq-solution-visual-stage"
                          />
                        ) : (
                          mcqMech && (
                            <MechanismCanvas
                              scene={mcqMech}
                              variant="mcq-solution"
                              activeRowIndex={null}
                              testId="mcq-solution-mechanism-canvas"
                            />
                          )
                        )}

                        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                          <div className="lg:col-span-7">
                            <button
                              type="button"
                              onClick={() => setSolutionNotesOpen((prev) => !prev)}
                              aria-expanded={solutionNotesOpen}
                              data-testid="lesson-solution-notes-toggle"
                              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                            >
                              <span>
                                {solutionNotesOpen
                                  ? 'Hide written step notes'
                                  : `Full step notes (${activeQuestion.solutionSteps.length})`}
                              </span>
                              {solutionNotesOpen ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            {solutionNotesOpen && (
                              <ol
                                data-testid="lesson-solution-notes-panel"
                                className="mt-2.5 space-y-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-clean)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                              >
                                {activeQuestion.solutionSteps.map((step, i) => {
                                  const bId = `q-${activeQuestion.id}-sol-${i}`;
                                  return (
                                    <li key={i} data-block-id={bId}>
                                      <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                                        {i + 1}.
                                      </span>{' '}
                                      <AnnotatedText
                                        text={step}
                                        annotations={byBlock(bId)}
                                      />
                                    </li>
                                  );
                                })}
                              </ol>
                            )}
                          </div>

                          <div className="lg:col-span-5">
                            <div
                              data-block-id={`q-${activeQuestion.id}-trap`}
                              className="rounded-2xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] p-3.5"
                            >
                              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-amber)]">
                                <Lightbulb className="h-3.5 w-3.5" />
                                <span>Common Trap</span>
                              </div>
                              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[var(--text-secondary)]">
                                <AnnotatedText
                                  text={activeQuestion.trapNote}
                                  annotations={byBlock(`q-${activeQuestion.id}-trap`)}
                                />
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <>
                      <div className="chem-svg-plate theme-viewport-well mt-3.5 overflow-hidden rounded-[20px] p-3 sm:p-4">
                        <McqVisual
                          visualKey={activeQuestion.solutionVisualKey}
                          colored={true}
                        />
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                        <div className="space-y-1.5 lg:col-span-8">
                          <h3 className="text-xs font-bold text-[var(--text-primary)]">
                            Step-by-Step Mechanism
                          </h3>
                          <ol className="space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                            {activeQuestion.solutionSteps.map((step, i) => {
                              const bId = `q-${activeQuestion.id}-sol-${i}`;
                              return (
                                <li key={i} data-block-id={bId}>
                                  <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                                    {i + 1}.
                                  </span>{' '}
                                  <AnnotatedText
                                    text={step}
                                    annotations={byBlock(bId)}
                                  />
                                </li>
                              );
                            })}
                          </ol>
                        </div>

                        <div className="lg:col-span-4">
                          <div
                            data-block-id={`q-${activeQuestion.id}-trap`}
                            className="rounded-2xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] p-3.5"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-amber)]">
                              <Lightbulb className="h-3.5 w-3.5" />
                              <span>Common Trap</span>
                            </div>
                            <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[var(--text-secondary)]">
                              <AnnotatedText
                                text={activeQuestion.trapNote}
                                annotations={byBlock(`q-${activeQuestion.id}-trap`)}
                              />
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </article>
        )}
      </main>

      {/* In-Lesson Guided Example Reference Peek Modal */}
      {examplePeekOpen && peekExampleToShow && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Guided Example Reference"
          onClick={() => setExamplePeekOpen(false)}
        >
          <div
            className="theme-modal animate-modal-spring max-h-[85dvh] w-full max-w-[740px] overflow-y-auto rounded-[26px] p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-[var(--accent-teal)]">
                  Guided Example Reference
                </span>
                {lessonWorkedExampleIds.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {lessonWorkedExampleIds.map((id, idx) => {
                      const active = id === peekExampleToShow.id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActivePeekExampleId(id)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                            active
                              ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]'
                              : 'theme-btn text-[var(--text-secondary)]'
                          }`}
                        >
                          Example {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <button
                type="button"
                data-testid="worked-example-peek-close-btn"
                onClick={() => setExamplePeekOpen(false)}
                aria-label="Close guided example reference"
                className="theme-circle-btn cursor-pointer rounded-xl p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <WorkedExampleStepView
              example={peekExampleToShow}
              accentHex={accentHex}
              compact={true}
            />
          </div>
        </div>
      )}

      {/* Docked Bottom Action & Feedback Drawer */}
      <div
        data-testid="lesson-bottom-drawer"
        className={`pb-safe fixed inset-x-0 bottom-0 z-30 border-t transition-colors duration-200 ${
          currentStep?.type === 'question' && currentAttempt.submitted
            ? currentAttempt.isCorrect
              ? 'border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)] backdrop-blur-md'
              : 'border-[var(--accent-crimson)]/35 bg-[var(--accent-crimson-soft)] backdrop-blur-md'
            : 'border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto max-w-[920px] px-3 py-2.5 sm:px-6 sm:py-3.5">
          {(currentStep?.type === 'concept' ||
            currentStep?.type === 'worked-example') && (
            <div className="flex items-center justify-between gap-3">
              {stepIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => navigateToStep(stepIndex - 1)}
                  className="theme-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <span className="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {currentStep.type === 'concept'
                    ? hasMoreTeachBeats
                      ? `Idea ${currentRevealedBeats} of ${totalTeachBeats}`
                      : 'Ready for the guided example'
                    : isWorkedExampleLocked
                      ? 'Choose an answer above to unlock Practice'
                      : 'Example complete — ready to practice'}
                </span>
              )}

              <div className="flex items-center gap-3">
                {stepIndex > 0 && isWorkedExampleLocked && (
                  <span className="hidden text-xs font-medium text-[var(--text-muted)] sm:inline">
                    Choose an answer above to unlock
                  </span>
                )}
                <button
                  type="button"
                  data-testid="lesson-continue-btn"
                  disabled={isWorkedExampleLocked}
                  onClick={handleAdvanceTeachOrContinue}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold whitespace-nowrap transition-all ${
                    isWorkedExampleLocked
                      ? 'cursor-not-allowed bg-[var(--bg-well)] text-[var(--text-muted)]'
                      : 'theme-btn-primary cursor-pointer'
                  }`}
                >
                  <span>
                    {currentStep.type === 'concept'
                      ? hasMoreTeachBeats
                        ? 'Continue'
                        : 'Try Guided Example'
                      : 'Start Practice'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep?.type === 'question' && !currentAttempt.submitted && (
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-2">
                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => navigateToStep(stepIndex - 1)}
                    aria-label="Previous step"
                    className="theme-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Back</span>
                  </button>
                )}

                <button
                  type="button"
                  data-testid="lesson-hint-btn"
                  onClick={() => {
                    playSoftClick();
                    updateAttempt((prev) => ({
                      ...prev,
                      hintVisible: !prev.hintVisible,
                    }));
                  }}
                  aria-expanded={currentAttempt.hintVisible}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold whitespace-nowrap ${
                    currentAttempt.hintVisible
                      ? 'border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                      : 'theme-btn text-[var(--text-primary)]'
                  }`}
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{currentAttempt.hintVisible ? 'Hide Hint' : 'Hint'}</span>
                </button>

                {relevantWorkedExampleId && (
                  <button
                    type="button"
                    data-testid="lesson-example-peek-btn"
                    onClick={() => {
                      playSoftClick();
                      setActivePeekExampleId(relevantWorkedExampleId);
                      setExamplePeekOpen(true);
                    }}
                    className="theme-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-[var(--accent-teal)]"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    <span>Example</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[11px] font-medium text-[var(--text-muted)] lg:inline">
                  {activeQuestion?.mode === 'numerical'
                    ? 'H hint · Enter check'
                    : '1–4 select · H hint · Enter check'}
                </span>
                <button
                  type="button"
                  data-testid="lesson-check-btn"
                  onClick={handleCheck}
                  disabled={!canCheckQuestion}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold whitespace-nowrap transition-all sm:px-7 ${
                    canCheckQuestion
                      ? 'theme-btn-primary cursor-pointer'
                      : 'cursor-not-allowed bg-[var(--bg-well)] text-[var(--text-muted)]'
                  }`}
                >
                  <Check className="h-4 w-4" />
                  <span>Check</span>
                </button>
              </div>
            </div>
          )}

          {currentStep?.type === 'question' && currentAttempt.submitted && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {currentAttempt.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-[var(--accent-teal)]" />
                      <span
                        data-testid="lesson-feedback-status"
                        className="text-base font-extrabold text-[var(--accent-teal)]"
                      >
                        Correct!
                      </span>
                      {currentAttempt.xpAwarded > 0 && (
                        <span className="font-mono text-xs font-bold text-[var(--accent-teal)] tabular-nums">
                          +{currentAttempt.xpAwarded} XP
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-[var(--accent-crimson)]" />
                      <span
                        data-testid="lesson-feedback-status"
                        className="text-base font-extrabold text-[var(--accent-crimson)]"
                      >
                        Not quite
                      </span>
                      <span className="text-xs font-medium text-[var(--accent-crimson)]">
                        · Saved to Review
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {!currentAttempt.isCorrect && (
                    <button
                      type="button"
                      data-testid="lesson-try-again-btn"
                      onClick={handleRetryCurrent}
                      className="theme-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[var(--accent-crimson)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Try Again</span>
                    </button>
                  )}
                  <button
                    type="button"
                    data-testid="lesson-why-btn"
                    onClick={() => {
                      playSoftClick();
                      const willOpen = !currentAttempt.whyOpen;
                      updateAttempt((prev) => ({
                        ...prev,
                        whyOpen: willOpen,
                      }));
                      if (willOpen) {
                        requestAnimationFrame(() => {
                          whyPanelRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        });
                      }
                    }}
                    aria-expanded={currentAttempt.whyOpen}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
                      currentAttempt.whyOpen
                        ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]'
                        : 'theme-btn text-[var(--text-primary)]'
                    }`}
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{currentAttempt.whyOpen ? 'Hide Why' : 'Why?'}</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                data-testid="lesson-continue-btn"
                onClick={handleAdvanceTeachOrContinue}
                className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-white shadow-sm transition-all hover:brightness-105 ${
                  currentAttempt.isCorrect
                    ? 'bg-[#0D8A79]'
                    : 'bg-[var(--accent-fill)]'
                }`}
              >
                <span>
                  {stepIndex < totalSteps - 1 ? 'Continue' : 'Finish Lesson'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
