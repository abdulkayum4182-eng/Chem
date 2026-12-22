import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WORKED_EXAMPLES,
  createPracticeModeSet,
  toggleExampleReveal,
} from './workedExamplesData';

test('worked examples include 5 distinct problems with zero forbidden exam labels', () => {
  assert.equal(WORKED_EXAMPLES.length, 5);
  const ids = new Set(WORKED_EXAMPLES.map((e) => e.id));
  assert.equal(ids.size, 5);

  const serialized = JSON.stringify(WORKED_EXAMPLES);
  assert.ok(!/\bjee\b/i.test(serialized), 'Must not mention exam names in app copy');
  assert.ok(!/\bmains\b/i.test(serialized), 'Must not mention exam names in app copy');
});

test('example 2 accurately specifies 3 equivalents of CH3MgBr and CH4 evolution', () => {
  const ex2 = WORKED_EXAMPLES.find(
    (e) => e.id === 'grignard-equivalents-hydroxy-ester'
  );
  assert.ok(ex2);
  assert.ok(ex2.answerSummary.includes('3 equivalents'));
  assert.ok(ex2.answerSummary.includes('CH₄'));
});

test('practice mode and per-example reveal toggle cleanly', () => {
  const hiddenAll = createPracticeModeSet(true);
  assert.equal(hiddenAll.size, 5);

  const afterRevealOne = toggleExampleReveal(
    hiddenAll,
    'cyclic-lactone-reduction'
  );
  assert.equal(afterRevealOne.size, 4);
  assert.equal(afterRevealOne.has('cyclic-lactone-reduction'), false);

  const revealedAll = createPracticeModeSet(false);
  assert.equal(revealedAll.size, 0);
});
