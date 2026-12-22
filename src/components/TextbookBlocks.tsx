import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
} from 'lucide-react';
import {
  parseInlineRichText,
  type TextbookBlock,
  type TextbookCalloutTone,
  type TextbookInlineTone,
} from '../data/textbookBlocks';
import { ChemVisualStage } from '../mechanism/ChemVisualStage';
import { getMcqVisual } from '../mechanism/mechanismRegistry';
import { McqVisual } from './McqVisualsPartB';
import { SmilesStructureView } from './SmilesStructureView';

const INLINE_TONE_CLASS: Record<TextbookInlineTone, string> = {
  teal: 'font-semibold text-[var(--accent-teal)]',
  amber: 'font-semibold text-[var(--accent-amber)]',
  crimson: 'font-semibold text-[var(--accent-crimson)]',
  violet: 'font-semibold text-[var(--accent-violet)]',
};

const CALLOUT_STYLES: Record<
  TextbookCalloutTone,
  {
    wrapper: string;
    heading: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  insight: {
    wrapper: 'border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)]',
    heading: 'text-[var(--accent-teal)]',
    Icon: Lightbulb,
  },
  rule: {
    wrapper: 'border-[var(--accent-crimson)]/28 bg-[var(--accent-crimson-soft)]',
    heading: 'text-[var(--accent-crimson)]',
    Icon: BookOpen,
  },
  trap: {
    wrapper: 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)]',
    heading: 'text-[var(--accent-amber)]',
    Icon: AlertTriangle,
  },
  example: {
    wrapper: 'border-[var(--border-subtle)] bg-[var(--bg-well)]',
    heading: 'text-[var(--text-primary)]',
    Icon: FlaskConical,
  },
};

export interface RichChemTextProps {
  text: string;
  className?: string;
}

/**
 * Renders textbook prose with safe inline formatting (**bold**, *italic*,
 * `formula`, ==highlight==, and {teal|amber|crimson|violet:...}).
 */
export const RichChemText: React.FC<RichChemTextProps> = ({ text, className }) => {
  const segments = parseInlineRichText(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        switch (seg.kind) {
          case 'bold':
            return (
              <strong key={idx} className="font-bold text-[var(--text-primary)]">
                {seg.text}
              </strong>
            );
          case 'italic':
            return (
              <em key={idx} className="italic">
                {seg.text}
              </em>
            );
          case 'formula':
            return (
              <code
                key={idx}
                className="chem-text rounded bg-[var(--bg-well)] px-1.5 py-0.5 font-mono text-[0.92em] font-semibold text-[var(--text-primary)]"
              >
                {seg.text}
              </code>
            );
          case 'highlight':
            return (
              <mark key={idx} className="study-hl-amber text-inherit">
                {seg.text}
              </mark>
            );
          case 'tone':
            return (
              <span key={idx} className={INLINE_TONE_CLASS[seg.tone]}>
                {seg.text}
              </span>
            );
          default:
            return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }
      })}
    </span>
  );
};

const EmbeddedSvgVisual: React.FC<{
  visualKey: string;
  colored?: boolean;
  caption?: string;
}> = ({ visualKey, colored = true, caption }) => {
  const spec = getMcqVisual(visualKey);

  return (
    <figure className="space-y-1.5">
      {spec ? (
        <ChemVisualStage spec={spec} />
      ) : (
        <div className="chem-svg-plate theme-viewport-well flex items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-3 sm:p-4">
          <McqVisual visualKey={visualKey} colored={colored} />
        </div>
      )}
      {caption && (
        <figcaption className="px-1 text-xs leading-snug text-[var(--text-muted)]">
          <RichChemText text={caption} />
        </figcaption>
      )}
    </figure>
  );
};

export interface TextbookBlocksProps {
  blocks: readonly TextbookBlock[];
  /** Controls color gating for embedded SVG visuals (defaults to true for revealed/teach views) */
  colored?: boolean;
  /** Optional test ID on the wrapper container */
  testId?: string;
  className?: string;
}

/**
 * Fluid textbook-style write-up renderer supporting interleaved prose,
 * aligned stoichiometry/chemical equations, step-anchored SVG reactions,
 * comparison tables, lists, and callouts.
 */
