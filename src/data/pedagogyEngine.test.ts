import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, COURSE_UNITS } from './courseGraph';
import { TEACH_LESSONS } from './teachLessonsData';
import { LESSON_WORKED_EXAMPLES } from './workedExamplesLessons';
import {
  DISPLAY_LETTERS,
  buildShuffledQuestionView,
  evaluateShuffledAttempt,
} from './pedagogyEngine';

test('buildShuffledQuestionView is deterministic and eliminates Option A position bias across all 115 questions', () => {
  const firstLetterCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

  for (const q of ALL_QUESTIONS) {
    if (q.mode === 'numerical') continue;
    const view1 = buildShuffledQuestionView(q);
    const view2 = buildShuffledQuestionView(q);

    // Deterministic across invocations
    assert.deepEqual(view1.correctDisplayLetters, view2.correctDisplayLetters);
    assert.deepEqual(
      view1.items.map((i) => i.originalLetter),
      view2.items.map((i) => i.originalLetter)
    );

    // Bijection across A, B, C, D
    const origLetters = new Set(view1.items.map((i) => i.originalLetter));
    const dispLetters = new Set(view1.items.map((i) => i.displayLetter));
    assert.equal(origLetters.size, 4);
    assert.deepEqual([...dispLetters], [...DISPLAY_LETTERS]);

    if (q.mode === 'single') {
      firstLetterCounts[view1.correctDisplayLetters[0]] += 1;
    }
  }

  // Legacy unshuffled bank had ~89% Option A; shuffled bank must be well balanced (< 40% in any slot)
  const singleTotal =
    firstLetterCounts.A +
    firstLetterCounts.B +
    firstLetterCounts.C +
    firstLetterCounts.D;
  assert.ok(singleTotal >= 60, `Expected at least 60 single-choice questions, got ${singleTotal}`);
  for (const letter of DISPLAY_LETTERS) {
    const share = firstLetterCounts[letter] / singleTotal;
    assert.ok(
      share >= 0.12 && share <= 0.4,
      `Shuffled answer distribution imbalanced for ${letter}: ${(share * 100).toFixed(1)}%`
    );
  }
});

test('evaluateShuffledAttempt scores exact shuffled display letters accurately', () => {
  for (const q of ALL_QUESTIONS) {
    if (q.mode === 'numerical') continue;
    const view = buildShuffledQuestionView(q);
    const passEval = evaluateShuffledAttempt(q, view, view.correctDisplayLetters);
    assert.equal(
      passEval.isCorrect,
      true,
      `Selecting correctDisplayLetters must pass for ${q.id}`
    );

    const wrongDisplay = DISPLAY_LETTERS.find(
      (l) => !view.correctDisplayLetters.includes(l)
    );
    if (wrongDisplay) {
      const failEval = evaluateShuffledAttempt(q, view, [wrongDisplay]);
      assert.equal(failEval.isCorrect, false);
      assert.equal(failEval.optionStates[wrongDisplay], 'wrong');
    }
  }
});

test('no question explanation hardcodes shuffled option letters (Option A/B/C/D or (A)/(B)/(C)/(D))', () => {
  const forbiddenLetterPattern =
    /\bOptions?\s+[A-D]\b|\([A-D]\)(?!\s*in\s+scheme)|\([A-D]\s+is\s+(?:correct|incorrect|false|true)\)|\(so\s+[A-D]\s+is\b/i;

  const offenders: string[] = [];
  for (const q of ALL_QUESTIONS) {
    const texts = [q.hint, q.verdict, q.trapNote, ...q.solutionSteps];
    for (const t of texts) {
      if (forbiddenLetterPattern.test(t)) {
        offenders.push(`${q.id}: ${t}`);
      }
    }
  }

  assert.deepEqual(
    offenders,
    [],
    `Found hardcoded option-letter references that break under deterministic shuffling:\n${offenders.join('\n')}`
  );
});

test('student-facing curriculum data contains zero developer or pedagogy-method leak terms', () => {
  const forbiddenLeakPattern =
    /\b(Teach Them|Solve Together|Let Them Solve|3-Act|excl\.?\s*dup|Slide\s+72)\b/i;

  const leaks: string[] = [];

  for (const unit of COURSE_UNITS) {
    for (const field of [unit.title, unit.subtitle, unit.pdfScope]) {
      if (forbiddenLeakPattern.test(field)) {
        leaks.push(`unit:${unit.id}: ${field}`);
      }
    }
  }

  for (const lesson of Object.values(TEACH_LESSONS)) {
    const fields = [
      lesson.eyebrow,
      lesson.title,
      lesson.lead,
      lesson.ruleSummary,
      ...lesson.beats.flatMap((b) => [b.kicker, b.heading, b.body, b.keyPoint]),
    ];
    for (const field of fields) {
      if (forbiddenLeakPattern.test(field)) {
        leaks.push(`teach:${lesson.id}: ${field}`);
      }
    }
  }

  for (const we of Object.values(LESSON_WORKED_EXAMPLES)) {
    const fields = [
      we.eyebrow,
      we.title,
      we.problemStatement,
      we.ruleSummary,
    ];
    for (const field of fields) {
      if (forbiddenLeakPattern.test(field)) {
        leaks.push(`we:${we.id}: ${field}`);
      }
    }
  }

  for (const q of ALL_QUESTIONS) {
    for (const field of [q.title, q.prompt, q.hint, q.verdict, q.trapNote, ...q.solutionSteps]) {
      if (forbiddenLeakPattern.test(field)) {
        leaks.push(`q:${q.id}: ${field}`);
      }
    }
  }

  assert.deepEqual(
    leaks,
    [],
    `Found leaked developer/pedagogy terms in student data:\n${leaks.join('\n')}`
  );
});

test('every playable node step resolves cleanly to a concept lesson, guided example, or question across Units 1–9 Checkpoints 1–5', () => {
  const playableNodes = COURSE_UNITS.flatMap((u) => u.nodes).filter(
    (n) => n.availability === 'available'
  );
  assert.ok(playableNodes.length >= 37, `Expected >= 37 playable nodes, got ${playableNodes.length}`);
  assert.ok(ALL_QUESTIONS.length >= 195, `Expected >= 195 questions, got ${ALL_QUESTIONS.length}`);

  const qById = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const missing: string[] = [];

  for (const node of playableNodes) {
    assert.ok(
      node.title.length <= 36,
      `Node title too long for compact plaques (${node.id}): "${node.title}"`
    );
    for (const step of node.steps) {
      if (step.type === 'concept' && !TEACH_LESSONS[step.teachLessonId]) {
        missing.push(`${node.id}: missing teachLessonId ${step.teachLessonId}`);
      }
      if (step.type === 'worked-example' && !LESSON_WORKED_EXAMPLES[step.workedExampleId]) {
        missing.push(`${node.id}: missing workedExampleId ${step.workedExampleId}`);
      }
      if (step.type === 'question' && !qById.has(step.questionId)) {
        missing.push(`${node.id}: missing questionId ${step.questionId}`);
      }
    }
  }

  assert.deepEqual(missing, [], `Broken course graph references:\n${missing.join('\n')}`);
});

