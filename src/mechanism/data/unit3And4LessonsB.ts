/**
 * Wave 2 — Turn 5: Need-Based 5-Archetype SVG Visuals for Lessons 3.4–4.4
 * and Worked Examples we-3-4 through we-4-4 (6 lessons × 3 beats + 6 WE × 2 stages = 30 visuals).
 *
 * Covers:
 *  - Cold DIBAL-H (−78 °C) tetrahedral Al-hemiacetal trapping mechanism
 *  - Polyfunctional 4-hydride interactive selectivity matrices (Lesson 3.5 & WE 3.5)
 *  - Genuine 3-step curved-arrow Wolff–Kishner mechanism (N₂↑ extrusion)
 *  - Interactive Clemmensen vs. Wolff–Kishner vs. Red P/HI matrix (Lesson 4.2)
 *  - Real skeletal C₆H₁₂O chirality-loss isomer gallery (Lesson 4.3)
 *  - Stephen’s (2e⁻) vs. Mendius / Bouveault–Blanc (4e⁻) comparisons
 */

import {
  registerLessonBeatVisuals,
  registerVisualWorkedExamples,
} from '../mechanismRegistry';
import type {
  LessonBeatsVisualSpec,
  WorkedExampleVisualStageSpec,
} from '../mechanismTypes';

/* ============================================================================
   LESSON 3.4 — ALL 5 REAGENTS ON ACYLS & NITRILES
   ============================================================================ */

const LESSON_3_4_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-3-4-beats',
  beats: [
    // Beat 1: Cold DIBAL-H (−78 °C) 2-step mechanism trapping Al-hemiacetal
    {
      kind: 'mechanism',
      id: 'l34-b1-dibal-trap',
      title: 'Why Cold DIBAL-H (−78 °C) Stops Cleanly at the Aldehyde',
      kicker: 'Idea 1 · Frozen Tetrahedral Al-Hemiacetal',
      overallReaction: {
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'OR′', unit: 'reactiveSite' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'DIBAL-H (−78°C)', topUnit: 'reagent', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'H', unit: 'proton' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            subLabel: 'Aldehyde isolated!',
            subLabelUnit: 'reagent',
          },
        ],
      },
      rows: [
        {
          id: 'l34-step1',
          stepNumber: 1,
          title: '1 eq i-Bu₂Al—H Delivers One H⁻ → Stable Al-Hemiacetal at −78 °C',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'i-Bu₂Al', unit: 'reagent', bondAfter: 'single', bondUnit: 'proton', bondAnchor: 'alH' },
                { text: 'H', unit: 'proton', anchor: 'hDib' },
              ],
            },
            { kind: 'plus' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OR′', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: '−78 °C', topUnit: 'reagent' },
            {
              kind: 'tetrahedral',
              top: { text: 'OAlR₂', unit: 'reagent' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OR′', unit: 'reactiveSite' },
              bottom: { text: 'H', unit: 'proton' },
              subLabel: 'Frozen at −78 °C!',
              subLabelUnit: 'reagent',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'alH' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
            { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
          ],
          shortCaption:
            'At −78 °C, the bulky Al-hemiacetal stays frozen and cannot expel —OR′, preventing any 2nd hydride reduction.',
        },
        {
          id: 'l34-step2',
          stepNumber: 2,
          title: 'H₃O⁺ Workup Quenches Al & Collapses Hemiacetal → R—CHO',
          items: [
            {
              kind: 'tetrahedral',
              top: { text: 'OAlR₂', unit: 'reagent' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OR′', unit: 'reactiveSite', bond: 'cleave' },
              bottom: { text: 'H', unit: 'proton' },
            },
            { kind: 'arrow', top: 'H₃O⁺ workup', topUnit: 'proton', bottom: '− R′OH', bottomUnit: 'reactiveSite' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'H', unit: 'proton' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
              subLabel: 'R—CHO (Lactone → Lactol)',
            },
          ],
          shortCaption:
            'Acidic workup destroys leftover DIBAL-H first, then collapses the hemiacetal cleanly into the aldehyde (or lactol from a lactone).',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton', 'electrons'],
    },

    // Beat 2: Compare Famous Opposite Zeroes (MeCOCl vs MeCOOMe)
    {
      kind: 'compare',
      id: 'l34-b2-opposite-zeroes',
      title: 'The Famous Opposite Zeroes: Acid Chloride vs. Ester',
      kicker: 'Idea 2 · B₂H₆ Skips —COCl · NaBH₄ Skips —COOR′',
      branches: [
        {
          id: 'l34-br-cocl',
          title: 'Acid Chloride (Me—COCl)',
          reagentTag: 'NaBH₄ ✅ · B₂H₆ ❌',
          verdict: 'alt',
          verdictLabel: 'B₂H₆ = 0',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Cl', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: 'NaBH₄ → EtOH', topUnit: 'reagent', bottom: 'DIBAL → MeCHO', bottomUnit: 'proton' },
            {
              kind: 'badge',
              title: 'B₂H₆ → NO RXN',
              subtitle: 'MeMgBr → t-BuOH',
              tone: 'crimson',
            },
          ],
          shortNote: 'Strongly electron-poor —COCl reacts with NaBH₄ but ignores B₂H₆.',
        },
        {
          id: 'l34-br-ester',
          title: 'Ester (Me—COOMe)',
          reagentTag: 'LAH ✅ · NaBH₄ ❌',
          verdict: 'favored',
          verdictLabel: 'NaBH₄ = 0',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'OMe', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: 'LAH → EtOH+MeOH', topUnit: 'reagent', bottom: 'DIBAL → MeCHO', bottomUnit: 'proton' },
            {
              kind: 'badge',
              title: 'NaBH₄ → NO RXN',
              subtitle: 'MeMgBr → t-BuOH',
              tone: 'violet',
            },
          ],
          shortNote: 'Resonance-stabilized ester ignores NaBH₄; cold DIBAL-H stops at MeCHO.',
        },
      ],
      shortCaption:
        'Lock in the twin blind spots: electrophilic B₂H₆ ignores —COCl, while mild nucleophilic NaBH₄ ignores esters, nitriles, and anhydrides.',
    },

    // Beat 3: Ranked Nitrile Outcomes Across All 5 Reagents
    {
      kind: 'ladder',
      id: 'l34-b3-nitrile-five',
      title: 'Acetonitrile (Me—C≡N) Across All 5 Reagents',
      kicker: 'Idea 3 · Four Completely Different Products',
      mode: 'ranked',
      directionLabel: 'Chain-growth / Exhaustive → Controlled Aldehyde → Inert',
      rungs: [
        {
          id: 'l34-r-rmgx',
          molecule: {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Me', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          label: '1. MeMgBr, then H₃O⁺',
          metric: 'Ketone (Acetone)',
          strength: 94,
          tone: 'incoming',
          note: 'Stops at anionic imine salt → ketone',
        },
        {
          id: 'l34-r-lah',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'MeCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NH₂', unit: 'reagent' },
            ],
          },
          label: '2. LiAlH₄ or B₂H₆',
          metric: '1° Amine',
          strength: 82,
          tone: 'reagent',
          note: 'Full 4e⁻ reduction across C≡N',
        },
        {
          id: 'l34-r-dibal',
          molecule: {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'H', unit: 'proton' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          label: '3. DIBAL-H (−78 °C), H₂O',
          metric: 'Aldehyde (MeCHO)',
          strength: 66,
          tone: 'proton',
          highlight: true,
          note: 'Single H⁻ transfer stops cleanly at imine → —CHO',
        },
        {
          id: 'l34-r-sbh',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C≡N', unit: 'backbone' },
            ],
          },
          label: '4. NaBH₄ / EtOH',
          metric: 'No Reaction',
          strength: 12,
          tone: 'backbone',
          note: 'Below NaBH₄’s reactivity ceiling',
        },
      ],
      shortCaption:
        'A single nitrile reveals every reagent’s personality: RMgX → ketone, LAH/B₂H₆ → 1° amine, cold DIBAL-H → aldehyde, NaBH₄ → no reaction.',
    },
  ],
};

