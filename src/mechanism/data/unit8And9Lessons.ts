/**
 * Wave 2 — Units 8 & 9 Concept Lessons & Guided Worked Examples (35 Visuals)
 *
 * Completes 100% of all 35 Concept Lessons and 35 Guided Worked Examples!
 * Covers:
 *  - Unit 8: Lessons 8-1, 8-2 + WE 8-1, 8-2 (Cumene 1,2-Ph shift & ¹⁸O tracing, Baeyer–Villiger Criegee & Aptitude)
 *  - Unit 9: Lessons 9-1..9-5 + WE 9-1..9-5 (Checkpoints 1–5: Williamson/HI, Hydration Matrix, Epoxide/Pinacol/Lucas,
 *            Malaprade HIO₄/Phenol/pKa, Victor Meyer RBC & Zn-Dust Synthesis)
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
   LESSON 8.1 — CUMENE PROCESS: AUTO-OXIDATION & 1,2-PHENYL SHIFT
   ============================================================================ */

const LESSON_8_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-8-1-beats',
  beats: [
    // Beat 1: 3° Benzylic Auto-Oxidation to Cumene Hydroperoxide
    {
      kind: 'transformation',
      id: 'l81-b1-cumene-autox',
      title: 'Air (O₂) Inserts Selectively Into the 3° Benzylic C—H Bond',
      kicker: 'Idea 1 · Weakest C—H Bond Radical Insertion',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Ph', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CH(Me)₂', unit: 'backbone' },
          ],
          subLabel: 'Cumene (3° benzylic C—H)',
        },
        {
          kind: 'arrow',
          top: 'O₂ (air), Δ',
          topUnit: 'reactiveSite',
          bottom: 'radical insertion',
          bottomUnit: 'proton',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Ph', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CMe₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
            { text: 'O—OH', unit: 'reactiveSite' },
          ],
          subLabel: 'Cumene hydroperoxide',
          subLabelUnit: 'reactiveSite',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'reactiveSite', 'proton'],
      shortCaption:
        'Benzene + propene (H₃PO₄) gives 2° cumene, then O₂ inserts cleanly at the stabilized 3° benzylic C—H bond.',
    },

    // Beat 2: Genuine 2-Step Curved-Arrow Acid-Catalyzed 1,2-Phenyl Shift!
    {
      kind: 'mechanism',
      id: 'l81-b2-cumene-shift-mech',
      title: 'Concerted 1,2-Phenyl Shift Onto Inner Oxygen (Hock Rearrangement)',
      kicker: 'Idea 2 · Bridged Phenonium TS Stabilizes δ⁺ (Ph Beats Me 100%)',
      overallReaction: {
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph—CMe₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'O—OH', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'H₃O⁺ (dil. H₂SO₄)', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Ph—OH', unit: 'incoming' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Me₂C=O', unit: 'reagent' }] },
        ],
      },
      rows: [
        {
          id: 'l81-s1',
          stepNumber: 1,
          title: 'Outer —OH₂⁺ Departs as Phenyl Migrates Onto Inner Oxygen',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Ph', unit: 'incoming', anchor: 'ph', bondAfter: 'single', bondUnit: 'incoming', bondAnchor: 'phC' },
                { text: 'CMe₂', unit: 'backbone', anchor: 'cBen', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'O', unit: 'reactiveSite', anchor: 'oIn', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'oo' },
                { text: 'OH₂', unit: 'proton', charge: '+', anchor: 'oOut' },
              ],
            },
            { kind: 'arrow', top: '1,2-Ph shift', topUnit: 'incoming', bottom: '−H₂O' },
            {
              kind: 'linear',
              segments: [
                { text: 'PhO', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C⁺Me₂', unit: 'backbone' },
              ],
              subLabel: 'Oxocarbenium ion!',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'phC', dy: -8 }, to: { item: 0, anchor: 'oIn', dy: -12 }, bend: 'up' },
            { from: { item: 0, anchor: 'oo', dy: 7 }, to: { item: 0, anchor: 'oOut', dy: 11 }, bend: 'down' },
          ],
          shortCaption:
            'Electron-rich phenyl migrates with its σ-pair onto the inner oxygen while outer —OH₂⁺ leaves as H₂O (+M aryl accelerates!).',
        },
        {
          id: 'l81-s2',
          stepNumber: 2,
          title: 'External Water Traps C⁺Me₂ → Hemiacetal Splits Into Phenol + Acetone',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'PhO', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CMe₂', unit: 'backbone', charge: '+', anchor: 'cPlus' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'H₂O', unit: 'reagent', lonePair: 'left', anchor: 'wat' },
            { kind: 'arrow', top: 'hydrolysis', topUnit: 'reagent' },
            { kind: 'linear', segments: [{ text: 'PhOH', unit: 'incoming' }] },
            { kind: 'plus' },
            { kind: 'linear', segments: [{ text: 'Me₂C=O', unit: 'reagent' }] },
          ],
          curvedArrows: [
            { from: { item: 2, anchor: 'wat', dx: -4, dy: -11 }, to: { item: 0, anchor: 'cPlus', dy: -12 }, bend: 'up' },
          ],
          shortCaption:
            'External H₂O attacks the C⁺Me₂ center — so water’s oxygen ends up strictly in acetone C=O while peroxy O stays on phenol!',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent', 'proton', 'electrons'],
    },

    // Beat 3: Isotope Atom-by-Atom Tracking Ladder
    {
      kind: 'ladder',
      id: 'l81-b3-isotope-tracking',
      title: 'Isotope Map: ¹⁸O₂ → Phenol, H₂¹⁸O → Acetone, *C2 → Acetone C=O',
      kicker: 'Idea 3 · Track Every Labeled Oxygen and Carbon Atom',
      mode: 'ranked',
      directionLabel: 'One-Line Isotope Rule for Cumene Hydroperoxide Rearrangement',
      rungs: [
        {
          id: 'l81-r1',
          molecule: { kind: 'linear', segments: [{ text: 'Ph—¹⁸OH', unit: 'reactiveSite' }] },
          label: 'Labeled Air (¹⁸O₂) + normal H₂¹⁶O',
          metric: '¹⁸O in Phenol!',
          strength: 100,
          tone: 'reactiveSite',
          highlight: true,
          note: 'Phenyl shifts onto the INNER peroxy oxygen',
        },
        {
          id: 'l81-r2',
          molecule: { kind: 'linear', segments: [{ text: 'Me₂C=¹⁸O', unit: 'reagent' }] },
          label: 'Normal Air (¹⁶O₂) + labeled H₂¹⁸O / H⁺',
          metric: '¹⁸O in Acetone!',
          strength: 85,
          tone: 'reagent',
          highlight: true,
          note: 'External water traps C⁺Me₂ to form C=¹⁸O',
        },
        {
          id: 'l81-r3',
          molecule: { kind: 'linear', segments: [{ text: 'Me₂*C=O', unit: 'incoming' }] },
          label: 'Propene ¹⁴C at C2 (Me—*CH=CH₂)',
          metric: '*C in Acetone C=O',
          strength: 65,
          tone: 'incoming',
          note: 'Benzylic carbon becomes acetone’s carbonyl C',
        },
      ],
      shortCaption:
        'Memorize the clean split: ¹⁸O₂ labels phenol —¹⁸OH, external H₂¹⁸O labels acetone C=¹⁸O, and benzylic *C becomes acetone *C=O.',
    },
  ],
};

