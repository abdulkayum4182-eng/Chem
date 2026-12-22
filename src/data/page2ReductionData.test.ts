import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLEMMENSEN_VS_WKR_ROWS,
  PAGE2_MCQ_QUESTIONS,
  PAGE2_MCQ_TOPICS,
  TRY_YOURSELF_DRILL,
} from './page2ReductionData.ts';
import {
  evaluateMcqAttempt,
  filterMcqQuestions,
} from './mcqQuestionsData.ts';

test('Page 2 covers 100% of numbered problems Q106 through Q129 with zero gaps', () => {
  assert.equal(PAGE2_MCQ_QUESTIONS.length, 21);

  const coveredNumbers = new Set<number>();
  for (const q of PAGE2_MCQ_QUESTIONS) {
    // Parse Q106, Q110–Q111, etc.
    const rangeMatches = q.pdfNumber.matchAll(/Q(\d+)[–-]Q?(\d+)/g);
    for (const m of rangeMatches) {
      const start = Number(m[1]);
      const end = Number(m[2]);
      for (let n = start; n <= end; n += 1) coveredNumbers.add(n);
    }
    const singleMatches = q.pdfNumber.matchAll(/Q(\d+)/g);
    for (const m of singleMatches) {
      coveredNumbers.add(Number(m[1]));
    }
  }

  for (let n = 106; n <= 129; n += 1) {
    assert.ok(
      coveredNumbers.has(n),
      `Expected Q${n} to be covered in PAGE2_MCQ_QUESTIONS`
    );
  }
});

test('Page 2 MCQs span all 3 topics, include single & multiple modes, and contain zero forbidden exam branding', () => {
  const topicIds = new Set(PAGE2_MCQ_QUESTIONS.map((q) => q.topic));
  for (const t of PAGE2_MCQ_TOPICS) {
    assert.ok(topicIds.has(t.id), `Missing topic ${t.id}`);
  }

  const singleCount = filterMcqQuestions(PAGE2_MCQ_QUESTIONS, 'all', 'single').length;
  const multiCount = filterMcqQuestions(PAGE2_MCQ_QUESTIONS, 'all', 'multiple').length;
  assert.ok(singleCount >= 14, `Expected >= 14 single-correct, got ${singleCount}`);
  assert.ok(multiCount >= 6, `Expected >= 6 multiple-correct, got ${multiCount}`);

  const serialized = JSON.stringify({
    PAGE2_MCQ_QUESTIONS,
    TRY_YOURSELF_DRILL,
    CLEMMENSEN_VS_WKR_ROWS,
  });
  assert.equal(/\bjee\b/i.test(serialized), false, 'Must not mention JEE anywhere');

  for (const q of PAGE2_MCQ_QUESTIONS) {
    assert.equal(q.options.length, 4);
    assert.ok(q.correctLetters.length >= 1);
    const perfect = evaluateMcqAttempt(q, q.correctLetters);
    assert.equal(perfect.isCorrect, true);
  }
});

test('Try Yourself drill covers all 4 Slide-62 reactions and Clemmensen vs WKR matrix covers all key criteria', () => {
  assert.equal(TRY_YOURSELF_DRILL.length, 4);
  assert.ok(TRY_YOURSELF_DRILL[0].product.includes('C₆H₅CH₂OH'));
  assert.ok(TRY_YOURSELF_DRILL[3].product.includes('n-Butane'));
  assert.ok(CLEMMENSEN_VS_WKR_ROWS.length >= 5);
});