const WE_3_4_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-3-4',
  lockedVisual: {
    kind: 'transformation',
    id: 'we34-locked',
    title: 'Dual Cold Trapping: Methyl 4-Cyanobenzoate + 2 eq DIBAL-H',
    kicker: 'Why Is −78 °C Mandatory?',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 1, label: 'CO₂Me', unit: 'reactiveSite' },
          { vertex: 4, label: 'CN', unit: 'reagent' },
        ],
      },
      {
        kind: 'arrow',
        top: '(1) 2 eq DIBAL-H (−78°C)',
        topUnit: 'reagent',
        bottom: '(2) H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Aldehyde or Alcohol ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Both ester (—CO₂Me) and nitrile (—CN) face cold DIBAL-H at −78 °C. Decide why low temperature stops reduction at —CHO.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we34-unlocked',
    title: 'Both Ester & Nitrile Trap Cleanly at −78 °C → Terephthalaldehyde',
    kicker: '2-Step Cold Trapping & Hydrolysis',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'NC', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CO₂Me', unit: 'reactiveSite' },
          ],
        },
        { kind: 'arrow', top: '2 eq DIBAL-H (−78°C)', topUnit: 'reagent', bottom: 'H₃O⁺', bottomUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'OHC', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CHO', unit: 'proton' },
          ],
          subLabel: 'Terephthalaldehyde',
        },
      ],
    },
    rows: [
      {
        id: 'we34-step1',
        stepNumber: 1,
        title: 'At −78 °C: One H⁻ Each Forms Frozen Al-Imine & Al-Hemiacetal',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'NC', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CO₂Me', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: '2 i-Bu₂AlH', topUnit: 'reagent', bottom: '−78 °C (frozen)', bottomUnit: 'proton' },
          {
            kind: 'badge',
            title: '[Al-Imine]—Ar—[Al-Hemiacetal]',
            subtitle: 'Cannot collapse at −78 °C',
            tone: 'teal',
          },
        ],
        shortCaption:
          'Keeping the flask at −78 °C prevents both bulky aluminum complexes from collapsing early into over-reducible aldehydes.',
      },
      {
        id: 'we34-step2',
        stepNumber: 2,
        title: 'H₃O⁺ Workup Reveals Both Aldehydes Simultaneously',
        items: [
          {
            kind: 'badge',
            title: 'Frozen Al-Adducts',
            subtitle: 'Quenched by acid',
            tone: 'teal',
          },
          { kind: 'arrow', top: 'H₃O⁺', topUnit: 'proton', bottom: '− MeOH, NH₄⁺', bottomUnit: 'reactiveSite' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 1, label: 'CHO', unit: 'proton' },
              { vertex: 4, label: 'CHO', unit: 'proton' },
            ],
          },
        ],
        shortCaption:
          'Aqueous acid destroys excess aluminum hydride first, then hydrolyzes both trapped sites cleanly into terephthalaldehyde.',
      },
    ],
  },
};

/* ============================================================================
   LESSON 3.5 — CHEMOSELECTIVE HYDRIDE DECISION TREES
   ============================================================================ */