const WE_8_1_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-8-1-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we81-locked',
    title: 'Cumene + Labeled ¹⁸O₂ → Hydrolysis With Normal H₂¹⁶O / H⁺',
    kicker: 'Track Which Product Keeps the Inner Peroxy ¹⁸O Atom',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph—CMe₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
          { text: '¹⁸O—¹⁸OH', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'H₂¹⁶O / H⁺', topUnit: 'reagent' },
      { kind: 'masked', label: 'Where is ¹⁸O ?', subLabel: 'Phenol or Acetone?' },
    ],
    shortCaption:
      'Trace the inner vs. outer peroxy ¹⁸O atoms during the 1,2-phenyl shift and aqueous hydrolysis.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we81-unlocked',
    title: '¹⁸O Ends Up Strictly in Phenol (Ph—¹⁸OH); Acetone Has ¹⁶O!',
    kicker: 'Outer —¹⁸OH Leaves as H₂¹⁸O; External H₂¹⁶O Forms Acetone C=¹⁶O',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph', unit: 'incoming', bondAfter: 'single', bondUnit: 'reactiveSite' },
          { text: '¹⁸OH', unit: 'reactiveSite' },
        ],
        subLabel: 'Carries inner ¹⁸O!',
        subLabelUnit: 'reactiveSite',
      },
      { kind: 'plus' },
      {
        kind: 'linear',
        segments: [
          { text: 'Me₂C=', unit: 'backbone' },
          { text: '¹⁶O', unit: 'reagent' },
        ],
        subLabel: 'From external H₂¹⁶O',
        subLabelUnit: 'reagent',
      },
    ],
    shortCaption:
      'Phenyl migrates onto the inner ¹⁸O atom (yielding Ph—¹⁸OH), while external H₂¹⁶O hydrolyzes C⁺Me₂ into unlabeled acetone.',
  },
};

/* ============================================================================
   LESSON 8.2 — BAEYER–VILLIGER OXIDATION: CRIEGEE & MIGRATORY APTITUDE
   ============================================================================ */

const LESSON_8_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-8-2-beats',
  beats: [
    // Beat 1: Genuine Curved-Arrow Criegee 1,2-Migration Mechanism!
    {
      kind: 'mechanism',
      id: 'l82-b1-criegee-mech',
      title: 'Tetrahedral Criegee Shift Inserts O With 100% Retention',
      kicker: 'Idea 1 · Concerted 1,2-Shift + C=¹⁸O Label Stays Intact',
      overallReaction: {
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R¹', unit: 'backbone' },
            right: { text: 'R²', unit: 'incoming' },
            top: { text: '¹⁸O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'm-CPBA / CF₃CO₃H', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'R¹C(=¹⁸O)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'reagent' },
              { text: 'O', unit: 'reagent', bondAfter: 'single', bondUnit: 'incoming' },
              { text: 'R²', unit: 'incoming' },
            ],
          },
        ],
      },
      rows: [
        {
          id: 'l82-s1',
          stepNumber: 1,
          title: 'Peroxyacid Adds to C=O to Form the Tetrahedral Criegee Intermediate',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'R¹', unit: 'backbone' },
              right: { text: 'R²', unit: 'incoming' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double', anchor: 'oTop' },
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'HO—OAr', unit: 'reagent', lonePair: 'left', anchor: 'per' },
            { kind: 'arrow', top: 'add', topUnit: 'reagent' },
            { kind: 'badge', title: 'Criegee Tetrahedral', subtitle: 'R¹R²C(OH)—O—OCOR', tone: 'teal' },
          ],
          curvedArrows: [
            { from: { item: 2, anchor: 'per', dx: -4, dy: -10 }, to: { item: 0, anchor: 'carbonylC', dy: -6 }, bend: 'up' },
          ],
          shortCaption:
            'Nucleophilic peroxyacid adds to the carbonyl carbon, forming the tetrahedral Criegee adduct.',
        },
        {
          id: 'l82-s2',
          stepNumber: 2,
          title: 'Better Migrator R² Shifts Onto O With 100% Configuration Retention',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R²', unit: 'incoming', anchor: 'mig', bondAfter: 'single', bondUnit: 'incoming', bondAnchor: 'migB' },
                { text: 'C(OH)R¹', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'O', unit: 'reagent', anchor: 'oIns', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'ooB' },
                { text: 'OCOR', unit: 'reactiveSite', anchor: 'lg' },
              ],
            },
            { kind: 'arrow', top: 'RDS (−RCOO⁻)', topUnit: 'reactiveSite' },
            {
              kind: 'linear',
              segments: [
                { text: 'R¹CO', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'O', unit: 'reagent', bondAfter: 'single', bondUnit: 'incoming' },
                { text: 'R²', unit: 'incoming' },
              ],
              subLabel: '100% Retention!',
              subLabelUnit: 'incoming',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'migB', dy: -8 }, to: { item: 0, anchor: 'oIns', dy: -12 }, bend: 'up' },
            { from: { item: 0, anchor: 'ooB', dy: 7 }, to: { item: 0, anchor: 'lg', dy: 11 }, bend: 'down' },
          ],
          shortCaption:
            'R² slides onto oxygen in one concerted step (100% retention, C=¹⁸O stays carbonyl); CF₃CO₃H >> m-CPBA > MeCO₃H.',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent', 'electrons'],
    },

    // Beat 2: Migratory Aptitude Hierarchy Ladder
    {
      kind: 'ladder',
      id: 'l82-b2-migratory-ladder',
      title: 'Baeyer–Villiger Migratory Aptitude: H > 3° > 2° > Ph > 1° > Me',
      kicker: 'Idea 2 · Group That Stabilizes δ⁺ Best Shifts Fastest',
      mode: 'ranked',
      directionLabel: 'Fastest Migrator (Inserts O Next to It)  →  Slowest',
      rungs: [
        {
          id: 'l82-r1',
          molecule: { kind: 'linear', segments: [{ text: 'H—', unit: 'reagent' }] },
          label: '1. Hydride (H) — Top of the Ladder!',
          metric: 'RCHO → RCOOH',
          strength: 100,
          tone: 'reagent',
          highlight: true,
          note: 'Aldehydes give carboxylic acids (not formates!)',
        },
        {
          id: 'l82-r2',
          molecule: { kind: 'linear', segments: [{ text: 't-Bu > i-Pr', unit: 'incoming' }] },
          label: '2. 3° Alkyl > 2° Alkyl / Cyclohexyl',
          metric: 'Beats Phenyl!',
          strength: 82,
          tone: 'incoming',
          highlight: true,
          note: 'Ph—CO—tBu → PhCOOtBu (3° outranks Ph!)',
        },
        {
          id: 'l82-r3',
          molecule: { kind: 'linear', segments: [{ text: 'Ar (+M > −M)', unit: 'proton' }] },
          label: '3. Phenyl & Substituted Aryl',
          metric: 'Beats 1° & Me',
          strength: 62,
          tone: 'proton',
          note: 'p-MeO—C₆H₄ > Ph > p-O₂N—C₆H₄; PhCOMe → MeCOOPh',
        },
        {
          id: 'l82-r4',
          molecule: { kind: 'linear', segments: [{ text: '1° > Me', unit: 'reactiveSite' }] },
          label: '4. 1° Alkyl (Et, Pr) > Methyl (Me)',
          metric: 'Slowest',
          strength: 30,
          tone: 'reactiveSite',
          note: 'Stays attached to C=O against H, 3°, 2°, or Ph',
        },
      ],
      shortCaption:
        'Memorize where Phenyl sits (2° > Ph > 1°): acetophenone shifts Ph, whereas tert-butyl phenyl ketone shifts 3° t-Bu!',
    },

    // Beat 3: Cyclic Ketones → Expanded Lactones Compare
    {
      kind: 'compare',
      id: 'l82-b3-lactone-expansion',
      title: 'Cyclic Ketones Expand Into Lactones Next to the More-Substituted C',
      kicker: 'Idea 3 · 6-Ring → 7-Ring ε-Lactone & Bridgehead Migration',
      branches: [
        {
          id: 'l82-br-cyc',
          title: '2-Methylcyclohexanone + m-CPBA',
          reagentTag: '2° —CHMe— > 1° —CH₂—',
          verdict: 'favored',
          verdictLabel: 'O Next to CHMe!',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
                { vertex: 1, label: 'Me', unit: 'incoming' },
              ],
            },
            { kind: 'arrow', top: 'm-CPBA', topUnit: 'reagent' },
            {
              kind: 'badge',
              title: '7-Me-Oxepan-2-one',
              subtitle: 'O inserts at C1—C2',
              tone: 'teal',
            },
          ],
          shortNote: 'Oxygen inserts between C=O and the more-substituted carbon.',
        },
        {
          id: 'l82-br-nor',
          title: 'Norcamphor + CF₃CO₃H',
          reagentTag: 'Bridgehead C1 shifts',
          verdict: 'alt',
          verdictLabel: 'Bredt-Allowed!',
          items: [
            {
              kind: 'badge',
              title: 'Bridgehead Lactone',
              subtitle: 'No bridgehead C=C formed!',
              tone: 'amber',
            },
          ],
          shortNote: 'Because no sp² bridgehead double bond forms, Bredt allows it!',
        },
      ],
      shortCaption:
        'In cyclic ketones, peroxyacid expands the ring by 1 atom, always inserting oxygen between C=O and the more-substituted α-carbon.',
    },
  ],
};

