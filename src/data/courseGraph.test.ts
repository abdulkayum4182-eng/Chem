import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_COURSE_NODES,
  ALL_QUESTIONS,
  COURSE_UNITS,
  PLAYABLE_COURSE_NODES,
  QUESTION_BY_ID,
  filterNodesByQuery,
  getNextPlayableNode,
  getNodeQuestionIds,
  getNodeTeachLessonIds,
  getNodeWorkedExampleIds,
  getUnitsForChapter,
} from './courseGraph';
import { TEACH_LESSONS } from './teachLessonsData';
import { LESSON_WORKED_EXAMPLES } from './workedExamplesLessons';

test('Course graph covers every question card across Units 1–9 Checkpoints 1–3 exactly once with zero missing or duplicate IDs', () => {
  const seenIds = new Set<string>();
  const duplicates: string[] = [];
  const unknown: string[] = [];

  for (const node of PLAYABLE_COURSE_NODES) {
    assert.ok(node.steps.length > 0, `Playable node ${node.id} must have steps`);
    for (const qId of getNodeQuestionIds(node)) {
      if (!QUESTION_BY_ID[qId]) {
        unknown.push(qId);
      }
      if (seenIds.has(qId)) {
        duplicates.push(qId);
      }
      seenIds.add(qId);
    }
  }

  const missing = ALL_QUESTIONS.map((q) => q.id).filter(
    (id) => !seenIds.has(id)
  );

  assert.deepEqual(unknown, [], `Unknown question IDs found: ${unknown.join(', ')}`);
  assert.deepEqual(duplicates, [], `Duplicate question IDs found: ${duplicates.join(', ')}`);
  assert.deepEqual(missing, [], `Missing existing questions: ${missing.join(', ')}`);
  assert.equal(seenIds.size, ALL_QUESTIONS.length);
  assert.ok(seenIds.size >= 195, `Expected >= 195 total questions, got ${seenIds.size}`);
  assert.ok(PLAYABLE_COURSE_NODES.length >= 37, `Expected >= 37 playable nodes, got ${PLAYABLE_COURSE_NODES.length}`);
});

test('Zero Unit 0: curriculum begins cleanly at Unit 1 with 9 structured Alcohols, Phenols & Ethers units and zero banned DPP labels', () => {
  assert.equal(getUnitsForChapter('chem-ape').length, 9);
  assert.ok(COURSE_UNITS.length >= 10);
  assert.equal(COURSE_UNITS[0].index, 1);
  assert.equal(
    COURSE_UNITS.some((u) => u.index === 0 || u.id === 'unit-0'),
    false
  );

  const checkpoints = ALL_COURSE_NODES.filter((n) => n.kind === 'checkpoint');
  assert.equal(checkpoints.length, 5);

  for (const node of ALL_COURSE_NODES) {
    const text = `${node.title} ${node.subtitle} ${node.pdfRange}`.toLowerCase();
    assert.equal(
      text.includes('dpp'),
      false,
      `Node ${node.id} must not use banned label`
    );
  }
});

test('3-Act pedagogical contract: every playable Concept Lesson & Checkpoint enforces Concept (3 beats) -> Guided Example (interactive check) -> Practice Questions', () => {
  const conceptLessons = PLAYABLE_COURSE_NODES.filter(
    (n) => n.kind === 'lesson' || n.kind === 'checkpoint'
  );
  assert.ok(conceptLessons.length >= 35, `Expected >= 35 concept+checkpoint lessons, got ${conceptLessons.length}`);

  for (const lesson of conceptLessons) {
    const teachIds = getNodeTeachLessonIds(lesson);
    assert.equal(
      teachIds.length,
      1,
      `Lesson ${lesson.id} must have exactly 1 progressive Concept step`
    );
    const teachData = TEACH_LESSONS[teachIds[0]];
    assert.ok(teachData, `Missing Concept data for ${teachIds[0]}`);
    assert.ok(
      teachData.beats.length >= 3,
      `Concept ${teachIds[0]} must have at least 3 progressive beats`
    );

    const weIds = getNodeWorkedExampleIds(lesson);
    assert.equal(
      weIds.length,
      1,
      `Lesson ${lesson.id} must include a Guided Example`
    );
    const we = LESSON_WORKED_EXAMPLES[weIds[0]];
    assert.ok(we, `Missing worked example data for ${weIds[0]}`);
    assert.ok(
      we.steps.length >= 3,
      `Worked example ${weIds[0]} must have at least 3 steps`
    );
    assert.equal(
      we.interactiveCheck.choices.length,
      3,
      `Worked example ${weIds[0]} must have 3 interactive micro-check choices`
    );

    // Strict chronological order: concept (0) -> worked-example (1) -> questions (2+)
    assert.equal(lesson.steps[0].type, 'concept');
    assert.equal(lesson.steps[1].type, 'worked-example');
    assert.equal(lesson.steps[2].type, 'question');
  }
});

test('getNextPlayableNode advances linearly across all playable nodes and returns null at the end', () => {
  const first = PLAYABLE_COURSE_NODES[0];
  const second = getNextPlayableNode(first.id);
  assert.equal(second?.id, PLAYABLE_COURSE_NODES[1].id);

  const last = PLAYABLE_COURSE_NODES[PLAYABLE_COURSE_NODES.length - 1];
  assert.equal(getNextPlayableNode(last.id), null);
});

test('filterNodesByQuery matches reagents, titles, Teach Them rules, worked examples, and individual Q numbers', () => {
  const pccMatches = filterNodesByQuery(ALL_COURSE_NODES, 'PCC');
  assert.ok(pccMatches.some((n) => n.id === 'u5-l2'));

  const q12Matches = filterNodesByQuery(ALL_COURSE_NODES, 'Q12');
  assert.ok(q12Matches.some((n) => n.id === 'u3-l3'));

  const popoffMatches = filterNodesByQuery(ALL_COURSE_NODES, 'Popoff');
  assert.ok(popoffMatches.some((n) => n.id === 'u5-l1'));

  const allMatches = filterNodesByQuery(ALL_COURSE_NODES, '   ');
  assert.equal(allMatches.length, ALL_COURSE_NODES.length);
});
