import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ALL_QUESTIONS } from './courseGraph';
import { McqVisual } from '../components/McqVisualsPartB';
import { collectTextbookVisualKeys } from './textbookBlocks';

const SEMANTIC_LEAK_HEX = ['#C83244', '#1659E8', '#12785C', '#D96B27', '#7C3AED'];

const PRE_SUBMIT_SPOILER_RE =
  /[✓✗✕]|\b(Wrong|Misses|Confuses|Ignores|Claims|Swaps|Flips|Backwards|Inverted|Forbidden)\b/i;

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function measureTextWidthApprox(text: string, fontSize: number): number {
  let units = 0;
  for (const ch of text) {
    if ('iIl|.,:;!\'′ '.includes(ch)) units += 0.3;
    else if ('mwMW@%#—'.includes(ch)) units += 0.78;
    else if (/[₀₁₂₃₄₅₆₇₈₉⁺⁻]/.test(ch)) units += 0.36;
    else if (/[A-Z0-9]/.test(ch)) units += 0.62;
    else units += 0.52;
  }
  return units * fontSize;
}

function checkSvgTextClipping(markup: string, label: string): string[] {
  const issues: string[] = [];
  const vbMatch = markup.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  if (!vbMatch) return issues;
  const vbWidth = Number(vbMatch[1]);

  // Walk tags linearly so ancestor <g transform="translate(tx, ty)" fontSize=...> stack accurately
  const stack: Array<{ tx: number; fontSize: number; anchor: string }> = [
    { tx: 0, fontSize: 13, anchor: 'start' },
  ];
  const tokenRe = /<(\/?)(g|text)\b([^>]*)>([^<]*(?:<(?!\/?\2\b)[^<]*)*)/g;

  // Simpler reliable pass over tags
  const tagRe = /<(\/?)([a-zA-Z]+)([^>]*)>/g;
  let pos = 0;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(markup)) !== null) {
    const isClose = m[1] === '/';
    const tag = m[2];
    const attrs = m[3];
    const selfClosing = attrs.trim().endsWith('/');

    if (tag === 'g') {
      if (isClose) {
        if (stack.length > 1) stack.pop();
      } else if (!selfClosing) {
        const top = stack[stack.length - 1];
        const tr = attrs.match(/transform="translate\(\s*(-?\d+(?:\.\d+)?)/);
        const fs = attrs.match(/font-size="(-?\d+(?:\.\d+)?)"/);
        const ta = attrs.match(/text-anchor="(start|middle|end)"/);
        stack.push({
          tx: top.tx + (tr ? Number(tr[1]) : 0),
          fontSize: fs ? Number(fs[1]) : top.fontSize,
          anchor: ta ? ta[1] : top.anchor,
        });
      }
    } else if (tag === 'text' && !isClose && !selfClosing) {
      const closeIdx = markup.indexOf('</text>', tagRe.lastIndex);
      if (closeIdx === -1) continue;
      const inner = markup.slice(tagRe.lastIndex, closeIdx);
      const plain = stripTags(inner);
      if (!plain) continue;

      const top = stack[stack.length - 1];
      const xMatch = attrs.match(/\bx="(-?\d+(?:\.\d+)?)"/);
      const fsMatch = attrs.match(/font-size="(-?\d+(?:\.\d+)?)"/);
      const taMatch = attrs.match(/text-anchor="(start|middle|end)"/);
      const gx = top.tx + (xMatch ? Number(xMatch[1]) : 0);
      const fs = fsMatch ? Number(fsMatch[1]) : top.fontSize;
      const anchor = taMatch ? taMatch[1] : top.anchor;
      const w = measureTextWidthApprox(plain, fs);

      let left = gx;
      let right = gx + w;
      if (anchor === 'middle') {
        left = gx - w / 2;
        right = gx + w / 2;
      } else if (anchor === 'end') {
        left = gx - w;
        right = gx;
      }

      if (left < -8 || right > vbWidth + 8) {
        issues.push(
          `${label}: text "${plain}" (est [${Math.round(left)}, ${Math.round(right)}], fs=${fs}, anchor=${anchor}) exceeds viewBox width ${vbWidth}`
        );
      }
      pos = closeIdx;
      void pos;
    }
  }
  return issues;
}

