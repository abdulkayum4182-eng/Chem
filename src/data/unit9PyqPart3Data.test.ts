import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIT9_PYQ_Q66_TO_Q100 } from './unit9PyqPart3Data';
import { renderVisualPyqPart3 } from '../components/McqVisualsPyqPart3';

const EXPECTED_KEYS = [
  'B', 'D', 'B', 'B', 'A',
  'B', 'B', 'D', 'A', 'B',
  'C', 'B', 'C', 'C', 'A',
  'A', 'B', 'D', 'C', 'C',
  'A', 'C', 'D', 'D', 'B',
  'B', 'B', 'B', 'C', 'D',
  'C', 'A', 'C', 'D', 'C',
] as const;

const COLOR_LEAK_HEX = ['#C83244', '#1659E8', '#12785C', '#D96B27', '#7C3AED'];

test('Unit 9 Chapter-End Extra Practice Q66–Q100 matches official answer key, anti-leak copy hygiene, and SVG monochrome rules', () => {
  assert.equal(UNIT9_PYQ_Q66_TO_Q100.length, 35);

  UNIT9_PYQ_Q66_TO_Q100.forEach((q, idx) => {
    const qNum = idx + 66;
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
      const promptEl = renderVisualPyqPart3(q.promptVisualKey, false);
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
        const optEl = renderVisualPyqPart3(opt.visualKey, false);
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

    const solEl = renderVisualPyqPart3(q.solutionVisualKey, true);
    assert.ok(solEl, `${q.id} missing solutionVisualKey SVG: ${q.solutionVisualKey}`);
  });
});
