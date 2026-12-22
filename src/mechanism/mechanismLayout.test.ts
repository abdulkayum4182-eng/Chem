import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCurvedArrowGeometry,
  computeEffectiveMobileAtomPx,
  computeMechanismLayout,
  computeResponsiveStripLayout,
  computeSingleSpeciesCardLayout,
  getRingVertices,
  measureSpeciesNode,
  resolveEndpoint,
  validateChemVisualSpec,
  validateMechanismScene,
} from './mechanismLayout';
import {
  CANVAS_VIEWBOX_WIDTH,
  MECHANISM_PALETTE,
  MIN_MOBILE_EFFECTIVE_ATOM_PX,
  getMechanismUnitColor,
  getMechanismUnitOpacity,
  normalizeRole,
  normalizeUnitLegend,
  type ChemVisualSpec,
  type MechanismSceneSpec,
  type SpeciesNode,
} from './mechanismTypes';
import {
  _clearMechanismRegistriesForTest,
  auditRegisteredMechanisms,
  getLessonBeatVisuals,
  getLessonMechanism,
  getMcqSolutionMechanism,
  getMcqVisual,
  getMechanismRegistryCounts,
  getVisualWorkedExample,
  getWorkedExampleMechanism,
  registerLessonBeatVisuals,
  registerLessonMechanisms,
  registerMcqSolutionMechanisms,
  registerMcqVisuals,
  registerVisualWorkedExamples,
  registerWorkedExampleMechanisms,
} from './mechanismRegistry';

const SAMPLE_CARBONYL_ADDITION_SCENE: MechanismSceneSpec = {
  id: 'sample-carbonyl-addition',
  title: 'Nucleophilic Addition to Carbonyl',
  overallReaction: {
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'R', unit: 'carbon' },
        right: { text: 'R', unit: 'carbon' },
        top: { text: 'O', unit: 'oxygen', bond: 'double' },
      },
      {
        kind: 'arrow',
        top: '(1) R′—MgBr',
        topUnit: 'nucleophile',
        bottom: '(2) H₂O',
        bottomUnit: 'hydrogen',
      },
      {
        kind: 'tetrahedral',
        top: { text: 'OH', unit: 'oxygen' },
        left: { text: 'R', unit: 'carbon' },
        right: { text: 'R′', unit: 'nucleophile' },
        bottom: { text: 'R', unit: 'carbon' },
        subLabel: '3° Alcohol',
      },
    ],
  },
  units: [
    'carbon',
    'oxygen',
    { id: 'nucleophile', label: 'Grignard R′ᵟ⁻', formulaTag: 'R′ᵟ⁻' },
    'hydrogen',
    'electrons',
  ],
  rows: [
    {
      id: 'step-1-attack',
      stepNumber: 1,
      title: 'Nucleophilic Attack on C=O',
      items: [
        {
          kind: 'reagent',
          text: 'R′',
          unit: 'nucleophile',
          charge: 'd-',
          lonePair: 'right',
          anchor: 'nu',
        },
        { kind: 'plus' },
        {
          kind: 'carbonyl',
          left: { text: 'R', unit: 'carbon' },
          right: { text: 'R', unit: 'carbon' },
          top: { text: 'O', unit: 'oxygen', bond: 'double', charge: 'd-' },
          centerCharge: 'd+',
        },
        { kind: 'arrow', top: 'Nu⁻ attack', topUnit: 'nucleophile' },
        {
          kind: 'tetrahedral',
          top: { text: 'O', unit: 'oxygen', charge: '-' },
          left: { text: 'R', unit: 'carbon' },
          right: { text: 'R′', unit: 'nucleophile' },
          bottom: { text: 'R', unit: 'carbon' },
          subLabel: 'Alkoxide intermediate',
        },
      ],
      curvedArrows: [
        {
          from: { item: 0, anchor: 'nu' },
          to: { item: 2, anchor: 'carbonylC' },
          bend: 'down',
        },
        {
          from: { item: 2, anchor: 'piBond' },
          to: { item: 2, anchor: 'carbonylO' },
          bend: 'up',
        },
      ],
      shortCaption:
        'Carbanion-like R′ᵟ⁻ attacks electrophilic carbonyl Cᵟ⁺ while the C=O π-bond shifts onto oxygen.',
      detailNote:
        'Because ketones lack a leaving group, the tetrahedral alkoxide intermediate cannot collapse back to C=O.',
    },
    {
      id: 'step-2-workup',
      stepNumber: 2,
      title: 'Aqueous Protonation',
      items: [
        {
          kind: 'tetrahedral',
          top: { text: 'O', unit: 'oxygen', charge: '-', lonePair: 'top' },
          left: { text: 'R', unit: 'carbon' },
          right: { text: 'R′', unit: 'nucleophile' },
          bottom: { text: 'R', unit: 'carbon' },
        },
        { kind: 'plus' },
        {
          kind: 'linear',
          segments: [
            { text: 'H', unit: 'hydrogen', bondAfter: 'single', bondUnit: 'oxygen', anchor: 'proton' },
            { text: 'OH', unit: 'oxygen', anchor: 'oh' },
          ],
        },
        { kind: 'arrow', top: 'H₂O workup', topUnit: 'hydrogen' },
        {
          kind: 'tetrahedral',
          top: { text: 'OH', unit: 'oxygen' },
          left: { text: 'R', unit: 'carbon' },
          right: { text: 'R′', unit: 'nucleophile' },
          bottom: { text: 'R', unit: 'carbon' },
          subLabel: '3° Alcohol',
        },
      ],
      curvedArrows: [
        {
          from: { item: 0, anchor: 'topAtom' },
          to: { item: 2, anchor: 'proton' },
          bend: 'up',
        },
        {
          from: { item: 2, anchor: 'bond:0' },
          to: { item: 2, anchor: 'oh' },
          bend: 'down',
        },
      ],
      shortCaption:
        'Alkoxide oxygen abstracts a proton from water to give the neutral 3° alcohol.',
    },
  ],
};

