import React, { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { TextAnnotation } from '../data/studyAnnotations';
import type { LessonWorkedExample } from '../data/workedExamplesLessons';
import { playCorrectSound, playWrongSound } from '../utils/soundEngine';
import { AnnotatedText } from './AnnotatedText';
import { ConservedReactionSvg } from './ConservedReactionSvg';
import { MechanismCanvas } from '../mechanism/MechanismCanvas';
import { ChemVisualStage } from '../mechanism/ChemVisualStage';
import {
  getVisualWorkedExample,
  getWorkedExampleMechanism,
} from '../mechanism/mechanismRegistry';
import { TextbookBlocks } from './TextbookBlocks';

export interface WorkedExampleStepViewProps {
  example: LessonWorkedExample;
  accentHex: string;
  /** Compact mode used inside the in-lesson reference peek modal during questions */
  compact?: boolean;
  /** Notifies parent when the learner answers the interactive decision step */
  onSolved?: () => void;
  annotations?: TextAnnotation[];
}

export const WorkedExampleStepView: React.FC<WorkedExampleStepViewProps> = ({
  example,
  compact = false,
  onSolved,
  annotations = [],
}) => {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const topicKey = example.id.replace(/^we-/, '');
  const visualExample =
    getVisualWorkedExample(example.id) ?? getVisualWorkedExample(topicKey);
  const mechanismScene = visualExample
    ? null
    : getWorkedExampleMechanism(example.id) ?? getWorkedExampleMechanism(topicKey);

  const byBlock = (blockId: string) =>
    annotations.filter((a) => a.blockId === blockId);

  useEffect(() => {
    setSelectedChoice(null);
    setNotesOpen(false);
  }, [example.id, compact]);

  const checkAnswered = selectedChoice !== null;
  const isChoiceCorrect =
    selectedChoice === example.interactiveCheck.correctIndex;
  const showFullSolution = compact || checkAnswered;
  const visibleSteps = showFullSolution
    ? example.steps
    : example.steps.slice(0, 1);

  const handleSelectChoice = (idx: number) => {
    if (checkAnswered) return;
    setSelectedChoice(idx);
    if (idx === example.interactiveCheck.correctIndex) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
    onSolved?.();
  };

  if (visualExample) {
    const activeVisual = showFullSolution
      ? visualExample.unlockedVisual
      : visualExample.lockedVisual;

    return (
      <article
        data-testid={compact ? 'worked-example-peek' : 'lesson-worked-example-card'}
        data-example-id={example.id}
        data-visual-engine="chem-visual-5arch"
        data-solved={showFullSolution ? 'true' : 'false'}
        className={compact ? 'space-y-4' : 'theme-card rounded-[26px] p-4 sm:p-6'}
      >
        <header className="mb-3.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs font-semibold text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-teal)]">
              <BookOpenCheck className="h-3.5 w-3.5" />
              <span>{example.eyebrow}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{showFullSolution ? 'Solution Unlocked' : 'Predict First'}</span>
          </div>
          <h1
            className={`mt-1 font-extrabold tracking-tight text-[var(--text-primary)] ${
              compact ? 'text-base sm:text-lg' : 'text-lg sm:text-2xl'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {example.title}
          </h1>
          <p
            data-block-id={`${example.id}-stmt`}
            className="mt-1.5 max-w-[74ch] text-sm leading-snug text-[var(--text-secondary)]"
          >
            <AnnotatedText
              text={example.problemStatement}
              annotations={byBlock(`${example.id}-stmt`)}
            />
          </p>
          {example.statementWriteup && example.statementWriteup.length > 0 && (
            <div className="mt-3">
              <TextbookBlocks
                blocks={example.statementWriteup}
                colored={showFullSolution}
                testId="worked-example-statement-writeup"
              />
            </div>
          )}
        </header>

        {/* Desktop Two-Column Split: Diagram Left, Micro-Decision Right */}
        <div
          className={
            compact
              ? 'space-y-4'
              : 'grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-5'
          }
        >
          <div className={compact ? '' : 'min-w-0 lg:col-span-7'}>
            {/* Unspoiled Locked vs Unlocked Need-Based Visual Stage */}
            <ChemVisualStage
              key={showFullSolution ? 'unlocked' : 'locked'}
              spec={activeVisual}
              testId="worked-example-visual-stage"
            />
          </div>

          {/* Required Active Micro-Decision Checkpoint */}
          {!compact && (
            <div
              data-testid="solve-together-check"
              className="rounded-2xl border border-[var(--accent-crimson)]/25 bg-[var(--accent-crimson-soft)] p-4 sm:p-5 lg:col-span-5"
            >
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-crimson)]">
                <HelpCircle className="h-4 w-4 shrink-0" />
                <span>Your Turn to Decide</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                {example.interactiveCheck.prompt}
              </p>

              <div
                className="mt-3 space-y-2"
                role="group"
                aria-label="Guided example decision choices"
              >
                {example.interactiveCheck.choices.map((choice, idx) => {
                  const isSelected = selectedChoice === idx;
                  const isRightChoice = idx === example.interactiveCheck.correctIndex;

                  let btnStyle = 'theme-btn text-[var(--text-primary)]';
                  if (checkAnswered) {
                    if (isRightChoice) {
                      btnStyle =
                        'border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]';
                    } else if (isSelected) {
                      btnStyle =
                        'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]';
                    } else {
                      btnStyle =
                        'border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--text-muted)]';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      data-testid={`solve-together-choice-${idx}`}
                      disabled={checkAnswered}
                      onClick={() => handleSelectChoice(idx)}
                      className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-[13px] focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                        checkAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[11px] font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 leading-relaxed">{choice}</span>
                      {checkAnswered && isRightChoice && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                      )}
                      {checkAnswered && isSelected && !isRightChoice && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {checkAnswered && (
                <div
                  data-testid="solve-together-feedback"
                  className={`wv-beat-enter mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isChoiceCorrect
                      ? 'border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)] text-[var(--text-primary)]'
                      : 'border-[#D97706]/35 bg-[#D97706]/10 text-[var(--text-primary)]'
                  }`}
                >
                  {isChoiceCorrect
                    ? example.interactiveCheck.correctFeedback
                    : example.interactiveCheck.wrongFeedback}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Key Takeaway + Collapsible Full Walkthrough Notes */}
        {showFullSolution && (
          <div className="wv-beat-enter mt-4 space-y-3">
            <div
              data-testid="worked-example-rule-summary"
              data-block-id={`${example.id}-rule`}
              className="rounded-2xl border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-4 py-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-teal)]">
                  {compact ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  <span>Key Takeaway</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNotesOpen((prev) => !prev)}
                  aria-expanded={notesOpen}
                  data-testid="worked-example-notes-toggle"
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg bg-[var(--bg-card-clean)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] whitespace-nowrap"
                >
                  <span>{notesOpen ? 'Hide step notes' : 'Full walkthrough notes'}</span>
                  {notesOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[var(--text-primary)] sm:text-[13.5px]">
                <AnnotatedText
                  text={example.ruleSummary}
                  annotations={byBlock(`${example.id}-rule`)}
                />
              </p>

              {notesOpen && (
                <ol
                  data-testid="worked-example-notes-panel"
                  className="mt-3 space-y-2 border-t border-[var(--accent-teal)]/20 pt-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  {example.steps.map((step, i) => (
                    <li key={i} data-testid={`worked-example-step-${i + 1}`}>
                      <strong className="font-mono text-[var(--text-primary)] tabular-nums">
                        {i + 1}. {step.label}:
                      </strong>{' '}
                      {step.detail}
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {example.walkthroughWriteup && example.walkthroughWriteup.length > 0 && (
              <TextbookBlocks
                blocks={example.walkthroughWriteup}
                colored={true}
                testId="worked-example-fluid-walkthrough"
              />
            )}
          </div>
        )}
      </article>
    );
  }

  if (mechanismScene) {
    const unlockedRows = showFullSolution ? mechanismScene.rows.length : 1;
    return (
      <article
        data-testid={compact ? 'worked-example-peek' : 'lesson-worked-example-card'}
        data-example-id={example.id}
        data-visual-engine="mechanism-2d"
        data-solved={showFullSolution ? 'true' : 'false'}
        className={compact ? 'space-y-4' : 'theme-card rounded-[26px] p-5 sm:p-7'}
      >
        <header className="mb-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs font-semibold text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-teal)]">
              <BookOpenCheck className="h-3.5 w-3.5" />
              <span>{example.eyebrow}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {unlockedRows} of {mechanismScene.rows.length} steps revealed
            </span>
          </div>
          <h1
            className={`mt-1 font-extrabold tracking-tight text-[var(--text-primary)] ${
              compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {example.title}
          </h1>
          <p
            data-block-id={`${example.id}-stmt`}
            className="mt-1.5 max-w-[74ch] text-sm leading-snug text-[var(--text-secondary)]"
          >
            <AnnotatedText
              text={example.problemStatement}
              annotations={byBlock(`${example.id}-stmt`)}
            />
          </p>
        </header>

        {/* Unspoiled Progressive 2D Mechanism Canvas (Product stays masked until solved) */}
        <MechanismCanvas
          scene={mechanismScene}
          variant="worked-example"
          visibleRowCount={unlockedRows}
          activeRowIndex={showFullSolution ? null : 0}
          headerOverrideItems={
            showFullSolution ? undefined : mechanismScene.maskedHeaderItems
          }
          testId="worked-example-mechanism-canvas"
        />

        {/* Required Active Micro-Decision Checkpoint */}
        {!compact && (
          <div
            data-testid="solve-together-check"
            className="mt-4 rounded-2xl border border-[var(--accent-crimson)]/25 bg-[var(--accent-crimson-soft)] p-4 sm:p-5"
          >
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-crimson)]">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span>Your Turn to Decide</span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
              {example.interactiveCheck.prompt}
            </p>

            <div
              className="mt-3 space-y-2"
              role="group"
              aria-label="Guided example decision choices"
            >
              {example.interactiveCheck.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const isRightChoice = idx === example.interactiveCheck.correctIndex;

                let btnStyle = 'theme-btn text-[var(--text-primary)]';
                if (checkAnswered) {
                  if (isRightChoice) {
                    btnStyle =
                      'border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]';
                  } else if (isSelected) {
                    btnStyle =
                      'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]';
                  } else {
                    btnStyle =
                      'border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--text-muted)]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`solve-together-choice-${idx}`}
                    disabled={checkAnswered}
                    onClick={() => handleSelectChoice(idx)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-[13px] focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                      checkAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${btnStyle}`}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[11px] font-bold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 leading-relaxed">{choice}</span>
                    {checkAnswered && isRightChoice && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                    )}
                    {checkAnswered && isSelected && !isRightChoice && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {checkAnswered && (
              <div
                data-testid="solve-together-feedback"
                className={`wv-beat-enter mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                  isChoiceCorrect
                    ? 'border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)] text-[var(--text-primary)]'
                    : 'border-[#D97706]/35 bg-[#D97706]/10 text-[var(--text-primary)]'
                }`}
              >
                {isChoiceCorrect
                  ? example.interactiveCheck.correctFeedback
                  : example.interactiveCheck.wrongFeedback}
              </div>
            )}
          </div>
        )}

        {/* Key Takeaway + Collapsible Full Walkthrough Notes (Zero Prose Wall) */}
        {showFullSolution && (
          <div className="wv-beat-enter mt-4 space-y-3">
            <div
              data-testid="worked-example-rule-summary"
              data-block-id={`${example.id}-rule`}
              className="rounded-2xl border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-4 py-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-teal)]">
                  {compact ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  <span>Key Takeaway</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNotesOpen((prev) => !prev)}
                  aria-expanded={notesOpen}
                  data-testid="worked-example-notes-toggle"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[var(--bg-card-clean)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] whitespace-nowrap"
                >
                  <span>{notesOpen ? 'Hide step notes' : 'Full walkthrough notes'}</span>
                  {notesOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[var(--text-primary)] sm:text-[13.5px]">
            <AnnotatedText
              text={example.ruleSummary}
              annotations={byBlock(`${example.id}-rule`)}
            />
          </p>

          {notesOpen && (
            <ol
              data-testid="worked-example-notes-panel"
              className="mt-3 space-y-2 border-t border-[var(--accent-teal)]/20 pt-3 text-xs leading-relaxed text-[var(--text-secondary)]"
            >
              {example.steps.map((step, i) => (
                <li key={i} data-testid={`worked-example-step-${i + 1}`}>
                  <strong className="font-mono text-[var(--text-primary)] tabular-nums">
                    {i + 1}. {step.label}:
                  </strong>{' '}
                  {step.detail}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    )}
  </article>
);
}

return (
  <article
    data-testid={compact ? 'worked-example-peek' : 'lesson-worked-example-card'}
    data-example-id={example.id}
    data-solved={showFullSolution ? 'true' : 'false'}
    className={compact ? 'space-y-4' : 'theme-card rounded-[26px] p-5 sm:p-8'}
  >
    {/* Header */}
    <div>
      <p className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs font-bold text-[var(--accent-teal)]">
        <BookOpenCheck className="h-3.5 w-3.5" />
        <span>{example.eyebrow}</span>
      </p>
      <h1
        className={`mt-1 font-extrabold tracking-tight text-[var(--text-primary)] ${
          compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
        }`}
          style={{ textWrap: 'balance' }}
        >
          {example.title}
        </h1>
      </div>

      {/* Problem Statement */}
      <p
        data-block-id={`${example.id}-stmt`}
        className="mt-2.5 max-w-[76ch] text-sm leading-relaxed text-[var(--text-secondary)]"
      >
        <AnnotatedText
          text={example.problemStatement}
          annotations={byBlock(`${example.id}-stmt`)}
        />
      </p>
      {example.statementWriteup && example.statementWriteup.length > 0 && (
        <div className="mt-3">
          <TextbookBlocks
            blocks={example.statementWriteup}
            colored={showFullSolution}
            testId="worked-example-statement-writeup"
          />
        </div>
      )}

      {/* Skeletal Conserved-Unit Reaction Stage (Product stays masked until decision step is answered) */}
      <div className="mt-4 space-y-2.5">
        <div className="chem-svg-plate overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-1">
          <ConservedReactionSvg
            topicKey={topicKey}
            hideProduct={!showFullSolution}
            compact={compact}
          />
        </div>

        {/* Compact Reaction Summary Bar */}
        <div
          data-testid="worked-example-product-box"
          className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-xs transition-all ${
            showFullSolution
              ? 'border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-well)]'
          }`}
        >
          <span className="chem-text font-semibold text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">
              {example.substrateFormula}
            </strong>{' '}
            <span className="text-[var(--accent-crimson)]">
              + {example.reagentAbove}
            </span>
            {example.reagentBelow ? ` (${example.reagentBelow})` : ''}
          </span>
          {showFullSolution ? (
            <span className="chem-text font-bold text-[var(--accent-teal)]">
              → {example.productFormula}{' '}
              <span className="font-semibold text-[var(--text-primary)]">
                ({example.productName})
              </span>
            </span>
          ) : (
            <span className="font-semibold text-[var(--text-muted)]">
              → Answer below to reveal product
            </span>
          )}
        </div>
      </div>

      {/* Step 1 (Always visible to set up the problem) */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between font-mono text-xs font-semibold text-[var(--text-muted)]">
          <span>Walkthrough</span>
          <span className="tabular-nums">
            {visibleSteps.length} of {example.steps.length} steps
          </span>
        </div>

        <ol className="space-y-3">
          {visibleSteps.slice(0, 1).map((step) => {
            const bId = `${example.id}-step-1`;
            return (
              <li
                key="step-1"
                data-testid="worked-example-step-1"
                data-block-id={bId}
                className="theme-viewport-well rounded-2xl p-4"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-crimson)] font-mono text-xs font-bold text-white tabular-nums"
                  >
                    1
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-bold text-[var(--text-primary)]">
                      {step.label}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]">
                      <AnnotatedText
                        text={step.detail}
                        annotations={byBlock(bId)}
                      />
                    </p>
                    {step.formulaNote && (
                      <p className="chem-text mt-2 inline-block rounded-lg border border-[var(--accent-crimson)]/25 bg-[var(--accent-crimson-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-crimson)] sm:text-[13px]">
                        {step.formulaNote}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Required Active Micro-Decision Checkpoint */}
        {!compact && (
          <div
            data-testid="solve-together-check"
            className="rounded-2xl border border-[var(--accent-crimson)]/25 bg-[var(--accent-crimson-soft)] p-4 sm:p-5"
          >
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-crimson)]">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span>Your Turn to Decide</span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
              {example.interactiveCheck.prompt}
            </p>

            <div
              className="mt-3 space-y-2"
              role="group"
              aria-label="Guided example decision choices"
            >
              {example.interactiveCheck.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const isRightChoice = idx === example.interactiveCheck.correctIndex;

                let btnStyle = 'theme-btn text-[var(--text-primary)]';
                if (checkAnswered) {
                  if (isRightChoice) {
                    btnStyle =
                      'border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]';
                  } else if (isSelected) {
                    btnStyle =
                      'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]';
                  } else {
                    btnStyle =
                      'border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--text-muted)]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`solve-together-choice-${idx}`}
                    disabled={checkAnswered}
                    onClick={() => handleSelectChoice(idx)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-[13px] focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                      checkAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${btnStyle}`}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[11px] font-bold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 leading-relaxed">{choice}</span>
                    {checkAnswered && isRightChoice && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                    )}
                    {checkAnswered && isSelected && !isRightChoice && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {checkAnswered && (
              <div
                data-testid="solve-together-feedback"
                className={`wv-beat-enter mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                  isChoiceCorrect
                    ? 'border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)] text-[var(--text-primary)]'
                    : 'border-[#D97706]/35 bg-[#D97706]/10 text-[var(--text-primary)]'
                }`}
              >
                {isChoiceCorrect
                  ? example.interactiveCheck.correctFeedback
                  : example.interactiveCheck.wrongFeedback}
              </div>
            )}
          </div>
        )}

        {/* Steps 2 & 3 (unlock cleanly after decision step is answered) */}
        {showFullSolution && visibleSteps.length > 1 && (
          <ol className="wv-beat-enter space-y-3" start={2}>
            {visibleSteps.slice(1).map((step, i) => {
              const stepNum = i + 2;
              const bId = `${example.id}-step-${stepNum}`;
              return (
                <li
                  key={`step-${stepNum}`}
                  data-testid={`worked-example-step-${stepNum}`}
                  data-block-id={bId}
                  className="theme-viewport-well rounded-2xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-teal)] font-mono text-xs font-bold text-white tabular-nums"
                    >
                      {stepNum}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-sm font-bold text-[var(--text-primary)]">
                        {step.label}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]">
                        <AnnotatedText
                          text={step.detail}
                          annotations={byBlock(bId)}
                        />
                      </p>
                      {step.formulaNote && (
                        <p className="chem-text mt-2 inline-block rounded-lg border border-[var(--accent-teal)]/25 bg-[var(--accent-teal-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-teal)] sm:text-[13px]">
                          {step.formulaNote}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Key Takeaway */}
      {showFullSolution && (
        <div
          data-testid="worked-example-rule-summary"
          data-block-id={`${example.id}-rule`}
          className="wv-beat-enter mt-5 rounded-2xl border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] p-4"
        >
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-teal)]">
            {compact ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            <span>Key Takeaway</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed font-medium text-[var(--text-primary)] sm:text-[13.5px]">
            <AnnotatedText
              text={example.ruleSummary}
              annotations={byBlock(`${example.id}-rule`)}
            />
          </p>
          {example.walkthroughWriteup && example.walkthroughWriteup.length > 0 && (
            <div className="mt-3 border-t border-[var(--accent-teal)]/20 pt-3">
              <TextbookBlocks
                blocks={example.walkthroughWriteup}
                colored={true}
                testId="worked-example-fluid-walkthrough"
              />
            </div>
          )}
        </div>
      )}
    </article>
  );
};
