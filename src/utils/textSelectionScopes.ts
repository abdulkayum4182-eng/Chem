/**
 * Pure utilities for muscle-memory-safe chemistry text selection & touch handling.
 * Zero DOM dependencies — fast, deterministic, and 100% unit-tested via node:test.
 */

export type SelectionScope = 'word' | 'sentence' | 'paragraph';

export const DEFAULT_TOUCH_SLOP_PX = 10;
export const DEFAULT_SCROLL_COOLDOWN_MS = 260;
export const LONG_PRESS_DELAY_MS = 380;
export const MAX_SELECTION_LENGTH = 2500;

export function hasExceededTouchSlop(
  startX: number,
  startY: number,
  currentX: number,
  currentY: number,
  slopPx: number = DEFAULT_TOUCH_SLOP_PX
): boolean {
  const dx = currentX - startX;
  const dy = currentY - startY;
  return dx * dx + dy * dy > slopPx * slopPx;
}

export function isScrollSettled(
  lastScrollAt: number,
  now: number,
  cooldownMs: number = DEFAULT_SCROLL_COOLDOWN_MS
): boolean {
  if (lastScrollAt <= 0) return true;
  return now - lastScrollAt >= cooldownMs;
}

export function shouldAcceptTouchGesture(params: {
  movedPastSlop: boolean;
  lastScrollAt: number;
  now: number;
  scrollCooldownMs?: number;
  isInteractiveFormField?: boolean;
}): boolean {
  if (params.movedPastSlop || params.isInteractiveFormField) return false;
  return isScrollSettled(
    params.lastScrollAt,
    params.now,
    params.scrollCooldownMs ?? DEFAULT_SCROLL_COOLDOWN_MS
  );
}

