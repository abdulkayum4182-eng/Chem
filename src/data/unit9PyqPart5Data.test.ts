import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIT9_PYQ_Q136_TO_Q165 } from './unit9PyqPart5Data';
import { renderVisualPyqPart5 } from '../components/McqVisualsPyqPart5';

const EXPECTED_KEYS = [
  'B', 'A', 'A', 'A', 'B',
  'B', 'A', 'D', 'D', 'A',
  'B', 'D', 'C', 'C', 'B',
  'B', 'A', 'D', 'A', 'B',
  'A', 'D', 'B', 'B', 'A',
  'A', 'C', 'A', 'C', 'B',
] as const;

const COLOR_LEAK_HEX = ['#C83244', '#1659E8', '#12785C', '#D96B27', '#7C3AED'];

test('Unit 9 Chapter-End Extra Practice Q136–Q165 matches official answer key, anti-leak copy hygiene, and SVG monochrome rules', () => {
  assert.equal(UNIT9_PYQ_Q136_TO_Q165.length, 30);

  UNIT9_PYQ_Q136_TO_Q165.forEach((q, idx) => {
    const qNum = idx + 136;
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
      const promptEl = renderVisualPyqPart5(q.promptVisualKey, false);
      assert.ok(promptEl, `${q.id} missing promptVisualKey SVG: ${q.promptVisualKey}`);
      const promptHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, promptEl));
      assert.equal(promptHtml.includes('="NaN"'), false, `${q.id} prompt SVG has NaN coordinate`);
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
        const optEl = renderVisualPyqPart5(opt.visualKey, false);
        assert.ok(optEl, `${q.id} option ${opt.letter} missing visualKey SVG: ${opt.visualKey}`);
        const optHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, optEl));
        assert.equal(optHtml.includes('="NaN"'), false, `${q.id} opt ${opt.letter} SVG has NaN coordinate`);
        for (const hex of COLOR_LEAK_HEX) {
          assert.equal(
            optHtml.toUpperCase().includes(hex),
            false,
            `${q.id} option ${opt.letter} SVG leaked semantic color ${hex} while colored=false`
          );
        }
      }
    }

    const solEl = renderVisualPyqPart5(q.solutionVisualKey, true);
    assert.ok(solEl, `${q.id} missing solutionVisualKey SVG: ${q.solutionVisualKey}`);
    const solHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, solEl));
    assert.equal(solHtml.includes('="NaN"'), false, `${q.id} solution SVG has NaN coordinate`);
  });
});