const WE_8_2_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-8-2-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we82-locked',
    title: 'tert-Butyl Phenyl Ketone (Ph—CO—tBu) + m-CPBA',
    kicker: 'Trap Alert: Does 3° t-Bu Beat Phenyl (Ph)?',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Ph', unit: 'proton' },
        right: { text: 't-Bu', unit: 'incoming' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'm-CPBA / CH₂Cl₂', topUnit: 'reagent' },
      { kind: 'masked', label: 'Major Ester ?', subLabel: 'Check 3° vs Ph!' },
    ],
    shortCaption:
      'Use the exact Baeyer–Villiger migratory aptitude order to predict whether oxygen inserts next to Ph or t-Bu.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we82-unlocked',
    title: '3° t-Bu Outranks Phenyl → tert-Butyl Benzoate (Ph—CO—OtBu)!',
    kicker: 'Aptitude Order: H > 3° (t-Bu) > 2° > Ph > 1° > Me',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Ph', unit: 'backbone' },
        right: { text: 't-Bu', unit: 'incoming' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: 'm-CPBA', topUnit: 'reagent', bottom: '3° t-Bu migrates!' },
      {
        kind: 'linear',
        segments: [
          { text: 'PhCO', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'O', unit: 'reagent', bondAfter: 'single', bondUnit: 'incoming' },
          { text: 't-Bu', unit: 'incoming' },
        ],
        subLabel: 'tert-Butyl benzoate!',
        subLabelUnit: 'reagent',
      },
    ],
    shortCaption:
      'Because 3° alkyl stabilizes δ⁺ better than phenyl in the Criegee TS, t-Bu migrates selectively to give Ph—CO—OtBu.',
  },
};

/* ============================================================================
   LESSON 9.1 — WILLIAMSON ETHERS, CONC. HI CLEAVAGE & ACID DEHYDRATION
   ============================================================================ */

const LESSON_9_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-9-1-beats',
  beats: [
    // Beat 1: Williamson Sₙ2 Polarity Rule Compare
    {
      kind: 'compare',
      id: 'l91-b1-williamson-polarity',
      title: 'Williamson Sₙ2: Put the Bulky 3°/Aryl Group on O⁻, NEVER on R—X',
      kicker: 'Idea 1 · Clean Sₙ2 Ether vs E2 Elimination Failure',
      branches: [
        {
          id: 'l91-br-good',
          title: 't-BuO⁻Na⁺ + Et—Br (1° Halide)',
          reagentTag: 'Unhindered 1° R—X',
          verdict: 'favored',
          verdictLabel: 'Sₙ2 Ether ✓',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 't-BuO', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'Et', unit: 'backbone' },
              ],
            },
          ],
          shortNote: 'Clean backside displacement gives high-yield ether.',
        },
        {
          id: 'l91-br-bad',
          title: 'EtO⁻Na⁺ + t-Bu—Br (3° Halide)',
          reagentTag: 'Hindered 3° R—X',
          verdict: 'blocked',
          verdictLabel: 'E2 Alkene ✗',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C=CH₂', unit: 'reactiveSite' },
              ],
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'EtOH', unit: 'backbone' },
          ],
          shortNote: 'Strong base eliminates 3° bromide to isobutene (no ether!).',
        },
      ],
      shortCaption:
        'Never pair a 3°, aryl, or vinyl halide in Williamson synthesis — place the hindered or sp² partner on the alkoxide/phenoxide instead.',
    },

    // Beat 2: Anhydrous HI Ether Cleavage Decision Ladder
    {
      kind: 'ladder',
      id: 'l91-b2-hi-cleavage-ladder',
      title: 'Anhydrous HI Ether Cleavage: When Does Sₙ2 Flip to Sₙ1?',
      kicker: 'Idea 2 · Aryl sp² C—O NEVER Breaks; 3°/Benzylic Flips to Sₙ1',
      mode: 'ranked',
      directionLabel: 'Check Stabilized Cation (Sₙ1) First  →  Otherwise Less-Hindered Sₙ2',
      rungs: [
        {
          id: 'l91-r1',
          molecule: { kind: 'linear', segments: [{ text: 'PhO—tBu', unit: 'incoming' }] },
          label: '1. Any 3°, Benzylic, or Allylic Partner?',
          metric: 'Sₙ1 Wins!',
          strength: 100,
          tone: 'reagent',
          highlight: true,
          note: 'I⁻ hits 3°/benzylic C → PhOH + t-BuI (or PhCH₂I + MeOH)',
        },
        {
          id: 'l91-r2',
          molecule: { kind: 'linear', segments: [{ text: 'PhO—Me', unit: 'backbone' }] },
          label: '2. Only 1° / 2° Alkyls (or Aryl—O—1°)?',
          metric: 'Sₙ2 Wins!',
          strength: 70,
          tone: 'incoming',
          note: 'I⁻ hits smaller sp³ C → PhOH + MeI (aryl C—O unbreakable!)',
        },
        {
          id: 'l91-r3',
          molecule: { kind: 'linear', segments: [{ text: 'Excess HI, Δ', unit: 'reactiveSite' }] },
          label: '3. Excess Hot HI?',
          metric: '2× R—I (not PhI)',
          strength: 45,
          tone: 'reactiveSite',
          note: 'Aliphatic R—OH → R—I too; Ph—OH STILL refuses to form Ph—I',
        },
      ],
      shortCaption:
        'Compare Ph—O—Me (Sₙ2 → PhOH + MeI) against Ph—O—tBu (Sₙ1 → PhOH + t-BuI) and PhCH₂—O—Me (Sₙ1 → PhCH₂I + MeOH).',
    },

    // Beat 3: Conc. H2SO4 413 K vs 443 K Compare
    {
      kind: 'compare',
      id: 'l91-b3-temp-dehydration',
      title: 'Temperature Switch: 413 K Builds Ether; 443 K Eliminates to Alkene',
      kicker: 'Idea 3 · Conc. H₂SO₄ Bimolecular Sₙ2 vs Unimolecular E1/E2',
      branches: [
        {
          id: 'l91-br-413',
          title: 'EtOH + H₂SO₄ at 413 K (140 °C)',
          reagentTag: 'Sₙ2 coupling',
          verdict: 'favored',
          verdictLabel: 'Et—O—Et',
          items: [
            { kind: 'linear', segments: [{ text: 'Et—O—Et', unit: 'reagent' }] },
          ],
          shortNote: 'Moderate temperature keeps intermolecular ether formation ahead.',
        },
        {
          id: 'l91-br-443',
          title: 'EtOH / Neopentyl ROH at 443 K',
          reagentTag: 'High Δ (positive ΔS)',
          verdict: 'alt',
          verdictLabel: 'Alkene + Shift!',
          items: [
            { kind: 'linear', segments: [{ text: 'CH₂=CH₂', unit: 'proton' }] },
          ],
          shortNote: 'Neopentyl alcohol shifts Me → 2-methylbut-2-ene (Zaitsev)!',
        },
      ],
      shortCaption:
        '413 K yields diethyl ether; 443 K drives alkene elimination (with 1,2-shifts on branched cations). 1,2-diol = Catechol, 1,3 = Resorcinol, 1,4 = Quinol.',
    },
  ],
};