test('measureSpeciesNode handles all 11 species node kinds with positive dimensions', () => {
  const nodes: SpeciesNode[] = [
    { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single' }, { text: 'Br', unit: 'leaving' }] },
    { kind: 'carbonyl', left: { text: 'R' }, right: { text: 'Cl', unit: 'leaving' } },
    { kind: 'tetrahedral', top: { text: 'O', charge: '-' }, left: { text: 'R' }, right: { text: 'Nu' } },
    { kind: 'vCenter', topAtom: 'N', topUnit: 'nitrogen', extAtom: 'NH₂' },
    { kind: 'alkene', tl: { text: 'R' }, br: { text: 'R' } },
    {
      kind: 'ring',
      size: 6,
      aromatic: true,
      substituents: [{ vertex: 0, label: 'OH', unit: 'oxygen' }],
    },
    { kind: 'reagent', text: 'RMgBr', unit: 'nucleophile', charge: 'd-' },
    { kind: 'plus' },
    { kind: 'arrow', top: 'NaOH', topHeat: true, bottom: 'EtOH' },
    { kind: 'masked', label: 'Product ?', subLabel: 'Decide below' },
    { kind: 'badge', title: '2° Alcohol', subtitle: 'Major', tone: 'teal' },
  ];

  for (const node of nodes) {
    const m = measureSpeciesNode(node);
    assert.ok(m.width > 0, `Expected width > 0 for ${node.kind}`);
    assert.ok(m.height > 0, `Expected height > 0 for ${node.kind}`);
  }
});

test('ring geometry generates exact vertex counts and top-centered vertex 0', () => {
  for (const size of [3, 4, 5, 6] as const) {
    const verts = getRingVertices(100, 100, size, 25);
    assert.equal(verts.length, size);
    assert.equal(verts[0].x, 100);
    assert.equal(verts[0].y, 75);
  }
});

test('computeMechanismLayout lays out header, rows, anchors, and curved arrows inside viewBox bounds', () => {
  const layout = computeMechanismLayout(SAMPLE_CARBONYL_ADDITION_SCENE);

  assert.equal(layout.width, CANVAS_VIEWBOX_WIDTH);
  assert.equal(layout.hasHeader, true);
  assert.ok(layout.summary !== null);
  assert.equal(layout.rows.length, 2);
  assert.equal(layout.rows[0].curvedArrows.length, 2);
  assert.equal(layout.rows[1].curvedArrows.length, 2);

  for (const row of layout.rows) {
    for (const item of row.items) {
      assert.ok(item.x >= 16, `Item ${item.index} x=${item.x} should stay inside left margin`);
      assert.ok(
        item.x + item.width <= CANVAS_VIEWBOX_WIDTH - 16,
        `Item ${item.index} right edge ${item.x + item.width} should stay inside right margin`
      );
    }
  }

  // Verify semantic anchors exist on carbonyl and linear fragments
  const carbonylItem = layout.rows[0].items[2];
  assert.ok(carbonylItem.anchors.carbonylC);
  assert.ok(carbonylItem.anchors.carbonylO);
  assert.ok(carbonylItem.anchors.piBond);

  const waterItem = layout.rows[1].items[2];
  assert.ok(waterItem.anchors.proton);
  assert.ok(waterItem.anchors['bond:0']);
  assert.ok(waterItem.anchors.oh);
});

test('computeMechanismLayout supports compact mcq-solution mode (no header) and worked-example progressive reveal', () => {
  const mcqLayout = computeMechanismLayout(SAMPLE_CARBONYL_ADDITION_SCENE, {
    showHeader: false,
  });
  assert.equal(mcqLayout.hasHeader, false);
  assert.equal(mcqLayout.summary, null);
  assert.equal(mcqLayout.rows.length, 2);
  assert.ok(mcqLayout.height < computeMechanismLayout(SAMPLE_CARBONYL_ADDITION_SCENE).height);

  const stage1Layout = computeMechanismLayout(SAMPLE_CARBONYL_ADDITION_SCENE, {
    showHeader: true,
    visibleRowCount: 1,
    headerOverrideItems: [
      { kind: 'reagent', text: 'Substrate', unit: 'carbon' },
      { kind: 'arrow', top: 'RMgBr' },
      { kind: 'masked', label: '?', subLabel: 'Decide below' },
    ],
  });
  assert.equal(stage1Layout.rows.length, 1);
  assert.equal(stage1Layout.summary?.items[2].node.kind, 'masked');
});

test('buildCurvedArrowGeometry routes smooth quadratic Bezier with valid tangent and fishhook support', () => {
  const fullArrow = buildCurvedArrowGeometry(
    { from: { item: 0, anchor: 'center' }, to: { item: 1, anchor: 'center' }, bend: 'up', label: 'RDS' },
    { x: 100, y: 200 },
    { x: 240, y: 200 }
  );
  assert.match(fullArrow.d, /^M \d+(\.\d+)? \d+(\.\d+)? Q /);
  assert.ok(fullArrow.tipX < 240, 'Standoff padding keeps tip short of target center');
  assert.ok(fullArrow.labelPos && fullArrow.labelPos.y < 200, 'Up-bent arrow label sits above line');
  // Full open-V arrowhead has two legs (M ... L ... L ...)
  assert.equal((fullArrow.arrowheadPath.match(/L /g) ?? []).length, 2);

  const fishhook = buildCurvedArrowGeometry(
    { from: { item: 0, anchor: 'center' }, to: { item: 1, anchor: 'center' }, style: 'fishhook', bend: 'down' },
    { x: 100, y: 200 },
    { x: 240, y: 200 }
  );
  // Single-barbed fishhook arrowhead has one leg (M ... L ...)
  assert.equal((fishhook.arrowheadPath.match(/L /g) ?? []).length, 1);
});

test('epoxide ring-opening scene validates with zero errors and resolves heteroatom/ring anchors', () => {
  const epoxideScene: MechanismSceneSpec = {
    id: 'test-epoxide-opening',
    title: 'Epoxide Ring Opening by RMgBr',
    units: ['carbon', 'oxygen', 'nucleophile', 'electrons'],
    rows: [
      {
        id: 'epoxide-sn2',
        stepNumber: 1,
        title: 'Sₙ2 Attack at Less-Hindered Carbon',
        items: [
          { kind: 'reagent', text: 'R′', unit: 'nucleophile', charge: 'd-', anchor: 'nu' },
          { kind: 'plus' },
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'oxygen' } },
            cleaveEdges: [0],
            substituents: [{ vertex: 2, label: 'Me', unit: 'carbon', bond: 'wedge' }],
          },
          { kind: 'arrow', top: 'Sₙ2', topUnit: 'nucleophile' },
          {
            kind: 'linear',
            segments: [
              { text: 'MeCH(O⊖)', unit: 'oxygen', bondAfter: 'single' },
              { text: 'CH₂', unit: 'carbon', bondAfter: 'single', bondUnit: 'nucleophile' },
              { text: 'R′', unit: 'nucleophile' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'nu' }, to: { item: 2, anchor: 'v1' }, bend: 'down' },
          { from: { item: 2, anchor: 'edge0' }, to: { item: 2, anchor: 'v0' }, bend: 'up' },
        ],
        shortCaption: 'Grignard attacks the less sterically hindered epoxide carbon, opening the strained 3-membered ring.',
      },
    ],
  };

  const issues = validateMechanismScene(epoxideScene);
  assert.equal(issues.filter((i) => i.severity === 'error').length, 0);
  const layout = computeMechanismLayout(epoxideScene, { showHeader: false });
  assert.ok(resolveEndpoint({ item: 2, anchor: 'v0' }, layout.rows[0].items));
  assert.ok(resolveEndpoint({ item: 2, anchor: 'edge0' }, layout.rows[0].items));
});

test('validateMechanismScene catches broken anchors, duplicate row IDs, and oversized prose captions', () => {
  const brokenScene: MechanismSceneSpec = {
    id: 'broken-test',
    title: 'Broken Test',
    units: ['carbon'],
    rows: [
      {
        id: 'dup',
        stepNumber: 1,
        title: 'Row 1',
        items: [{ kind: 'reagent', text: 'A' }],
        curvedArrows: [
          { from: { item: 0, anchor: 'nonexistent' }, to: { item: 9, anchor: 'center' } },
        ],
        shortCaption: 'x'.repeat(260),
      },
      {
        id: 'dup',
        stepNumber: 2,
        title: 'Row 2',
        items: [{ kind: 'reagent', text: 'B' }],
        shortCaption: 'Short ok',
      },
    ],
  };

  const issues = validateMechanismScene(brokenScene);
  const codes = new Set(issues.map((i) => i.code));
  assert.ok(codes.has('INVALID_ARROW_FROM'));
  assert.ok(codes.has('INVALID_ARROW_TO'));
  assert.ok(codes.has('DUPLICATE_ROW_ID'));
  assert.ok(codes.has('CAPTION_TOO_LONG'));
});

