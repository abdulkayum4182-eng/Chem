import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearHighlightsAndPins,
  createEmptyAnnotationsState,
  deleteAnnotation,
  isStepBookmarked,
  sliceAnnotatedSegments,
  toggleStepBookmark,
  updateAnnotationNote,
  upsertHighlight,
  upsertInlinePin,
} from './studyAnnotations';
import { resolveInstantChemistryLens } from './chemistryExplainEngine';

test('upsertHighlight creates amber/rose highlights and switches color cleanly without duplicating', () => {
  let state = createEmptyAnnotationsState();
  const r1 = upsertHighlight(state, {
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
    stepIndex: 0,
    stepLabel: 'Concept Beat 1',
    blockId: 'beat-0-body',
    quote: '3-chloropyridine',
    color: 'amber',
  });
  state = r1.state;
  assert.equal(state.annotations.length, 1);
  assert.equal(state.annotations[0].color, 'amber');

  const r2 = upsertHighlight(state, {
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
    stepIndex: 0,
    stepLabel: 'Concept Beat 1',
    blockId: 'beat-0-body',
    quote: '3-chloropyridine',
    color: 'rose',
  });
  state = r2.state;
  assert.equal(state.annotations.length, 1);
  assert.equal(state.annotations[0].color, 'rose');
});

test('upsertInlinePin upgrades an existing quote to a click-later pin with saved Chemistry Lens payload', () => {
  let state = createEmptyAnnotationsState();
  const lens = resolveInstantChemistryLens({
    selectedText: '3-chloropyridine',
    zone: 'theory',
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
  });

  const pinned = upsertInlinePin(state, {
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
    stepIndex: 0,
    stepLabel: 'Concept Beat 1',
    blockId: 'beat-0-body',
    quote: '3-chloropyridine',
    lensResult: lens,
    note: 'Remember Cl locks at C3 (meta to N)!',
  });
  state = pinned.state;
  assert.equal(state.annotations.length, 1);
  assert.equal(state.annotations[0].kind, 'pin');
  assert.equal(state.annotations[0].lensResult?.smiles, 'Clc1cccnc1');

  state = updateAnnotationNote(state, pinned.annotation.id, 'Updated JEE note');
  assert.equal(state.annotations[0].note, 'Updated JEE note');

  state = deleteAnnotation(state, pinned.annotation.id);
  assert.equal(state.annotations.length, 0);
});

test('toggleStepBookmark toggles cleanly and clearHighlightsAndPins preserves bookmarks', () => {
  let state = createEmptyAnnotationsState();
  const bm = toggleStepBookmark(state, {
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
    stepIndex: 2,
    stepLabel: 'Practice Q1',
  });
  state = bm.state;
  assert.equal(bm.isBookmarked, true);
  assert.equal(isStepBookmarked(state, 'reimer-tiemann-expansion', 2), true);

  state = upsertHighlight(state, {
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
    stepIndex: 0,
    stepLabel: 'Concept Beat 1',
    blockId: 'b1',
    quote: 'pyrrole',
    color: 'amber',
  }).state;

  state = clearHighlightsAndPins(state);
  assert.equal(state.annotations.length, 0);
  assert.equal(state.bookmarks.length, 1);

  const bmOff = toggleStepBookmark(state, {
    lessonId: 'reimer-tiemann-expansion',
    lessonTitle: 'Abnormal Ring Expansion',
    stepIndex: 2,
    stepLabel: 'Practice Q1',
  });
  assert.equal(bmOff.isBookmarked, false);
  assert.equal(bmOff.state.bookmarks.length, 0);
});

test('sliceAnnotatedSegments splits text without overlap and prioritizes pins', () => {
  let state = createEmptyAnnotationsState();
  state = upsertInlinePin(state, {
    lessonId: 'l1',
    lessonTitle: 'L1',
    stepIndex: 0,
    stepLabel: 'Beat 1',
    blockId: 'b1',
    quote: '3-chloropyridine',
  }).state;
  state = upsertHighlight(state, {
    lessonId: 'l1',
    lessonTitle: 'L1',
    stepIndex: 0,
    stepLabel: 'Beat 1',
    blockId: 'b1',
    quote: 'pyrrole',
    color: 'rose',
  }).state;

  const text = 'Pyrrole undergoes ring expansion to give 3-chloropyridine cleanly.';
  const segs = sliceAnnotatedSegments(text, state.annotations);
  assert.equal(segs.map((s) => s.text).join(''), text);
  assert.equal(segs.some((s) => s.annotation?.kind === 'pin' && s.text.toLowerCase() === '3-chloropyridine'), true);
  assert.equal(segs.some((s) => s.annotation?.kind === 'highlight' && s.text.toLowerCase() === 'pyrrole'), true);
});
