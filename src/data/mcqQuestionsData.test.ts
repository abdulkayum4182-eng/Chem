import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MCQ_QUESTIONS,
  MCQ_TOPICS,
  computeMcqStats,
  createInitialQuestionState,
  evaluateMcqAttempt,
  evaluateNumericalAttempt,
  filterMcqQuestions,
  shouldShowQuestionColor,
  toggleOptionSelection,
} from './mcqQuestionsData';

test('MCQ bank covers all 5 Page-1 topics, excludes Wolff-Kishner, and avoids exam branding', () => {
  assert.ok(MCQ_QUESTIONS.length >= 25, 'Should include at least 25 authentic MCQs');

  const topicsCovered = new Set(MCQ_QUESTIONS.map((q) => q.topic));
  for (const t of MCQ_TOPICS) {
    assert.ok(topicsCovered.has(t.id), `Missing topic ${t.id}`);
  }

  const singleCount = MCQ_QUESTIONS.filter((q) => q.mode === 'single').length;
  const multiCount = MCQ_QUESTIONS.filter((q) => q.mode === 'multiple').length;
  assert.ok(singleCount >= 15, 'Should contain rich single-correct MCQs');
  assert.ok(multiCount >= 5, 'Should contain rich multiple-correct MCQs');

  const ids = new Set<string>();
  for (const q of MCQ_QUESTIONS) {
    assert.ok(!ids.has(q.id), `Duplicate question ID ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, `${q.id} must have 4 options`);
    assert.ok(q.correctLetters.length >= 1, `${q.id} must have at least 1 correct option`);
    if (q.mode === 'single') {
      assert.equal(q.correctLetters.length, 1, `Single-choice ${q.id} must have exactly 1 answer`);
    } else {
      assert.ok(q.correctLetters.length >= 2, `Multi-choice ${q.id} must have >= 2 answers`);
    }
    assert.ok(q.hint.trim().length > 10, `${q.id} needs a meaningful hint`);
    assert.ok(q.solutionSteps.length >= 2, `${q.id} needs step-by-step solution`);

    const combinedText = [
      q.title,
      q.prompt,
      q.hint,
      q.verdict,
      q.trapNote,
      ...q.solutionSteps,
      ...q.options.map((o) => `${o.label} ${o.sublabel ?? ''}`),
    ]
      .join(' ')
      .toLowerCase();

    assert.ok(!combinedText.includes('wolff'), `${q.id} must exclude Wolff-Kishner`);
    assert.ok(!/\bjee\b/.test(combinedText), `${q.id} must not mention JEE`);
  }
});

test('shouldShowQuestionColor strictly stays false until submitted, hint clicked, or solution clicked', () => {
  const fresh = createInitialQuestionState();
  assert.equal(shouldShowQuestionColor(fresh), false);

  // Selecting an option without submitting MUST NOT reveal color
  const selectedOnly = { ...fresh, selectedLetters: ['A' as const] };
  assert.equal(shouldShowQuestionColor(selectedOnly), false);

  assert.equal(shouldShowQuestionColor({ ...fresh, hintVisible: true }), true);
  assert.equal(shouldShowQuestionColor({ ...fresh, solutionVisible: true }), true);
  assert.equal(shouldShowQuestionColor({ ...selectedOnly, submitted: true }), true);
});

test('toggleOptionSelection behaves properly for single vs multiple modes', () => {
  // Single choice replaces selection or deselects on repeat click
  assert.deepEqual(toggleOptionSelection([], 'B', 'single'), ['B']);
  assert.deepEqual(toggleOptionSelection(['B'], 'C', 'single'), ['C']);
  assert.deepEqual(toggleOptionSelection(['C'], 'C', 'single'), []);

  // Multiple choice toggles independently in canonical A-D order
  assert.deepEqual(toggleOptionSelection([], 'C', 'multiple'), ['C']);
  assert.deepEqual(toggleOptionSelection(['C'], 'A', 'multiple'), ['A', 'C']);
  assert.deepEqual(toggleOptionSelection(['A', 'C'], 'C', 'multiple'), ['A']);
});

test('evaluateMcqAttempt grades single and multiple choice accurately including missed options', () => {
  const singleQ = MCQ_QUESTIONS.find((q) => q.id === 'q20')!;
  const singleRight = evaluateMcqAttempt(singleQ, ['A']);
  assert.equal(singleRight.isCorrect, true);
  assert.equal(singleRight.optionStates.A, 'correct');
  assert.equal(singleRight.optionStates.B, 'neutral');

  const singleWrong = evaluateMcqAttempt(singleQ, ['D']);
  assert.equal(singleWrong.isCorrect, false);
  assert.equal(singleWrong.optionStates.D, 'wrong');
  assert.equal(singleWrong.optionStates.A, 'missed');

  const multiQ = MCQ_QUESTIONS.find((q) => q.id === 'q102')!; // correct: A, B, C
  const partialMulti = evaluateMcqAttempt(multiQ, ['A', 'B']);
  assert.equal(partialMulti.isCorrect, false);
  assert.equal(partialMulti.optionStates.A, 'correct');
  assert.equal(partialMulti.optionStates.B, 'correct');
  assert.equal(partialMulti.optionStates.C, 'missed');
  assert.equal(partialMulti.optionStates.D, 'neutral');

  const exactMulti = evaluateMcqAttempt(multiQ, ['A', 'B', 'C']);
  assert.equal(exactMulti.isCorrect, true);
});

test('filterMcqQuestions and computeMcqStats work end-to-end', () => {
  const hydridesOnly = filterMcqQuestions(MCQ_QUESTIONS, 'metallic-hydrides', 'all');
  assert.equal(hydridesOnly.length, 12);
  assert.ok(hydridesOnly.every((q) => q.topic === 'metallic-hydrides'));

  const multiOnly = filterMcqQuestions(MCQ_QUESTIONS, 'all', 'multiple');
  assert.ok(multiOnly.length >= 12);
  assert.ok(multiOnly.every((q) => q.mode === 'multiple'));

  const states = {
    q20: { ...createInitialQuestionState(), selectedLetters: ['A' as const], submitted: true },
    q22: { ...createInitialQuestionState(), selectedLetters: ['B' as const], submitted: true },
    q25: { ...createInitialQuestionState(), selectedLetters: ['A' as const], submitted: false },
  };
  const stats = computeMcqStats(MCQ_QUESTIONS, states);
  assert.equal(stats.attempted, 2);
  assert.equal(stats.correct, 1);
  assert.equal(stats.total, MCQ_QUESTIONS.length);
});

test('Turn 1 + Turn 2 achieve 100% coverage of every numbered problem Q1 through Q105 (excluding headings Q41 and Q79)', () => {
  assert.equal(MCQ_QUESTIONS.length, 78, 'Should contain 30 core + 33 Q1–Q75 + 15 Q76–Q105 MCQs');

  const covered = new Set<number>();
  for (const q of MCQ_QUESTIONS) {
    // Parse ranges like "Q4–Q8", "Q76–Q78", comma lists like "Q51, Q52, Q55", or single "Q1" / "Q86(a)"
    const parts = q.pdfNumber.split(',').map((s) => s.trim());
    for (const part of parts) {
      const rangeMatch = part.match(/Q?(\d+)\s*[–-]\s*Q?(\d+)/);
      if (rangeMatch) {
        const start = Number(rangeMatch[1]);
        const end = Number(rangeMatch[2]);
        for (let n = start; n <= end; n++) covered.add(n);
      } else {
        const singleMatch = part.match(/Q?(\d+)/);
        if (singleMatch) covered.add(Number(singleMatch[1]));
      }
    }
  }

  const missing: number[] = [];
  for (let n = 1; n <= 105; n++) {
    if (n === 41 || n === 79) continue; // Slide section headings
    if (!covered.has(n)) missing.push(n);
  }
  assert.deepEqual(missing, [], `Missing numbered problems in Q1–Q105: ${missing.join(', ')}`);
});

test('evaluateNumericalAttempt grades exact and tolerated numerical answers cleanly', () => {
  const numQ = {
    ...MCQ_QUESTIONS[0],
    id: 'test-num-1',
    mode: 'numerical' as const,
    options: [],
    correctLetters: [],
    numericalAnswer: 14,
  };
  assert.equal(evaluateNumericalAttempt(numQ, '14').isCorrect, true);
  assert.equal(evaluateNumericalAttempt(numQ, ' 14.0 ').isCorrect, true);
  assert.equal(evaluateNumericalAttempt(numQ, '13').isCorrect, false);
  assert.equal(evaluateNumericalAttempt(numQ, '').isCorrect, false);
  assert.equal(evaluateNumericalAttempt(numQ, 'abc').isCorrect, false);
});

