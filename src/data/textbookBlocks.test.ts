import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  collectTextbookChemSpecs,
  collectTextbookVisualKeys,
  parseInlineRichText,
  stripRichTextMarkup,
  type TextbookBlock,
} from './textbookBlocks';
import { TextbookBlocks } from '../components/TextbookBlocks';
import { ensureAllMechanismsRegistered } from '../mechanism/registerAllMechanisms';
import { getMcqVisual } from '../mechanism/mechanismRegistry';
import type { ChemVisualSpec } from '../mechanism/mechanismTypes';

ensureAllMechanismsRegistered();

test('parseInlineRichText formats textbook prose safely without altering chiral C* or injecting HTML', () => {
  const sample =
    'Consider **chiral** C* next to `2 SO₂ + O₂ → 2 SO₃` where ==yield = 640 g== in {teal:Step 2}. <script>alert(1)</script>';
  const segs = parseInlineRichText(sample);

  assert.ok(segs.some((s) => s.kind === 'bold' && s.text === 'chiral'));
  assert.ok(segs.some((s) => s.kind === 'formula' && s.text === '2 SO₂ + O₂ → 2 SO₃'));
  assert.ok(segs.some((s) => s.kind === 'highlight' && s.text === 'yield = 640 g'));
  assert.ok(segs.some((s) => s.kind === 'tone' && s.tone === 'teal' && s.text === 'Step 2'));

  const stripped = stripRichTextMarkup(sample);
  assert.ok(stripped.includes('chiral C* next to'));
  assert.ok(stripped.includes('<script>alert(1)</script>'));
});

test('collectTextbookVisualKeys and collectTextbookChemSpecs collect embedded visuals from fluid writeups', () => {
  const inlineSpec = getMcqVisual('c2-u4-q144-sol');
  assert.ok(inlineSpec, 'Expected c2-u4-q144-sol ChemVisualSpec to be registered');

  const blocks: TextbookBlock[] = [
    { kind: 'prose', text: 'Lead paragraph.' },
    { kind: 'svg', visualKey: 'c2-u4-q144-sol', caption: 'Aldol scheme' },
    { kind: 'step', title: 'Inspect enolate', svgKey: 'c2-u4-q144-prompt', chemVisual: inlineSpec },
    { kind: 'chemVisual', spec: inlineSpec },
  ];

  assert.deepEqual(collectTextbookVisualKeys(blocks), ['c2-u4-q144-sol', 'c2-u4-q144-prompt']);
  assert.equal(collectTextbookChemSpecs(blocks).length, 2);
});

test('TextbookBlocks renders all 11 block kinds including inline SVG, reactionFlow, equation, tables, and callouts cleanly', () => {
  const inlineSpec: ChemVisualSpec | null = getMcqVisual('c2-u4-q144-sol');
  assert.ok(inlineSpec);

  const blocks: TextbookBlock[] = [
    { kind: 'heading', kicker: 'Turning Point', title: 'Follow the Mole Ratio Across Steps' },
    { kind: 'prose', lead: true, text: 'Everything hinges on tracking `SO₂` as the conserved bridge.' },
    {
      kind: 'reactionFlow',
      caption: 'Sequential Conversion',
      stages: [
        { formula: 'S₈(s)', label: '1 mol', reagentAbove: '+ 8 O₂' },
        { formula: '8 SO₂(g)', label: 'Intermediate', reagentAbove: '+ 4 O₂' },
        { formula: '8 SO₃(g)', label: '640 g', highlight: true },
      ],
    },
    {
      kind: 'step',
      label: 'Step 1',
      title: 'Relate S₈ to SO₂',
      body: 'Each mole of `S₈` supplies **8 mol** of sulfur atoms.',
      equation: '1 mol S₈  →  8 mol SO₂',
      svgKey: 'c2-u4-q144-prompt',
      outcome: '8 mol SO₂ enters Step 2',
    },
    {
      kind: 'equation',
      label: 'Final Mass Calculation',
      expression: 'm(SO₃) = 8 mol × (32 + 3 × 16) g mol⁻¹ = 8 × 80 g',
      highlight: '640 g of SO₃',
      note: 'All 8 sulfur atoms end up in SO₃.',
    },
    { kind: 'chemVisual', spec: inlineSpec, caption: 'Stage summary SVG' },
    { kind: 'smiles', smiles: 'CC(=O)C', formula: 'C₃H₆O', caption: 'Acetone' },
    { kind: 'bullets', ordered: true, title: 'Quick Check', items: ['Balance S atoms', 'Multiply by molar mass `80`'] },
    {
      kind: 'table',
      caption: 'Reagent Check',
      headers: ['Species', 'Moles', 'Mass'],
      rows: [
        ['SO₂', '8', '512 g'],
        ['SO₃', '8', '640 g'],
      ],
    },
    { kind: 'callout', tone: 'trap', title: 'Watch stoichiometry', body: 'Do not divide by `2` from the second equation.' },
  ];

  const html = renderToStaticMarkup(
    React.createElement(TextbookBlocks, { blocks, colored: true, testId: 'fluid-test' })
  );

  assert.ok(html.includes('data-testid="fluid-test"'));
  assert.ok(html.includes('<svg'));
  assert.ok(html.includes('640 g of SO₃'));
  assert.ok(html.includes('<table'));
  assert.ok(html.includes('<ol'));
  assert.ok(html.includes('Watch stoichiometry'));
  // Ensure raw HTML angle brackets inside prose are escaped safely by React
  const xssHtml = renderToStaticMarkup(
    React.createElement(TextbookBlocks, {
      blocks: [{ kind: 'prose', text: '<img src=x onerror=alert(1)>' }],
    })
  );
  assert.ok(!xssHtml.includes('<img src=x'));
  assert.ok(xssHtml.includes('&lt;img src=x onerror=alert(1)&gt;'));
});