test('conserved unit helpers compute colors, monochrome override, opacity isolation, and legend overrides', () => {
  assert.equal(getMechanismUnitOpacity('oxygen', null), 1);
  assert.equal(getMechanismUnitOpacity('oxygen', 'oxygen'), 1);
  assert.equal(getMechanismUnitOpacity('oxygen', 'carbon'), 0.18);
  assert.equal(getMechanismUnitOpacity(['carbon', 'oxygen'], 'oxygen'), 1);
  assert.equal(getMechanismUnitColor('oxygen', true), MECHANISM_PALETTE.monochrome);

  const legend = normalizeUnitLegend([
    'carbon',
    { id: 'hydrogen', label: 'Deuterium Quench', formulaTag: 'D₂O' },
  ]);
  assert.equal(legend.length, 2);
  assert.equal(legend[1].label, 'Deuterium Quench');
  assert.equal(legend[1].formulaTag, 'D₂O');
});

test('sharded mechanismRegistry registers, resolves, counts, and audits scenes cleanly', () => {
  _clearMechanismRegistriesForTest();
  registerLessonMechanisms({ '1-1': SAMPLE_CARBONYL_ADDITION_SCENE });
  registerWorkedExampleMechanisms({
    'we-1-1': { ...SAMPLE_CARBONYL_ADDITION_SCENE, id: 'we-1-1', revealRowsByStep: [1, 2] },
  });
  registerMcqSolutionMechanisms({
    'q1-sol': { ...SAMPLE_CARBONYL_ADDITION_SCENE, id: 'q1-sol' },
  });

  assert.equal(getLessonMechanism('1-1')?.id, 'sample-carbonyl-addition');
  assert.equal(getWorkedExampleMechanism('we-1-1')?.revealRowsByStep?.length, 2);
  assert.equal(getMcqSolutionMechanism('q1-sol')?.id, 'q1-sol');
  assert.equal(getLessonMechanism('missing'), null);

  const counts = getMechanismRegistryCounts();
  assert.deepEqual(counts, { lessons: 1, workedExamples: 1, mcqSolutions: 1, total: 3 });

  const report = auditRegisteredMechanisms();
  assert.equal(report.checkedCount, 3);
  assert.equal(report.errors.length, 0);
  _clearMechanismRegistriesForTest();
});

test('Pilot Unit 1.1 rebuilt 5-archetype visuals (Lesson 1-1 beats, WE 1-1 locked/unlocked, 5 MCQs) pass strict audit', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  registerUnit1PilotMechanisms();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 1);
  assert.equal(counts.workedExamples, 1);
  assert.equal(counts.mcqSolutions, 5);

  const report = auditRegisteredMechanisms();
  // 3 lesson beats + 2 worked example stages (locked/unlocked) + 5 MCQ visuals = 10 visuals audited
  assert.equal(report.checkedCount, 10);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  const lesson = getLessonBeatVisuals('1-1');
  assert.ok(lesson);
  assert.deepEqual(
    lesson.beats.map((b) => b.kind),
    ['transformation', 'compare', 'ladder']
  );

  const we = getVisualWorkedExample('we-1-1');
  assert.ok(we);
  assert.equal(we.lockedVisual.kind, 'transformation');
  assert.equal(we.unlockedVisual.kind, 'mechanism');

  const expectedMcqKinds: Record<string, string> = {
    'q36-sol': 'mechanism',
    'q80-sol': 'compare',
    'q82-sol': 'transformation',
    'q39-sol': 'gallery',
    'q40-sol': 'gallery',
  };
  for (const [key, expectedKind] of Object.entries(expectedMcqKinds)) {
    const spec = getMcqVisual(key);
    assert.ok(spec, `Missing pilot MCQ visual: ${key}`);
    assert.equal(spec.kind, expectedKind);
  }
});

test('responsive compact layout auto-cascades wide reactions into 2 tiers to keep iPhone atoms >= 12px', () => {
  const wideReactionItems: SpeciesNode[] = [
    {
      kind: 'linear',
      segments: [
        { text: 'BrMg', unit: 'reagent', bondAfter: 'single', bondUnit: 'reagent', bondAnchor: 'cMg' },
        { text: '(CH₂)₄', unit: 'backbone', charge: 'd-', bondAfter: 'single', bondUnit: 'backbone' },
        { text: 'Cl', unit: 'backbone' },
      ],
    },
    { kind: 'plus' },
    {
      kind: 'linear',
      segments: [
        { text: 'D', unit: 'proton', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'dAtom', bondAnchor: 'dOBond' },
        { text: 'OD', unit: 'reactiveSite', anchor: 'od' },
      ],
    },
    { kind: 'arrow', top: 'acid–base', topUnit: 'proton' },
    {
      kind: 'linear',
      segments: [
        { text: 'D', unit: 'proton', bondAfter: 'single', bondUnit: 'proton' },
        { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
        { text: 'Cl', unit: 'backbone' },
      ],
    },
  ];

  const wide = computeResponsiveStripLayout(wideReactionItems, undefined, 'wide');
  assert.equal(wide.tiers, 1);

  const compact = computeResponsiveStripLayout(
    wideReactionItems,
    [
      { from: { item: 0, anchor: 'cMg' }, to: { item: 2, anchor: 'dAtom' }, bend: 'up' },
      { from: { item: 2, anchor: 'dOBond' }, to: { item: 2, anchor: 'od' }, bend: 'down' },
    ],
    'compact'
  );
  assert.equal(compact.tiers, 2, 'Wide 5-item strip must auto-cascade to 2 tiers on iPhone');
  assert.equal(compact.placed.length, 5);
  assert.equal(compact.curvedArrows.length, 2, 'Curved arrows must survive 2-tier re-indexing');
  assert.ok(
    compact.effectiveMobileAtomPx >= MIN_MOBILE_EFFECTIVE_ATOM_PX,
    `Expected mobile atom size >= ${MIN_MOBILE_EFFECTIVE_ATOM_PX}px, got ${compact.effectiveMobileAtomPx}px`
  );
  // Compare with old 900px un-cascaded desktop viewBox scaled to 348px iPhone (~7.3px)
  assert.ok(compact.effectiveMobileAtomPx > computeEffectiveMobileAtomPx(900, 1) + 5);
});

test('validateChemVisualSpec enforces chemically-honest curved arrows (bans floating arrow-text launches)', () => {
  const dishonestVisual: ChemVisualSpec = {
    kind: 'transformation',
    id: 'bad-floating-arrow',
    title: 'Invalid Floating Reagent Arrow',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 1, label: 'Br', unit: 'reactiveSite', bond: 'cleave' }],
      },
      { kind: 'arrow', top: '1 eq Mg / THF', topUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 1, label: 'MgBr', unit: 'reagent' }],
      },
    ],
    curvedArrows: [
      { from: { item: 1, anchor: 'topReagent' }, to: { item: 0, anchor: 'bond1' }, bend: 'up' },
    ],
    shortCaption: 'Arrows should never fly out of floating arrow text.',
  };

  const issues = validateChemVisualSpec(dishonestVisual);
  assert.ok(
    issues.some((i) => i.code === 'FLOATING_REAGENT_ARROW' && i.severity === 'error'),
    'Must flag curved arrow attached to floating arrow text as error'
  );
});

