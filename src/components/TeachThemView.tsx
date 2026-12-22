import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import type {
  TeachBeatVisual,
  TeachLessonData,
} from '../data/teachLessonsData';
import type { TextAnnotation } from '../data/studyAnnotations';
import { AnnotatedText } from './AnnotatedText';
import { ConceptVisualStage } from './ConceptVisualStage';
import { ConservedReactionSvg } from './ConservedReactionSvg';
import { MechanismCanvas } from '../mechanism/MechanismCanvas';
import { ChemVisualStage } from '../mechanism/ChemVisualStage';
import {
  getLessonBeatVisuals,
  getLessonMechanism,
} from '../mechanism/mechanismRegistry';
import { TextbookBlocks } from './TextbookBlocks';

export interface TeachThemViewProps {
  lesson: TeachLessonData;
  /** Number of beats currently revealed (1 .. lesson.beats.length) */
  revealedBeats: number;
  accentHex: string;
  annotations?: TextAnnotation[];
}

const TONE_STYLES = {
  horizon: {
    bg: 'bg-[var(--accent-crimson-soft)]',
    border: 'border-[var(--accent-crimson)]/25',
    title: 'text-[var(--accent-crimson)]',
    stroke: 'var(--accent-primary)',
  },
  sage: {
    bg: 'bg-[var(--accent-teal-soft)]',
    border: 'border-[var(--accent-teal)]/25',
    title: 'text-[var(--accent-teal)]',
    stroke: 'var(--accent-secondary)',
  },
  sunset: {
    bg: 'bg-[var(--accent-amber-soft)]',
    border: 'border-[var(--accent-amber-border)]',
    title: 'text-[var(--accent-amber)]',
    stroke: 'var(--accent-amber)',
  },
  crimson: {
    bg: 'bg-[var(--accent-crimson-soft)]',
    border: 'border-[var(--accent-crimson)]/30',
    title: 'text-[var(--accent-crimson)]',
    stroke: 'var(--accent-primary)',
  },
} as const;