const LESSON_3_5_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-3-5-beats',
  beats: [
    // Beat 1: Reducing —COCl without touching Ketone
    {
      kind: 'transformation',
      id: 'l35-b1-cocl-over-ketone',
      title: 'Reducing —COCl Selectively Over a Ketone',
      kicker: 'Idea 1 · Electrophilicity Order: —COCl >> Ketone',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'ClCO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COMe', unit: 'incoming' },
          ],
          subLabel: '—COCl reacts far faster',
        },
        {
          kind: 'arrow',
          top: '1 eq mild NaBH₄',
          topUnit: 'reagent',
          bottom: 'low temp',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'HOCH₂', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COMe', unit: 'incoming' },
          ],
          subLabel: 'Ketone survives!',
          subLabelUnit: 'incoming',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'incoming'],
      shortCaption:
        'Inductive withdrawal + weak 2p–3p overlap make —COCl far more electrophilic than a ketone, allowing controlled 1 eq reduction.',
    },

    // Beat 2: Competing Polyfunctional Targets (DIBAL-H vs NaBH₄)
    {
      kind: 'compare',
      id: 'l35-b2-polyfunctional-split',
      title: 'Matching Reagent Ceiling to Polyfunctional Substrates',
      kicker: 'Idea 2 · Cross Out Groups Each Reagent Ignores',
      branches: [
        {
          id: 'l35-br-dibal',
          title: 'Aldehyde + Nitrile + DIBAL-H',
          reagentTag: '2 eq, −78 °C → H₂O',
          verdict: 'favored',
          verdictLabel: 'OH + CHO',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'OHC', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CN', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: 'DIBAL-H', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'HOCH₂', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CHO', unit: 'reagent' },
              ],
            },
          ],
          shortNote: 'Existing —CHO → 1° alcohol; nitrile stops one step at —CHO.',
        },
        {
          id: 'l35-br-sbh',
          title: 'Ketone + C=C + —COOH + NaBH₄',
          reagentTag: 'Spares C=C & —COOH',
          verdict: 'alt',
          verdictLabel: 'Ketone Only',
          items: [
            {
              kind: 'badge',
              title: 'C=O + C=C + COOH',
              subtitle: '3 groups present',
              tone: 'neutral',
            },
            { kind: 'arrow', top: 'NaBH₄', topUnit: 'reagent' },
            {
              kind: 'badge',
              title: 'CH(OH) + C=C + COOH',
              subtitle: 'Never pick B₂H₆!',
              tone: 'teal',
            },
          ],
          shortNote: 'B₂H₆ would hydroborate C=C AND reduce —COOH; NaBH₄ spares both.',
        },
      ],
      shortCaption:
        'List every group first: NaBH₄ spares C=C and —COOH; never choose B₂H₆ when an alkene or carboxylic acid must survive.',
    },

    // Beat 3: Interactive 4-Hydride Polyfunctional Decision Matrix
    {
      kind: 'ladder',
      id: 'l35-b3-hydride-decision-matrix',
      title: 'Interactive 4-Hydride Polyfunctional Decision Matrix',
      kicker: 'Idea 3 · Compare NaBH₄ · LiBH₄ · B₂H₆ · LiAlH₄',
      mode: 'matrix',
      reagents: [
        { id: 'nabh4', label: 'NaBH₄', subLabel: 'Mildest', tone: 'reagent' },
        { id: 'libh4', label: 'LiBH₄', subLabel: '+ Esters', tone: 'incoming' },
        { id: 'b2h6', label: 'B₂H₆', subLabel: '—COOH / C=C', tone: 'proton' },
        { id: 'lah', label: 'LiAlH₄', subLabel: 'All polar', tone: 'reactiveSite' },
      ],
      targets: [
        {
          id: 't35-ket',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [{ text: 'R₂C=O', unit: 'reactiveSite' }],
          },
          label: 'Ketone',
          outcomes: {
            nabh4: { status: 'reacts', productLabel: '2° Alcohol' },
            libh4: { status: 'reacts', productLabel: '2° Alcohol' },
            b2h6: { status: 'reacts', productLabel: '2° Alcohol' },
            lah: { status: 'reacts', productLabel: '2° Alcohol' },
          },
        },
        {
          id: 't35-est',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [{ text: 'RCO₂Me', unit: 'incoming' }],
          },
          label: 'Ester',
          outcomes: {
            nabh4: { status: 'inert', productLabel: 'Spared ❌' },
            libh4: { status: 'reacts', productLabel: '1° Alcohol ✅' },
            b2h6: { status: 'inert', productLabel: 'Spared (slow)' },
            lah: { status: 'reacts', productLabel: '1° Alcohol ✅' },
          },
        },
        {
          id: 't35-acid',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [{ text: 'RCOOH', unit: 'proton' }],
          },
          label: 'Carboxylic Acid',
          outcomes: {
            nabh4: { status: 'inert', productLabel: 'Spared ❌' },
            libh4: { status: 'inert', productLabel: 'Spared ❌' },
            b2h6: { status: 'reacts', productLabel: '1° OH (FASTEST!)' },
            lah: { status: 'reacts', productLabel: '1° Alcohol ✅' },
          },
        },
        {
          id: 't35-alkene',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [{ text: 'RCH=CH₂', unit: 'backbone' }],
          },
          label: 'Isolated Alkene',
          outcomes: {
            nabh4: { status: 'inert', productLabel: 'Spared ❌' },
            libh4: { status: 'inert', productLabel: 'Spared ❌' },
            b2h6: { status: 'reacts', productLabel: 'Hydroborates! ⚠️' },
            lah: { status: 'inert', productLabel: 'Spared (except cinnamyl)' },
          },
        },
      ],
      shortCaption:
        'Tap across the 4 hydrides to see the exact unique reagent for every polyfunctional combination.',
    },
  ],
};

const WE_3_5_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-3-5',
  lockedVisual: {
    kind: 'transformation',
    id: 'we35-locked',
    title: '3-Group Target: HOOC—CH₂—CO—CH₂—COOMe',
    kicker: 'Reduce Ketone + Ester While Sparing —COOH',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HOOC', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₂COCH₂', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CO₂Me', unit: 'incoming' },
        ],
        subLabel: 'Acid + Ketone + Ester',
      },
      {
        kind: 'arrow',
        top: 'Pick the Reagent',
        topUnit: 'reagent',
      },
      {
        kind: 'masked',
        label: 'NaBH₄ / LiBH₄ / B₂H₆ ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Scan all three groups (—COOH, Ketone, Ester) and identify which hydride reduces Ketone + Ester while sparing —COOH.',
  },
  unlockedVisual: {
    kind: 'ladder',
    id: 'we35-unlocked',
    title: '4-Hydride Breakdown on HOOC—CH₂—CO—CH₂—COOMe',
    kicker: 'LiBH₄ Hits Ketone + Ester Only',
    mode: 'matrix',
    reagents: [
      { id: 'libh4', label: 'LiBH₄ ✅', subLabel: 'Winner!', tone: 'incoming' },
      { id: 'nabh4', label: 'NaBH₄', subLabel: 'Ketone only', tone: 'reagent' },
      { id: 'b2h6', label: 'B₂H₆', subLabel: 'Acid + Ket', tone: 'proton' },
      { id: 'lah', label: 'LiAlH₄', subLabel: 'All 3!', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 'we35-ket',
        molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: '—CO—', unit: 'reactiveSite' }] },
        label: 'C3 Ketone',
        outcomes: {
          libh4: { status: 'reacts', productLabel: '→ —CH(OH)—' },
          nabh4: { status: 'reacts', productLabel: '→ —CH(OH)—' },
          b2h6: { status: 'reacts', productLabel: '→ —CH(OH)—' },
          lah: { status: 'reacts', productLabel: '→ —CH(OH)—' },
        },
      },
      {
        id: 'we35-est',
        molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: '—CO₂Me', unit: 'incoming' }] },
        label: 'C5 Methyl Ester',
        outcomes: {
          libh4: { status: 'reacts', productLabel: '→ —CH₂OH ✅' },
          nabh4: { status: 'inert', productLabel: 'Untouched' },
          b2h6: { status: 'inert', productLabel: 'Spared (slow)' },
          lah: { status: 'reacts', productLabel: '→ —CH₂OH' },
        },
      },
      {
        id: 'we35-acid',
        molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: '—COOH', unit: 'proton' }] },
        label: 'C1 Carboxylic Acid',
        outcomes: {
          libh4: { status: 'inert', productLabel: 'Spared cleanly! ✅' },
          nabh4: { status: 'inert', productLabel: 'Untouched' },
          b2h6: { status: 'reacts', productLabel: '→ —CH₂OH (first!)' },
          lah: { status: 'reacts', productLabel: '→ —CH₂OH' },
        },
      },
    ],
    shortCaption:
      'LiBH₄ sits cleanly between NaBH₄ and LiAlH₄: it reduces BOTH the ketone and the ester while leaving —COOH untouched.',
  },
};

/* ============================================================================
   LESSON 4.1 — COMPLETE CARBONYL DEOXYGENATION (C.R., W.K.R., RED P/HI)
   ============================================================================ */