test('All playable questions pass strict pre-submit anti-spoiler, anti-color-leak, and SVG bounds checks', () => {
  assert.ok(ALL_QUESTIONS.length >= 250, `Expected >=250 total questions, got ${ALL_QUESTIONS.length}`);

  const spoilerFailures: string[] = [];
  const clippingFailures: string[] = [];

  for (const q of ALL_QUESTIONS) {
    if (q.promptVisualKey) {
      const promptEl = React.createElement(McqVisual, {
        visualKey: q.promptVisualKey,
        colored: false,
      });
      const html = renderToStaticMarkup(promptEl);
      assert.ok(html.includes('<svg'), `${q.id} promptVisualKey "${q.promptVisualKey}" rendered empty`);

      for (const hex of SEMANTIC_LEAK_HEX) {
        if (html.toUpperCase().includes(hex)) {
          spoilerFailures.push(`${q.id} (${q.promptVisualKey}) leaked ${hex} at colored=false`);
        }
      }
      const txt = stripTags(html);
      const bad = txt.match(PRE_SUBMIT_SPOILER_RE);
      if (bad) {
        spoilerFailures.push(`${q.id} (${q.promptVisualKey}) leaked "${bad[0]}" in "${txt}"`);
      }
      if (txt.includes('──')) {
        spoilerFailures.push(`${q.id} (${q.promptVisualKey}) contains ASCII box-drawing arrow "──"`);
      }
      clippingFailures.push(...checkSvgTextClipping(html, `${q.id}:${q.promptVisualKey}`));
    }

    for (const embeddedKey of collectTextbookVisualKeys(q.promptWriteup)) {
      const embEl = React.createElement(McqVisual, {
        visualKey: embeddedKey,
        colored: false,
      });
      const html = renderToStaticMarkup(embEl);
      assert.ok(html.includes('<svg'), `${q.id} promptWriteup svg "${embeddedKey}" rendered empty`);
      for (const hex of SEMANTIC_LEAK_HEX) {
        if (html.toUpperCase().includes(hex)) {
          spoilerFailures.push(`${q.id} (${embeddedKey}) leaked ${hex} at colored=false`);
        }
      }
      clippingFailures.push(...checkSvgTextClipping(html, `${q.id}:${embeddedKey}`));
    }

    for (const opt of q.options) {
      if (!opt.visualKey) continue;
      const optEl = React.createElement(McqVisual, {
        visualKey: opt.visualKey,
        colored: false,
      });
      const html = renderToStaticMarkup(optEl);
      assert.ok(html.includes('<svg'), `${q.id} option ${opt.letter} "${opt.visualKey}" rendered empty`);

      for (const hex of SEMANTIC_LEAK_HEX) {
        if (html.toUpperCase().includes(hex)) {
          spoilerFailures.push(`${q.id} (${opt.visualKey}) leaked ${hex} at colored=false`);
        }
      }
      const txt = stripTags(html);
      const bad = txt.match(PRE_SUBMIT_SPOILER_RE);
      if (bad) {
        spoilerFailures.push(`${q.id} (${opt.visualKey}) leaked "${bad[0]}" in "${txt}"`);
      }
      if (txt.includes('──')) {
        spoilerFailures.push(`${q.id} (${opt.visualKey}) contains ASCII box-drawing arrow "──"`);
      }
      clippingFailures.push(...checkSvgTextClipping(html, `${q.id}:${opt.visualKey}`));
    }

    const solEl = React.createElement(McqVisual, {
      visualKey: q.solutionVisualKey,
      colored: true,
    });
    const solHtml = renderToStaticMarkup(solEl);
    assert.ok(solHtml.includes('<svg'), `${q.id} solutionVisualKey "${q.solutionVisualKey}" rendered empty`);
    const solTxt = stripTags(solHtml);
    if (solTxt.includes('──')) {
      spoilerFailures.push(`${q.id} (${q.solutionVisualKey}) contains ASCII box-drawing arrow "──"`);
    }
    clippingFailures.push(...checkSvgTextClipping(solHtml, `${q.id}:${q.solutionVisualKey}`));
  }

  assert.deepEqual(spoilerFailures, [], `Pre-submit leaks found:\n${spoilerFailures.join('\n')}`);
  assert.deepEqual(clippingFailures, [], `SVG clipping found:\n${clippingFailures.join('\n')}`);
});
