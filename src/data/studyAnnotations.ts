/**
 * 100% Client-Side Study Annotations Store
 * Manages:
 *  - Highlights (Amber = Key Rule, Rose = Exam Trap)
 *  - Click-Later Inline Pinned Explanations (subtle dotted underline -> 1-click opens saved Chemistry Lens + custom note)
 *  - Step Bookmarks (quick ribbon bookmarks on any lesson step)
 */

import type { ChemistryLensResult } from './chemistryExplainEngine';
import {
  safeGetItem,
  safeSetItem,
  STUDY_STORAGE_KEYS,
} from '../utils/storageEngine';

export type HighlightColor = 'amber' | 'rose';
export type AnnotationKind = 'highlight' | 'pin';

export interface TextAnnotation {
  id: string;
  lessonId: string;
  lessonTitle: string;
  stepIndex: number;
  stepLabel: string;
  blockId: string;
  quote: string;
  kind: AnnotationKind;
  color: HighlightColor;
  note?: string;
  lensResult?: ChemistryLensResult;
  createdAt: number;
  updatedAt: number;
}

export interface StepBookmark {
  id: string;
  lessonId: string;
  lessonTitle: string;
  stepIndex: number;
  stepLabel: string;
  createdAt: number;
}

export interface StudyAnnotationsState {
  version: 1;
  annotations: TextAnnotation[];
  bookmarks: StepBookmark[];
}

export function createEmptyAnnotationsState(): StudyAnnotationsState {
  return {
    version: 1,
    annotations: [],
    bookmarks: [],
  };
}

function normalizeQuote(text: string): string {
  return text.trim().replace(/\s+/g, ' ');
}

function makeAnnotationId(
  lessonId: string,
  blockId: string,
  quote: string
): string {
  const norm = `${lessonId}::${blockId}::${normalizeQuote(quote).toLowerCase()}`;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < norm.length; i++) {
    h ^= norm.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return `ann_${h.toString(36)}`;
}

export function makeBookmarkId(lessonId: string, stepIndex: number): string {
  return `bm_${lessonId}_${stepIndex}`;
}

export function loadStudyAnnotations(): StudyAnnotationsState {
  const raw = safeGetItem(STUDY_STORAGE_KEYS.ANNOTATIONS);
  if (!raw) return createEmptyAnnotationsState();
  try {
    const parsed = JSON.parse(raw) as Partial<StudyAnnotationsState>;
    if (!parsed || typeof parsed !== 'object') {
      return createEmptyAnnotationsState();
    }
    return {
      version: 1,
      annotations: Array.isArray(parsed.annotations)
        ? parsed.annotations.filter(
            (a): a is TextAnnotation =>
              Boolean(a) &&
              typeof a.id === 'string' &&
              typeof a.lessonId === 'string' &&
              typeof a.blockId === 'string' &&
              typeof a.quote === 'string' &&
              a.quote.trim().length > 0
          )
        : [],
      bookmarks: Array.isArray(parsed.bookmarks)
        ? parsed.bookmarks.filter(
            (b): b is StepBookmark =>
              Boolean(b) &&
              typeof b.id === 'string' &&
              typeof b.lessonId === 'string' &&
              typeof b.stepIndex === 'number'
          )
        : [],
    };
  } catch {
    return createEmptyAnnotationsState();
  }
}

export function saveStudyAnnotations(state: StudyAnnotationsState): void {
  safeSetItem(STUDY_STORAGE_KEYS.ANNOTATIONS, JSON.stringify(state));
}

export function upsertHighlight(
  state: StudyAnnotationsState,
  input: {
    lessonId: string;
    lessonTitle: string;
    stepIndex: number;
    stepLabel: string;
    blockId: string;
    quote: string;
    color: HighlightColor;
  }
): { state: StudyAnnotationsState; annotation: TextAnnotation } {
  const cleanQuote = normalizeQuote(input.quote);
  const id = makeAnnotationId(input.lessonId, input.blockId, cleanQuote);
  const now = Date.now();
  const existing = state.annotations.find((a) => a.id === id);

  const nextItem: TextAnnotation = existing
    ? {
        ...existing,
        color: input.color,
        updatedAt: now,
      }
    : {
        id,
        lessonId: input.lessonId,
        lessonTitle: input.lessonTitle,
        stepIndex: input.stepIndex,
        stepLabel: input.stepLabel,
        blockId: input.blockId,
        quote: cleanQuote,
        kind: 'highlight',
        color: input.color,
        createdAt: now,
        updatedAt: now,
      };

  const nextAnnotations = existing
    ? state.annotations.map((a) => (a.id === id ? nextItem : a))
    : [nextItem, ...state.annotations];

  return {
    state: { ...state, annotations: nextAnnotations },
    annotation: nextItem,
  };
}