const WE_9_1_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-9-1-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we91-locked',
    title: 'Anisole (PhOMe) vs. tert-Butyl Phenyl Ether (PhOtBu) + 1 eq HI',
    kicker: 'Identify Whether Sₙ2 or Sₙ1 Controls Ph—O—tBu Cleavage',
    items: [
      { kind: 'linear', segments: [{ text: 'Ph—O—tBu', unit: 'backbone' }] },
      { kind: 'arrow', top: '1 eq anhyd. HI', topUnit: 'reagent' },
      { kind: 'masked', label: 'Pathway & Products ?', subLabel: 'Sₙ1 or Sₙ2?' },
    ],
    shortCaption:
      'Compare the transition state stability of Me⁺ vs t-Bu⁺ to decide how tert-butyl phenyl ether cleaves with HI.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we91-unlocked',
    title: 'Anisole Cleaves by Sₙ2; Ph—O—tBu Flips to Sₙ1 (Both Give PhOH!)',
    kicker: 'Aryl sp² C—O Never Breaks in Either Substrate',
    branches: [
      {
        id: 'we91-br1',
        title: 'Ph—O—Me + HI (Sₙ2)',
        reagentTag: 'Backside at Me',
        verdict: 'alt',
        verdictLabel: 'PhOH + MeI',
        items: [
          { kind: 'linear', segments: [{ text: 'PhOH + MeI', unit: 'incoming' }] },
        ],
        shortNote: 'Methyl cannot form a cation → concerted Sₙ2.',
      },
      {
        id: 'we91-br2',
        title: 'Ph—O—tBu + HI (Sₙ1!)',
        reagentTag: '3° t-Bu⁺ cation!',
        verdict: 'favored',
        verdictLabel: 'PhOH + t-BuI',
        items: [
          { kind: 'linear', segments: [{ text: 'PhOH + t-BuI', unit: 'reagent' }] },
        ],
        shortNote: 'Stable 3° t-Bu⁺ forms cleanly, then traps I⁻ → t-BuI.',
      },
    ],
    shortCaption:
      'tert-Butyl phenyl ether cleaves strictly via Sₙ1 through the 3° t-Bu⁺ carbocation, giving phenol + tert-butyl iodide.',
  },
};

/* ============================================================================
   LESSON 9.2 — ALKENE HYDRATION TRIAD, MnO2 & HOT Cu 573 K
   ============================================================================ */