test('all 5 need-based ChemVisualSpec archetypes validate, lay out, and register cleanly', () => {
  _clearMechanismRegistriesForTest();

  const transformation: ChemVisualSpec = {
    kind: 'transformation',
    id: 't-umpolung',
    title: 'Polarity Flip',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'R', unit: 'backbone', charge: 'd+', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'r1' },
          { text: 'X', unit: 'reactiveSite', charge: 'd-', anchor: 'x1' },
        ],
      },
      { kind: 'arrow', top: 'Mg / dry Et₂O', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'R', unit: 'backbone', charge: 'd-', bondAfter: 'single', bondUnit: 'reagent', anchor: 'r2' },
          { text: 'MgX', unit: 'reagent', anchor: 'mg2' },
        ],
      },
    ],
    dipoles: [
      { item: 0, fromAnchor: 'r1', toAnchor: 'x1', label: 'Cδ+', tone: 'reactiveSite' },
      { item: 2, fromAnchor: 'mg2', toAnchor: 'r2', label: 'Cδ−', tone: 'reagent' },
    ],
    shortCaption: 'Mg insertion reverses carbon polarity from electrophilic δ+ to nucleophilic δ−.',
  };

  const compare: ChemVisualSpec = {
    kind: 'compare',
    id: 'cmp-halides',
    title: 'C—Br vs C—Cl Selectivity',
    branches: [
      {
        id: 'b-fav',
        title: 'Weaker C—Br',
        verdict: 'favored',
        verdictLabel: 'Inserts first',
        items: [
          { kind: 'linear', segments: [{ text: 'R', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'Br', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: '1 eq Mg', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single', bondUnit: 'reagent' }, { text: 'MgBr', unit: 'reagent' }] },
        ],
        shortNote: 'Lower BDE (~285 kJ/mol) reacts selectively.',
      },
      {
        id: 'b-blk',
        title: 'Stronger C—Cl',
        verdict: 'blocked',
        verdictLabel: 'Intact',
        items: [
          { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single' }, { text: 'Cl', unit: 'backbone' }] },
          { kind: 'arrow', style: 'no-reaction', top: '1 eq Mg', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single' }, { text: 'Cl', unit: 'backbone' }] },
        ],
        shortNote: 'Higher BDE (~339 kJ/mol) waits for a 2nd eq Mg.',
      },
    ],
    shortCaption: '1 eq Mg selectively cleaves C—Br while leaving C—Cl untouched.',
  };

  const ladder: ChemVisualSpec = {
    kind: 'ladder',
    id: 'lad-bde',
    title: 'Halide Insertion Rate Ladder',
    mode: 'ranked',
    directionLabel: 'Fastest Mg insertion → Slowest',
    rungs: [
      { id: 'ri', molecule: { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single' }, { text: 'I', unit: 'reagent' }] }, label: 'C—I', metric: '234 kJ/mol', strength: 96, tone: 'reagent', highlight: true },
      { id: 'rbr', molecule: { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single' }, { text: 'Br', unit: 'reactiveSite' }] }, label: 'C—Br', metric: '285 kJ/mol', strength: 78, tone: 'reactiveSite' },
      { id: 'rcl', molecule: { kind: 'linear', segments: [{ text: 'R', bondAfter: 'single' }, { text: 'Cl', unit: 'backbone' }] }, label: 'C—Cl', metric: '339 kJ/mol', strength: 45, tone: 'backbone' },
    ],
    shortCaption: 'Weaker C—X bonds break faster during Mg insertion.',
  };

  const gallery: ChemVisualSpec = {
    kind: 'gallery',
    id: 'gal-c5',
    title: 'C₅H₁₀O Isomer Count',
    groups: [
      {
        id: 'g-ald',
        heading: '4 Aldehydes + CH₃MgBr',
        subtotalLabel: '10 stereoisomers',
        cards: [
          {
            id: 'c-pentanal',
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Bu', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            name: 'Hexan-2-ol',
            chiralStars: 1,
            countBadge: '2 enantiomers',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total Alcohols', formula: '10 + 3 =', value: '13' },
    shortCaption: 'Count chiral centers directly on each real alcohol structure.',
  };

  for (const spec of [transformation, compare, ladder, gallery]) {
    const issues = validateChemVisualSpec(spec);
    assert.deepEqual(issues, [], `Unexpected validation issues for ${spec.id}: ${JSON.stringify(issues)}`);
  }

  // Test mini-molecule card framing
  const miniCard = computeSingleSpeciesCardLayout(gallery.groups[0].cards[0].molecule);
  assert.ok(miniCard.width >= 110 && miniCard.height >= 66 && miniCard.placed);

  // Test role-based semantic color equivalence
  assert.equal(normalizeRole('nitrogen'), 'reagent');
  assert.equal(normalizeRole('oxygen'), 'reactiveSite');
  assert.equal(getMechanismUnitOpacity('backbone', 'carbon'), 1);
  assert.equal(getMechanismUnitOpacity('reagent', 'reactiveSite'), 0.18);

  // Test sharded 5-archetype registry & audit
  registerLessonBeatVisuals({ '1-1': { id: 'lesson-1-1', beats: [transformation, ladder] } });
  registerVisualWorkedExamples({ 'we-1-1': { id: 'we-1-1', lockedVisual: transformation, unlockedVisual: compare } });
  registerMcqVisuals({ 'q39-sol': gallery });

  assert.equal(getLessonBeatVisuals('1-1')?.beats.length, 2);
  assert.equal(getVisualWorkedExample('we-1-1')?.unlockedVisual.kind, 'compare');
  assert.equal(getMcqVisual('q39-sol')?.kind, 'gallery');

  const report = auditRegisteredMechanisms();
  assert.equal(report.errors.length, 0);
  assert.equal(report.warnings.length, 0);
  _clearMechanismRegistriesForTest();
});

test('Wave 2 Turn 3 (Unit 1.2–2.2 lessons & worked examples) pass strict audit with zero errors, zero warnings, and zero spoilers', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 7);
  assert.equal(counts.workedExamples, 7);
  assert.equal(counts.mcqSolutions, 5);

  const report = auditRegisteredMechanisms();
  // 7 lessons × 3 beats (21) + 7 worked examples × 2 stages (14) + 5 MCQs = 40 visuals
  assert.equal(report.checkedCount, 40);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  // Verify diverse need-based archetypes across Lessons 1.2–2.2
  assert.deepEqual(
    getLessonBeatVisuals('1-2')?.beats.map((b) => b.kind),
    ['gallery', 'ladder', 'compare']
  );
  assert.deepEqual(
    getLessonBeatVisuals('1-3')?.beats.map((b) => b.kind),
    ['ladder', 'compare', 'ladder']
  );
  const matrixSpec = getLessonBeatVisuals('1-3')?.beats[2];
  assert.equal(matrixSpec?.kind === 'ladder' && matrixSpec.mode, 'matrix');

  assert.deepEqual(
    getLessonBeatVisuals('1-4')?.beats.map((b) => b.kind),
    ['mechanism', 'transformation', 'compare']
  );
  assert.deepEqual(
    getLessonBeatVisuals('1-5')?.beats.map((b) => b.kind),
    ['transformation', 'compare', 'ladder']
  );
  assert.deepEqual(
    getLessonBeatVisuals('2-1')?.beats.map((b) => b.kind),
    ['mechanism', 'compare', 'compare']
  );
  assert.deepEqual(
    getLessonBeatVisuals('2-2')?.beats.map((b) => b.kind),
    ['ladder', 'compare', 'compare']
  );

  // Verify every Worked Example we-1-1..we-2-2 masks its product before the decision checkpoint
  for (const weId of ['we-1-1', 'we-1-2', 'we-1-3', 'we-1-4', 'we-1-5', 'we-2-1', 'we-2-2']) {
    const we = getVisualWorkedExample(weId);
    assert.ok(we, `Missing worked example ${weId}`);
    assert.equal(we.lockedVisual.kind, 'transformation', `${weId} lockedVisual should be a clean masked transformation`);
    if (we.lockedVisual.kind === 'transformation') {
      assert.ok(
        we.lockedVisual.items.some((item) => item.kind === 'masked'),
        `${weId} lockedVisual must include a masked product node to avoid spoilers`
      );
    }
  }
  _clearMechanismRegistriesForTest();
});

test('Wave 2 Turns 4+5 (Units 2.3–4.4 lessons & worked examples, 100 total visuals) pass strict audit with zero errors, zero warnings, and zero spoilers', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 19);
  assert.equal(counts.workedExamples, 19);
  assert.equal(counts.mcqSolutions, 5);

  const report = auditRegisteredMechanisms();
  // 19 lessons × 3 beats (57) + 19 worked examples × 2 stages (38) + 5 MCQs = 100 visuals
  assert.equal(report.checkedCount, 100);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  // Verify flagship 5-reagent interactive matrix in Lesson 3.3 Beat 1
  const l33Matrix = getLessonBeatVisuals('3-3')?.beats[0];
  assert.ok(l33Matrix && l33Matrix.kind === 'ladder' && l33Matrix.mode === 'matrix');
  assert.equal(l33Matrix.reagents?.length, 5);
  assert.equal(l33Matrix.targets?.length, 6);

  // Verify Wolff–Kishner 3-step curved-arrow mechanism in Lesson 4.1 Beat 2
  const l41Wkr = getLessonBeatVisuals('4-1')?.beats[1];
  assert.ok(l41Wkr && l41Wkr.kind === 'mechanism');
  assert.equal(l41Wkr.rows.length, 3);

  // Verify C6H12O chirality-loss gallery in Lesson 4.3 Beat 3
  const l43Gal = getLessonBeatVisuals('4-3')?.beats[2];
  assert.ok(l43Gal && l43Gal.kind === 'gallery');

  // Verify all 12 new worked examples keep final product masked before the decision checkpoint
  for (const weId of [
    'we-2-3', 'we-2-4', 'we-2-5',
    'we-3-1', 'we-3-2', 'we-3-3', 'we-3-4', 'we-3-5',
    'we-4-1', 'we-4-2', 'we-4-3', 'we-4-4',
  ]) {
    const we = getVisualWorkedExample(weId);
    assert.ok(we, `Missing worked example ${weId}`);
    assert.equal(we.lockedVisual.kind, 'transformation');
    if (we.lockedVisual.kind === 'transformation') {
      assert.ok(
        we.lockedVisual.items.some((item) => item.kind === 'masked'),
        `${weId} lockedVisual must mask the product to prevent spoilers`
      );
    }
  }
  _clearMechanismRegistriesForTest();
});

test('Wave 2 Complete (ALL 35/35 lessons & 35/35 worked examples + 5 pilot MCQs = 180 visuals) pass strict audit with zero errors, zero warnings, and zero spoilers', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 5);

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 5 MCQs = 180 visuals
  assert.equal(report.checkedCount, 180);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  // Verify flagship interactive matrices & curved-arrow mechanisms across Units 5–9
  const l52OxMatrix = getLessonBeatVisuals('5-2')?.beats[2];
  assert.ok(l52OxMatrix && l52OxMatrix.kind === 'ladder' && l52OxMatrix.mode === 'matrix');
  const l81CumeneMech = getLessonBeatVisuals('8-1')?.beats[1];
  assert.ok(l81CumeneMech && l81CumeneMech.kind === 'mechanism' && l81CumeneMech.rows.length === 2);
  const l82CriegeeMech = getLessonBeatVisuals('8-2')?.beats[0];
  assert.ok(l82CriegeeMech && l82CriegeeMech.kind === 'mechanism' && l82CriegeeMech.rows.length === 2);
  const l93PinacolMech = getLessonBeatVisuals('9-3')?.beats[1];
  assert.ok(l93PinacolMech && l93PinacolMech.kind === 'mechanism' && l93PinacolMech.rows.length === 2);

  // Verify all 16 new worked examples keep final product masked before the decision checkpoint
  for (const weId of [
    'we-5-1', 'we-5-2', 'we-5-3',
    'we-6-1', 'we-6-2', 'we-6-3',
    'we-7-1', 'we-7-2', 'we-7-3',
    'we-8-1', 'we-8-2',
    'we-9-1', 'we-9-2', 'we-9-3', 'we-9-4', 'we-9-5',
  ]) {
    const we = getVisualWorkedExample(weId);
    assert.ok(we, `Missing worked example ${weId}`);
    assert.equal(we.lockedVisual.kind, 'transformation');
    if (we.lockedVisual.kind === 'transformation') {
      assert.ok(
        we.lockedVisual.items.some((item) => item.kind === 'masked'),
        `${weId} lockedVisual must mask the product to prevent spoilers`
      );
    }
  }
  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 1 (Units 1 & 2 Complete: 24/24 Unit 1 + 24/24 Unit 2 MCQs = 48 MCQs, 223 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 48);

  // Verify 100% resolution for every single Unit 1 and Unit 2 question in COURSE_UNITS
  const u1u2QuestionIds = COURSE_UNITS
    .filter((u) => u.id === 'unit-1' || u.id === 'unit-2')
    .flatMap((u) => u.nodes)
    .flatMap((n) => n.steps)
    .filter((s) => s.type === 'question')
    .map((s) => s.questionId);
  const uniqueIds = Array.from(new Set(u1u2QuestionIds));
  assert.equal(uniqueIds.length, 48);

  const archetypeHistogram: Record<string, number> = {};
  for (const qId of uniqueIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  // Confirm all 5 need-based archetypes are actively represented across Units 1 & 2 MCQs
  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 2,
      `Expected >=2 '${kind}' visuals across Unit 1 & 2 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 48 MCQs = 223 visuals
  assert.equal(report.checkedCount, 223);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 2 (Units 1–4 Complete: 99/99 MCQs + 35 lessons + 35 WE = 274 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 99);

  // Verify 100% resolution for every single Unit 1–4 question in COURSE_UNITS
  const targetUnits = new Set(['unit-1', 'unit-2', 'unit-3', 'unit-4']);
  const qIds = Array.from(
    new Set(
      COURSE_UNITS.filter((u) => targetUnits.has(u.id))
        .flatMap((u) => u.nodes)
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(qIds.length, 99);

  const archetypeHistogram: Record<string, number> = {};
  for (const qId of qIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 5,
      `Expected >=5 '${kind}' visuals across Units 1–4 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 99 MCQs = 274 visuals
  assert.equal(report.checkedCount, 274);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 3 (ALL Core Units 1–8 Complete: 154/154 MCQs + 35 lessons + 35 WE = 329 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { registerUnit5McqVisuals } = await import('./data/unit5McqVisuals');
  const { registerUnit6To8McqVisuals } = await import('./data/unit6To8McqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 154);

  // Verify 100% resolution for every single question in Core Units 1–8 (154 total)
  const coreUnits = new Set(['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7', 'unit-8']);
  const qIds = Array.from(
    new Set(
      COURSE_UNITS.filter((u) => coreUnits.has(u.id))
        .flatMap((u) => u.nodes)
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(qIds.length, 154);

  const archetypeHistogram: Record<string, number> = {};
  for (const qId of qIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  // Ensure every archetype continues to be well-represented across Core Units 1–8 MCQs
  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 7,
      `Expected >=7 '${kind}' visuals across Core Units 1–8 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 154 MCQs = 329 visuals
  assert.equal(report.checkedCount, 329);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 4 (Units 1–8 + Unit 9 Checkpoints 1–5 Complete: 195/195 MCQs + 35 lessons + 35 WE = 370 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { registerUnit5McqVisuals } = await import('./data/unit5McqVisuals');
  const { registerUnit6To8McqVisuals } = await import('./data/unit6To8McqVisuals');
  const { registerUnit9CheckpointsMcqVisuals } = await import('./data/unit9CheckpointsMcqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();
  registerUnit9CheckpointsMcqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 195);

  const coreUnits = new Set(['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7', 'unit-8']);
  const checkpointNodeIds = new Set(['u9-cp1', 'u9-cp2', 'u9-cp3', 'u9-cp4', 'u9-cp5']);

  const qIds = Array.from(
    new Set(
      COURSE_UNITS.flatMap((u) =>
        u.nodes.filter((n) => coreUnits.has(u.id) || checkpointNodeIds.has(n.id))
      )
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(qIds.length, 195);

  const cpQIds = Array.from(
    new Set(
      COURSE_UNITS.flatMap((u) => u.nodes.filter((n) => checkpointNodeIds.has(n.id)))
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(cpQIds.length, 41);

  const archetypeHistogram: Record<string, number> = {};
  for (const qId of qIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 10,
      `Expected >=10 '${kind}' visuals across Units 1–8 + Checkpoints 1–5, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 195 MCQs = 370 visuals
  assert.equal(report.checkedCount, 370);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 5 (Units 1–8 + Checkpoints 1–5 + PYQs Q1–Q48: 243/243 MCQs + 35 lessons + 35 WE = 418 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { registerUnit5McqVisuals } = await import('./data/unit5McqVisuals');
  const { registerUnit6To8McqVisuals } = await import('./data/unit6To8McqVisuals');
  const { registerUnit9CheckpointsMcqVisuals } = await import('./data/unit9CheckpointsMcqVisuals');
  const { registerUnit9PyqPart1McqVisuals } = await import('./data/unit9PyqPart1McqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();
  registerUnit9CheckpointsMcqVisuals();
  registerUnit9PyqPart1McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 243);

  const coreUnits = new Set(['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7', 'unit-8']);
  const unit9Nodes = new Set(['u9-cp1', 'u9-cp2', 'u9-cp3', 'u9-cp4', 'u9-cp5', 'u9-ep1', 'u9-ep2', 'u9-ep3']);

  const qIds = Array.from(
    new Set(
      COURSE_UNITS.flatMap((u) =>
        u.nodes.filter((n) => coreUnits.has(u.id) || unit9Nodes.has(n.id))
      )
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(qIds.length, 243);

  const pyqB1Nodes = new Set(['u9-ep1', 'u9-ep2', 'u9-ep3']);
  const pyqB1QIds = Array.from(
    new Set(
      COURSE_UNITS.flatMap((u) => u.nodes.filter((n) => pyqB1Nodes.has(n.id)))
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(pyqB1QIds.length, 48);

  const archetypeHistogram: Record<string, number> = {};
  for (const qId of qIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 12,
      `Expected >=12 '${kind}' visuals across Batch 5 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 243 MCQs = 418 visuals
  assert.equal(report.checkedCount, 418);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 6 (Units 1–8 + Checkpoints 1–5 + PYQs Q1–Q98: 293/293 MCQs + 35 lessons + 35 WE = 468 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { registerUnit5McqVisuals } = await import('./data/unit5McqVisuals');
  const { registerUnit6To8McqVisuals } = await import('./data/unit6To8McqVisuals');
  const { registerUnit9CheckpointsMcqVisuals } = await import('./data/unit9CheckpointsMcqVisuals');
  const { registerUnit9PyqPart1McqVisuals } = await import('./data/unit9PyqPart1McqVisuals');
  const { registerUnit9PyqPart2McqVisuals } = await import('./data/unit9PyqPart2McqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();
  registerUnit9CheckpointsMcqVisuals();
  registerUnit9PyqPart1McqVisuals();
  registerUnit9PyqPart2McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 293);

  const coreUnits = new Set(['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7', 'unit-8']);
  const unit9PriorAndEp45 = new Set(['u9-cp1', 'u9-cp2', 'u9-cp3', 'u9-cp4', 'u9-cp5', 'u9-ep1', 'u9-ep2', 'u9-ep3', 'u9-ep4', 'u9-ep5']);

  const priorPlusEp45 = COURSE_UNITS.flatMap((u) =>
    u.nodes.filter((n) => coreUnits.has(u.id) || unit9PriorAndEp45.has(n.id))
  )
    .flatMap((n) => n.steps)
    .filter((s) => s.type === 'question')
    .map((s) => s.questionId);

  const batch6Ep6Tail = Array.from({ length: 13 }, (_, idx) => `u9-pyq-${86 + idx}`);
  const qIds = Array.from(new Set([...priorPlusEp45, ...batch6Ep6Tail]));
  assert.equal(qIds.length, 293);

  const batch6QIds = Array.from({ length: 50 }, (_, idx) => `u9-pyq-${49 + idx}`);
  const archetypeHistogram: Record<string, number> = {};
  for (const qId of qIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  for (const qId of batch6QIds) {
    const resolved = getMcqVisual(qId);
    assert.ok(resolved, `Missing Batch 6 visual for ${qId}`);
  }

  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 14,
      `Expected >=14 '${kind}' visuals across Batch 6 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 293 MCQs = 468 visuals
  assert.equal(report.checkedCount, 468);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Batch 7 (Units 1–8 + Checkpoints 1–5 + PYQs Q1–Q148: 343/343 MCQs + 35 lessons + 35 WE = 518 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { registerUnit5McqVisuals } = await import('./data/unit5McqVisuals');
  const { registerUnit6To8McqVisuals } = await import('./data/unit6To8McqVisuals');
  const { registerUnit9CheckpointsMcqVisuals } = await import('./data/unit9CheckpointsMcqVisuals');
  const { registerUnit9PyqPart1McqVisuals } = await import('./data/unit9PyqPart1McqVisuals');
  const { registerUnit9PyqPart2McqVisuals } = await import('./data/unit9PyqPart2McqVisuals');
  const { registerUnit9PyqPart3McqVisuals } = await import('./data/unit9PyqPart3McqVisuals');
  const { COURSE_UNITS, QUESTION_BY_ID } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();
  registerUnit9CheckpointsMcqVisuals();
  registerUnit9PyqPart1McqVisuals();
  registerUnit9PyqPart2McqVisuals();
  registerUnit9PyqPart3McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 343);

  const coreUnits = new Set(['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6', 'unit-7', 'unit-8']);
  const unit9ThroughEp8 = new Set([
    'u9-cp1', 'u9-cp2', 'u9-cp3', 'u9-cp4', 'u9-cp5',
    'u9-ep1', 'u9-ep2', 'u9-ep3', 'u9-ep4', 'u9-ep5', 'u9-ep6', 'u9-ep7', 'u9-ep8',
  ]);

  const priorPlusThroughEp8 = COURSE_UNITS.flatMap((u) =>
    u.nodes.filter((n) => coreUnits.has(u.id) || unit9ThroughEp8.has(n.id))
  )
    .flatMap((n) => n.steps)
    .filter((s) => s.type === 'question')
    .map((s) => s.questionId);

  const batch7Ep9Head = ['u9-pyq-146', 'u9-pyq-147', 'u9-pyq-148'];
  const qIds = Array.from(new Set([...priorPlusThroughEp8, ...batch7Ep9Head]));
  assert.equal(qIds.length, 343);

  const batch7QIds = Array.from({ length: 50 }, (_, idx) => `u9-pyq-${99 + idx}`);
  const archetypeHistogram: Record<string, number> = {};
  for (const qId of qIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  for (const qId of batch7QIds) {
    const resolved = getMcqVisual(qId);
    assert.ok(resolved, `Missing Batch 7 visual for ${qId}`);
  }

  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 16,
      `Expected >=16 '${kind}' visuals across Batch 7 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 343 MCQs = 518 visuals
  assert.equal(report.checkedCount, 518);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Wave 3 Complete + Full Course 100% Coverage (35/35 lessons + 35/35 WE + ALL 392/392 MCQs = 567 total visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerUnit1PilotMechanisms } = await import('./data/unit1PilotMechanisms');
  const { registerUnit1And2LessonsA } = await import('./data/unit1And2LessonsA');
  const { registerUnit2And3LessonsA } = await import('./data/unit2And3LessonsA');
  const { registerUnit3And4LessonsB } = await import('./data/unit3And4LessonsB');
  const { registerUnit5To7Lessons } = await import('./data/unit5To7Lessons');
  const { registerUnit8And9Lessons } = await import('./data/unit8And9Lessons');
  const { registerUnit1McqVisuals } = await import('./data/unit1McqVisuals');
  const { registerUnit2McqVisuals } = await import('./data/unit2McqVisuals');
  const { registerUnit3McqVisuals } = await import('./data/unit3McqVisuals');
  const { registerUnit4McqVisuals } = await import('./data/unit4McqVisuals');
  const { registerUnit5McqVisuals } = await import('./data/unit5McqVisuals');
  const { registerUnit6To8McqVisuals } = await import('./data/unit6To8McqVisuals');
  const { registerUnit9CheckpointsMcqVisuals } = await import('./data/unit9CheckpointsMcqVisuals');
  const { registerUnit9PyqPart1McqVisuals } = await import('./data/unit9PyqPart1McqVisuals');
  const { registerUnit9PyqPart2McqVisuals } = await import('./data/unit9PyqPart2McqVisuals');
  const { registerUnit9PyqPart3McqVisuals } = await import('./data/unit9PyqPart3McqVisuals');
  const { registerUnit9PyqPart4McqVisuals } = await import('./data/unit9PyqPart4McqVisuals');
  const { QUESTION_BY_ID, getUnitsForChapter } = await import('../data/courseGraph');

  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();
  registerUnit9CheckpointsMcqVisuals();
  registerUnit9PyqPart1McqVisuals();
  registerUnit9PyqPart2McqVisuals();
  registerUnit9PyqPart3McqVisuals();
  registerUnit9PyqPart4McqVisuals();

  const counts = getMechanismRegistryCounts();
  assert.equal(counts.lessons, 35);
  assert.equal(counts.workedExamples, 35);
  assert.equal(counts.mcqSolutions, 392);

  // Verify EVERY SINGLE question across ALL 9 units of Chapter 1 resolves to a valid visual
  const allQuestionIds = Array.from(
    new Set(
      getUnitsForChapter('chem-ape')
        .flatMap((u) => u.nodes)
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(allQuestionIds.length, 392);

  const batch8QIds = Array.from({ length: 49 }, (_, idx) => `u9-pyq-${149 + idx}`);
  const archetypeHistogram: Record<string, number> = {};
  for (const qId of allQuestionIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Question ${qId} missing from QUESTION_BY_ID`);
    const resolved = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(resolved, `Missing MCQ visual for question ${q.id} (key=${q.solutionVisualKey ?? 'none'})`);
    archetypeHistogram[resolved.kind] = (archetypeHistogram[resolved.kind] ?? 0) + 1;
  }

  for (const qId of batch8QIds) {
    const resolved = getMcqVisual(qId);
    assert.ok(resolved, `Missing Batch 8 visual for ${qId}`);
  }

  for (const kind of ['transformation', 'mechanism', 'compare', 'ladder', 'gallery']) {
    assert.ok(
      (archetypeHistogram[kind] ?? 0) >= 20,
      `Expected >=20 '${kind}' visuals across all 392 MCQs, got ${archetypeHistogram[kind] ?? 0}`
    );
  }

  const report = auditRegisteredMechanisms();
  // 35 lessons × 3 beats (105) + 35 worked examples × 2 stages (70) + 392 MCQs = 567 visuals
  assert.equal(report.checkedCount, 567);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Chapter 2 Unit 1 (5 lessons + 5 WE + 61 Heating Effect MCQs Q1–Q60 + p.45 = 86 visuals) pass strict audit with zero errors', async () => {
  _clearMechanismRegistriesForTest();
  const { registerC2Unit1Mechanisms } = await import('./data/c2Unit1Mechanisms');
  const { registerC2Unit1Part2Mechanisms } = await import('./data/c2Unit1Part2Mechanisms');
  const { QUESTION_BY_ID, getUnitsForChapter } = await import('../data/courseGraph');
  registerC2Unit1Mechanisms();
  registerC2Unit1Part2Mechanisms();

  const c2Units = getUnitsForChapter('chem-carbonyl');
  assert.ok(c2Units.length >= 1, 'Expected at least 1 live Chapter 2 unit');
  const c2U1QIds = c2Units[0].nodes
    .flatMap((n) => n.steps)
    .filter((s) => s.type === 'question')
    .map((s) => s.questionId);
  assert.equal(c2U1QIds.length, 61);

  for (const key of ['c2-1-1', 'c2-1-2', 'c2-1-3', 'c2-1-4', 'c2-1-5']) {
    const lesson = getLessonBeatVisuals(key);
    assert.ok(lesson && lesson.beats.length === 3, `Missing 3 beat visuals for ${key}`);
    for (const beat of lesson.beats) {
      const issues = validateChemVisualSpec(beat);
      assert.deepEqual(issues, [], `Issues in ${beat.id}: ${issues.map((i) => i.message).join('; ')}`);
    }
  }
  for (const weKey of ['we-c2-1-1', 'we-c2-1-2', 'we-c2-1-3', 'we-c2-1-4', 'we-c2-1-5']) {
    const we = getVisualWorkedExample(weKey);
    assert.ok(we, `Missing worked example visual ${weKey}`);
    assert.deepEqual(validateChemVisualSpec(we.lockedVisual), []);
    assert.deepEqual(validateChemVisualSpec(we.unlockedVisual), []);
  }
  for (const qId of c2U1QIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Missing question ${qId}`);
    const spec = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(spec, `Missing visual for ${q.id}`);
    const issues = validateChemVisualSpec(spec);
    assert.deepEqual(issues, [], `Issues in ${q.id}: ${issues.map((i) => i.message).join('; ')}`);
  }

  _clearMechanismRegistriesForTest();
});

test('Chapter 2 Unit 2 (6 lessons + 6 WE + 57 NAR MCQs Rate a–g & Q69–Q118 = 87 visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerC2Unit2Mechanisms } = await import('./data/c2Unit2Mechanisms');
  const { registerC2Unit2Part2Mechanisms } = await import('./data/c2Unit2Part2Mechanisms');
  const { QUESTION_BY_ID, getUnitsForChapter } = await import('../data/courseGraph');
  registerC2Unit2Mechanisms();
  registerC2Unit2Part2Mechanisms();

  const c2Units = getUnitsForChapter('chem-carbonyl');
  const u2 = c2Units.find((u) => u.id === 'c2-unit-2');
  assert.ok(u2, 'Expected c2-unit-2 in chem-carbonyl');

  const c2U2QIds = Array.from(
    new Set(
      u2.nodes
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(c2U2QIds.length, 57);

  for (const key of ['c2-2-1', 'c2-2-2', 'c2-2-3', 'c2-2-4', 'c2-2-5', 'c2-2-6']) {
    const lesson = getLessonBeatVisuals(key);
    assert.ok(lesson && lesson.beats.length === 3, `Missing 3 beat visuals for ${key}`);
    for (const beat of lesson.beats) {
      const issues = validateChemVisualSpec(beat);
      assert.deepEqual(issues, [], `Issues in ${beat.id}: ${issues.map((i) => i.message).join('; ')}`);
    }
  }
  for (const weKey of ['we-c2-2-1', 'we-c2-2-2', 'we-c2-2-3', 'we-c2-2-4', 'we-c2-2-5', 'we-c2-2-6']) {
    const we = getVisualWorkedExample(weKey);
    assert.ok(we, `Missing worked example visual ${weKey}`);
    assert.deepEqual(validateChemVisualSpec(we.lockedVisual), []);
    assert.deepEqual(validateChemVisualSpec(we.unlockedVisual), []);
    if (we.lockedVisual.kind === 'transformation') {
      assert.ok(
        we.lockedVisual.items.some((item) => item.kind === 'masked'),
        `${weKey} lockedVisual must mask the product to prevent spoilers`
      );
    }
  }
  for (const qId of c2U2QIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Missing question ${qId}`);
    const spec = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(spec, `Missing visual for ${q.id}`);
    const issues = validateChemVisualSpec(spec);
    assert.deepEqual(issues, [], `Issues in ${q.id}: ${issues.map((i) => i.message).join('; ')}`);
  }

  const report = auditRegisteredMechanisms();
  // 6 lessons × 3 beats (18) + 6 worked examples × 2 stages (12) + 57 MCQs = 87 visuals
  assert.equal(report.checkedCount, 87);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Chapter 2 Unit 3 (4 lessons + 4 WE + 25 Nitrogen Derivatives MCQs Q119–Q143 = 45 visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerC2Unit3Mechanisms } = await import('./data/c2Unit3Mechanisms');
  const { QUESTION_BY_ID, getUnitsForChapter } = await import('../data/courseGraph');
  registerC2Unit3Mechanisms();

  const c2Units = getUnitsForChapter('chem-carbonyl');
  const u3 = c2Units.find((u) => u.id === 'c2-unit-3');
  assert.ok(u3, 'Expected c2-unit-3 in chem-carbonyl');

  const c2U3QIds = Array.from(
    new Set(
      u3.nodes
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(c2U3QIds.length, 25);

  for (const key of ['c2-3-1', 'c2-3-2', 'c2-3-3', 'c2-3-4']) {
    const lesson = getLessonBeatVisuals(key);
    assert.ok(lesson && lesson.beats.length === 3, `Missing 3 beat visuals for ${key}`);
    for (const beat of lesson.beats) {
      const issues = validateChemVisualSpec(beat);
      assert.deepEqual(issues, [], `Issues in ${beat.id}: ${issues.map((i) => i.message).join('; ')}`);
    }
  }
  for (const weKey of ['we-c2-3-1', 'we-c2-3-2', 'we-c2-3-3', 'we-c2-3-4']) {
    const we = getVisualWorkedExample(weKey);
    assert.ok(we, `Missing worked example visual ${weKey}`);
    assert.deepEqual(validateChemVisualSpec(we.lockedVisual), []);
    assert.deepEqual(validateChemVisualSpec(we.unlockedVisual), []);
    if (we.lockedVisual.kind === 'transformation') {
      assert.ok(
        we.lockedVisual.items.some((item) => item.kind === 'masked'),
        `${weKey} lockedVisual must mask the product to prevent spoilers`
      );
    }
  }
  for (const qId of c2U3QIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Missing question ${qId}`);
    const spec = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(spec, `Missing visual for ${q.id}`);
    const issues = validateChemVisualSpec(spec);
    assert.deepEqual(issues, [], `Issues in ${q.id}: ${issues.map((i) => i.message).join('; ')}`);
  }

  const report = auditRegisteredMechanisms();
  // 4 lessons × 3 beats (12) + 4 worked examples × 2 stages (8) + 25 MCQs = 45 visuals
  assert.equal(report.checkedCount, 45);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});

test('Chapter 2 Unit 4 Part 1 (3 lessons + 3 WE + 69 Aldol/Haloform MCQs Q144–Q212 = 84 visuals) pass strict audit with zero errors and zero warnings', async () => {
  _clearMechanismRegistriesForTest();
  const { registerC2Unit4Mechanisms } = await import('./data/c2Unit4Mechanisms');
  const { QUESTION_BY_ID, getUnitsForChapter } = await import('../data/courseGraph');
  registerC2Unit4Mechanisms();

  const c2Units = getUnitsForChapter('chem-carbonyl');
  const u4 = c2Units.find((u) => u.id === 'c2-unit-4');
  assert.ok(u4, 'Expected c2-unit-4 in chem-carbonyl');

  const c2U4PlayableQIds = Array.from(
    new Set(
      u4.nodes
        .filter((n) => n.availability === 'available')
        .flatMap((n) => n.steps)
        .filter((s) => s.type === 'question')
        .map((s) => s.questionId)
    )
  );
  assert.equal(c2U4PlayableQIds.length, 69);

  for (const key of ['c2-4-1', 'c2-4-2', 'c2-4-3']) {
    const lesson = getLessonBeatVisuals(key);
    assert.ok(lesson && lesson.beats.length === 3, `Missing 3 beat visuals for ${key}`);
    for (const beat of lesson.beats) {
      const issues = validateChemVisualSpec(beat);
      assert.deepEqual(issues, [], `Issues in ${beat.id}: ${issues.map((i) => i.message).join('; ')}`);
    }
  }
  for (const weKey of ['we-c2-4-1', 'we-c2-4-2', 'we-c2-4-3']) {
    const we = getVisualWorkedExample(weKey);
    assert.ok(we, `Missing worked example visual ${weKey}`);
    assert.deepEqual(validateChemVisualSpec(we.lockedVisual), []);
    assert.deepEqual(validateChemVisualSpec(we.unlockedVisual), []);
    if (we.lockedVisual.kind === 'transformation') {
      assert.ok(
        we.lockedVisual.items.some((item) => item.kind === 'masked'),
        `${weKey} lockedVisual must mask the product to prevent spoilers`
      );
    }
  }
  for (const qId of c2U4PlayableQIds) {
    const q = QUESTION_BY_ID[qId];
    assert.ok(q, `Missing question ${qId}`);
    const spec = getMcqVisual(q.solutionVisualKey) ?? getMcqVisual(q.id);
    assert.ok(spec, `Missing visual for ${q.id}`);
    const issues = validateChemVisualSpec(spec);
    assert.deepEqual(issues, [], `Issues in ${q.id}: ${issues.map((i) => i.message).join('; ')}`);
  }

  const report = auditRegisteredMechanisms();
  // 3 lessons × 3 beats (9) + 3 worked examples × 2 stages (6) + 69 MCQs = 84 visuals
  assert.equal(report.checkedCount, 84);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.warnings, []);

  _clearMechanismRegistriesForTest();
});