const CHEM_TOKEN_CHAR_RE = /[A-Za-z0-9α-ωΑ-Ω₀-₉⁰-⁹⁺⁻'’\-—·_δ*°%]/;

function isWordTokenChar(text: string, index: number): boolean {
  const ch = text[index];
  if (!ch) return false;
  if (CHEM_TOKEN_CHAR_RE.test(ch)) return true;
  // Keep compact slashes inside reagent pairs like Zn/HCl or Red P/I2 (no whitespace around /)
  if (ch === '/') {
    const prev = text[index - 1];
    const next = text[index + 1];
    return Boolean(prev && next && !/\s/.test(prev) && !/\s/.test(next));
  }
  // Keep colon prefix on carbene (:CCl2) or compact dots inside reagents
  if (ch === ':') {
    const next = text[index + 1];
    return Boolean(next && /[A-Za-z]/.test(next));
  }
  return false;
}

const ABBREV_RE = /(?:e\.g|i\.e|vs|eq|aq|conc|dil|approx|ca|fig|sec|tert|ortho|meta|para)$/i;

function isSentenceBoundary(text: string, index: number): boolean {
  const ch = text[index];
  if (ch === '\n' || ch === '\r') return true;
  if (ch !== '.' && ch !== '!' && ch !== '?') return false;

  if (ch === '.') {
    const prev = text[index - 1] ?? '';
    const next = text[index + 1] ?? '';
    // Decimal numbers like 8.4 or Lesson 1.1 or pKa 2.97
    if (/\d/.test(prev) && /\d/.test(next)) return false;
    // Common abbreviations ending with dot
    const beforeWindow = text.slice(Math.max(0, index - 10), index);
    if (ABBREV_RE.test(beforeWindow)) return false;
  }

  // Must be at end of text or followed by whitespace/quote/closing bracket
  const after = text[index + 1];
  return after === undefined || /[\s"'”’)\]]/.test(after);
}

export interface ExpandedScopeSpan {
  scope: SelectionScope;
  start: number;
  end: number;
  text: string;
}

/**
 * Expands a character span [startOffset, endOffset] inside a paragraph/block string
 * to a clean Word/Formula, Sentence, or Paragraph boundary.
 */
export function expandRangeToScope(
  fullText: string,
  startOffset: number,
  endOffset: number,
  scope: SelectionScope
): ExpandedScopeSpan {
  const len = fullText.length;
  if (len === 0) {
    return { scope, start: 0, end: 0, text: '' };
  }

  const rawStart = Math.max(0, Math.min(len, Math.min(startOffset, endOffset)));
  const rawEnd = Math.max(0, Math.min(len, Math.max(startOffset, endOffset)));

  if (scope === 'paragraph') {
    let s = 0;
    let e = len;
    while (s < e && /\s/.test(fullText[s])) s++;
    while (e > s && /\s/.test(fullText[e - 1])) e--;
    return { scope, start: s, end: e, text: fullText.slice(s, e) };
  }

  if (scope === 'sentence') {
    let s = rawStart;
    while (s > 0 && !isSentenceBoundary(fullText, s - 1)) {
      s--;
    }
    while (s < len && (/\s/.test(fullText[s]) || fullText[s] === '.')) {
      s++;
    }

    let e = rawEnd > rawStart ? rawEnd - 1 : rawStart;
    while (e < len && !isSentenceBoundary(fullText, e)) {
      e++;
    }
    if (e < len && (fullText[e] === '.' || fullText[e] === '!' || fullText[e] === '?')) {
      e++;
    }
    while (e > s && /\s/.test(fullText[e - 1])) e--;
    return { scope, start: s, end: e, text: fullText.slice(s, e) };
  }

  // Scope === 'word': preserve chemical formulas, hyphenated substituents, and balanced () groups like Pb(OAc)4
  let probe = rawStart;
  if (probe === rawEnd && probe < len && /\s/.test(fullText[probe]) && probe > 0 && !/\s/.test(fullText[probe - 1])) {
    probe--;
  }
  while (probe < len && /\s/.test(fullText[probe])) probe++;
  if (probe >= len) probe = Math.max(0, len - 1);

  let s = probe;
  let e = Math.max(probe + 1, rawEnd);
  while (e > s && /\s/.test(fullText[e - 1])) e--;

  const expandWordEnds = () => {
    while (s > 0 && isWordTokenChar(fullText, s - 1)) {
      s--;
    }
    while (e < len && isWordTokenChar(fullText, e)) {
      e++;
    }
  };

  expandWordEnds();

  // If probe landed INSIDE a compact chemical parenthesis group like Pb(OAc)4 or (CH3)2CH-Br, step out safely
  for (let pass = 0; pass < 3; pass++) {
    let grew = false;
    if (s > 0 && fullText[s - 1] === '(') {
      // Find matching ')' forward
      let k = s;
      let hasSpace = false;
      while (k < len && k - s < 24) {
        if (fullText[k] === ')') {
          if (!hasSpace) {
            s--;
            e = Math.max(e, k + 1);
            expandWordEnds();
            grew = true;
          }
          break;
        }
        if (/\s/.test(fullText[k])) {
          hasSpace = true;
          break;
        }
        k++;
      }
    }
    if (e < len && fullText[e] === '(') {
      let depth = 0;
      let k = e;
      let closed = false;
      let hasSpace = false;
      while (k < len && k - e < 24) {
        if (/\s/.test(fullText[k])) {
          hasSpace = true;
          break;
        }
        if (fullText[k] === '(') depth++;
        else if (fullText[k] === ')') {
          depth--;
          if (depth === 0) {
            closed = true;
            k++;
            break;
          }
        }
        k++;
      }
      if (closed && !hasSpace) {
        e = k;
        expandWordEnds();
        grew = true;
      }
    }
    if (!grew) break;
  }

  // Trim trailing unmatched sentence punctuation (, ; . ! ?)
  while (e > s && /[,;.!?\])]/.test(fullText[e - 1])) {
    // Keep ')' only if matching '(' is inside [s, e)
    if (fullText[e - 1] === ')') {
      const slice = fullText.slice(s, e);
      const opens = (slice.match(/\(/g) ?? []).length;
      const closes = (slice.match(/\)/g) ?? []).length;
      if (opens >= closes) break;
    }
    e--;
  }
  while (s < e && /[\[(,"'“‘]/.test(fullText[s])) {
    s++;
  }

  return {
    scope: 'word',
    start: s,
    end: e,
    text: fullText.slice(s, e).trim(),
  };
}

export function cleanSelectionText(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

export function inferSelectionScope(
  selectedText: string,
  blockText: string
): SelectionScope {
  const cleanSel = cleanSelectionText(selectedText);
  const cleanBlock = cleanSelectionText(blockText);
  if (!cleanSel) return 'word';
  if (
    cleanBlock.length > 0 &&
    (cleanSel === cleanBlock ||
      (cleanSel.length >= cleanBlock.length * 0.86 && cleanSel.length > 48))
  ) {
    return 'paragraph';
  }
  const sentenceMarks = (cleanSel.match(/[.!?](?:\s|$)/g) ?? []).length;
  const wordCount = cleanSel.split(/\s+/).length;
  if (sentenceMarks >= 2 && wordCount >= 18) return 'paragraph';
  if (wordCount >= 6 || /[.!?]$/.test(cleanSel)) return 'sentence';
  return 'word';
}

/**
 * Deterministic 1-2-3 tap cadence for Tap-to-Inspect (Lens) mode:
 * Tap 1 -> word/formula, Tap 2 (same area) -> full sentence, Tap 3 -> whole block.
 */
export function resolveNextTapCadenceScope(
  currentScope: SelectionScope | null,
  isSameTapTarget: boolean
): SelectionScope {
  if (!isSameTapTarget || !currentScope) return 'word';
  if (currentScope === 'word') return 'sentence';
  if (currentScope === 'sentence') return 'paragraph';
  return 'word';
}
