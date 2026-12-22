import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHROMIUM_BASIC_STRENGTH_ORDER,
  OXIDIZING_AGENTS_1_TO_10,
  PAGE3_MCQ_QUESTIONS,
  PAGE3_MCQ_TOPICS,
} from './page3OxidationData';

test('Page 3 covers 100% of numbered problems Q130 through Q147 with zero gaps', () => {
  const covered = new Set<number>();
  for (const q of PAGE3_MCQ_QUESTIONS) {
    const matches = q.pdfNumber.match(/\d+/g) ?? [];
    for (const m of matches) covered.add(Number(m));
  }

  const missing: number[] = [];
  for (let n = 130; n <= 147; n++) {
    if (!covered.has(n)) missing.push(n);
  }
  assert.deepEqual(missing, [], `Missing Page 3 PDF problems: ${missing.join(', ')}`);
});

test('Oxidizing agents matrix includes all 10 numbered reagents (1-3 strong, 4-10 mild) and exact basicity order', () => {
  assert.equal(OXIDIZING_AGENTS_1_TO_10.length, 10);
  const strong = OXIDIZING_AGENTS_1_TO_10.filter((r) => r.tier === 'strong');
  const mild = OXIDIZING_AGENTS_1_TO_10.filter((r) => r.tier === 'mild');
  assert.deepEqual(
    strong.map((r) => r.index),
    [1, 2, 3]
  );
  assert.deepEqual(
    mild.map((r) => r.index),
    [4, 5, 6, 7, 8, 9, 10]
  );
  const cuAgent = OXIDIZING_AGENTS_1_TO_10.find((r) => r.index === 10);
  assert.ok(cuAgent && cuAgent.tertiaryAlcohol.toLowerCase().includes('alkene'));
  assert.equal(CHROMIUM_BASIC_STRENGTH_ORDER, 'Collins > PDC > PCC > Jones');
});

test('Page 3 MCQs span both oxidation topics, include single & multiple modes, and have zero forbidden exam branding', () => {
  const topicIds = new Set(PAGE3_MCQ_QUESTIONS.map((q) => q.topic));
  for (const t of PAGE3_MCQ_TOPICS) {
    assert.ok(topicIds.has(t.id), `Missing Page 3 topic: ${t.id}`);
  }
  assert.ok(PAGE3_MCQ_QUESTIONS.some((q) => q.mode === 'single'));
  assert.ok(PAGE3_MCQ_QUESTIONS.some((q) => q.mode === 'multiple'));

  const serialized = JSON.stringify({
    OXIDIZING_AGENTS_1_TO_10,
    PAGE3_MCQ_QUESTIONS,
  });
  assert.ok(!/\bJEE\b/i.test(serialized), 'Forbidden exam label found in Page 3 data');
  assert.ok(!/\bMains\b/i.test(serialized), 'Forbidden exam label found in Page 3 data');
});
