import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MASTERY_ACCURACY_THRESHOLD,
  XP_NODE_COMPLETION_BONUS,
  XP_PER_CORRECT_ANSWER,
  completeCourseNode,
  createInitialProgress,
  getOverallProgressSummary,
  getRecommendedNextNode,
  recordNodeProgressStep,
  recordQuestionAttempt,
  touchDailyStreak,
} from './learningProgress';
import { PLAYABLE_COURSE_NODES } from './courseGraph';

test('recordQuestionAttempt keeps missed item in mistakeQueue on immediate Try Again and clears it on genuine later review', () => {
  let state = createInitialProgress();

  // First miss adds to mistake queue and schedules spaced review
  const miss = recordQuestionAttempt(state, 'q1', false, '2026-12-14');
  assert.equal(miss.xpAwarded, 0);
  assert.deepEqual(miss.next.mistakeQueue, ['q1']);
  assert.equal(miss.next.reviewDueDates['q1'], '2026-12-15');
  assert.equal(miss.next.streakDays, 1);
  state = miss.next;

  // Immediate Try Again right after missing grants 5 learning XP but does NOT remove q1 from mistakeQueue!
  const immediateRetry = recordQuestionAttempt(state, 'q1', true, {
    isImmediateRetry: true,
    todayKey: '2026-12-14',
  });
  assert.equal(immediateRetry.xpAwarded, 5);
  assert.deepEqual(immediateRetry.next.mistakeQueue, ['q1']);
  assert.deepEqual(immediateRetry.next.masteredQuestionIds, []);
  state = immediateRetry.next;

  // Solving q1 in a later Mistake Review session clears it and marks mastered
  const reviewHit = recordQuestionAttempt(state, 'q1', true, {
    isReviewSession: true,
    todayKey: '2026-12-15',
  });
  assert.equal(reviewHit.xpAwarded, XP_PER_CORRECT_ANSWER);
  assert.deepEqual(reviewHit.next.mistakeQueue, []);
  assert.equal(reviewHit.next.reviewDueDates['q1'], undefined);
  assert.deepEqual(reviewHit.next.masteredQuestionIds, ['q1']);
  state = reviewHit.next;

  // Solving an already-mastered question awards review XP (5) and doesn't duplicate mastery ID
  const repeat = recordQuestionAttempt(state, 'q1', true, '2026-12-15');
  assert.equal(repeat.xpAwarded, 5);
  assert.equal(repeat.next.masteredQuestionIds.length, 1);
});

test('touchDailyStreak increments on consecutive day and resets after a gap', () => {
  let state = touchDailyStreak(createInitialProgress(), '2026-12-14');
  assert.equal(state.streakDays, 1);

  state = touchDailyStreak(state, '2026-12-15');
  assert.equal(state.streakDays, 2);

  state = touchDailyStreak(state, '2026-12-18');
  assert.equal(state.streakDays, 1);
});

test('completeCourseNode enforces 70% mastery threshold before marking completed or awarding bonus XP', () => {
  let state = createInitialProgress();
  const nodeId = PLAYABLE_COURSE_NODES[0].id;
  assert.equal(getRecommendedNextNode(state).id, nodeId);

  // Below threshold (50% < 70%): does NOT complete node, gives 0 bonus XP, stays recommended
  const failedAttempt = completeCourseNode(state, nodeId, 50, '2026-12-14');
  assert.equal(failedAttempt.passedMastery, false);
  assert.equal(failedAttempt.bonusXp, 0);
  assert.equal(failedAttempt.next.nodeProgress[nodeId].completed, false);
  assert.equal(failedAttempt.next.nodeProgress[nodeId].bestAccuracy, 50);
  assert.equal(getRecommendedNextNode(failedAttempt.next).id, nodeId);

  // At/above threshold (85% >= 70%): marks mastered, awards bonus XP, advances recommended node
  const firstMastery = completeCourseNode(
    failedAttempt.next,
    nodeId,
    Math.max(85, MASTERY_ACCURACY_THRESHOLD),
    '2026-12-14'
  );
  assert.equal(firstMastery.passedMastery, true);
  assert.equal(firstMastery.bonusXp, XP_NODE_COMPLETION_BONUS);
  assert.equal(firstMastery.next.xp, XP_NODE_COMPLETION_BONUS);
  assert.equal(
    getRecommendedNextNode(firstMastery.next).id,
    PLAYABLE_COURSE_NODES[1].id
  );

  // Repeating mastered node keeps bestAccuracy and gives 0 repeat completion bonus
  const repeatDone = completeCourseNode(
    firstMastery.next,
    nodeId,
    100,
    '2026-12-14'
  );
  assert.equal(repeatDone.bonusXp, 0);
  assert.equal(repeatDone.next.nodeProgress[nodeId].bestAccuracy, 100);

  const summary = getOverallProgressSummary(repeatDone.next);
  assert.equal(summary.completedNodes, 1);
  assert.equal(summary.playableNodes, PLAYABLE_COURSE_NODES.length);
});

test('recordNodeProgressStep saves mid-lesson step and completeCourseNode resets it to 0', () => {
  let state = createInitialProgress();
  const nodeId = PLAYABLE_COURSE_NODES[0].id;

  state = recordNodeProgressStep(state, nodeId, 3);
  assert.equal(state.nodeProgress[nodeId].lastStepIndex, 3);
  assert.equal(state.nodeProgress[nodeId].completed, false);

  const done = completeCourseNode(state, nodeId, 100, '2026-12-14');
  assert.equal(done.next.nodeProgress[nodeId].completed, true);
  assert.equal(done.next.nodeProgress[nodeId].lastStepIndex, 0);
});
