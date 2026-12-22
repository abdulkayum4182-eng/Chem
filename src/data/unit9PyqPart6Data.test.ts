import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIT9_PYQ_Q166_TO_Q197 } from './unit9PyqPart6Data';
import { renderVisualPyqPart6 } from '../components/McqVisualsPyqPart6';

const EXPECTED_SINGLE_KEYS = [
  'C', 'B', 'C', 'A', 'C',
  'B', 'D', 'B', 'C', 'D',
  'B', 'D', 'C', 'A', 'C',
  'D', 'C',
] as const;

const EXPECTED_NUMERICAL_ANSWERS = [
  3, 175, 13, 14, 7, 2, 4, 30, 1, 8, 7, 2, 69,
] as const;

const EXPECTED_MULTI_KEYS = [
  ['A', 'C', 'D'],
  ['B', 'C'],
] as const;

const COLOR_LEAK_HEX = ['#C83244', '#1659E8', '#12785C', '#D96B27', '#7C3AED'];

test('Unit 9 Chapter-End Extra Practice Q166–Q197 matches official keys (single, numerical, multiple), copy hygiene, and SVG monochrome rules', () => {
  assert.equal(UNIT9_PYQ_Q166_TO_Q197.length, 32);

  UNIT9_PYQ_Q166_TO_Q197.forEach((q, idx) => {
    const qNum = idx + 166;
    assert.equal(q.id, `u9-pyq-${qNum}`);
    assert.equal(q.pdfNumber, `PYQ-${qNum}`);

    if (qNum <= 182) {
      assert.equal(q.mode, 'single');
      assert.equal(q.options.length, 4);
      assert.deepEqual(
        q.correctLetters,
        [EXPECTED_SINGLE_KEYS[qNum - 166]],
        `${q.id} single key mismatch`
      );
    } else if (qNum <= 195) {
      assert.equal(q.mode, 'numerical');
      assert.equal(q.options.length, 0);
      assert.equal(q.correctLetters.length, 0);
      assert.equal(
        q.numericalAnswer,
        EXPECTED_NUMERICAL_ANSWERS[qNum - 183],
        `${q.id} numerical answer mismatch`
      );
    } else {
      assert.equal(q.mode, 'multiple');
      assert.equal(q.options.length, 4);
      assert.deepEqual(
        q.correctLetters,
        EXPECTED_MULTI_KEYS[qNum - 196],
        `${q.id} multiple key mismatch`
      );
    }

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
      const promptEl = renderVisualPyqPart6(q.promptVisualKey, false);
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
        const optEl = renderVisualPyqPart6(opt.visualKey, false);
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

    const solEl = renderVisualPyqPart6(q.solutionVisualKey, true);
    assert.ok(solEl, `${q.id} missing solutionVisualKey SVG: ${q.solutionVisualKey}`);
    const solHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, solEl));
    assert.equal(solHtml.includes('="NaN"'), false, `${q.id} solution SVG has NaN coordinate`);
  });
});