const LESSON_9_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-9-2-beats',
  beats: [
    // Beat 1: Interactive 3-Route Alkene Hydration Matrix!
    {
      kind: 'ladder',
      id: 'l92-b1-hydration-matrix',
      title: 'Alkene Hydration Triad: H₃O⁺ vs. OMDM vs. Hydroboration–Oxidation',
      kicker: 'Idea 1 · Tap Each Hydration Route to Check Shifts & Stereochemistry',
      mode: 'matrix',
      reagents: [
        { id: 'acid', label: 'dil. H₂SO₄', subLabel: 'Free C⁺' },
        { id: 'omdm', label: 'OMDM', subLabel: 'Hg(OAc)₂ / NaBH₄' },
        { id: 'hbo', label: 'HBO', subLabel: 'B₂H₆ / H₂O₂' },
      ],
      targets: [
        {
          id: 'hyd-regio',
          label: 'Regioselectivity',
          molecule: { kind: 'linear', segments: [{ text: 'RCH=CH₂', unit: 'backbone' }] },
          outcomes: {
            acid: { status: 'reacts', productLabel: 'Markovnikov (2°/3° —OH)' },
            omdm: { status: 'reacts', productLabel: 'Markovnikov (2° —OH)' },
            hbo: { status: 'partial', productLabel: 'Anti-Markovnikov (1° —OH!)' },
          },
        },
        {
          id: 'hyd-shift',
          label: 'Carbocation Shift?',
          molecule: { kind: 'linear', segments: [{ text: 'iPr—CH=CH₂', unit: 'incoming' }] },
          outcomes: {
            acid: { status: 'partial', productLabel: 'YES — 1,2-H⁻ shift to 3° OH!' },
            omdm: { status: 'reacts', productLabel: 'ZERO shift (bridged Hg⁺)' },
            hbo: { status: 'reacts', productLabel: 'ZERO shift (concerted)' },
          },
        },
        {
          id: 'hyd-stereo',
          label: 'Addition Stereochem',
          molecule: {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'Me', unit: 'proton' }],
          },
          outcomes: {
            acid: { status: 'inert', productLabel: 'Non-stereospecific (syn+anti)' },
            omdm: { status: 'inert', productLabel: 'Non-stereospecific overall' },
            hbo: { status: 'reacts', productLabel: '100% SYN (H & OH cis!)' },
          },
        },
      ],
      shortCaption:
        'OMDM gives clean Markovnikov alcohols without shifts; HBO delivers anti-Markovnikov strict SYN addition.',
    },

    // Beat 2: Activated MnO2 vs Hot Cu (573 K) Compare
    {
      kind: 'compare',
      id: 'l92-b2-mno2-vs-cu',
      title: 'Activated MnO₂ (π-Activated Only) vs. Hot Cu at 573 K',
      kicker: 'Idea 2 · Selective Allylic/Benzylic Oxidation vs 3° Dehydration',
      branches: [
        {
          id: 'l92-br-mno2',
          title: 'Activated MnO₂ (25 °C)',
          reagentTag: 'Allylic / Benzylic ONLY',
          verdict: 'favored',
          verdictLabel: 'Spares Saturated',
          items: [
            { kind: 'linear', segments: [{ text: 'PhCH₂OH → PhCHO', unit: 'reagent' }] },
          ],
          shortNote: 'Saturated —CH₂CH₂OH in the same molecule stays untouched!',
        },
        {
          id: 'l92-br-cu',
          title: 'Hot Cu / 573 K (300 °C)',
          reagentTag: '1°/2° = −H₂ · 3° = −H₂O',
          verdict: 'alt',
          verdictLabel: '3° → Alkene!',
          items: [
            { kind: 'linear', segments: [{ text: 't-BuOH → Me₂C=CH₂', unit: 'proton' }] },
          ],
          shortNote: 'Unlike Cr(VI) (NR on 3°), Hot Cu cleanly dehydrates 3° alcohols.',
        },
      ],
      shortCaption:
        'MnO₂ selectively oxidizes allylic/benzylic/propargylic —OH, whereas Hot Cu distinguishes 1° (RCHO), 2° (ketone), and 3° (alkene).',
    },

    // Beat 3: Chiral Epoxide Grignard Retention vs Planar Carbonyl Racemization
    {
      kind: 'transformation',
      id: 'l92-b3-epoxide-retention',
      title: 'Attacking Achiral C3 of (R)-2-Methyloxirane Keeps C2 Optically Active!',
      kicker: 'Idea 3 · No Bond to Chiral C2 Breaks During Backside Sₙ2',
      items: [
        {
          kind: 'ring',
          size: 3,
          heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          substituents: [{ vertex: 2, label: 'Me', unit: 'proton', bond: 'wedge' }],
          subLabel: '(R)-2-Me-oxirane',
        },
        {
          kind: 'arrow',
          top: 'EtMgBr / CuI',
          topUnit: 'incoming',
          bottom: 'H₃O⁺ (Sₙ2 at C3)',
          bottomUnit: 'reagent',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Pr', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '*CH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Me', unit: 'proton' },
          ],
          subLabel: '(R)-Pentan-2-ol (ACTIVE!)',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'reactiveSite', 'proton', 'reagent'],
      shortCaption:
        'Planar PhCHO + RMgX always racemizes (±), whereas RMgX opening (R)-2-methyloxirane at C3 leaves chiral C2 completely untouched!',
    },
  ],
};

const WE_9_2_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-9-2-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we92-locked',
    title: '1-Methylcyclohexene + (1) BD₃/THF (2) H₂O₂/NaOH',
    kicker: 'Apply Anti-Markovnikov Regioselectivity & Strict SYN Addition',
    items: [
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [0],
        substituents: [{ vertex: 0, label: 'Me', unit: 'proton' }],
      },
      { kind: 'arrow', top: '1. BD₃ / THF', topUnit: 'reagent', bottom: '2. H₂O₂ / OH⁻' },
      { kind: 'masked', label: 'Regio & Stereo ?', subLabel: 'cis or trans OH/Me?' },
    ],
    shortCaption:
      'Predict which ring carbon receives —OH and whether —OH ends up cis or trans relative to —CH₃.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we92-unlocked',
    title: 'Strict SYN (D + OH Cis) Forces —OH strictly TRANS to —CH₃!',
    kicker: 'Anti-Markovnikov —OH at C2 · —D at C1 (Same Face as —OH)',
    items: [
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [0],
        substituents: [{ vertex: 0, label: 'Me', unit: 'proton' }],
      },
      { kind: 'arrow', top: 'BD₃ → H₂O₂/OH⁻', topUnit: 'reagent', bottom: 'SYN addition!' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'Me', unit: 'proton', bond: 'wedge' },
          { vertex: 1, label: 'OH', unit: 'reactiveSite', bond: 'dash' },
        ],
        subLabel: 'trans-2-Me-cyclohexanol!',
        subLabelUnit: 'reagent',
      },
    ],
    shortCaption:
      '—D and —OH add on the same (dash) face with —OH on less-substituted C2, pushing —Me onto the opposite (wedge) face → trans!',
  },
};

/* ============================================================================
   LESSON 9.3 — EPOXIDE REGIOSELECTIVITY, PINACOL, LUCAS & BREDT
   ============================================================================ */