const LESSON_4_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-4-1-beats',
  beats: [
    // Beat 1: Ranked 3 Deoxygenation Heavyweights Ladder
    {
      kind: 'ladder',
      id: 'l41-b1-deox-ladder',
      title: 'Three Heavyweights That Erase C=O Completely to —CH₂—',
      kicker: 'Idea 1 · Same Carbonyl Outcome, Three Different Media',
      mode: 'ranked',
      directionLabel: 'Universal bulldozer → Selective acidic / basic media',
      rungs: [
        {
          id: 'l41-r-redp',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'Red P / HI', unit: 'reactiveSite' },
            ],
          },
          label: 'Red P / HI, Δ (Universal)',
          metric: 'Strips ALL O',
          strength: 100,
          tone: 'reactiveSite',
          highlight: true,
          note: 'C=O, —OH, AND —COOH → alkane!',
        },
        {
          id: 'l41-r-clem',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'Zn–Hg / HCl', unit: 'proton' },
            ],
          },
          label: 'Clemmensen (Strong Acid)',
          metric: 'C=O → CH₂ only',
          strength: 65,
          tone: 'proton',
          note: 'Spares —COOH, —Br, esters',
        },
        {
          id: 'l41-r-wkr',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'N₂H₄ / KOH', unit: 'reagent' },
            ],
          },
          label: 'Wolff–Kishner (Hot Base)',
          metric: 'C=O → CH₂ only',
          strength: 65,
          tone: 'reagent',
          note: 'Spares —OH, acetals, —COOH (as COO⁻)',
        },
      ],
      shortCaption:
        'Clemmensen (acid) and Wolff–Kishner (base) reduce aldehydes/ketones while sparing —COOH; Red P/HI strips EVERY oxygen group to an alkane.',
    },

    // Beat 2: Genuine 3-Step Curved-Arrow Wolff–Kishner Mechanism!
    {
      kind: 'mechanism',
      id: 'l41-b2-wkr-mechanism',
      title: 'Wolff–Kishner Mechanism: Irreversible N₂↑ Gas Extrusion',
      kicker: 'Idea 2 · Base-Driven Hydrazone Deoxygenation',
      overallReaction: {
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'R', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'N₂H₄ / KOH, Δ', topUnit: 'reagent', bottom: 'glycol', bottomUnit: 'proton' },
          {
            kind: 'linear',
            segments: [{ text: 'R—CH₂—R', unit: 'backbone' }],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'N₂', unit: 'reagent', gasUp: true },
        ],
      },
      rows: [
        {
          id: 'l41-wkr-s1',
          stepNumber: 1,
          title: 'OH⁻ Deprotonates Hydrazone & Protonates Carbon',
          items: [
            {
              kind: 'vCenter',
              leftR: 'R',
              rightR: 'R',
              topAtom: 'N',
              topUnit: 'reagent',
              topBond: 'double',
              extAtom: 'NH₂',
              extUnit: 'reagent',
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'HO', unit: 'incoming', charge: '-', lonePair: 'left', anchor: 'oh1' },
            { kind: 'arrow', top: 'H⁺ shift', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'R₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'N=NH', unit: 'reagent' },
              ],
              subLabel: 'Alkyl diimide',
            },
          ],
          curvedArrows: [
            {
              from: { item: 2, anchor: 'oh1', dx: -4, dy: -12 },
              to: { item: 0, anchor: 'extAtom', dx: 4, dy: -14 },
              bend: 'up',
            },
          ],
          shortCaption:
            'After C=O condenses with hydrazine, hot OH⁻ pulls an N—H proton and tautomerizes C=N into an alkyl diimide (R₂CH—N=NH).',
        },
        {
          id: 'l41-wkr-s2',
          stepNumber: 2,
          title: '2nd OH⁻ Triggers Irreversible N≡N Gas Extrusion → Carbanion',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R₂CH', unit: 'backbone', anchor: 'cCar', bondAfter: 'cleave', bondUnit: 'reagent', bondAnchor: 'cnSig' },
                { text: 'N=N', unit: 'reagent', anchor: 'n2Mid', bondAfter: 'single', bondUnit: 'proton', bondAnchor: 'nh2' },
                { text: 'H', unit: 'proton', anchor: 'hLast' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'HO', unit: 'incoming', charge: '-', anchor: 'oh2' },
            { kind: 'arrow', top: '− N₂↑', topUnit: 'reagent' },
            { kind: 'reagent', text: 'R₂CH', unit: 'backbone', charge: '-' },
            { kind: 'plus' },
            { kind: 'reagent', text: 'N₂', unit: 'reagent', gasUp: true },
          ],
          curvedArrows: [
            {
              from: { item: 2, anchor: 'oh2', dy: -10 },
              to: { item: 0, anchor: 'hLast', dy: -11 },
              bend: 'up',
            },
            {
              from: { item: 0, anchor: 'cnSig', dy: 7 },
              to: { item: 0, anchor: 'cCar', dy: 12 },
              bend: 'down',
            },
          ],
          shortCaption:
            'Deprotonating the terminal N—H collapses the diazene, kicking out ultra-stable N≡N gas and leaving a carbanion R₂CH⁻.',
        },
        {
          id: 'l41-wkr-s3',
          stepNumber: 3,
          title: 'Carbanion Grabs H⁺ from Solvent → Complete —CH₂— Alkane',
          items: [
            { kind: 'reagent', text: 'R₂CH', unit: 'backbone', charge: '-', lonePair: 'right', anchor: 'carb' },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'H', unit: 'proton', anchor: 'hW', bondAfter: 'single', bondUnit: 'reactiveSite', bondAnchor: 'ohW' },
                { text: 'OH', unit: 'reactiveSite', anchor: 'oW' },
              ],
            },
            { kind: 'arrow', top: 'fast H⁺', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
                { text: 'H', unit: 'proton' },
              ],
              subLabel: 'Alkane (C=O → CH₂)',
              subLabelUnit: 'reagent',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'carb' }, to: { item: 2, anchor: 'hW' }, bend: 'up' },
            { from: { item: 2, anchor: 'ohW' }, to: { item: 2, anchor: 'oW' }, bend: 'down' },
          ],
          shortCaption:
            'Immediate protonation of the basic carbanion completes deoxygenation; N₂↑ gas evolution makes the reaction irreversible.',
        },
      ],
      traceLegend: ['backbone', 'reagent', 'incoming', 'proton', 'electrons'],
    },

    // Beat 3: Stereochemistry Alert — (3R)-3-Methylcyclohexanone loses chirality!
    {
      kind: 'transformation',
      id: 'l41-b3-chirality-loss',
      title: 'Erasing C=O Can Create a Mirror Plane & Destroy Optical Activity',
      kicker: 'Idea 3 · Re-Check Ring Symmetry After C=O → CH₂',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
            { vertex: 2, label: 'Me', unit: 'proton', bond: 'wedge' },
          ],
          subLabel: 'Optically ACTIVE (*)',
          subLabelUnit: 'proton',
        },
        {
          kind: 'arrow',
          top: 'C.R. / W.K.R.',
          topUnit: 'reagent',
          bottom: 'C=O → CH₂',
          bottomUnit: 'backbone',
        },
        {
          kind: 'ring',
          size: 6,
          substituents: [{ vertex: 2, label: 'Me', unit: 'backbone', bond: 'wedge' }],
          subLabel: 'ACHIRAL (mirror plane!)',
          subLabelUnit: 'reactiveSite',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'proton'],
      shortCaption:
        'Once C=O becomes CH₂ in (3R)-3-methylcyclohexanone, both paths around the ring become identical — optical activity vanishes!',
    },
  ],
};

