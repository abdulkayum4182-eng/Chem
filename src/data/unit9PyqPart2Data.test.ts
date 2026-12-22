import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIT9_PYQ_Q31_TO_Q65 } from './unit9PyqPart2Data';
import { PLAYABLE_COURSE_NODES, getNodeQuestionIds } from './courseGraph';
import { renderVisualPyqPart2 } from '../components/McqVisualsPyqPart2';

const EXPECTED_KEYS = [
  'A', 'B', 'A', 'B', 'D',
  'A', 'C', 'C', 'C', 'D',
  'C', 'C', 'A', 'D', 'B',
  'A', 'A', 'B', 'C', 'A',
  'C', 'B', 'C', 'B', 'B',
  'A', 'B', 'D', 'C', 'C',
  'D', 'D', 'D', 'C', 'C',
] as const;

const COLOR_LEAK_HEX = ['#C83244', '#1659E8', '#12785C', '#D96B27', '#7C3AED'];

test('Unit 9 Chapter-End Extra Practice Q31–Q65 matches official answer key, anti-leak copy hygiene, and EP3/EP4 wiring', () => {
  assert.equal(UNIT9_PYQ_Q31_TO_Q65.length, 35);

  const ep3 = PLAYABLE_COURSE_NODES.find((n) => n.id === 'u9-ep3');
  const ep4 = PLAYABLE_COURSE_NODES.find((n) => n.id === 'u9-ep4');
  assert.ok(ep3, 'Expected u9-ep3 playable node in Unit 9');
  assert.ok(ep4, 'Expected u9-ep4 playable node in Unit 9');
  assert.equal(ep3.kind, 'practice');
  assert.equal(ep4.kind, 'practice');
  assert.equal(getNodeQuestionIds(ep3).length, 18);
  assert.equal(getNodeQuestionIds(ep4).length, 17);

  UNIT9_PYQ_Q31_TO_Q65.forEach((q, idx) => {
    const qNum = idx + 31;
    assert.equal(q.id, `u9-pyq-${qNum}`);
    assert.equal(q.pdfNumber, `PYQ-${qNum}`);
    assert.equal(q.mode, 'single');
    assert.equal(q.options.length, 4);
    assert.deepEqual(q.correctLetters, [EXPECTED_KEYS[idx]], `${q.id} answer key mismatch`);

    const spoilableText = [
      q.hint,
      q.verdict,
      q.trapNote,
      ...q.solutionSteps,
    ].join(' ');
    assert.equal(
      /\([A-D]\)/.test(spoilableText),
      false,
      `${q.id} solution/hint copy must not hardcode option letters (A)-(D)`
    );

    const fullCopy = `${q.title} ${q.prompt} ${spoilableText} ${q.options.map((o) => `${o.label} ${o.sublabel ?? ''}`).join(' ')}`.toLowerCase();
    assert.equal(/\bjee\b/.test(fullCopy), false, `${q.id} must not expose exam branding`);
    assert.equal(fullCopy.includes('examgoal'), false, `${q.id} must not expose source branding`);
    assert.equal(fullCopy.includes('dpp'), false, `${q.id} must not expose banned DPP label`);

    if (q.promptVisualKey) {
      const promptEl = renderVisualPyqPart2(q.promptVisualKey, false);
      assert.ok(promptEl, `${q.id} missing promptVisualKey SVG: ${q.promptVisualKey}`);
      const promptHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, promptEl));
      for (const hex of COLOR_LEAK_HEX) {
        assert.equal(
          promptHtml.toUpperCase().includes(hex),
          false,
          `${q.id} prompt SVG leaked semantic color ${hex} while colored=false`
        );
      }
    }

    for (const opt of q.options) {
      if (opt.visualKey) {
        const optEl = renderVisualPyqPart2(opt.visualKey, false);
        assert.ok(optEl, `${q.id} option ${opt.letter} missing visualKey SVG: ${opt.visualKey}`);
        const optHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, optEl));
        for (const hex of COLOR_LEAK_HEX) {
          assert.equal(
            optHtml.toUpperCase().includes(hex),
            false,
            `${q.id} option ${opt.letter} SVG leaked semantic color ${hex} while colored=false`
          );
        }
      }
    }

    const solEl = renderVisualPyqPart2(q.solutionVisualKey, true);
    assert.ok(solEl, `${q.id} missing solutionVisualKey SVG: ${q.solutionVisualKey}`);
  });
});