const LESSON_9_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-9-3-beats',
  beats: [
    // Beat 1: Base vs Acid Epoxide Opening Compare
    {
      kind: 'compare',
      id: 'l93-b1-acid-vs-base-epoxide',
      title: 'Epoxide Regioselectivity Flip: Base Hits CH₂; Acid Hits 3° Carbon!',
      kicker: 'Idea 1 · Both Pathways Are 100% Anti (Inversion), Opposite Carbon',
      branches: [
        {
          id: 'l93-br-base',
          title: 'Basic Sₙ2 (NaOMe / MeOH)',
          reagentTag: 'Sterics win → CH₂',
          verdict: 'favored',
          verdictLabel: 'OMe on CH₂',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH₂OMe', unit: 'reagent' },
              ],
            },
          ],
          shortNote: 'Strong nucleophile attacks the less-hindered CH₂ carbon.',
        },
        {
          id: 'l93-br-acid',
          title: 'Acidic Sₙ1-like (H⁺ / MeOH)',
          reagentTag: '3° δ⁺ wins → CMe₂',
          verdict: 'alt',
          verdictLabel: 'OMe on 3° C!',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C(OMe)', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH₂OH', unit: 'reactiveSite' },
              ],
            },
          ],
          shortNote: 'Protonated epoxide puts large δ⁺ on 3° C, attracting weak MeOH.',
        },
      ],
      shortCaption:
        'Both acid and base open epoxides with anti backside inversion, yet acid flips attack to the more-substituted 3°/benzylic carbon.',
    },

    // Beat 2: Genuine 2-Step Curved-Arrow Unsymmetrical Pinacol Mechanism!
    {
      kind: 'mechanism',
      id: 'l93-b2-pinacol-mech',
      title: 'Unsymmetrical Pinacol Shift: Carbocation Stability Decides FIRST!',
      kicker: 'Idea 2 · Doubly Benzylic Ph₂C⁺ Forms First → Adjacent Me Shifts!',
      overallReaction: {
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₂C(OH)', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C(OH)Me₂', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'dil. H₂SO₄, Δ', topUnit: 'proton', bottom: '−H₂O' },
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₂(Me)C', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COMe', unit: 'reactiveSite' },
            ],
          },
        ],
      },
      rows: [
        {
          id: 'l93-s1',
          stepNumber: 1,
          title: 'More-Stable Doubly Benzylic Ph₂C⁺ Ionizes First (Not Me₂C⁺!)',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Ph₂C', unit: 'incoming', anchor: 'cPh', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'coH' },
                { text: 'OH₂', unit: 'proton', charge: '+', anchor: 'wLg' },
              ],
              subLabel: 'Adjacent —C(OH)Me₂',
            },
            { kind: 'arrow', top: '−H₂O', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'Ph₂C⁺', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C(OH)Me₂', unit: 'backbone' },
              ],
              subLabel: 'Doubly benzylic C⁺!',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'coH', dy: -7 }, to: { item: 0, anchor: 'wLg', dy: -11 }, bend: 'up' },
          ],
          shortCaption:
            'Do NOT blindly jump to "Ph > Me" — Step 1 ALWAYS ionizes whichever —OH yields the far more stable Ph₂C⁺ cation.',
        },
        {
          id: 'l93-s2',
          stepNumber: 2,
          title: 'Adjacent Methyl Shifts Onto Ph₂C⁺ as —OH Lone Pair Forges C=O',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'Ph₂C', unit: 'incoming', charge: '+', anchor: 'cCat', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C(OH)Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent', bondAnchor: 'cMe' },
                { text: 'Me', unit: 'reagent', anchor: 'mShift' },
              ],
            },
            { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent', bottom: '−H⁺' },
            {
              kind: 'linear',
              segments: [
                { text: 'Ph₂(Me)C', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'COMe', unit: 'reactiveSite' },
              ],
              subLabel: 'Methyl migrated!',
              subLabelUnit: 'reagent',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'cMe', dy: -8 }, to: { item: 0, anchor: 'cCat', dy: -12 }, bend: 'up' },
          ],
          shortCaption:
            'Only the adjacent —C(OH)Me₂ carbon can donate a group, so methyl shifts onto Ph₂C⁺ to yield Ph₂(Me)C—COMe!',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent', 'proton', 'electrons'],
    },

    // Beat 3: Lucas Kinetics & Bredt's Rule Ladder
    {
      kind: 'ladder',
      id: 'l93-b3-lucas-ladder',
      title: 'Lucas Kinetics (ZnCl₂ / conc. HCl, 25 °C) & Bredt’s Rule Alert',
      kicker: 'Idea 3 · Benzylic & Allylic Alcohols React Immediately Like 3°!',
      mode: 'ranked',
      directionLabel: 'Fastest Turbidity (Most Stable Sₙ1 C⁺)  →  No Reaction at 25 °C',
      rungs: [
        {
          id: 'l93-r1',
          molecule: { kind: 'linear', segments: [{ text: '3° / PhCH₂OH', unit: 'reagent' }] },
          label: 'Immediate Cloudiness (< 5 sec)',
          metric: 'Instant!',
          strength: 100,
          tone: 'reagent',
          highlight: true,
          note: '3°, Benzylic & Allylic alcohols (resonance-stabilized C⁺)',
        },
        {
          id: 'l93-r2',
          molecule: { kind: 'linear', segments: [{ text: 'R₂CH—OH', unit: 'proton' }] },
          label: 'Cloudy in 5–10 Minutes',
          metric: '5–10 min',
          strength: 58,
          tone: 'proton',
          note: 'Saturated 2° alcohols (e.g., propan-2-ol)',
        },
        {
          id: 'l93-r3',
          molecule: { kind: 'linear', segments: [{ text: 'RCH₂—OH', unit: 'reactiveSite' }] },
          label: 'Clear at Room Temperature',
          metric: 'NR at 25 °C',
          strength: 18,
          tone: 'reactiveSite',
          note: 'Saturated 1° alcohols; small bicyclics also ban bridgehead C=C',
        },
      ],
      shortCaption:
        'Check for a nearby benzene ring or C=C before guessing Lucas speed; in small bicyclics, Bredt’s rule forces exocyclic alkenes.',
    },
  ],
};

const WE_9_3_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-9-3-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we93-locked',
    title: 'Unsymmetrical Pinacol: Ph₂C(OH)—C(OH)Me₂ + dil. H₂SO₄, Δ',
    kicker: 'Step 1: Decide Which —OH Leaves to Form the Better Carbocation',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph₂C(OH)', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'C(OH)Me₂', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: 'dil. H₂SO₄, Δ', topUnit: 'proton' },
      { kind: 'masked', label: 'Which Group Shifts ?', subLabel: 'Ph or Me?' },
    ],
    shortCaption:
      'Compare Ph₂C⁺ vs Me₂C⁺ stability first, then determine which group must migrate onto the carbocation.',
  },
  unlockedVisual: {
    kind: 'transformation',
    id: 'we93-unlocked',
    title: 'Ph₂C⁺ Forms First → Methyl Shifts to Give Ph₂(Me)C—COMe!',
    kicker: 'Carbocation Stability Outranks Migratory Aptitude Across Different Carbons',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph₂C⁺', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'C(OH)Me₂', unit: 'backbone' },
        ],
        subLabel: 'Doubly benzylic C⁺',
      },
      { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent', bottom: '−H⁺' },
      {
        kind: 'linear',
        segments: [
          { text: 'Ph₂(Me)C', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COMe', unit: 'reactiveSite' },
        ],
        subLabel: '3,3-Diphenylbutan-2-one!',
        subLabelUnit: 'reagent',
      },
    ],
    shortCaption:
      'Loss of —OH from Ph₂C(OH) yields doubly benzylic Ph₂C⁺, forcing an adjacent methyl to migrate and forge Ph₂(Me)C—COMe.',
  },
};

/* ============================================================================
   LESSON 9.4 — MALAPRADE HIO4, PHENOL SUBSTITUTIONS & ACIDITY LADDER
   ============================================================================ */