const WE_4_1_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-4-1',
  lockedVisual: {
    kind: 'transformation',
    id: 'we41-locked',
    title: 'Exhaustive Deoxygenation: Lactic Acid + Red P / HI, Δ',
    kicker: 'Does the 3-Carbon Skeleton Stay Intact?',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COOH', unit: 'reactiveSite' },
        ],
        subLabel: '3 continuous carbons',
      },
      {
        kind: 'arrow',
        top: 'Red P / HI (excess)',
        topUnit: 'reactiveSite',
        topHeat: true,
      },
      {
        kind: 'masked',
        label: '2C or 3C Alkane ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Decide whether vigorous Red P / HI decarboxylates —COOH or strips EVERY oxygen cleanly while preserving all 3 carbons.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we41-unlocked',
    title: 'All Oxygens Stripped → Clean 3-Carbon Propane',
    kicker: 'Skeleton Preserved (Zero Decarboxylation)',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COOH', unit: 'reactiveSite' },
        ],
        subLabel: '3C (—OH & —COOH)',
      },
      {
        kind: 'arrow',
        top: 'Red P / HI, 150°C',
        topUnit: 'reagent',
        bottom: 'all O → H',
        bottomUnit: 'proton',
      },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₂', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₃', unit: 'proton' },
        ],
        subLabel: 'Propane (3C intact!)',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton'],
    shortCaption:
      'Red P / HI converts —CH(OH)— → —CH₂— and —COOH → —CH₃ without breaking C—C bonds (only esters/ethers split at C—O).',
  },
};

/* ============================================================================
   LESSON 4.2 — ACID-SENSITIVE VS. BASE-SENSITIVE SPECTATOR TRAPS
   ============================================================================ */

const LESSON_4_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-4-2-beats',
  beats: [
    // Beat 1: Mirror Rule Comparator (Acid-Sensitive → WKR vs Base-Sensitive → Clemmensen)
    {
      kind: 'compare',
      id: 'l42-b1-mirror-rule',
      title: 'Match Deoxygenation Medium to Spectator Groups',
      kicker: 'Idea 1 · Protect Sensitive Bystanders',
      branches: [
        {
          id: 'l42-br-wkr',
          title: 'Acid-Sensitive → Use Wolff–Kishner',
          reagentTag: 'Basic medium spares',
          verdict: 'favored',
          verdictLabel: 'Use W.K.R.',
          items: [
            {
              kind: 'badge',
              title: '—OH · Acetal',
              subtitle: 'HCl destroys these',
              tone: 'teal',
            },
            { kind: 'plus' },
            {
              kind: 'badge',
              title: 'C=C · Ar—NO₂',
              subtitle: 'Zn/HCl reduces NO₂!',
              tone: 'teal',
            },
          ],
          shortNote: 'Basic N₂H₄ / KOH spares —OH, cyclic acetals, alkenes, and —NO₂.',
        },
        {
          id: 'l42-br-clem',
          title: 'Base-Sensitive → Use Clemmensen',
          reagentTag: 'Acidic medium spares',
          verdict: 'alt',
          verdictLabel: 'Use C.R.',
          items: [
            {
              kind: 'badge',
              title: '—Br / —Cl',
              subtitle: 'Hot KOH → E2!',
              tone: 'crimson',
            },
            { kind: 'plus' },
            {
              kind: 'badge',
              title: '—⁺NMe₃ · Ester',
              subtitle: 'Hofmann / hydrolysis',
              tone: 'crimson',
            },
          ],
          shortNote: 'Acidic Zn–Hg / HCl spares alkyl halides and quaternary salts.',
        },
      ],
      shortCaption:
        'Mirror rule: preserve —OH / acetal / —NO₂ with basic Wolff–Kishner; preserve —Br / —Cl / —⁺NMe₃ with acidic Clemmensen.',
    },

    // Beat 2: Sugars Under Red P/HI vs Ac₂O/Pyridine
    {
      kind: 'compare',
      id: 'l42-b2-sugar-tests',
      title: 'D-Glucose / D-Fructose: Red P / HI vs. Ac₂O / Pyridine',
      kicker: 'Idea 2 · Classic Structure-Proof Reactions',
      branches: [
        {
          id: 'l42-br-hexane',
          title: 'Hot Red P / HI',
          reagentTag: 'Strips all 6 oxygens',
          verdict: 'favored',
          verdictLabel: 'n-Hexane',
          items: [
            { kind: 'reagent', text: 'C₆H₁₂O₆', unit: 'reactiveSite' },
            { kind: 'arrow', top: 'Red P / HI', topUnit: 'reactiveSite', topHeat: true },
            {
              kind: 'linear',
              segments: [{ text: 'CH₃(CH₂)₄CH₃', unit: 'backbone' }],
              subLabel: 'Proves 6C straight chain',
            },
          ],
          shortNote: 'Both D-glucose and D-fructose reduce to n-hexane.',
        },
        {
          id: 'l42-br-penta',
          title: 'Excess Ac₂O / Pyridine',
          reagentTag: 'Acetylates 5 —OH',
          verdict: 'alt',
          verdictLabel: 'Penta-acetate',
          items: [
            { kind: 'reagent', text: 'Glucose', unit: 'backbone' },
            { kind: 'arrow', top: '5 Ac₂O / Py', topUnit: 'reagent' },
            {
              kind: 'badge',
              title: 'Penta-O-acetate',
              subtitle: 'Proves 5 free —OH',
              tone: 'teal',
            },
          ],
          shortNote: 'No oxygen removed; confirms five distinct —OH groups.',
        },
      ],
      shortCaption:
        'Boiling glucose or fructose with Red P/HI proves the straight 6-carbon skeleton (n-hexane), whereas Ac₂O proves 5 —OH groups.',
    },

    // Beat 3: Interactive 3-Medium Deoxygenation Compatibility Matrix
    {
      kind: 'ladder',
      id: 'l42-b3-deox-matrix',
      title: 'Interactive Deoxygenation Compatibility Matrix',
      kicker: 'Idea 3 · Check Spectator Survival Across All 3 Media',
      mode: 'matrix',
      reagents: [
        { id: 'clem', label: 'Clemmensen', subLabel: 'Zn–Hg / HCl', tone: 'proton' },
        { id: 'wkr', label: 'Wolff–Kishner', subLabel: 'N₂H₄ / KOH', tone: 'reagent' },
        { id: 'redp', label: 'Red P / HI', subLabel: 'Hot Δ', tone: 'reactiveSite' },
      ],
      targets: [
        {
          id: 'm42-ket',
          molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: 'R₂C=O', unit: 'reactiveSite' }] },
          label: 'Aldehyde / Ketone',
          outcomes: {
            clem: { status: 'reacts', productLabel: '→ —CH₂— ✅' },
            wkr: { status: 'reacts', productLabel: '→ —CH₂— ✅' },
            redp: { status: 'reacts', productLabel: '→ —CH₂— ✅' },
          },
        },
        {
          id: 'm42-oh',
          molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: 'R—OH', unit: 'reactiveSite' }] },
          label: 'Alcohol (—OH)',
          outcomes: {
            clem: { status: 'partial', productLabel: 'Destroyed! (—Cl / C=C)' },
            wkr: { status: 'inert', productLabel: 'Survives intact ✅' },
            redp: { status: 'reacts', productLabel: 'Stripped to R—H' },
          },
        },
        {
          id: 'm42-br',
          molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: 'R—Br', unit: 'incoming' }] },
          label: 'Alkyl Halide',
          outcomes: {
            clem: { status: 'inert', productLabel: 'Survives intact ✅' },
            wkr: { status: 'partial', productLabel: 'Destroyed! (E2 alkene)' },
            redp: { status: 'reacts', productLabel: 'Reduced to R—H' },
          },
        },
        {
          id: 'm42-cooh',
          molecule: { kind: 'linear', fontSize: 15.5, segments: [{ text: 'R—COOH', unit: 'proton' }] },
          label: 'Carboxylic Acid',
          outcomes: {
            clem: { status: 'inert', productLabel: 'Survives intact ✅' },
            wkr: { status: 'inert', productLabel: 'Survives (as COO⁻) ✅' },
            redp: { status: 'reacts', productLabel: 'Stripped to R—CH₃!' },
          },
        },
      ],
      shortCaption:
        'Tap each deoxygenation medium to verify which spectator groups survive intact and which undergo side reactions.',
    },
  ],
};