export function upsertInlinePin(
  state: StudyAnnotationsState,
  input: {
    lessonId: string;
    lessonTitle: string;
    stepIndex: number;
    stepLabel: string;
    blockId: string;
    quote: string;
    lensResult?: ChemistryLensResult;
    note?: string;
    color?: HighlightColor;
  }
): { state: StudyAnnotationsState; annotation: TextAnnotation } {
  const cleanQuote = normalizeQuote(input.quote);
  const id = makeAnnotationId(input.lessonId, input.blockId, cleanQuote);
  const now = Date.now();
  const existing = state.annotations.find((a) => a.id === id);

  const nextItem: TextAnnotation = {
    id,
    lessonId: input.lessonId,
    lessonTitle: input.lessonTitle,
    stepIndex: input.stepIndex,
    stepLabel: input.stepLabel,
    blockId: input.blockId,
    quote: cleanQuote,
    kind: 'pin',
    color: input.color ?? existing?.color ?? 'amber',
    note: input.note !== undefined ? input.note : existing?.note,
    lensResult: input.lensResult ?? existing?.lensResult,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };

  const nextAnnotations = existing
    ? state.annotations.map((a) => (a.id === id ? nextItem : a))
    : [nextItem, ...state.annotations];

  return {
    state: { ...state, annotations: nextAnnotations },
    annotation: nextItem,
  };
}

export function updateAnnotationNote(
  state: StudyAnnotationsState,
  annotationId: string,
  note: string
): StudyAnnotationsState {
  const now = Date.now();
  return {
    ...state,
    annotations: state.annotations.map((a) =>
      a.id === annotationId ? { ...a, note: note.trim(), updatedAt: now } : a
    ),
  };
}

export function deleteAnnotation(
  state: StudyAnnotationsState,
  annotationId: string
): StudyAnnotationsState {
  return {
    ...state,
    annotations: state.annotations.filter((a) => a.id !== annotationId),
  };
}

export function toggleStepBookmark(
  state: StudyAnnotationsState,
  input: {
    lessonId: string;
    lessonTitle: string;
    stepIndex: number;
    stepLabel: string;
  }
): { state: StudyAnnotationsState; isBookmarked: boolean } {
  const id = makeBookmarkId(input.lessonId, input.stepIndex);
  const exists = state.bookmarks.some((b) => b.id === id);
  if (exists) {
    return {
      state: {
        ...state,
        bookmarks: state.bookmarks.filter((b) => b.id !== id),
      },
      isBookmarked: false,
    };
  }
  const nextBookmark: StepBookmark = {
    id,
    lessonId: input.lessonId,
    lessonTitle: input.lessonTitle,
    stepIndex: input.stepIndex,
    stepLabel: input.stepLabel,
    createdAt: Date.now(),
  };
  return {
    state: {
      ...state,
      bookmarks: [nextBookmark, ...state.bookmarks],
    },
    isBookmarked: true,
  };
}

export function isStepBookmarked(
  state: StudyAnnotationsState,
  lessonId: string,
  stepIndex: number
): boolean {
  const id = makeBookmarkId(lessonId, stepIndex);
  return state.bookmarks.some((b) => b.id === id);
}

export function getBlockAnnotations(
  state: StudyAnnotationsState,
  lessonId: string,
  blockId: string
): TextAnnotation[] {
  return state.annotations.filter(
    (a) => a.lessonId === lessonId && a.blockId === blockId
  );
}

export function clearHighlightsAndPins(
  state: StudyAnnotationsState
): StudyAnnotationsState {
  return {
    ...state,
    annotations: [],
  };
}

export interface TextSegment {
  text: string;
  annotation?: TextAnnotation;
}

/**
 * Pure non-overlapping slicer for AnnotatedText.
 * Matches longest pins/highlights first (case-insensitive) inside a plain text string.
 */
export function sliceAnnotatedSegments(
  text: string,
  annotations: TextAnnotation[]
): TextSegment[] {
  if (!text || annotations.length === 0) {
    return [{ text }];
  }

  const lower = text.toLowerCase();
  // Prefer pins over plain highlights and longer quotes over shorter substrings
  const ordered = [...annotations].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'pin' ? -1 : 1;
    return b.quote.length - a.quote.length;
  });

  interface MatchSpan {
    start: number;
    end: number;
    annotation: TextAnnotation;
  }

  const spans: MatchSpan[] = [];
  for (const ann of ordered) {
    const q = ann.quote.trim().toLowerCase();
    if (q.length < 2) continue;
    let searchFrom = 0;
    while (searchFrom < lower.length) {
      const idx = lower.indexOf(q, searchFrom);
      if (idx === -1) break;
      const end = idx + q.length;
      const overlaps = spans.some((s) => idx < s.end && end > s.start);
      if (!overlaps) {
        spans.push({ start: idx, end, annotation: ann });
        break; // anchor first matching occurrence cleanly
      }
      searchFrom = idx + 1;
    }
  }

  if (spans.length === 0) return [{ text }];

  spans.sort((a, b) => a.start - b.start);
  const out: TextSegment[] = [];
  let cursor = 0;
  for (const span of spans) {
    if (span.start > cursor) {
      out.push({ text: text.slice(cursor, span.start) });
    }
    out.push({
      text: text.slice(span.start, span.end),
      annotation: span.annotation,
    });
    cursor = span.end;
  }
  if (cursor < text.length) {
    out.push({ text: text.slice(cursor) });
  }
  return out;
}
