import type { ChemVisualSpec } from '../mechanism/mechanismTypes';

/**
 * Fluid, schema-light textbook write-up blocks with native SVG, reaction-flow,
 * aligned stoichiometry/equation cards, and callout support.
 *
 * Authors can freely compose any sequence of prose, equations, inline SVGs,
 * step-anchored derivations, tables, and callouts without rigid per-field caps.
 */

export type TextbookInlineTone = 'teal' | 'amber' | 'crimson' | 'violet';

export type TextbookCalloutTone = 'insight' | 'rule' | 'trap' | 'example';

export interface TextbookReactionStage {
  formula: string;
  label?: string;
  reagentAbove?: string;
  reagentBelow?: string;
  highlight?: boolean;
}

export type TextbookBlock =
  | {
      kind: 'heading';
      title: string;
      kicker?: string;
    }
  | {
      kind: 'prose';
      text: string;
      lead?: boolean;
    }
  | {
      kind: 'step';
      /** Optional custom label like "Step 1", "Key Pivot", or "Yield" */
      label?: string;
      title: string;
      body?: string;
      /** Aligned chemical / stoichiometry equation for this specific step */
      equation?: string;
      /** Optional McqVisual or ChemVisualStage registry key embedded right inside this step */
      svgKey?: string;
      /** Optional inline 5-archetype ChemVisualSpec embedded directly inside this step */
      chemVisual?: ChemVisualSpec;
      /** Optional SMILES structure preview inside this step */
      smiles?: string;
      smilesFormula?: string;
      /** Concise outcome line (e.g. "Intermediate A = Ph—CH=CH—CHO") */
      outcome?: string;
    }
  | {
      kind: 'equation';
      expression: string;
      label?: string;
      note?: string;
      /** Highlighted numeric or chemical final result inside the equation plate */
      highlight?: string;
    }
  | {
      kind: 'reactionFlow';
      caption?: string;
      stages: readonly TextbookReactionStage[];
    }
  | {
      kind: 'svg';
      /** Resolves ChemVisualStage (registry) or McqVisual SVG seamlessly */
      visualKey: string;
      caption?: string;
      colored?: boolean;
    }
  | {
      kind: 'chemVisual';
      spec: ChemVisualSpec;
      caption?: string;
      colored?: boolean;
    }
  | {
      kind: 'smiles';
      smiles: string;
      formula?: string;
      caption?: string;
      width?: number;
      height?: number;
    }
  | {
      kind: 'bullets';
      title?: string;
      ordered?: boolean;
      items: readonly string[];
    }
  | {
      kind: 'table';
      caption?: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | {
      kind: 'callout';
      tone?: TextbookCalloutTone;
      title: string;
      body: string;
    };

export type InlineRichSegment =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'italic'; text: string }
  | { kind: 'formula'; text: string }
  | { kind: 'highlight'; text: string }
  | { kind: 'tone'; tone: TextbookInlineTone; text: string };

/**
 * Safe declarative inline formatter for textbook strings.
 * Supports:
 * - `**bold**`
 * - `*italic*` (leaves lone `C*` chiral markers untouched)
 * - `` `formula/reagent` ``
 * - `==highlighted takeaway==`
 * - `{teal:...}`, `{amber:...}`, `{crimson:...}`, `{violet:...}`
 *
 * Zero raw HTML evaluation; malformed/unclosed tokens remain plain text.
 */
export function parseInlineRichText(input: string): InlineRichSegment[] {
  if (!input) return [];

  const tokenRe =
    /\*\*([^*\n]+?)\*\*|\*([^\s*\n](?:[^*\n]*?[^\s*\n])?)\*|`([^`\n]+?)`|==((?:(?!==)[^\n])+?)==|\{(teal|amber|crimson|violet):([^{}\n]+?)\}/g;

  const out: InlineRichSegment[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(input)) !== null) {
    if (match.index > cursor) {
      out.push({ kind: 'text', text: input.slice(cursor, match.index) });
    }

    if (match[1] !== undefined) {
      out.push({ kind: 'bold', text: match[1] });
    } else if (match[2] !== undefined) {
      out.push({ kind: 'italic', text: match[2] });
    } else if (match[3] !== undefined) {
      out.push({ kind: 'formula', text: match[3] });
    } else if (match[4] !== undefined) {
      out.push({ kind: 'highlight', text: match[4] });
    } else if (match[5] !== undefined && match[6] !== undefined) {
      out.push({
        kind: 'tone',
        tone: match[5] as TextbookInlineTone,
        text: match[6],
      });
    }

    cursor = match.index + match[0].length;
  }

  if (cursor < input.length) {
    out.push({ kind: 'text', text: input.slice(cursor) });
  }

  return out;
}

/** Extracts plain readable text from a prose string with inline markup removed. */
export function stripRichTextMarkup(input: string): string {
  return parseInlineRichText(input)
    .map((seg) => seg.text)
    .join('');
}

/** Collects all embedded SVG visual keys inside a textbook block list for pre-submit / audit verification. */
export function collectTextbookVisualKeys(
  blocks: readonly TextbookBlock[] | undefined
): string[] {
  if (!blocks?.length) return [];
  const keys: string[] = [];
  for (const block of blocks) {
    if (block.kind === 'svg' && block.visualKey) {
      keys.push(block.visualKey);
    } else if (block.kind === 'step' && block.svgKey) {
      keys.push(block.svgKey);
    }
  }
  return keys;
}

/** Collects all inline ChemVisualSpec objects inside a textbook block list for schema auditing. */
export function collectTextbookChemSpecs(
  blocks: readonly TextbookBlock[] | undefined
): ChemVisualSpec[] {
  if (!blocks?.length) return [];
  const specs: ChemVisualSpec[] = [];
  for (const block of blocks) {
    if (block.kind === 'chemVisual') {
      specs.push(block.spec);
    } else if (block.kind === 'step' && block.chemVisual) {
      specs.push(block.chemVisual);
    }
  }
  return specs;
}