const WE_4_2_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-4-2',
  lockedVisual: {
    kind: 'transformation',
    id: 'we42-locked',
    title: 'Preserving —OH During Deoxygenation: 4-Hydroxybutan-2-one',
    kicker: 'Acidic Clemmensen vs. Basic Wolff–Kishner',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COMe', unit: 'incoming' },
        ],
        subLabel: 'Acid-sensitive —OH',
      },
      {
        kind: 'arrow',
        top: 'C.R.  vs.  W.K.R.',
        topUnit: 'reagent',
      },
      {
        kind: 'masked',
        label: 'Which Spares —OH ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Decide why conc. HCl ruins the —OH spectator group while basic Wolff–Kishner delivers clean butan-1-ol.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we42-unlocked',
    title: 'Wolff–Kishner Preserves —OH; Clemmensen Destroys It',
    kicker: 'Medium-Selection Verdict',
    branches: [
      {
        id: 'we42-br-fail',
        title: 'Clemmensen (Zn–Hg / HCl)',
        reagentTag: 'HCl attacks —OH',
        verdict: 'blocked',
        verdictLabel: 'Fails',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HO(CH₂)₂', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COMe', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'Zn–Hg / HCl', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'Cl', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₃Me', unit: 'backbone' },
            ],
            subLabel: '—OH → —Cl / C=C!',
            subLabelUnit: 'reactiveSite',
          },
        ],
        shortNote: 'Conc. HCl protonates —OH to —OH₂⁺, causing Cl⁻ substitution or E1.',
      },
      {
        id: 'we42-br-win',
        title: 'Wolff–Kishner (N₂H₄ / KOH)',
        reagentTag: 'Base spares —OH',
        verdict: 'favored',
        verdictLabel: 'Butan-1-ol',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HO(CH₂)₂', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COMe', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'N₂H₄ / KOH, Δ', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'HO', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₃Me', unit: 'backbone' },
            ],
            subLabel: 'Clean Butan-1-ol!',
            subLabelUnit: 'reagent',
          },
        ],
        shortNote: '—OH is a terrible leaving group in base, so it survives untouched.',
      },
    ],
    shortCaption:
      'Always pick basic Wolff–Kishner when preserving —OH, acetals, or alkenes; switch to acidic Clemmensen when preserving —Br or esters.',
  },
};

/* ============================================================================
   LESSON 4.3 — DUAL-REACTION TRAPS & CHIRALITY-LOSS COUNTING
   ============================================================================ */

const LESSON_4_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-4-3-beats',
  beats: [
    // Beat 1: Simultaneous Dual Reactions Compare
    {
      kind: 'compare',
      id: 'l43-b1-dual-traps',
      title: 'When the Exam Intentionally Uses the "Wrong" Medium',
      kicker: 'Idea 1 · Track C=O AND Spectator Group Simultaneously',
      branches: [
        {
          id: 'l43-br-acid',
          title: '4-OH-Cyclohexanone + Zn–Hg/HCl',
          reagentTag: 'C=O → CH₂ + HCl on OH',
          verdict: 'blocked',
          verdictLabel: 'Dual Acid Rxn',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
                { vertex: 2, label: 'OH', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'Zn–Hg / HCl, Δ', topUnit: 'reactiveSite' },
            {
              kind: 'ring',
              size: 6,
              doubleEdges: [1],
              subLabel: 'Alkene / Cl-ring',
            },
          ],
          shortNote: 'Hot conc. HCl dehydrates or chlorinates —OH alongside C=O removal.',
        },
        {
          id: 'l43-br-base',
          title: 'Formyl-COCl + N₂H₄ / NaOH, Δ',
          reagentTag: '—CHO → Me + hydrolysis',
          verdict: 'alt',
          verdictLabel: 'Dual Base Rxn',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'OHC', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COCl', unit: 'reactiveSite' },
              ],
            },
            { kind: 'arrow', top: 'W.K.R. Δ', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COO⁻', unit: 'reactiveSite' },
              ],
            },
          ],
          shortNote: 'Hot NaOH hydrolyzes —COCl to —COO⁻ while WKR turns —CHO into Me.',
        },
      ],
      shortCaption:
        'Never ignore the reaction medium: hot conc. HCl attacks —OH/acetals, while hot KOH/NaOH hydrolyzes —COCl/esters and eliminates —Br.',
    },

    // Beat 2: Vigorous Reflux Hydrolyzes Amides Alongside C=O → CH₂
    {
      kind: 'transformation',
      id: 'l43-b2-keto-amide',
      title: 'Prolonged Hot Acid or Base Also Hydrolyzes Amides (—CONH₂ → —COOH)',
      kicker: 'Idea 2 · Dual Deoxygenation + Amide Hydrolysis',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CONH₂', unit: 'reagent' },
          ],
          subLabel: 'γ-Keto amide',
        },
        {
          kind: 'arrow',
          top: 'C.R. or W.K.R. (Δ)',
          topUnit: 'reactiveSite',
          bottom: 'then H₃O⁺',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₃', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COOH', unit: 'reactiveSite' },
          ],
          subLabel: 'Pentanoic acid',
          subLabelUnit: 'reactiveSite',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
      shortCaption:
        'Under vigorous hot Clemmensen or Wolff–Kishner reflux, —CONH₂ hydrolyzes to —COOH right alongside C=O → —CH₂—.',
    },

    // Beat 3: Real Skeletal C₆H₁₂O (M = 100) Chirality-Loss Gallery!
    {
      kind: 'gallery',
      id: 'l43-b3-c6h12o-chirality-gallery',
      title: 'C₆H₁₂O (M = 100) Carbonyls That Lose Optical Activity After C=O → CH₂',
      kicker: 'Idea 3 · Formula → Chiral (*) → Achiral Alkane',
      groups: [
        {
          id: 'l43-g-c6',
          heading: '4 different groups BEFORE → 2 identical groups AFTER Clemmensen',
          subtotalLabel: '2 structures = 4 enantiomers (d, l)',
          cards: [
            {
              id: 'l43-c-ald',
              molecule: {
                kind: 'tetrahedral',
                chiralStar: true,
                top: { text: 'CHO', unit: 'reactiveSite' },
                left: { text: 'Me', unit: 'incoming' },
                right: { text: 'Pr', unit: 'backbone' },
                bottom: { text: 'H', unit: 'proton' },
              },
              name: '2-Methylpentanal',
              chiralStars: 1,
              countBadge: '2 enantiomers (d, l)',
              highlight: true,
              note: '—CHO → —Me creates 2 identical Me!',
            },
            {
              id: 'l43-c-ket',
              molecule: {
                kind: 'tetrahedral',
                chiralStar: true,
                top: { text: 'COMe', unit: 'reactiveSite' },
                left: { text: 'Et', unit: 'incoming' },
                right: { text: 'Me', unit: 'backbone' },
                bottom: { text: 'H', unit: 'proton' },
              },
              name: '3-Methylpentan-2-one',
              chiralStars: 1,
              countBadge: '2 enantiomers (d, l)',
              highlight: true,
              note: '—COMe → —Et creates 2 identical Et!',
            },
          ],
        },
      ],
      totalSummary: {
        label: 'Optically Active C₆H₁₂O → Achiral C₆H₁₄',
        formula: '2 (d,l) + 2 (d,l) =',
        value: '4 stereoisomers',
      },
      shortCaption:
        'Check which chiral C₆H₁₂O carbonyl turns one group into an exact twin of another when C=O becomes CH₂ — and count d & l separately!',
    },
  ],
};

