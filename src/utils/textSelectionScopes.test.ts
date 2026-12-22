import test from 'node:test';
import assert from 'node:assert/strict';
import {
  expandRangeToScope,
  hasExceededTouchSlop,
  inferSelectionScope,
  isScrollSettled,
  shouldAcceptTouchGesture,
} from './textSelectionScopes';

test('touch slop & scroll cooldown reject accidental swipe-scroll taps/holds cleanly', () => {
  assert.equal(hasExceededTouchSlop(100, 200, 104, 205), false);
  assert.equal(hasExceededTouchSlop(100, 200, 100, 214), true);

  assert.equal(isScrollSettled(1000, 1180), false);
  assert.equal(isScrollSettled(1000, 1320), true);

  assert.equal(
    shouldAcceptTouchGesture({
      movedPastSlop: true,
      lastScrollAt: 0,
      now: 5000,
    }),
    false
  );
  assert.equal(
    shouldAcceptTouchGesture({
      movedPastSlop: false,
      lastScrollAt: 4900,
      now: 5020,
    }),
    false
  );
  assert.equal(
    shouldAcceptTouchGesture({
      movedPastSlop: false,
      lastScrollAt: 4600,
      now: 5000,
      isInteractiveFormField: false,
    }),
    true
  );
});

test('expandRangeToScope preserves chemical formulas, abbreviations, and multi-sentence paragraphs', () => {
  const prose =
    'When Pb(OAc)4 or HIO4 meets an aq. cis-1,2-diol at pKa 2.97, cleavage occurs rapidly! However, o-hydroxybenzaldehyde behaves differently in aq. NaOH. Thus LiAlH4 reduces esters cleanly.';

  const leadIdx = prose.indexOf('OAc');
  const chemFormula = expandRangeToScope(prose, leadIdx, leadIdx + 2, 'word');
  assert.equal(chemFormula.text, 'Pb(OAc)4');

  const hyphenIdx = prose.indexOf('hydroxybenzaldehyde') + 3;
  const hyphenChem = expandRangeToScope(prose, hyphenIdx, hyphenIdx, 'word');
  assert.equal(hyphenChem.text, 'o-hydroxybenzaldehyde');

  // Sentence must NOT break on "aq." or decimal "2.97"
  const pkaIdx = prose.indexOf('2.97');
  const sentence = expandRangeToScope(prose, pkaIdx, pkaIdx + 2, 'sentence');
  assert.equal(
    sentence.text,
    'When Pb(OAc)4 or HIO4 meets an aq. cis-1,2-diol at pKa 2.97, cleavage occurs rapidly!'
  );

  // Paragraph grabs full multi-sentence passage
  const paragraph = expandRangeToScope(prose, pkaIdx, pkaIdx + 2, 'paragraph');
  assert.equal(paragraph.text, prose);
});

test('inferSelectionScope classifies word, sentence, and paragraph reliably', () => {
  const fullBlock =
    'In Reimer-Tiemann formylation, CHCl3 and NaOH generate singlet :CCl2 electrophile. Because C4 on p-cresol holds a methyl group, it cannot rearomatize and traps an unhydrolyzed -CHCl2 intermediate. Meanwhile, phenol gives salicylaldehyde cleanly.';

  assert.equal(inferSelectionScope('salicylaldehyde', fullBlock), 'word');
  assert.equal(
    inferSelectionScope(
      'In Reimer-Tiemann formylation, CHCl3 and NaOH generate singlet :CCl2 electrophile.',
      fullBlock
    ),
    'sentence'
  );
  assert.equal(inferSelectionScope(fullBlock, fullBlock), 'paragraph');
});

import { resolveNextTapCadenceScope } from './textSelectionScopes';

test('resolveNextTapCadenceScope advances word -> sentence -> paragraph cleanly on repeated taps', () => {
  assert.equal(resolveNextTapCadenceScope(null, false), 'word');
  assert.equal(resolveNextTapCadenceScope('sentence', false), 'word');
  assert.equal(resolveNextTapCadenceScope('word', true), 'sentence');
  assert.equal(resolveNextTapCadenceScope('sentence', true), 'paragraph');
  assert.equal(resolveNextTapCadenceScope('paragraph', true), 'word');
});
