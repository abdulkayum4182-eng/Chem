import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIT9_PYQ_Q1_TO_Q30 } from './unit9PyqPart1Data';
import { PLAYABLE_COURSE_NODES, getNodeQuestionIds } from './courseGraph';
import { renderVisualPyqPart1 } from '../components/McqVisualsPyqPart1';

const EXPECTED_KEYS = [
  'D', 'C', 'D', 'D', 'D',
  'B', 'A', 'B', 'B', 'A',
  'D', 'B', 'C', 'A', 'C',
  'A', 'B', 'B', 'B', 'A',
  'C', 'B', 'A', 'B', 'A',
  'C', 'C', 'C', 'B', 'B',
] as const;

const COLOR_LEAK_HEX = ['#C83244', '#1659E8', '#12785C', '#D96B27', '#7C3AED'];

test('Unit 9 Chapter-End Extra Practice Q1–Q30 matches official answer key, anti-leak copy hygiene, and node wiring', () => {
  assert.equal(UNIT9_PYQ_Q1_TO_Q30.length, 30);

  const ep1 = PLAYABLE_COURSE_NODES.find((n) => n.id === 'u9-ep1');
  const ep2 = PLAYABLE_COURSE_NODES.find((n) => n.id === 'u9-ep2');
  assert.ok(ep1, 'Expected u9-ep1 playable node in Unit 9');
  assert.ok(ep2, 'Expected u9-ep2 playable node in Unit 9');
  assert.equal(ep1.kind, 'practice');
  assert.equal(ep2.kind, 'practice');
  assert.equal(getNodeQuestionIds(ep1).length, 15);
  assert.equal(getNodeQuestionIds(ep2).length, 15);

  UNIT9_PYQ_Q1_TO_Q30.forEach((q, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    assert.equal(q.id, `u9-pyq-${num}`);
    assert.equal(q.pdfNumber, `PYQ-${idx + 1}`);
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

    // Verify optional prompt, option, and solution SVGs exist and monochrome mode leaks zero semantic color tokens
    if (q.promptVisualKey) {
      const promptEl = renderVisualPyqPart1(q.promptVisualKey, false);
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
        const optEl = renderVisualPyqPart1(opt.visualKey, false);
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

    const solEl = renderVisualPyqPart1(q.solutionVisualKey, true);
    assert.ok(solEl, `${q.id} missing solutionVisualKey SVG: ${q.solutionVisualKey}`);
  });
});