const WE_4_3_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-4-3',
  lockedVisual: {
    kind: 'transformation',
    id: 'we43-locked',
    title: 'Base-Sensitive Trap: 3-Bromocyclohexan-1-one + Wolff–Kishner',
    kicker: 'What Does Hot KOH Do to —Br?',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 2, label: 'Br', unit: 'incoming' },
        ],
        subLabel: 'Secondary —Br present',
      },
      {
        kind: 'arrow',
        top: 'N₂H₄ / KOH, Δ',
        topUnit: 'reagent',
        bottom: 'ethylene glycol',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Alkane or Alkene ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Hot KOH in ethylene glycol is strong E2 base — predict what happens to BOTH the ketone C=O and the secondary —Br.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we43-unlocked',
    title: 'Wolff–Kishner Deoxygenation + E2 Elimination → Cyclohexene!',
    kicker: '2 Simultaneous Base-Mediated Transformations',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
            { vertex: 2, label: 'Br', unit: 'incoming' },
          ],
        },
        { kind: 'arrow', top: 'N₂H₄ / KOH, Δ', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [1],
          subLabel: 'Cyclohexene',
          subLabelUnit: 'reagent',
        },
      ],
    },
    rows: [
      {
        id: 'we43-step1',
        stepNumber: 1,
        title: 'Wolff–Kishner Erases C=O → —CH₂— (− N₂↑)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'Br', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'N₂H₄ / KOH', topUnit: 'reagent', bottom: '− N₂↑', bottomUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 2, label: 'Br', unit: 'incoming' }],
            subLabel: 'Br still exposed to KOH',
          },
        ],
        shortCaption:
          'Hydrazone formation and N₂ extrusion remove C=O cleanly, leaving a secondary alkyl bromide in hot concentrated KOH.',
      },
      {
        id: 'we43-step2',
        stepNumber: 2,
        title: 'Hot KOH Drives E2 Dehydrohalogenation (− HBr) → Cyclohexene',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 2, label: 'Br', unit: 'incoming', bond: 'cleave' }],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'HO', unit: 'reagent', charge: '-', anchor: 'oh' },
          { kind: 'arrow', top: 'E2 (Δ)', topUnit: 'reagent', bottom: '− KBr, H₂O', bottomUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            subLabel: 'Cyclohexene!',
            subLabelUnit: 'reagent',
          },
        ],
        shortCaption:
          'To keep —Br untouched and isolate bromocyclohexane instead, switch to acidic Clemmensen or neutral Mozingo reduction!',
      },
    ],
  },
};

/* ============================================================================
   LESSON 4.4 — BOUVEAULT–BLANC, MENDIUS, STEPHEN'S & MULTI-STEP SYNTHESIS
   ============================================================================ */

