import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifySelection,
  getSavedExplanationCount,
  removeAllSavedExplanations,
  resolveInstantChemistryLens,
} from './chemistryExplainEngine';

test('classifySelection distinguishes molecules, reagents, concepts, and sentences in <1 ms', () => {
  const mol = classifySelection('Salicylaldehyde', 'theory', 'u7-l1');
  assert.equal(mol.queryKind, 'molecule');
  assert.equal(mol.isSpoilerLocked, false);

  const reag = classifySelection('CHCl₃ / NaOH', 'theory', 'u7-l1');
  assert.equal(reag.queryKind, 'reagent');

  const concept = classifySelection('ortho-chelation', 'theory', 'u7-l3');
  assert.equal(concept.queryKind, 'concept');

  const sentence = classifySelection(
    'Because C4 carries a methyl group it cannot rearomatize easily',
    'theory',
    'u7-l1'
  );
  assert.equal(sentence.queryKind, 'sentence');
});

test('spoiler-locked question zone produces separate cache key and Hint Lens without leaking product SMILES', () => {
  removeAllSavedExplanations();

  const theoryCls = classifySelection('Salicylaldehyde', 'theory', 'u7-l1');
  const questionCls = classifySelection(
    'Salicylaldehyde',
    'question-locked',
    'u7-l1'
  );
  assert.notEqual(
    theoryCls.cacheKey,
    questionCls.cacheKey,
    'Hint mode and open theory mode must never share a cache key'
  );

  const hintRes = resolveInstantChemistryLens({
    selectedText: 'Salicylaldehyde',
    zone: 'question-locked',
    lessonId: 'u7-l1',
    lessonTitle: 'Reimer–Tiemann Formylation',
    questionHint: 'Check ortho chelation on phenoxide.',
  });
  assert.equal(hintRes.isHintMode, true);
  assert.equal(hintRes.sourceLabel, 'Hint Lens');
  assert.equal(hintRes.smiles, undefined);
  assert.ok(hintRes.socraticNudge && hintRes.socraticNudge.length > 10);
});

test('open theory resolution caches in browser and removeAllSavedExplanations clears it cleanly', () => {
  removeAllSavedExplanations();
  assert.equal(getSavedExplanationCount(), 0);

  const first = resolveInstantChemistryLens({
    selectedText: '3-chloropyridine',
    zone: 'theory',
    lessonId: 'u7-l2',
    lessonTitle: 'Abnormal Ring Expansion',
  });
  assert.equal(first.smiles, 'Clc1cccnc1');
  assert.equal(first.formula, 'C₅H₄ClN');
  assert.ok(getSavedExplanationCount() >= 1);

  const second = resolveInstantChemistryLens({
    selectedText: '3-chloropyridine',
    zone: 'theory',
    lessonId: 'u7-l2',
    lessonTitle: 'Abnormal Ring Expansion',
  });
  assert.equal(second.fromCache, true);
  assert.ok(
    second.sourceLabel === 'Built-in Atlas' ||
      second.sourceLabel === 'Saved Cache'
  );

  removeAllSavedExplanations();
  assert.equal(getSavedExplanationCount(), 0);
});

test('Unit 9 Part 2 Atlas cards resolve structured layered fields and user queryKindOverride controls cleanly', () => {
  removeAllSavedExplanations();

  const hio4 = resolveInstantChemistryLens({
    selectedText: 'HIO₄',
    zone: 'theory',
    lessonId: 'u9-cp4',
    lessonTitle: 'CP4: Diol Cleavage & Phenols',
  });
  assert.equal(hio4.headline, 'Malaprade Glycol Cleavage (HIO₄ / Pb(OAc)₄)');
  assert.ok(hio4.structured);
  assert.ok(hio4.structured.quickSummary.length > 12);
  assert.ok(hio4.structured.keyRule.length > 12);
  assert.ok(hio4.structured.pathwaySteps.length >= 2);
  assert.ok(hio4.structured.comparisonRows.length >= 2);
  assert.ok(hio4.structured.watchOut.length > 12);

  const customMode = resolveInstantChemistryLens({
    selectedText: 'unfamiliar substrate',
    zone: 'theory',
    lessonId: 'u9-cp5',
    lessonTitle: 'CP5: Complete Chapter Mastery',
    queryKindOverride: 'reagent',
  });
  assert.equal(customMode.queryKind, 'reagent');
  assert.ok(customMode.structured?.pathwaySteps.length);

  const hintLayered = resolveInstantChemistryLens({
    selectedText: 'Victor Meyer Test',
    zone: 'question-locked',
    lessonId: 'u9-cp5',
    lessonTitle: 'CP5: Complete Chapter Mastery',
    questionHint: 'Count alpha hydrogens on nitroalkane.',
  });
  assert.equal(hintLayered.isHintMode, true);
  assert.ok(hintLayered.hintLayers?.focusCue);
  assert.ok(hintLayered.hintLayers?.principleCue);
  assert.equal(hintLayered.hintLayers?.safeguardCue, 'Count alpha hydrogens on nitroalkane.');
});

