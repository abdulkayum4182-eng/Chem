import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  MCQ_QUESTIONS,
  MCQ_TOPICS,
  computeMcqStats,
  createInitialQuestionState,
  evaluateMcqAttempt,
  evaluateNumericalAttempt,
  filterMcqQuestions,
  shouldShowQuestionColor,
  toggleOptionSelection,
  type McqMode,
  type McqOptionLetter,
  type McqQuestion,
  type McqQuestionState,
  type McqTopicId,
  type McqTopicMeta,
} from '../data/mcqQuestionsData';
import { McqVisual } from './McqVisualsPartB';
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

const DEFAULT_STORAGE_KEY = 'organic_chem_mcq_state_v1';

function loadSavedStates(storageKey: string): Record<string, McqQuestionState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, McqQuestionState>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export interface McqPracticeSectionProps {
  questions?: readonly McqQuestion[];
  topics?: readonly McqTopicMeta[];
  storageKey?: string;
  sectionId?: string;
  sectionEyebrow?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export const McqPracticeSection: React.FC<McqPracticeSectionProps> = ({
  questions = MCQ_QUESTIONS,
  topics = MCQ_TOPICS,
  storageKey = DEFAULT_STORAGE_KEY,
  sectionId = 'practice-mcqs',
  sectionEyebrow = 'Section 7 · Interactive Practice Bank',
  sectionTitle,
  sectionSubtitle = 'Exact-orientation structural questions across all covered topics. Structures remain monochrome until you submit an answer or open the Hint or Solution.',
}) => {
  const [activeTopic, setActiveTopic] = useState<McqTopicId | 'all'>('all');
  const [activeMode, setActiveMode] = useState<McqMode | 'all'>('all');
  const [statesById, setStatesById] = useState<Record<string, McqQuestionState>>(
    () => loadSavedStates(storageKey)
  );
  const [activeQuestionId, setActiveQuestionId] = useState<string>(
    questions[0].id
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(statesById));
    } catch {
      // Ignore storage quota / private mode failures gracefully
    }
  }, [storageKey, statesById]);

  const filteredQuestions = useMemo(
    () => filterMcqQuestions(questions, activeTopic, activeMode),
    [questions, activeTopic, activeMode]
  );

  const activeIndex = useMemo(() => {
    const idx = filteredQuestions.findIndex((q) => q.id === activeQuestionId);
    return idx >= 0 ? idx : 0;
  }, [filteredQuestions, activeQuestionId]);

  const activeQuestion = filteredQuestions[activeIndex] ?? questions[0];
  const qState: McqQuestionState =
    statesById[activeQuestion.id] ?? createInitialQuestionState();

  const showColor = shouldShowQuestionColor(qState);
  const evaluation = useMemo(
    () =>
      qState.submitted && activeQuestion.mode !== 'numerical'
        ? evaluateMcqAttempt(activeQuestion, qState.selectedLetters)
        : null,
    [activeQuestion, qState.selectedLetters, qState.submitted]
  );
  const numericalEval = useMemo(
    () =>
      qState.submitted && activeQuestion.mode === 'numerical'
        ? evaluateNumericalAttempt(activeQuestion, qState.numericalInput ?? '')
        : null,
    [activeQuestion, qState.numericalInput, qState.submitted]
  );
  const canCheckCurrent =
    activeQuestion.mode === 'numerical'
      ? Boolean(
          (qState.numericalInput ?? '').trim().length > 0 &&
            Number.isFinite(Number((qState.numericalInput ?? '').trim()))
        )
      : qState.selectedLetters.length > 0;

  const overallStats = useMemo(
    () => computeMcqStats(questions, statesById),
    [questions, statesById]
  );

  const activeTopicLabel =
    topics.find((t) => t.id === activeQuestion.topic)?.label ?? '';

  const updateCurrentQuestion = (
    updater: (prev: McqQuestionState) => McqQuestionState
  ) => {
    setStatesById((prev) => ({
      ...prev,
      [activeQuestion.id]: updater(
        prev[activeQuestion.id] ?? createInitialQuestionState()
      ),
    }));
  };

  const handleSelectOption = (letter: McqOptionLetter) => {
    if (qState.submitted) return;
    updateCurrentQuestion((prev) => ({
      ...prev,
      selectedLetters: toggleOptionSelection(
        prev.selectedLetters,
        letter,
        activeQuestion.mode
      ),
    }));
  };

  const handleCheckAnswer = () => {
    if (!canCheckCurrent) return;
    updateCurrentQuestion((prev) => ({
      ...prev,
      submitted: true,
      solutionVisible: true,
    }));
  };

  const handleTryAgain = () => {
    updateCurrentQuestion(() => createInitialQuestionState());
  };

  const handleToggleHint = () => {
    updateCurrentQuestion((prev) => ({
      ...prev,
      hintVisible: !prev.hintVisible,
    }));
  };

  const handleToggleSolution = () => {
    updateCurrentQuestion((prev) => ({
      ...prev,
      solutionVisible: !prev.solutionVisible,
    }));
  };

  const handleSelectFilterTopic = (topic: McqTopicId | 'all') => {
    setActiveTopic(topic);
    const nextList = filterMcqQuestions(questions, topic, activeMode);
    if (nextList.length > 0 && !nextList.some((q) => q.id === activeQuestionId)) {
      setActiveQuestionId(nextList[0].id);
    }
  };

  const handleSelectFilterMode = (mode: McqMode | 'all') => {
    setActiveMode(mode);
    const nextList = filterMcqQuestions(questions, activeTopic, mode);
    if (nextList.length > 0 && !nextList.some((q) => q.id === activeQuestionId)) {
      setActiveQuestionId(nextList[0].id);
    }
  };

  const handleResetAll = () => {
    setStatesById({});
  };

  const goPrev = () => {
    if (activeIndex > 0) {
      setActiveQuestionId(filteredQuestions[activeIndex - 1].id);
    }
  };

  const goNext = () => {
    if (activeIndex < filteredQuestions.length - 1) {
      setActiveQuestionId(filteredQuestions[activeIndex + 1].id);
    }
  };

  const resolvedTitle =
    sectionTitle ??
    `Single & Multiple Choice Problems (${questions.length} Questions)`;

  return (
    <section
      id={sectionId}
      data-testid="mcq-practice-section"
      className="scroll-mt-8"
    >
      {/* Section Header */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-sky)]">
            {sectionEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {resolvedTitle}
          </h2>
          <p className="mt-1 max-w-[76ch] text-sm text-[var(--text-secondary)]">
            {sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
          <span data-testid="mcq-score-summary">
            Score: {overallStats.correct} / {overallStats.attempted} attempted ·{' '}
            {overallStats.total} total
          </span>
          {overallStats.attempted > 0 && (
            <button
              type="button"
              onClick={handleResetAll}
              className="neu-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-crimson)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar (Topic + Question Type) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter questions by topic"
        >
          <button
            type="button"
            onClick={() => handleSelectFilterTopic('all')}
            aria-pressed={activeTopic === 'all'}
            className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
              activeTopic === 'all'
                ? 'neu-btn-pressed text-[var(--accent-sky)]'
                : 'neu-btn text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Topics ({questions.length})
          </button>
          {topics.map((t) => {
            const count = questions.filter((q) => q.topic === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectFilterTopic(t.id)}
                aria-pressed={activeTopic === t.id}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                  activeTopic === t.id
                    ? 'neu-btn-pressed text-[var(--accent-sky)]'
                    : 'neu-btn text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Filter by question type"
        >
          {(
            [
              { id: 'all', label: 'All Types' },
              { id: 'single', label: 'Single Correct' },
              { id: 'multiple', label: 'Multiple Correct' },
              { id: 'numerical', label: 'Numerical' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectFilterMode(m.id)}
              aria-pressed={activeMode === m.id}
              className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                activeMode === m.id
                  ? 'neu-btn-pressed text-[var(--text-primary)]'
                  : 'neu-btn text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Question Jump Navigator */}
      <div
        className="mb-5 flex max-h-32 sm:max-h-40 flex-wrap items-center gap-1.5 overflow-y-auto px-1 py-1.5"
        role="navigation"
        aria-label="Question navigator"
      >
        {filteredQuestions.map((q) => {
          const st = statesById[q.id];
          const isCurrent = q.id === activeQuestion.id;
          const graded = st?.submitted
            ? q.mode === 'numerical'
              ? evaluateNumericalAttempt(q, st.numericalInput ?? '').isCorrect
              : evaluateMcqAttempt(q, st.selectedLetters).isCorrect
            : null;

          let stateClasses = 'neu-btn text-[var(--text-secondary)] hover:text-[var(--text-primary)]';
          if (isCurrent) {
            stateClasses = 'neu-btn-pressed text-[var(--accent-sky)] ring-1 ring-[var(--accent-sky)]/45';
          } else if (graded === true) {
            stateClasses = 'neu-btn text-[var(--accent-teal)]';
          } else if (graded === false) {
            stateClasses = 'neu-btn text-[var(--accent-crimson)]';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setActiveQuestionId(q.id)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Jump to ${q.pdfNumber}: ${q.title}`}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11.5px] font-semibold tabular-nums transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${stateClasses}`}
            >
              {q.pdfNumber}
              {graded === true && ' ✓'}
              {graded === false && ' ✕'}
            </button>
          );
        })}
      </div>

      {/* Active Question Card */}
      <article
        data-testid="active-mcq-card"
        data-question-id={activeQuestion.id}
        data-colored={showColor ? 'true' : 'false'}
        className="neu-card rounded-[28px] p-5 sm:p-7"
      >
        {/* Clean Unboxed Metadata Row (neutral ink until revealed) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[var(--text-primary)] tabular-nums">
              {activeQuestion.pdfNumber}
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span>
              {activeQuestion.mode === 'numerical'
                ? 'Numerical Value'
                : activeQuestion.mode === 'multiple'
                  ? 'Multiple Correct (Select all that apply)'
                  : 'Single Correct'}
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span>{activeTopicLabel}</span>
          </div>
          <span className="tabular-nums text-[var(--text-muted)]">
            Question {activeIndex + 1} of {filteredQuestions.length}
          </span>
        </div>

        {/* Question Title & Prompt */}
        <h3 className="mt-2 text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
          {activeQuestion.title}
        </h3>
        <p className="mt-1.5 max-w-[80ch] whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)]">
          {activeQuestion.prompt}
        </p>

        {activeQuestion.promptWriteup && activeQuestion.promptWriteup.length > 0 && (
          <div className="mt-3.5">
            <TextbookBlocks
              blocks={activeQuestion.promptWriteup}
              colored={showColor}
              testId="mcq-prompt-writeup"
            />
          </div>
        )}

        {/* Exact-Orientation Prompt Structure Stage */}
        {activeQuestion.promptVisualKey && (
          <div
            data-testid="mcq-prompt-visual"
            data-colored={showColor ? 'true' : 'false'}
            className="neu-inset-well mt-4 overflow-hidden rounded-[20px] p-3 sm:p-4"
          >
            <McqVisual
              visualKey={activeQuestion.promptVisualKey}
              colored={showColor}
            />
          </div>
        )}

        {/* Optional Hint Panel (unlocked on Hint click) */}
        {qState.hintVisible && (
          <div
            data-testid="mcq-hint-panel"
            className="neu-inset-well mt-4 rounded-2xl p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]"
          >
            <div className="flex items-center gap-1.5 font-bold uppercase tracking-[0.09em] text-[var(--accent-amber)]">
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Hint (Atom-Mapping Colors Activated)</span>
            </div>
            <p className="mt-1 whitespace-pre-line text-[var(--text-primary)]">{activeQuestion.hint}</p>
          </div>
        )}

        {/* Numerical Input or 2x2 Option Grid */}
        {activeQuestion.mode === 'numerical' ? (
          <div className="neu-inset-well mt-5 rounded-2xl p-4 sm:p-5">
            <label
              htmlFor="mcq-numerical-input"
              className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
            >
              Enter Numerical Answer
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <input
                id="mcq-numerical-input"
                type="text"
                inputMode="decimal"
                value={qState.numericalInput ?? ''}
                disabled={qState.submitted}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^-?\d*\.?\d*$/.test(val)) {
                    updateCurrentQuestion((prev) => ({
                      ...prev,
                      numericalInput: val,
                    }));
                  }
                }}
                placeholder="Type integer / number..."
                className="w-48 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-clean)] px-4 py-2 font-mono text-base font-bold text-[var(--text-primary)] outline-none focus:border-[var(--accent-sky)]"
              />
              {activeQuestion.numericalUnit && (
                <span className="font-mono text-sm font-bold text-[var(--text-secondary)]">
                  {activeQuestion.numericalUnit}
                </span>
              )}
            </div>
          </div>
        ) : (
        <div
          className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
          role="group"
          aria-label={`Answer choices for ${activeQuestion.pdfNumber}`}
        >
          {activeQuestion.options.map((opt) => {
            const isSelected = qState.selectedLetters.includes(opt.letter);
            const fbState = evaluation ? evaluation.optionStates[opt.letter] : null;

            let cardRing = '';
            let statusText: string | null = null;
            let statusColor = '';

            if (fbState === 'correct') {
              cardRing = 'ring-2 ring-[var(--accent-teal)] bg-[var(--accent-teal-soft)]';
              statusText = 'Correct';
              statusColor = 'text-[var(--accent-teal)]';
            } else if (fbState === 'wrong') {
              cardRing = 'ring-2 ring-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]';
              statusText = 'Wrong';
              statusColor = 'text-[var(--accent-crimson)]';
            } else if (fbState === 'missed') {
              cardRing = 'ring-2 ring-dashed ring-[var(--accent-teal)]/75 bg-[var(--accent-teal-soft)]';
              statusText = 'Missed Correct';
              statusColor = 'text-[var(--accent-teal)]';
            } else if (isSelected) {
              cardRing = 'neu-btn-pressed ring-2 ring-[var(--text-primary)]/45';
            }

            return (
              <button
                key={opt.letter}
                type="button"
                data-testid={`mcq-option-${opt.letter}`}
                onClick={() => handleSelectOption(opt.letter)}
                aria-pressed={isSelected}
                aria-label={`Option ${opt.letter}: ${opt.label}`}
                disabled={qState.submitted}
                className={`flex flex-col justify-between rounded-2xl p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                  qState.submitted ? 'cursor-default' : 'cursor-pointer'
                } ${cardRing || 'neu-btn'}`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {/* Radio (single) or Checkbox (multiple) indicator */}
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 shrink-0 items-center justify-center border text-xs font-bold ${
                        activeQuestion.mode === 'multiple'
                          ? 'rounded-md'
                          : 'rounded-full'
                      } ${
                        isSelected
                          ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      {activeQuestion.mode === 'multiple' ? (
                        isSelected ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : null
                      ) : (
                        opt.letter
                      )}
                    </span>
                    {activeQuestion.mode === 'multiple' && (
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        ({opt.letter})
                      </span>
                    )}
                    {!opt.visualKey && (
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {opt.label}
                      </span>
                    )}
                  </div>

                  {statusText && (
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 ${statusColor}`}
                    >
                      {fbState === 'wrong' ? (
                        <XCircle className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      {statusText}
                    </span>
                  )}
                </div>

                {/* Structural Diagram inside Option Card (monochrome until reveal) */}
                {opt.visualKey && (
                  <div className="chem-svg-plate my-2.5 flex w-full items-center justify-center rounded-xl px-2 py-2">
                    <McqVisual visualKey={opt.visualKey} colored={showColor} />
                  </div>
                )}

                {opt.visualKey && (
                  <div className="mt-1">
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {opt.label}
                    </p>
                    {showColor && opt.sublabel && (
                      <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                        {opt.sublabel}
                      </p>
                    )}
                  </div>
                )}

                {!opt.visualKey && showColor && opt.sublabel && (
                  <p className="mt-1.5 pl-8.5 text-xs text-[var(--text-muted)]">
                    {opt.sublabel}
                  </p>
                )}
              </button>
            );
          })}
        </div>
        )}

        {/* Action Controls Row */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {!qState.submitted ? (
              <button
                type="button"
                data-testid="mcq-check-btn"
                onClick={handleCheckAnswer}
                disabled={!canCheckCurrent}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                  canCheckCurrent
                    ? 'cursor-pointer bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm hover:bg-[var(--accent-sky)] hover:text-white'
                    : 'cursor-not-allowed bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-60'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                data-testid="mcq-retry-btn"
                onClick={handleTryAgain}
                className="neu-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[var(--text-primary)] hover:text-[var(--accent-sky)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Try Again
              </button>
            )}

            <button
              type="button"
              data-testid="mcq-hint-btn"
              onClick={handleToggleHint}
              aria-expanded={qState.hintVisible}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                qState.hintVisible
                  ? 'neu-btn-pressed text-[var(--accent-amber)]'
                  : 'neu-btn text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {qState.hintVisible ? 'Hide Hint' : 'Hint'}
            </button>

            <button
              type="button"
              data-testid="mcq-solution-btn"
              onClick={handleToggleSolution}
              aria-expanded={qState.solutionVisible}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                qState.solutionVisible
                  ? 'neu-btn-pressed text-[var(--accent-sky)]'
                  : 'neu-btn text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {qState.solutionVisible ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Hide Solution
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Show Solution
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="mcq-prev-btn"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Previous question"
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                activeIndex === 0
                  ? 'cursor-not-allowed bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-55'
                  : 'neu-btn cursor-pointer text-[var(--text-primary)] hover:text-[var(--accent-sky)]'
              }`}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <button
              type="button"
              data-testid="mcq-next-btn"
              onClick={goNext}
              disabled={activeIndex >= filteredQuestions.length - 1}
              aria-label="Next question"
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-sky)] ${
                activeIndex >= filteredQuestions.length - 1
                  ? 'cursor-not-allowed bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-55'
                  : 'neu-btn cursor-pointer text-[var(--accent-sky)] hover:text-[var(--text-primary)]'
              }`}
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* In-Place Expandable Solution Drawer */}
        {qState.solutionVisible && (
          <div
            data-testid="mcq-solution-drawer"
            className="mt-5 border-t border-[var(--border-subtle)] pt-5"
          >
            {/* Verdict Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                {(evaluation ?? numericalEval) ? (
                  (evaluation ?? numericalEval)!.isCorrect ? (
                    <span className="inline-flex items-center gap-1.5 text-[var(--accent-teal)]">
                      <CheckCircle2 className="h-4 w-4" />
                      Correct Answer!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[var(--accent-crimson)]">
                      <XCircle className="h-4 w-4" />
                      Incorrect — Review the mechanism below
                    </span>
                  )
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent-sky)]">
                    <Eye className="h-4 w-4" />
                    Solution Revealed
                  </span>
                )}
              </div>

              <span className="text-xs font-bold text-[var(--text-primary)]">
                {activeQuestion.mode === 'numerical' ? (
                  <>
                    Expected Answer:{' '}
                    <span className="text-[var(--accent-teal)]">
                      {activeQuestion.numericalAnswer}
                      {activeQuestion.numericalUnit
                        ? ` ${activeQuestion.numericalUnit}`
                        : ''}
                    </span>
                  </>
                ) : (
                  <>
                    Correct Option
                    {activeQuestion.correctLetters.length > 1 ? 's' : ''}:{' '}
                    <span className="text-[var(--accent-teal)]">
                      {activeQuestion.correctLetters.map((l) => `(${l})`).join(', ')}
                    </span>
                  </>
                )}
              </span>
            </div>

            <p className="mt-2 whitespace-pre-line text-sm font-semibold text-[var(--text-primary)]">
              {activeQuestion.verdict}
            </p>

            {/* Full Atom-Mapped Visual Solution Pathway / Fluid Textbook Write-Up */}
            {(() => {
              const fluidWriteup = activeQuestion.solutionWriteup;
              const mcqVisual =
                getMcqVisual(activeQuestion.solutionVisualKey) ??
                getMcqVisual(activeQuestion.id);
              const mcqMech = mcqVisual
                ? null
                : getMcqSolutionMechanism(activeQuestion.solutionVisualKey) ??
                  getMcqSolutionMechanism(activeQuestion.id);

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
                        testId="practice-mcq-visual-stage"
                      />
                    )}
                    {!alreadyHasVisual && !mcqVisual && mcqMech && (
                      <MechanismCanvas
                        scene={mcqMech}
                        variant="mcq-solution"
                        activeRowIndex={null}
                        testId="practice-mcq-mechanism-canvas"
                      />
                    )}
                    {!alreadyHasVisual && !mcqVisual && !mcqMech && activeQuestion.solutionVisualKey && (
                      <div className="neu-inset-well overflow-hidden rounded-[20px] p-3 sm:p-4">
                        <McqVisual
                          visualKey={activeQuestion.solutionVisualKey}
                          colored={true}
                        />
                      </div>
                    )}

                    <TextbookBlocks
                      blocks={fluidWriteup}
                      colored={true}
                      testId="practice-mcq-fluid-writeup"
                    />

                    {!hasTrapCallout && activeQuestion.trapNote && (
                      <div className="neu-inset-well rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--accent-amber)]">
                          <Lightbulb className="h-3.5 w-3.5" />
                          <span>Why Other Options Fail</span>
                        </div>
                        <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[var(--text-secondary)]">
                          {activeQuestion.trapNote}
                        </p>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <>
                  {mcqVisual ? (
                    <div className="mt-3.5">
                      <ChemVisualStage
                        spec={mcqVisual}
                        testId="practice-mcq-visual-stage"
                      />
                    </div>
                  ) : mcqMech ? (
                    <div className="mt-3.5">
                      <MechanismCanvas
                        scene={mcqMech}
                        variant="mcq-solution"
                        activeRowIndex={null}
                        testId="practice-mcq-mechanism-canvas"
                      />
                    </div>
                  ) : (
                    <div className="neu-inset-well mt-3.5 overflow-hidden rounded-[20px] p-3 sm:p-4">
                      <McqVisual
                        visualKey={activeQuestion.solutionVisualKey}
                        colored={true}
                      />
                    </div>
                  )}

                  {/* Mechanism Steps + Watch Out */}
                  <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="lg:col-span-8 space-y-1.5">
                      <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[var(--text-primary)]">
                        Step-by-Step Solution
                      </h4>
                      <ol className="space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                        {activeQuestion.solutionSteps.map((step, i) => (
                          <li key={i}>
                            <span className="font-bold text-[var(--text-primary)] tabular-nums">
                              {i + 1}.
                            </span>{' '}
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="lg:col-span-4">
                      <div className="neu-inset-well rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--accent-amber)]">
                          <Lightbulb className="h-3.5 w-3.5" />
                          <span>Why Other Options Fail</span>
                        </div>
                        <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[var(--text-secondary)]">
                          {activeQuestion.trapNote}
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
    </section>
  );
};