const LESSON_4_4_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-4-4-beats',
  beats: [
    // Beat 1: Compare SnCl₂/HCl (2e⁻ Stephen's → Aldehyde) vs Na/EtOH (4e⁻ Mendius / Bouveault–Blanc)
    {
      kind: 'compare',
      id: 'l44-b1-metal-electrons',
      title: 'Electron-Count Control: Stephen’s (2e⁻) vs. Na / EtOH (4e⁻)',
      kicker: 'Idea 1 · Dissolving-Metal Reductions',
      branches: [
        {
          id: 'l44-br-stephen',
          title: 'Stephen’s (SnCl₂ / HCl, H₂O)',
          reagentTag: 'Sn²⁺ → Sn⁴⁺ (2e⁻)',
          verdict: 'favored',
          verdictLabel: 'Aldehyde',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C≡N', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: 'SnCl₂ / HCl', topUnit: 'reagent', bottom: 'then H₂O', bottomUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CHO', unit: 'reactiveSite' },
              ],
              subLabel: 'Via imine·HCl salt',
            },
          ],
          shortNote: '2 electrons stop cleanly at aldimine salt → hydrolyzes to R—CHO.',
        },
        {
          id: 'l44-br-mendius',
          title: 'Na / EtOH (Mendius & B–B)',
          reagentTag: '4e⁻ + 4H⁺ transfer',
          verdict: 'alt',
          verdictLabel: 'Amine / 2 OH',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C≡N', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: 'Na / EtOH', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'RCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'NH₂', unit: 'reagent' },
              ],
              subLabel: 'Ester → RCH₂OH + R′OH',
            },
          ],
          shortNote: 'Mendius drives —CN → 1° amine; Bouveault–Blanc splits esters → 2 alcohols.',
        },
      ],
      shortCaption:
        'SnCl₂/HCl delivers 2e⁻ to stop nitriles at aldehydes (Stephen); Na/EtOH delivers 4e⁻ for 1° amines (Mendius) or 2 alcohols from esters (Bouveault–Blanc).',
    },

    // Beat 2: Aromatic Sandmeyer → Stephen Multi-Step Chain
    {
      kind: 'transformation',
      id: 'l44-b2-sandmeyer-stephen',
      title: 'Classic Aromatic Chain: Ar—NO₂ → Ar—CN → Ar—CHO',
      kicker: 'Idea 2 · Trace One Intermediate at a Time',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
            { text: 'NO₂', unit: 'reactiveSite' },
          ],
          subLabel: 'Start',
        },
        {
          kind: 'arrow',
          top: 'Sn/HCl → HONO',
          topUnit: 'reagent',
          bottom: 'CuCN',
          bottomUnit: 'incoming',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'C≡N', unit: 'reagent' },
          ],
          subLabel: 'Sandmeyer',
        },
        {
          kind: 'arrow',
          top: 'SnCl₂ / HCl',
          topUnit: 'proton',
          bottom: 'H₂O',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Ar', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
            { text: 'CHO', unit: 'reactiveSite' },
          ],
          subLabel: 'Stephen (+C.R. → ArMe)',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
      shortCaption:
        'Write down every intermediate along aromatic chains: nitro → aniline → diazonium → nitrile → aldehyde (and Clemmensen → Ar—Me).',
    },

    // Beat 3: Carbide Route vs Haworth Fused-Ring Synthesis
    {
      kind: 'compare',
      id: 'l44-b3-haworth-carbide',
      title: 'Two Iconic Multi-Step Benchmarks: Carbide & Haworth',
      kicker: 'Idea 3 · Linking Clemmensen & Wolff–Kishner in Synthesis',
      branches: [
        {
          id: 'l44-br-carbide',
          title: 'Mg₂C₃ → Propyne → Mesitylene',
          reagentTag: 'Red-hot Fe trimer',
          verdict: 'alt',
          verdictLabel: '1,3,5-Me₃Ar',
          items: [
            { kind: 'reagent', text: 'Mg₂C₃', unit: 'reagent' },
            { kind: 'arrow', top: 'H₂O → Fe Δ', topUnit: 'proton' },
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'Me', unit: 'incoming' },
                { vertex: 2, label: 'Me', unit: 'incoming' },
                { vertex: 4, label: 'Me', unit: 'incoming' },
              ],
            },
          ],
          shortNote: 'Propyne trimerizes symmetrically to 1,3,5-trimethylbenzene.',
        },
        {
          id: 'l44-br-haworth',
          title: 'Haworth Synthesis → Tetralin',
          reagentTag: 'C.R. → H₂SO₄ → W.K.R.',
          verdict: 'favored',
          verdictLabel: 'Fused Ring',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [{ vertex: 1, label: 'CO(CH₂)₂COOH', unit: 'reactiveSite' }],
            },
            { kind: 'arrow', top: 'C.R. → H⁺ → W.K.R.', topUnit: 'reagent' },
            {
              kind: 'badge',
              title: 'α-Tetralone → Tetralin',
              subtitle: 'Fused 6+6 hydrocarbon',
              tone: 'teal',
            },
          ],
          shortNote: 'Clemmensen reduces BEFORE cyclization; WKR reduces α-tetralone AFTER.',
        },
      ],
      shortCaption:
        'Haworth synthesis pairs Clemmensen (sparing —COOH for Friedel–Crafts ring closure) with Wolff–Kishner on the resulting α-tetralone.',
    },
  ],
};

const WE_4_4_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-4-4',
  lockedVisual: {
    kind: 'transformation',
    id: 'we44-locked',
    title: 'Nitrile Reduction Split: Benzonitrile + SnCl₂/HCl vs. Na/EtOH',
    kicker: '2-Electron vs. 4-Electron Transfer',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'C', unit: 'backbone', bondAfter: 'triple', bondUnit: 'reagent' },
          { text: 'N', unit: 'reagent' },
        ],
        subLabel: 'Benzonitrile',
      },
      {
        kind: 'arrow',
        top: 'SnCl₂/HCl  vs.  Na/EtOH',
        topUnit: 'reagent',
      },
      {
        kind: 'masked',
        label: 'Aldehyde vs Amine ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Compare how many electrons Sn²⁺ vs. dissolving Na deliver to predict why Stephen’s reduction stops cleanly at Ph—CHO.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we44-unlocked',
    title: 'Stephen’s (Ph—CHO) vs. Mendius (Ph—CH₂NH₂)',
    kicker: '2e⁻ Iminium Trapping vs. 4e⁻ Exhaustive Reduction',
    branches: [
      {
        id: 'we44-br-stephen',
        title: 'Stephen’s (SnCl₂ / HCl, H₂O)',
        reagentTag: '2e⁻ → Aldimine·HCl',
        verdict: 'favored',
        verdictLabel: 'Ph—CHO',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C≡N', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: 'SnCl₂ / HCl', topUnit: 'reagent', bottom: 'H₂O', bottomUnit: 'proton' },
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'H', unit: 'proton' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            subLabel: 'Benzaldehyde',
          },
        ],
        shortNote: 'Precipitated [PhCH=NH₂⁺ Cl⁻] stops at 2e⁻ and hydrolyzes to Ph—CHO.',
      },
      {
        id: 'we44-br-mendius',
        title: 'Mendius (Na / EtOH)',
        reagentTag: '4e⁻ + 4H⁺',
        verdict: 'alt',
        verdictLabel: 'Ph—CH₂NH₂',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C≡N', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: 'Na / EtOH', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'PhCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'NH₂', unit: 'reagent' },
            ],
            subLabel: 'Benzylamine',
          },
        ],
        shortNote: 'Na/EtOH reduces BOTH π-bonds of C≡N all the way to 1° amine.',
      },
    ],
    shortCaption:
      'SnCl₂/HCl stops nitriles cleanly at benzaldehyde via the 2e⁻ aldimine salt; Na/EtOH drives nitriles to benzylamine (and esters to 2 alcohols).',
  },
};

/* ============================================================================
   REGISTRATION
   ============================================================================ */

export function registerUnit3And4LessonsB(): void {
  registerLessonBeatVisuals({
    '3-4': LESSON_3_4_BEATS,
    '3-5': LESSON_3_5_BEATS,
    '4-1': LESSON_4_1_BEATS,
    '4-2': LESSON_4_2_BEATS,
    '4-3': LESSON_4_3_BEATS,
    '4-4': LESSON_4_4_BEATS,
  });

  registerVisualWorkedExamples({
    'we-3-4': WE_3_4_VISUAL,
    'we-3-5': WE_3_5_VISUAL,
    'we-4-1': WE_4_1_VISUAL,
    'we-4-2': WE_4_2_VISUAL,
    'we-4-3': WE_4_3_VISUAL,
    'we-4-4': WE_4_4_VISUAL,
  });
}