const BeatVisualBlock: React.FC<{ visual: TeachBeatVisual }> = ({ visual }) => {
  if (visual.kind === 'interactive') {
    return (
      <div className="chem-svg-plate mt-4 rounded-2xl p-1">
        <ConceptVisualStage visualId={visual.visualId} />
      </div>
    );
  }

  if (visual.kind === 'reaction') {
    const tone = TONE_STYLES[visual.accentTone ?? 'horizon'];
    return (
      <div className="theme-viewport-well mt-4 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <div className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-center sm:w-auto sm:min-w-[165px]">
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">
              {visual.leftLabel}
            </div>
            <div className="chem-text mt-1 text-base font-bold text-[var(--text-primary)] sm:text-lg">
              {visual.leftFormula}
            </div>
            {visual.leftSub && (
              <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                {visual.leftSub}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center justify-center px-1 text-center">
            <span className="chem-text text-xs font-bold text-[var(--accent-crimson)] sm:text-[13px]">
              {visual.arrowTop}
            </span>
            <svg
              viewBox="0 0 116 18"
              className="my-0.5 h-4.5 w-24 sm:w-28"
              aria-hidden="true"
            >
              <line
                x1="4"
                y1="9"
                x2="100"
                y2="9"
                stroke={tone.stroke}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <polygon points="98,4 112,9 98,14" fill={tone.stroke} />
            </svg>
            {visual.arrowBottom && (
              <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                {visual.arrowBottom}
              </span>
            )}
          </div>

          {visual.midFormula && (
            <>
              <div className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-center sm:w-auto sm:min-w-[130px]">
                <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                  {visual.midLabel}
                </div>
                <div className="chem-text mt-1 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                  {visual.midFormula}
                </div>
              </div>
              <svg
                viewBox="0 0 56 18"
                className="h-4 w-12 shrink-0"
                aria-hidden="true"
              >
                <line
                  x1="2"
                  y1="9"
                  x2="42"
                  y2="9"
                  stroke={tone.stroke}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <polygon points="40,4 52,9 40,14" fill={tone.stroke} />
              </svg>
            </>
          )}

          <div
            className={`w-full rounded-xl border px-4 py-3 text-center sm:w-auto sm:min-w-[175px] ${tone.bg} ${tone.border}`}
          >
            <div className={`text-[11px] font-bold ${tone.title}`}>
              {visual.rightLabel}
            </div>
            <div className="chem-text mt-1 text-base font-bold text-[var(--text-primary)] sm:text-lg">
              {visual.rightFormula}
            </div>
            {visual.rightSub && (
              <div className="mt-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                {visual.rightSub}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (visual.kind === 'compare') {
    const left = TONE_STYLES[visual.leftTone];
    const right = TONE_STYLES[visual.rightTone];
    return (
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className={`rounded-2xl border p-4 ${left.bg} ${left.border}`}>
          <div className={`text-xs font-bold ${left.title}`}>
            {visual.leftTitle}
          </div>
          <div className="chem-text mt-1.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
            {visual.leftFormula}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            {visual.leftOutcome}
          </p>
        </div>

        <div className={`rounded-2xl border p-4 ${right.bg} ${right.border}`}>
          <div className={`text-xs font-bold ${right.title}`}>
            {visual.rightTitle}
          </div>
          <div className="chem-text mt-1.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
            {visual.rightFormula}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            {visual.rightOutcome}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="theme-viewport-well mt-4 rounded-2xl p-4">
      <p className="text-xs font-bold text-[var(--text-primary)]">{visual.caption}</p>
      <ol className="mt-2.5 space-y-2">
        {visual.rungs.map((rung, idx) => (
          <li
            key={idx}
            className={`flex flex-col justify-between gap-1 rounded-xl border px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:gap-4 ${
              rung.highlight
                ? 'border-[var(--accent-crimson)]/30 bg-[var(--accent-crimson-soft)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
            }`}
          >
            <span className="font-bold text-[var(--text-primary)]">{rung.label}</span>
            <span className="text-[var(--text-secondary)] sm:text-right">
              {rung.detail}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export const TeachThemView: React.FC<TeachThemViewProps> = ({
  lesson,
  revealedBeats,
  annotations = [],
}) => {
  const latestBeatRef = useRef<HTMLElement | null>(null);
  const totalBeats = lesson.beats.length;
  const clampedRevealed = Math.max(1, Math.min(totalBeats, revealedBeats));
  const allRevealed = clampedRevealed >= totalBeats;
  const topicKey = lesson.id.replace(/^teach-/, '');
  const beatVisuals = getLessonBeatVisuals(topicKey);
  const mechanismScene = beatVisuals ? null : getLessonMechanism(topicKey);

  // Sync legacy MechanismCanvas spotlight with revealedBeats
  const [manualRow, setManualRow] = useState<number | null | undefined>(undefined);

  useEffect(() => {
    setManualRow(undefined);
  }, [clampedRevealed, lesson.id]);

  const byBlock = (blockId: string) =>
    annotations.filter((a) => a.blockId === blockId);

  useEffect(() => {
    if (!mechanismScene && clampedRevealed > 1 && latestBeatRef.current) {
      latestBeatRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [clampedRevealed, lesson.id, mechanismScene]);

  if (beatVisuals) {
    return (
      <div
        data-testid="lesson-teach-view"
        data-visual-engine="chem-visual-5arch"
        data-revealed-beats={clampedRevealed}
        data-total-beats={totalBeats}
        className="space-y-3.5"
      >
        {/* Slim Lesson Header with Inline Beat Dots */}
        <header className="flex flex-col gap-1.5 px-1 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[11.5px] font-bold text-[var(--accent-crimson)]">
              {lesson.eyebrow}
            </p>
            <h1
              data-block-id={`${lesson.id}-title`}
              className="mt-0.5 text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              style={{ textWrap: 'balance' }}
            >
              <AnnotatedText
                text={lesson.title}
                annotations={byBlock(`${lesson.id}-title`)}
              />
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-[var(--text-muted)] tabular-nums">
            <div className="flex items-center gap-1" aria-hidden="true">
              {lesson.beats.map((b, i) => (
                <span
                  key={b.id}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    i < clampedRevealed
                      ? i === clampedRevealed - 1
                        ? 'w-4 bg-[var(--accent-crimson)]'
                        : 'w-2 bg-[var(--accent-teal)]'
                      : 'w-2 bg-[var(--border-strong)]/50'
                  }`}
                />
              ))}
            </div>
            <span data-testid="teach-beat-counter">
              Idea {clampedRevealed} of {totalBeats}
            </span>
          </div>
        </header>

        {/* Optional Textbook Overview Before First Beat */}
        {lesson.overviewWriteup && lesson.overviewWriteup.length > 0 && (
          <div className="theme-card rounded-[24px] p-4 sm:p-6">
            <TextbookBlocks
              blocks={lesson.overviewWriteup}
              testId="teach-overview-writeup"
            />
          </div>
        )}

        {/* Progressive Per-Beat Need-Based Visual Cards (Zero Future Spoilers) */}
        <div className="space-y-3.5">
          {lesson.beats.slice(0, clampedRevealed).map((beat, idx) => {
            const isLatest = idx === clampedRevealed - 1;
            const visualSpec = beatVisuals.beats[idx];
            const headingBlockId = `${lesson.id}-${beat.id}-heading`;

            return (
              <section
                key={beat.id}
                ref={isLatest ? latestBeatRef : null}
                data-testid={`teach-beat-${idx + 1}`}
                className="theme-card wv-beat-enter rounded-[24px] p-3.5 sm:p-5"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span className="shrink-0 font-mono text-xs font-extrabold text-[var(--accent-crimson)] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h2
                      data-block-id={headingBlockId}
                      className="truncate text-[15px] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-base"
                    >
                      <AnnotatedText
                        text={beat.heading}
                        annotations={byBlock(headingBlockId)}
                      />
                    </h2>
                  </div>
                  {idx < clampedRevealed - 1 && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                    />
                  )}
                </div>

                <div>
                  {visualSpec ? (
                    <ChemVisualStage
                      spec={visualSpec}
                      testId={`teach-beat-visual-${idx + 1}`}
                    />
                  ) : (
                    beat.visual && <BeatVisualBlock visual={beat.visual} />
                  )}
                </div>

                {beat.writeup && beat.writeup.length > 0 && (
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
                    <TextbookBlocks
                      blocks={beat.writeup}
                      testId={`teach-beat-writeup-${idx + 1}`}
                    />
                  </div>
                )}
              </section>
            );
          })}
        </div>

      {/* Concept Complete Summary unlocks after all beats are revealed */}
      {allRevealed && (
        <div
          data-testid="teach-rule-summary"
          data-block-id={`${lesson.id}-rule`}
          className="wv-beat-enter rounded-[22px] border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-4 py-3.5 sm:px-5 sm:py-4"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--accent-teal)]">
            <CheckCircle2 className="h-4 w-4" />
            <span>Concept Complete</span>
          </div>
          <p className="mt-1 text-sm leading-snug font-medium text-[var(--text-primary)]">
            <AnnotatedText
              text={lesson.ruleSummary}
              annotations={byBlock(`${lesson.id}-rule`)}
            />
          </p>
          {lesson.closingWriteup && lesson.closingWriteup.length > 0 && (
            <div className="mt-3 border-t border-[var(--accent-teal)]/20 pt-3">
              <TextbookBlocks
                blocks={lesson.closingWriteup}
                testId="teach-closing-writeup"
              />
            </div>
          )}
        </div>
      )}
      </div>
    );
  }

  if (mechanismScene) {
    const syncedRow = Math.min(clampedRevealed - 1, mechanismScene.rows.length - 1);
    const activeRow = manualRow !== undefined ? manualRow : syncedRow;

    return (
      <div
        data-testid="lesson-teach-view"
        data-visual-engine="mechanism-2d"
        data-revealed-beats={clampedRevealed}
        data-total-beats={totalBeats}
        className="space-y-4"
      >
        {/* Clean Visual-First Lesson Card (No Prose Wall, Zero Worked Example Spoiler) */}
        <article className="theme-card rounded-[24px] p-4 sm:p-5">
          <header className="mb-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[var(--text-muted)]">
              <span className="font-bold text-[var(--accent-crimson)]">
                {lesson.eyebrow}
              </span>
              <span aria-hidden="true">·</span>
              <span data-testid="teach-beat-counter" className="tabular-nums">
                Step {clampedRevealed} of {totalBeats}
              </span>
            </div>
            <h1
              data-block-id={`${lesson.id}-title`}
              className="mt-1 text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              style={{ textWrap: 'balance' }}
            >
              <AnnotatedText
                text={lesson.title}
                annotations={byBlock(`${lesson.id}-title`)}
              />
            </h1>
          </header>

          <MechanismCanvas
            scene={mechanismScene}
            variant="lesson"
            activeRowIndex={activeRow}
            onSelectRow={(row) => setManualRow(row)}
            testId="lesson-mechanism-canvas"
          />
        </article>

        {/* Compact Concept Complete Summary unlocks after walking through all steps */}
        {allRevealed && (
          <div
            data-testid="teach-rule-summary"
            data-block-id={`${lesson.id}-rule`}
            className="wv-beat-enter rounded-[22px] border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-5 py-4"
          >
            <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--accent-teal)]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Concept Complete</span>
            </div>
            <p className="mt-1 text-sm leading-snug font-medium text-[var(--text-primary)]">
              <AnnotatedText
                text={lesson.ruleSummary}
                annotations={byBlock(`${lesson.id}-rule`)}
              />
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid="lesson-teach-view"
      data-revealed-beats={clampedRevealed}
      data-total-beats={totalBeats}
      className="space-y-5"
    >
      {/* Lesson Opening Header Card */}
      <header className="theme-card rounded-[24px] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-bold text-[var(--accent-crimson)]">
            {lesson.eyebrow}
          </p>
          <span
            data-testid="teach-beat-counter"
            className="font-mono text-xs font-semibold text-[var(--text-muted)] tabular-nums"
          >
            Idea {clampedRevealed} of {totalBeats}
          </span>
        </div>

        <h1
          data-block-id={`${lesson.id}-title`}
          className="mt-1.5 text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl"
          style={{ textWrap: 'balance' }}
        >
          <AnnotatedText
            text={lesson.title}
            annotations={byBlock(`${lesson.id}-title`)}
          />
        </h1>
        <p
          data-block-id={`${lesson.id}-lead`}
          className="mt-2 max-w-[74ch] text-sm leading-relaxed text-[var(--text-secondary)]"
        >
          <AnnotatedText
            text={lesson.lead}
            annotations={byBlock(`${lesson.id}-lead`)}
          />
        </p>
      </header>

      {/* Optional Fluid Textbook Overview */}
      {lesson.overviewWriteup && lesson.overviewWriteup.length > 0 && (
        <div className="theme-card rounded-[24px] p-5 sm:p-6">
          <TextbookBlocks
            blocks={lesson.overviewWriteup}
            testId="teach-overview-writeup"
          />
        </div>
      )}

      {/* Progressive Vertical Beats */}
      <div className="space-y-4">
        {lesson.beats.slice(0, clampedRevealed).map((beat, idx) => {
          const isLatest = idx === clampedRevealed - 1;
          const isFirstBeat = idx === 0;
          const kickerBlockId = `${lesson.id}-${beat.id}-kicker`;
          const headingBlockId = `${lesson.id}-${beat.id}-heading`;
          const bodyBlockId = `${lesson.id}-${beat.id}-body`;
          const keyPointBlockId = `${lesson.id}-${beat.id}-kp`;

          return (
            <section
              key={beat.id}
              ref={isLatest ? latestBeatRef : null}
              data-testid={`teach-beat-${idx + 1}`}
              className="theme-card wv-beat-enter rounded-[24px] p-5 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  data-block-id={kickerBlockId}
                  className="font-mono text-xs font-bold text-[var(--accent-crimson)]"
                >
                  <AnnotatedText
                    text={beat.kicker}
                    annotations={byBlock(kickerBlockId)}
                  />
                </p>
                {idx < clampedRevealed - 1 && (
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--accent-teal)]"
                  />
                )}
              </div>

              <h2
                data-block-id={headingBlockId}
                className="mt-1 text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-lg"
              >
                <AnnotatedText
                  text={beat.heading}
                  annotations={byBlock(headingBlockId)}
                />
              </h2>

              {beat.writeup && beat.writeup.length > 0 ? (
                <div className="mt-3">
                  <TextbookBlocks
                    blocks={beat.writeup}
                    testId={`teach-beat-writeup-${idx + 1}`}
                  />
                </div>
              ) : (
                <>
                  <p
                    data-block-id={bodyBlockId}
                    className="mt-2 max-w-[74ch] text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <AnnotatedText
                      text={beat.body}
                      annotations={byBlock(bodyBlockId)}
                    />
                  </p>

                  {/* First beat always showcases the interactive skeletal conserved-unit diagram */}
                  {isFirstBeat ? (
                    <div className="mt-4 space-y-4">
                      <div className="chem-svg-plate overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-1">
                        <ConservedReactionSvg topicKey={topicKey} />
                      </div>
                      {beat.visual && beat.visual.kind !== 'reaction' && (
                        <BeatVisualBlock visual={beat.visual} />
                      )}
                    </div>
                  ) : (
                    beat.visual && <BeatVisualBlock visual={beat.visual} />
                  )}

                  <div
                    data-block-id={keyPointBlockId}
                    className="theme-viewport-well mt-4 flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-amber)]" />
                    <span>
                      <strong className="font-bold text-[var(--text-primary)]">
                        Key Insight:
                      </strong>{' '}
                      <AnnotatedText
                        text={beat.keyPoint}
                        annotations={byBlock(keyPointBlockId)}
                      />
                    </span>
                  </div>
                </>
              )}
            </section>
          );
        })}
      </div>

      {/* Final Rule Summary unlocks ONLY after all beats have been walked through */}
      {allRevealed && (
        <div
          data-testid="teach-rule-summary"
          data-block-id={`${lesson.id}-rule`}
          className="wv-beat-enter rounded-[22px] border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] p-5"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--accent-teal)]">
            <CheckCircle2 className="h-4 w-4" />
            <span>Concept Complete</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed font-medium text-[var(--text-primary)]">
            <AnnotatedText
              text={lesson.ruleSummary}
              annotations={byBlock(`${lesson.id}-rule`)}
            />
          </p>
          {lesson.closingWriteup && lesson.closingWriteup.length > 0 && (
            <div className="mt-3 border-t border-[var(--accent-teal)]/20 pt-3">
              <TextbookBlocks
                blocks={lesson.closingWriteup}
                testId="teach-closing-writeup"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