export const TextbookBlocks: React.FC<TextbookBlocksProps> = ({
  blocks,
  colored = true,
  testId,
  className = '',
}) => {
  if (!blocks.length) return null;

  let stepCounter = 0;

  return (
    <div
      data-testid={testId}
      className={`space-y-3.5 text-[14px] leading-relaxed text-[var(--text-secondary)] ${className}`}
    >
      {blocks.map((block, idx) => {
        if (block.kind === 'heading') {
          return (
            <div key={idx} className="pt-1">
              {block.kicker && (
                <p className="font-mono text-[11px] font-bold text-[var(--accent-crimson)]">
                  {block.kicker}
                </p>
              )}
              <h3
                className="text-[15px] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-base"
                style={{ textWrap: 'balance' }}
              >
                {block.title}
              </h3>
            </div>
          );
        }

        if (block.kind === 'prose') {
          return (
            <p
              key={idx}
              className={`max-w-[74ch] whitespace-pre-line leading-relaxed ${
                block.lead
                  ? 'text-[14.5px] font-medium text-[var(--text-primary)] sm:text-[15px]'
                  : 'text-[13.5px] text-[var(--text-secondary)] sm:text-[14px]'
              }`}
            >
              <RichChemText text={block.text} />
            </p>
          );
        }

        if (block.kind === 'equation') {
          return (
            <div
              key={idx}
              className="theme-viewport-well rounded-2xl border border-[var(--border-subtle)] px-4 py-3.5"
            >
              {block.label && (
                <div className="mb-1 font-mono text-[11px] font-bold text-[var(--text-muted)]">
                  {block.label}
                </div>
              )}
              <div className="chem-text overflow-x-auto text-center text-[15px] font-bold text-[var(--text-primary)] tabular-nums sm:text-base">
                {block.expression}
              </div>
              {block.highlight && (
                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-extrabold text-[var(--accent-teal)] tabular-nums">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{block.highlight}</span>
                </div>
              )}
              {block.note && (
                <p className="mt-1.5 text-center text-xs leading-snug text-[var(--text-secondary)]">
                  <RichChemText text={block.note} />
                </p>
              )}
            </div>
          );
        }

        if (block.kind === 'reactionFlow') {
          return (
            <figure
              key={idx}
              className="chem-svg-plate theme-viewport-well rounded-2xl border border-[var(--border-subtle)] p-4"
            >
              {block.caption && (
                <figcaption className="mb-3 text-xs font-bold text-[var(--text-primary)]">
                  <RichChemText text={block.caption} />
                </figcaption>
              )}
              <div className="flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
                {block.stages.map((stage, sIdx) => (
                  <React.Fragment key={sIdx}>
                    <div
                      className={`rounded-xl border px-3.5 py-2.5 text-center ${
                        stage.highlight
                          ? 'border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                      }`}
                    >
                      {stage.label && (
                        <div className="font-mono text-[10.5px] font-semibold text-[var(--text-muted)]">
                          {stage.label}
                        </div>
                      )}
                      <div className="chem-text mt-0.5 text-sm font-bold text-[var(--text-primary)] tabular-nums sm:text-[15px]">
                        {stage.formula}
                      </div>
                    </div>

                    {sIdx < block.stages.length - 1 && (
                      <div className="flex flex-col items-center justify-center px-1 text-center">
                        {stage.reagentAbove && (
                          <span className="chem-text text-[11px] font-bold text-[var(--accent-crimson)]">
                            {stage.reagentAbove}
                          </span>
                        )}
                        <svg
                          viewBox="0 0 64 16"
                          className="my-0.5 h-3.5 w-14 shrink-0 rotate-90 sm:rotate-0"
                          aria-hidden="true"
                        >
                          <line
                            x1="2"
                            y1="8"
                            x2="52"
                            y2="8"
                            stroke="var(--accent-primary)"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <polygon
                            points="50,3.5 62,8 50,12.5"
                            fill="var(--accent-primary)"
                          />
                        </svg>
                        {stage.reagentBelow && (
                          <span className="chem-text text-[10.5px] font-semibold text-[var(--text-secondary)]">
                            {stage.reagentBelow}
                          </span>
                        )}
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </figure>
          );
        }

        if (block.kind === 'svg') {
          return (
            <EmbeddedSvgVisual
              key={idx}
              visualKey={block.visualKey}
              colored={block.colored ?? colored}
              caption={block.caption}
            />
          );
        }

        if (block.kind === 'chemVisual') {
          return (
            <figure key={idx} className="space-y-1.5">
              <ChemVisualStage spec={block.spec} />
              {block.caption && (
                <figcaption className="px-1 text-xs leading-snug text-[var(--text-muted)]">
                  <RichChemText text={block.caption} />
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.kind === 'smiles') {
          return (
            <figure
              key={idx}
              className="chem-svg-plate flex flex-col items-center rounded-2xl border border-[var(--border-subtle)] p-3"
            >
              <SmilesStructureView
                smiles={block.smiles}
                formula={block.formula}
                width={block.width}
                height={block.height}
                label={block.caption}
              />
              {block.caption && (
                <figcaption className="mt-1.5 text-center text-xs text-[var(--text-muted)]">
                  <RichChemText text={block.caption} />
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.kind === 'step') {
          stepCounter += 1;
          const stepNum = String(stepCounter).padStart(2, '0');
          return (
            <section
              key={idx}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-clean)] p-4 sm:p-5"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-xs font-extrabold text-[var(--accent-crimson)] tabular-nums">
                  {block.label ? block.label : stepNum}
                </span>
                <h4 className="text-[14px] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-[15px]">
                  <RichChemText text={block.title} />
                </h4>
              </div>

              {block.body && (
                <p className="mt-2 max-w-[74ch] whitespace-pre-line text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  <RichChemText text={block.body} />
                </p>
              )}

              {block.equation && (
                <div className="chem-text theme-viewport-well mt-2.5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5 font-mono text-[13px] font-bold text-[var(--text-primary)] tabular-nums sm:text-[13.5px]">
                  {block.equation}
                </div>
              )}

              {block.chemVisual && (
                <div className="mt-3">
                  <ChemVisualStage spec={block.chemVisual} />
                </div>
              )}

              {block.svgKey && (
                <div className="mt-3">
                  <EmbeddedSvgVisual visualKey={block.svgKey} colored={colored} />
                </div>
              )}

              {block.smiles && (
                <div className="chem-svg-plate mt-3 flex justify-center rounded-xl border border-[var(--border-subtle)] p-2">
                  <SmilesStructureView
                    smiles={block.smiles}
                    formula={block.smilesFormula}
                  />
                </div>
              )}

              {block.outcome && (
                <div className="mt-2.5 flex items-start gap-1.5 text-xs font-semibold text-[var(--accent-teal)]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <RichChemText text={block.outcome} />
                  </span>
                </div>
              )}
            </section>
          );
        }

        if (block.kind === 'bullets') {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-clean)] px-4 py-3.5"
            >
              {block.title && (
                <h4 className="mb-2 text-xs font-extrabold text-[var(--text-primary)]">
                  {block.title}
                </h4>
              )}
              <ListTag
                className={`space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)] ${
                  block.ordered ? 'list-decimal pl-5' : 'list-disc pl-5'
                }`}
              >
                {block.items.map((item, i) => (
                  <li key={i}>
                    <RichChemText text={item} />
                  </li>
                ))}
              </ListTag>
            </div>
          );
        }

        if (block.kind === 'table') {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-clean)]"
            >
              {block.caption && (
                <div className="border-b border-[var(--border-subtle)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)]">
                  <RichChemText text={block.caption} />
                </div>
              )}
              <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--text-primary)]">
                    {block.headers.map((h, hi) => (
                      <th key={hi} className="px-3.5 py-2.5 font-extrabold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="border-b border-[var(--border-subtle)] last:border-b-0"
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="chem-text px-3.5 py-2.5 align-top text-[var(--text-secondary)] tabular-nums"
                        >
                          <RichChemText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        // Callout block (subtle all-around hairline border + soft surface tint, no thick left bar)
        const style = CALLOUT_STYLES[block.tone ?? 'insight'];
        const Icon = style.Icon;
        return (
          <aside
            key={idx}
            className={`rounded-2xl border px-4 py-3.5 ${style.wrapper}`}
          >
            <div
              className={`flex items-center gap-1.5 text-xs font-extrabold ${style.heading}`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{block.title}</span>
            </div>
            <p className="mt-1.5 whitespace-pre-line text-[13px] leading-relaxed text-[var(--text-secondary)]">
              <RichChemText text={block.body} />
            </p>
          </aside>
        );
      })}
    </div>
  );
};