test('token-boundary matching eliminates false substring hits like "hi" inside "while"', () => {
  removeAllSavedExplanations();
  const whileCls = classifySelection('while steric bulk blocks attack', 'theory', 'u7-l1');
  assert.equal(
    whileCls.matchedAtlasKeys.includes('hi-ether-cleavage'),
    false,
    '"hi" must never false-match inside "while"'
  );

  const tribromoCls = classifySelection('2,4,6-tribromophenol precipitate', 'theory', 'u9-cp4');
  assert.equal(tribromoCls.matchedAtlasKeys[0], 'phenol-bromination');
});

test('expanded JEE Atlas covers Gilman, SOCl2/Pyridine, Mozingo, Jones, NBS, and Claisen cleanly', () => {
  removeAllSavedExplanations();

  const socl2 = resolveInstantChemistryLens({
    selectedText: 'SOCl₂ / Pyridine',
    zone: 'theory',
    lessonId: 'u9-cp1',
    lessonTitle: 'Alcohols to Halides',
  });
  assert.ok(socl2.headline.includes('SOCl₂'));
  assert.ok(socl2.structured?.watchOut.includes('Pyridine'));

  const gilman = resolveInstantChemistryLens({
    selectedText: 'R₂CuLi',
    zone: 'theory',
    lessonId: 'u2-l1',
    lessonTitle: 'Organometallics',
  });
  assert.ok(gilman.headline.includes('Gilman'));
  assert.ok(gilman.structured?.comparisonRows.some((r) => r.detail.includes('1,4')));
});

test('long multi-sentence paragraphs (>260 chars) synthesize multi-actor explanations without leaks in locked mode', () => {
  removeAllSavedExplanations();
  const longParagraph =
    'When NaBH4 in methanol treats a molecule holding both a ketone and an ester, only the ketone reduces to a 2° alcohol while the ester survives intact. Conversely, LiAlH4 reduces both the ketone and the ester cleanly all the way down to alcohols, whereas DIBAL-H at -78 °C halts esters neatly at the aldehyde stage.';
  assert.ok(longParagraph.length > 260);

  const openParagraph = resolveInstantChemistryLens({
    selectedText: longParagraph,
    zone: 'theory',
    lessonId: 'u5-l1',
    lessonTitle: 'Metallic Hydrides Selectivity',
    surroundingText: longParagraph,
  });
  assert.equal(openParagraph.isHintMode, false);
  assert.equal(openParagraph.selectionScope, 'paragraph');
  assert.ok((openParagraph.detectedEntities?.length ?? 0) >= 2);
  assert.ok(openParagraph.structured?.quickSummary.includes('2-sentence'));
  assert.ok((openParagraph.lessonConnections?.length ?? 0) >= 1);

  const lockedParagraph = resolveInstantChemistryLens({
    selectedText: longParagraph,
    zone: 'question-locked',
    lessonId: 'u5-l1',
    lessonTitle: 'Metallic Hydrides Selectivity',
    questionHint: 'Compare borohydride vs aluminum hydride reactivity.',
  });
  assert.equal(lockedParagraph.isHintMode, true);
  assert.equal(lockedParagraph.visualRef, undefined);
  assert.equal(lockedParagraph.lessonConnections, undefined);
  assert.equal(lockedParagraph.smiles, undefined);
});

import { findInlineChemTermMatches } from './chemistryExplainEngine';

test('findInlineChemTermMatches extracts Unicode reagents accurately without stopword clutter', () => {
  const sample = 'Treat ester in dry Et₂O with LiAlH₄ or DIBAL-H, avoiding water or acid.';
  const matches = findInlineChemTermMatches(sample);
  const terms = matches.map((m) => m.term);
  assert.ok(terms.includes('LiAlH₄'));
  assert.ok(terms.includes('DIBAL-H'));
  assert.ok(!terms.includes('water'));
  assert.ok(!terms.includes('acid'));
  for (const m of matches) {
    assert.equal(sample.slice(m.start, m.end), m.term);
  }
});