const LESSON_9_4_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-9-4-beats',
  beats: [
    // Beat 1: Malaprade HIO4 Stoichiometry on Glycerol
    {
      kind: 'transformation',
      id: 'l94-b1-malaprade-glycerol',
      title: 'Malaprade HIO₄ Cleavage: Every Adjacent C—C Bond Uses 1 HIO₄',
      kicker: 'Idea 1 · Terminal —CH₂OH → HCHO; Middle —CH(OH)— → HCOOH',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'HOCH₂', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: 'CH(OH)', unit: 'proton', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
            { text: 'CH₂OH', unit: 'reagent' },
          ],
          subLabel: '2 vicinal bonds cut!',
        },
        {
          kind: 'arrow',
          top: '2 mol HIO₄ (aq)',
          topUnit: 'incoming',
          bottom: 'cyclic periodate',
          bottomUnit: 'reactiveSite',
        },
        {
          kind: 'linear',
          segments: [{ text: '2 HCHO', unit: 'reagent' }],
          subLabel: 'From 2 ends',
        },
        { kind: 'plus' },
        {
          kind: 'linear',
          segments: [{ text: 'HCOOH', unit: 'proton' }],
          subLabel: 'Cut twice!',
          subLabelUnit: 'proton',
        },
      ],
      traceLegend: ['reagent', 'proton', 'reactiveSite', 'incoming'],
      shortCaption:
        'Each cleaved vicinal C—C bond adds one —OH to both carbons; 1,3-diols and locked trans-1,2-diols cannot form the 5-ring diester.',
    },

    // Beat 2: Phenol Solvent Control (Br2/H2O vs Br2/CS2) Compare
    {
      kind: 'compare',
      id: 'l94-b2-phenol-solvent-control',
      title: 'Solvent Control on Phenol: Polar Water Trisubstitutes; CS₂ Stops Mono',
      kicker: 'Idea 2 · Phenoxide Ionization in Water Super-Activates All 3 Sites',
      branches: [
        {
          id: 'l94-br-water',
          title: 'Br₂ / H₂O  or  conc. HNO₃',
          reagentTag: 'PhO⁻ super-activated',
          verdict: 'blocked',
          verdictLabel: '2,4,6-Tri!',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'Br', unit: 'proton' },
                { vertex: 3, label: 'Br', unit: 'proton' },
                { vertex: 5, label: 'Br', unit: 'proton' },
              ],
            },
          ],
          shortNote: 'White 2,4,6-tribromophenol ppt (or Picric acid via H₂SO₄→HNO₃).',
        },
        {
          id: 'l94-br-cs2',
          title: 'Br₂ / CS₂ (273 K) or dil. HNO₃',
          reagentTag: 'Nonpolar / dilute',
          verdict: 'favored',
          verdictLabel: 'Mono-Substituted',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 3, label: 'Br', unit: 'reagent' },
              ],
            },
          ],
          shortNote: 'p-Bromophenol major; dil. HNO₃ gives steam-volatile o-NO₂ + p-NO₂.',
        },
      ],
      shortCaption:
        'Water ionizes PhOH → PhO⁻ giving instant 2,4,6-trisubstitution; nonpolar CS₂ stops cleanly at p-bromophenol.',
    },

    // Beat 3: Interactive Acidity & Solubility Matrix!
    {
      kind: 'ladder',
      id: 'l94-b3-acidity-matrix',
      title: 'Acidity Cutoff Matrix: NaHCO₃ (pKa < 6.4) vs. NaOH vs. Na Metal',
      kicker: 'Idea 3 · Tap Each Base to See Which Acidic Groups React',
      mode: 'matrix',
      reagents: [
        { id: 'nahco3', label: 'aq. NaHCO₃', subLabel: 'pKa < 6.4' },
        { id: 'naoh', label: 'aq. NaOH', subLabel: 'pKa < 15' },
        { id: 'na', label: 'Na Metal', subLabel: 'Any active H' },
      ],
      targets: [
        {
          id: 'ac-cooh',
          label: 'R—COOH & Picric Acid',
          molecule: { kind: 'linear', segments: [{ text: 'R—COOH', unit: 'reactiveSite' }] },
          outcomes: {
            nahco3: { status: 'reacts', productLabel: 'Brisk CO₂↑ (pKa < 5)' },
            naoh: { status: 'reacts', productLabel: 'Dissolves (RCOO⁻Na⁺)' },
            na: { status: 'reacts', productLabel: 'Evolves ½ H₂↑' },
          },
        },
        {
          id: 'ac-phenol',
          label: 'Phenol & p-Nitrophenol',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'incoming' }],
          },
          outcomes: {
            nahco3: { status: 'inert', productLabel: 'NO CO₂↑ (pKa 7.2–10)' },
            naoh: { status: 'reacts', productLabel: 'Dissolves (PhO⁻Na⁺)' },
            na: { status: 'reacts', productLabel: 'Evolves ½ H₂↑' },
          },
        },
        {
          id: 'ac-roh',
          label: 'Aliphatic Alcohols (EtOH > t-BuOH)',
          molecule: { kind: 'linear', segments: [{ text: 'R—OH', unit: 'backbone' }] },
          outcomes: {
            nahco3: { status: 'inert', productLabel: 'No reaction (pKa 16–18)' },
            naoh: { status: 'inert', productLabel: 'Too weak for aq. NaOH!' },
            na: { status: 'reacts', productLabel: 'Evolves ½ H₂↑' },
          },
        },
      ],
      shortCaption:
        'Acidity order: Picric / RCOOH (pKa < 5) >> p-NO₂PhOH (7.2) > PhOH (10) > H₂O (15.7) > EtOH (16) > t-BuOH (18).',
    },
  ],
};

const WE_9_4_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-9-4-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we94-locked',
    title: 'Glycerol vs. Propane-1,3-diol With Excess Periodic Acid (HIO₄)',
    kicker: 'Count Adjacent (1,2) Vicinal C—C Bonds Only',
    items: [
      { kind: 'badge', title: '1,2,3-Triol vs 1,3-Diol', subtitle: '1 mol each', tone: 'neutral' },
      { kind: 'arrow', top: 'Excess HIO₄ (aq)', topUnit: 'incoming' },
      { kind: 'masked', label: 'HIO₄ Moles & Products ?', subLabel: 'Check 1,2 vs 1,3!' },
    ],
    shortCaption:
      'Predict HIO₄ consumption and exact product stoichiometry for glycerol versus propane-1,3-diol.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we94-unlocked',
    title: 'Glycerol Consumes 2 HIO₄ → 2 HCHO + HCOOH; 1,3-Diol Gives Zero!',
    kicker: 'HIO₄ Requires Adjacent (1,2) —OH Carbons',
    branches: [
      {
        id: 'we94-br1',
        title: 'Glycerol (1,2,3-Triol)',
        reagentTag: '2 adjacent bonds',
        verdict: 'favored',
        verdictLabel: '2 HIO₄ → 2+1',
        items: [
          { kind: 'linear', segments: [{ text: '2 HCHO + HCOOH', unit: 'reagent' }] },
        ],
        shortNote: '2 terminal CH₂OH → 2 HCHO; middle CH(OH) → 1 HCOOH.',
      },
      {
        id: 'we94-br2',
        title: 'Propane-1,3-diol',
        reagentTag: '1,3-separated —OH',
        verdict: 'blocked',
        verdictLabel: '0 HIO₄ (NR!)',
        items: [
          { kind: 'badge', title: 'No Cleavage', subtitle: 'Cannot form 5-ring diester', tone: 'crimson' },
        ],
        shortNote: 'Non-vicinal 1,3-diols do NOT react with periodic acid.',
      },
    ],
    shortCaption:
      'Glycerol consumes 2 mol HIO₄ to give 2 HCHO + 1 HCOOH, whereas propane-1,3-diol lacks vicinal —OH groups and gives zero reaction.',
  },
};

/* ============================================================================
   LESSON 9.5 — VICTOR MEYER RBC, Zn-DUST & FULL CHAPTER SYNTHESIS
   ============================================================================ */

const LESSON_9_5_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-9-5-beats',
  beats: [
    // Beat 1: Victor Meyer RBC Sequence Ladder
    {
      kind: 'ladder',
      id: 'l95-b1-victor-meyer-rbc',
      title: 'Victor Meyer Test: 1° Red · 2° Blue · 3° Colorless ("RBC")',
      kicker: 'Idea 1 · P/I₂ → AgNO₂ (Must Be AgNO₂!) → HNO₂ → KOH',
      mode: 'ranked',
      directionLabel: 'α-Hydrogen Count on R—NO₂ Sets the Final KOH Color',
      rungs: [
        {
          id: 'l95-r1',
          molecule: { kind: 'linear', segments: [{ text: 'R—CH₂OH', unit: 'reactiveSite' }] },
          label: '1° Alcohol (2 α-H) → Nitrolic Acid',
          metric: 'Blood RED',
          strength: 100,
          tone: 'reactiveSite',
          highlight: true,
          note: 'R—C(=NOH)—NO₂ salt in KOH turns blood-RED',
        },
        {
          id: 'l95-r2',
          molecule: { kind: 'linear', segments: [{ text: 'R₂CH—OH', unit: 'incoming' }] },
          label: '2° Alcohol (1 α-H) → Pseudonitrole',
          metric: 'Deep BLUE',
          strength: 66,
          tone: 'incoming',
          highlight: true,
          note: 'R₂C(NO)—NO₂ turns deep BLUE in KOH',
        },
        {
          id: 'l95-r3',
          molecule: { kind: 'linear', segments: [{ text: 'R₃C—OH', unit: 'backbone' }] },
          label: '3° Alcohol (0 α-H) → No HNO₂ Rxn',
          metric: 'COLORLESS',
          strength: 22,
          tone: 'backbone',
          note: 'Zero α-H on R₃C—NO₂ → remains colorless',
        },
      ],
      shortCaption:
        'Use AgNO₂ (not KNO₂) to form covalent R—NO₂, then HNO₂ + KOH reads 1° Red, 2° Blue, and 3° Colorless ("RBC").',
    },

    // Beat 2: Zn-Dust Deoxygenation vs Pinacol vs Malaprade Compare
    {
      kind: 'compare',
      id: 'l95-b2-zndust-vs-cleavage',
      title: 'Zn-Dust Strips ONLY Phenolic —OH; Pinacol Shifts vs. HIO₄ Splits',
      kicker: 'Idea 2 · Keep Rearrangement Separate From C—C Bond Cleavage',
      branches: [
        {
          id: 'l95-br-zn',
          title: 'Phenols + Zn Dust, Δ (−ZnO)',
          reagentTag: 'Spares —CHO & —Me!',
          verdict: 'favored',
          verdictLabel: 'Ar—OH → Ar—H',
          items: [
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'CHO', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: 'Zn dust, Δ', topUnit: 'proton' },
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [{ vertex: 1, label: 'CHO', unit: 'reagent' }],
            },
          ],
          shortNote: 'PhOH → Benzene; Salicylaldehyde → Benzaldehyde!',
        },
        {
          id: 'l95-br-pin',
          title: 'Pinacol: H₂SO₄ vs. HIO₄',
          reagentTag: '6C Shift vs 3C Split',
          verdict: 'alt',
          verdictLabel: 'Pinacolone vs 2 Me₂CO',
          items: [
            {
              kind: 'badge',
              title: 'H₂SO₄ → Me₃CCOMe',
              subtitle: 'HIO₄ → 2 Me₂C=O!',
              tone: 'amber',
            },
          ],
          shortNote: 'Acid keeps all 6C connected; HIO₄ cleaves C2—C3 apart.',
        },
      ],
      shortCaption:
        'Hot Zn dust selectively removes phenolic —OH → —H + ZnO; always check whether carbons stay connected (Pinacol) or split (HIO₄).',
    },

    // Beat 3: 4-Step Stereocenter Retention Chain
    {
      kind: 'transformation',
      id: 'l95-b3-stereo-chain',
      title: 'Untouched Chiral Center Retains (R)/(S) Across Multi-Step Chains',
      kicker: 'Idea 3 · Count Both Flanking Chains Before Calling It Achiral!',
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Et', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '*CH(Me)', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'CH₂CH₂OH', unit: 'reactiveSite' },
          ],
          subLabel: '(R)-3-Methylpentan-1-ol',
        },
        {
          kind: 'arrow',
          top: 'PCC → MeMgBr',
          topUnit: 'reagent',
          bottom: 'Jones → WKR',
          bottomUnit: 'incoming',
        },
        {
          kind: 'linear',
          segments: [
            { text: 'Et', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '*CH(Me)', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'n-Pr', unit: 'reagent' },
          ],
          subLabel: '(R)-3-Methylhexane (ACTIVE ✓)',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'incoming', 'proton', 'reactiveSite', 'reagent'],
      shortCaption:
        'No bond to C3 breaks across all 4 steps, and flanking Et (2C) ≠ n-Pr (3C), so optical activity survives intact!',
    },
  ],
};

const WE_9_5_VISUALS: WorkedExampleVisualStageSpec = {
  id: 'we-9-5-visual',
  lockedVisual: {
    kind: 'transformation',
    id: 'we95-locked',
    title: 'Classifying 1°, 2°, 3° Alcohols (Victor Meyer) + Phenol + Zn Dust',
    kicker: 'Match Each Bottle to RBC Color & Deoxygenation Product',
    items: [
      { kind: 'badge', title: '1° · 2° · 3° ROH + PhOH', subtitle: '4 unlabeled bottles', tone: 'neutral' },
      { kind: 'arrow', top: 'Victor Meyer & Zn, Δ', topUnit: 'reagent' },
      { kind: 'masked', label: 'Colors & Zn Product ?', subLabel: 'Check RBC + Ar—H' },
    ],
    shortCaption:
      'Use Victor Meyer’s RBC sequence to separate the three alcohols and predict the product of phenol + hot Zn dust.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we95-unlocked',
    title: 'Victor Meyer Gives 1° Red / 2° Blue / 3° Colorless; Phenol + Zn → Benzene',
    kicker: 'Complete 4-Bottle Identification',
    branches: [
      {
        id: 'we95-br1',
        title: 'Victor Meyer Sequence',
        reagentTag: 'P/I₂ → AgNO₂ → HNO₂/KOH',
        verdict: 'favored',
        verdictLabel: 'R · B · C',
        items: [
          {
            kind: 'badge',
            title: '1° Red · 2° Blue',
            subtitle: '3° Colorless (0 α-H)',
            tone: 'teal',
          },
        ],
        shortNote: 'Butan-1-ol → Red, Butan-2-ol → Blue, t-BuOH → Colorless.',
      },
      {
        id: 'we95-br2',
        title: 'Phenol + Zn Dust, Δ',
        reagentTag: '−ZnO deoxygenation',
        verdict: 'alt',
        verdictLabel: 'Benzene (C₆H₆)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
          },
          { kind: 'arrow', top: 'Zn, Δ', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true },
        ],
        shortNote: 'Hot Zn dust removes phenolic —OH cleanly to give benzene.',
      },
    ],
    shortCaption:
      'Butan-1-ol turns red, butan-2-ol turns blue, tert-butanol stays colorless, and heating phenol with Zn dust yields benzene + ZnO.',
  },
};

/* ============================================================================
   REGISTRATION
   ============================================================================ */

export function registerUnit8And9Lessons(): void {
  registerLessonBeatVisuals({
    '8-1': LESSON_8_1_BEATS,
    '8-2': LESSON_8_2_BEATS,
    '9-1': LESSON_9_1_BEATS,
    '9-2': LESSON_9_2_BEATS,
    '9-3': LESSON_9_3_BEATS,
    '9-4': LESSON_9_4_BEATS,
    '9-5': LESSON_9_5_BEATS,
  });

  registerVisualWorkedExamples({
    'we-8-1': WE_8_1_VISUALS,
    'we-8-2': WE_8_2_VISUALS,
    'we-9-1': WE_9_1_VISUALS,
    'we-9-2': WE_9_2_VISUALS,
    'we-9-3': WE_9_3_VISUALS,
    'we-9-4': WE_9_4_VISUALS,
    'we-9-5': WE_9_5_VISUALS,
  });
}
