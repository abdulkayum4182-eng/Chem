/**
 * Wave 2 — Turn 3: Need-Based 5-Archetype SVG Visuals for Lessons 1.2–2.2
 * and Worked Examples we-1-2 through we-2-2 (6 lessons × 3 beats + 6 WE × 2 stages = 30 visuals).
 *
 * Archetype selection is strictly need-based:
 *  - Symmetry / precursor counting → `gallery` + `ladder`
 *  - Reagent priority & chemoselectivity → `ladder` (`ranked` & interactive `matrix`) + `compare`
 *  - Genuine bond-making / bond-breaking electron flow → `mechanism` (chemically-honest curved arrows)
 *  - Single-step site selectivity / steric contrast → `transformation` / `compare`
 *  - Worked Example locked states → unspoiled `transformation` with `masked` product box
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
   LESSON 1.2 — RETRO-GRIGNARD PRECURSOR COUNTING
   ============================================================================ */

const LESSON_1_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-1-2-beats',
  beats: [
    // Beat 1: Gallery of the 2 unique R—Br precursors of propane
    {
      kind: 'gallery',
      id: 'l12-b1-propane-precursors',
      title: 'Retro-Grignard Precursors of Propane',
      kicker: 'Idea 1 · Retro-Grignard Symmetry',
      groups: [
        {
          id: 'l12-g-propane',
          heading: 'Replace any unique C—H of propane with C—Br',
          subtotalLabel: '2 unique R—Br',
          cards: [
            {
              id: 'l12-c-1br',
              molecule: {
                kind: 'linear',
                fontSize: 16.5,
                segments: [
                  { text: 'CH₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                  { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                  { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                  { text: 'Br', unit: 'reactiveSite' },
                ],
              },
              name: '1-Bromopropane (1°)',
              countBadge: 'Terminal C1 = C3',
              highlight: true,
              note: 'Both ends are identical by symmetry',
            },
            {
              id: 'l12-c-2br',
              molecule: {
                kind: 'linear',
                fontSize: 16.5,
                segments: [
                  { text: 'CH₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                  { text: 'CH(', unit: 'backbone' },
                  { text: 'Br', unit: 'reactiveSite' },
                  { text: ')', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                  { text: 'CH₃', unit: 'backbone' },
                ],
              },
              name: '2-Bromopropane (2°)',
              countBadge: 'Center C2',
              highlight: true,
              note: 'Secondary internal carbon',
            },
          ],
        },
      ],
      totalSummary: {
        label: 'Propane R—Br Precursors',
        formula: '1° end + 2° middle =',
        value: '2 unique halides',
      },
      shortCaption:
        'Each chemically distinct C—H set in an alkane maps 1-to-1 onto a unique R—X precursor that regenerates it via Mg / H₂O.',
      detailNote:
        'Because R—Br → R—MgBr → R—H never rearranges the carbon skeleton, counting valid R—X precursors is identical to counting unique monohalogenation sites on the target alkane.',
    },

    // Beat 2: Ranked symmetry-counting ladder (Ethane 1 → Propane 2 → Isopentane 4 → Methylcyclohexane 5)
    {
      kind: 'ladder',
      id: 'l12-b2-symmetry-ladder',
      title: 'Unique R—X Precursors by Alkane Symmetry',
      kicker: 'Idea 2 · Rapid Symmetry Benchmarks',
      mode: 'ranked',
      directionLabel: 'Fewest unique C—H sets → Most unique sets',
      rungs: [
        {
          id: 'l12-r-ethane',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'CH₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₃', unit: 'backbone' },
            ],
          },
          label: 'Ethane',
          metric: '1 unique R—X',
          strength: 22,
          tone: 'backbone',
          note: 'All 6 H atoms equivalent',
        },
        {
          id: 'l12-r-propane',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'Me', unit: 'backbone' },
            ],
          },
          label: 'Propane',
          metric: '2 unique R—X',
          strength: 42,
          tone: 'reagent',
          note: 'C1/C3 (1°) and C2 (2°)',
        },
        {
          id: 'l12-r-isopentane',
          molecule: {
            kind: 'linear',
            fontSize: 15,
            segments: [
              { text: 'Me₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'Me', unit: 'backbone' },
            ],
          },
          label: 'Isopentane',
          metric: '4 unique R—X',
          strength: 76,
          tone: 'incoming',
          note: '2 eq. Me on C2 + C2 + C3 + C4',
        },
        {
          id: 'l12-r-mecyclohex',
          molecule: {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 1, label: 'Me', unit: 'incoming' }],
          },
          label: 'Methylcyclohexane',
          metric: '5 unique R—X',
          strength: 95,
          tone: 'reactiveSite',
          highlight: true,
          note: 'Me + C1 + ortho + meta + para',
        },
      ],
      shortCaption:
        'Mirror planes merge ring positions: methylcyclohexane has 5 unique sites (Me, C1, C2/C6, C3/C5, C4), not 7.',
      detailNote:
        'Draw a mirror plane through C1–C4 of methylcyclohexane. C2 equals C6 (ortho pair) and C3 equals C5 (meta pair), collapsing 7 carbons into 5 structurally distinct R—X isomers.',
      trapNote:
        'Always check whether the exam asks for structural isomers only or includes stereoisomers (chiral centers * double the count!).',
    },

    // Beat 3: Compare normal C—D exact tagging vs acidic ≡C—D / N—D proton-relay trap
    {
      kind: 'compare',
      id: 'l12-b3-cd-relay-trap',
      title: 'Exact C—D Tagging vs. Acidic Proton-Relay Trap',
      kicker: 'Idea 3 · Deuterium Site Retention',
      branches: [
        {
          id: 'l12-br-normal',
          title: 'Normal Alkyl Halide + D₂O',
          reagentTag: 'No acidic H',
          verdict: 'favored',
          verdictLabel: 'Exact site',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent', anchor: 'r', bondAnchor: 'cmg' },
                { text: 'MgBr', unit: 'reagent' },
              ],
            },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'D', unit: 'proton', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'd', bondAnchor: 'dod' },
                { text: 'OD', unit: 'reactiveSite', anchor: 'od' },
              ],
            },
            { kind: 'arrow', top: 'quench', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
                { text: 'D', unit: 'proton' },
              ],
              subLabel: 'D locks on C—Mg',
              subLabelUnit: 'proton',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'cmg' }, to: { item: 2, anchor: 'd' }, bend: 'up' },
            { from: { item: 2, anchor: 'dod' }, to: { item: 2, anchor: 'od' }, bend: 'down' },
          ],
          shortNote: 'D replaces —Br at the exact carbon where Mg inserted.',
        },
        {
          id: 'l12-br-relay',
          title: 'Terminal Alkyne / Amine Present',
          reagentTag: '≡C—H / —NH',
          verdict: 'blocked',
          verdictLabel: 'Relay trap',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'HC≡C', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
                { text: 'MgBr', unit: 'reagent' },
              ],
            },
            { kind: 'arrow', top: 'H⁺ relay', topUnit: 'reactiveSite', bottom: 'then D₂O', bottomUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'D', unit: 'proton', bondAfter: 'single', bondUnit: 'proton' },
                { text: 'C≡C', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'R—H', unit: 'backbone' },
              ],
              subLabel: 'D lands on ≡C!',
              subLabelUnit: 'reactiveSite',
            },
          ],
          shortNote: 'Alkyl carbanion steals acidic ≡C—H first; D₂O then deuterates ≡C⁻.',
        },
      ],
      shortCaption:
        'D₂O marks the exact C—Mg carbon unless an acidic proton (≡C—H, —OH, —NH) intercepts the carbanion first.',
      trapNote:
        'Never blindly swap —Br → —D when an unprotected —OH, —NH, or terminal alkyne ≡C—H sits in the same molecule!',
    },
  ],
};

const WE_1_2_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-1-2',
  lockedVisual: {
    kind: 'transformation',
    id: 'we12-locked',
    title: 'Retro-Grignard Target: 2-Methylbutane',
    kicker: 'Count Unique Carbon Positions',
    items: [
      {
        kind: 'masked',
        label: '? unique R—Br',
        subLabel: 'Decide below',
      },
      {
        kind: 'arrow',
        top: '(1) Mg / Et₂O',
        topUnit: 'reagent',
        bottom: '(2) H₂O',
        bottomUnit: 'proton',
      },
      {
        kind: 'linear',
        segments: [
          { text: '(CH₃)₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₃', unit: 'backbone' },
        ],
        subLabel: '2-Methylbutane',
      },
    ],
    shortCaption:
      'Count how many chemically non-equivalent C—H sets exist on 2-methylbutane before revealing all isomers.',
  },
  unlockedVisual: {
    kind: 'gallery',
    id: 'we12-unlocked',
    title: 'All 4 Unique R—Br Precursors of 2-Methylbutane',
    kicker: 'Symmetry Count Verified',
    groups: [
      {
        id: 'we12-g-all',
        heading: '4 distinct C—H positions → 4 structural monobromoalkanes',
        subtotalLabel: '4 unique R—Br',
        cards: [
          {
            id: 'we12-c1',
            molecule: {
              kind: 'linear',
              fontSize: 15,
              segments: [
                { text: 'Br', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'CH₂CH(Me)', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'Et', unit: 'backbone' },
              ],
            },
            name: 'Set 1 · 1-Bromo (C1/C1′)',
            countBadge: '1° (2 eq. Me)',
            highlight: true,
          },
          {
            id: 'we12-c2',
            molecule: {
              kind: 'tetrahedral',
              top: { text: 'Br', unit: 'reactiveSite' },
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Et', unit: 'backbone' },
              bottom: { text: 'Me', unit: 'backbone' },
            },
            name: 'Set 2 · 2-Bromo (C2)',
            countBadge: '3° center',
            highlight: true,
          },
          {
            id: 'we12-c3',
            molecule: {
              kind: 'linear',
              fontSize: 15,
              segments: [
                { text: 'Me₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH(', unit: 'backbone' },
                { text: 'Br', unit: 'reactiveSite' },
                { text: ')Me', unit: 'backbone' },
              ],
            },
            name: 'Set 3 · 3-Bromo (C3)',
            countBadge: '2° center',
            highlight: true,
          },
          {
            id: 'we12-c4',
            molecule: {
              kind: 'linear',
              fontSize: 15,
              segments: [
                { text: 'Me₂CHCH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'Br', unit: 'reactiveSite' },
              ],
            },
            name: 'Set 4 · 4-Bromo (C4)',
            countBadge: '1° ethyl end',
            highlight: true,
          },
        ],
      },
    ],
    totalSummary: {
      label: 'Total Structural R—Br Precursors',
      formula: 'C1/C1′ + C2 + C3 + C4 =',
      value: '4 isomers',
    },
    shortCaption:
      'Free rotation makes the two C2 methyls identical, leaving exactly 4 distinct structural R—Br precursors.',
    detailNote:
      'Notice C3 becomes chiral in 2-bromo-3-methylbutane — if an exam asks for total stereoisomers including R/S, add +1 for the enantiomer pair (giving 5 stereoisomers total).',
  },
};

/* ============================================================================
   LESSON 1.3 — ACTIVE-H QUENCHING & STOICHIOMETRY
   ============================================================================ */

const LESSON_1_3_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-1-3-beats',
  beats: [
    // Beat 1: Golden Grignard Priority Ladder (Active H >> Carbonyl π* >> Epoxide/R—X σ*)
    {
      kind: 'ladder',
      id: 'l13-b1-priority-ladder',
      title: 'The Golden Grignard Priority Ladder',
      kicker: 'Idea 1 · Acid–Base Always Wins First',
      mode: 'ranked',
      directionLabel: 'Fastest reaction (diffusion-controlled) → Slowest',
      rungs: [
        {
          id: 'l13-r-acidbase',
          molecule: {
            kind: 'linear',
            fontSize: 16,
            segments: [
              { text: 'O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'proton' },
              { text: 'H', unit: 'proton' },
              { text: ' / ', unit: 'backbone' },
              { text: '≡C', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
              { text: 'H', unit: 'proton' },
            ],
          },
          label: '1. Active H (Acid–Base)',
          metric: 'Instant → RH↑',
          strength: 100,
          tone: 'proton',
          highlight: true,
          note: '—COOH, —OH, —NH, —SH, ≡C—H',
        },
        {
          id: 'l13-r-carbonyl',
          molecule: {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'H', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          label: '2. Carbonyl π* (C=O)',
          metric: 'Fast Nu⁻ addⁿ',
          strength: 72,
          tone: 'incoming',
          note: 'RCHO > R₂CO > RCOOR′',
        },
        {
          id: 'l13-r-epoxide',
          molecule: {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          },
          label: '3. Epoxide / R—X (σ*)',
          metric: 'Slowest Sₙ2',
          strength: 38,
          tone: 'reagent',
          note: 'Strained ring > unactivated R—X',
        },
      ],
      shortCaption:
        'A Grignard reagent is a super-base (pKₐ ~50): it ALWAYS deprotonates every active H before attacking any C=O or C—X.',
      detailNote:
        'Proton transfer has near-zero activation barrier and releases gaseous alkane (e.g. CH₄↑ from CH₃MgBr), driving quenching irreversibly to completion.',
      trapNote:
        'Even 1 eq of CH₃MgBr on a hydroxy-ketone attacks —OH first — never the ketone!',
    },

    // Beat 2: Stoichiometry Comparator (1 mol Active-H / Aldehyde vs 2 mol Ester / Acid Chloride)
    {
      kind: 'compare',
      id: 'l13-b2-stoichiometry',
      title: '1 Mole vs. 2 Moles of CH₃MgBr Consumed',
      kicker: 'Idea 2 · Counting Equivalents & CH₄ Gas',
      branches: [
        {
          id: 'l13-br-1mol',
          title: 'Active H or Aldehyde / Ketone',
          reagentTag: '1 eq CH₃MgBr',
          verdict: 'alt',
          verdictLabel: '1 mol',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'R—O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'proton', anchor: 'o', bondAnchor: 'oh' },
                { text: 'H', unit: 'proton', anchor: 'h' },
              ],
            },
            { kind: 'plus' },
            {
              kind: 'reagent',
              text: 'CH₃',
              unit: 'incoming',
              charge: 'd-',
              anchor: 'me',
            },
            { kind: 'arrow', top: '1:1', topUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'CH₄', unit: 'proton', gasUp: true },
              ],
              subLabel: '22.4 L at STP',
              subLabelUnit: 'proton',
            },
          ],
          curvedArrows: [
            { from: { item: 2, anchor: 'me' }, to: { item: 0, anchor: 'h' }, bend: 'up' },
            { from: { item: 0, anchor: 'oh' }, to: { item: 0, anchor: 'o' }, bend: 'down' },
          ],
          shortNote: '1 active H = 1 mol CH₃MgBr = 1 mol CH₄↑ (22.4 L STP).',
        },
        {
          id: 'l13-br-2mol',
          title: 'Ester or Acid Chloride (SₙAE)',
          reagentTag: '2 eq CH₃MgBr',
          verdict: 'favored',
          verdictLabel: '2 mol',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OMe', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: '2 eq MeMgBr', topUnit: 'incoming', bottom: 'then H₂O', bottomUnit: 'proton' },
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Me', unit: 'incoming' },
              subLabel: '0 mol CH₄↑',
            },
          ],
          shortNote: 'Leaving group —OMe exits after 1st eq; 2nd eq hits ketone.',
        },
      ],
      shortCaption:
        'Separate total CH₃MgBr consumed from CH₄ evolved: only active H generates CH₄ gas, while esters consume 2 eq with zero CH₄.',
    },

    // Beat 3: Interactive 3-Reagent Chemoselectivity Matrix!
    {
      kind: 'ladder',
      id: 'l13-b3-active-h-matrix',
      title: 'Active-H & Functional-Group Selectivity Matrix',
      kicker: 'Idea 3 · Compare Reagents Across Groups',
      mode: 'matrix',
      reagents: [
        { id: '1eq-grig', label: '1 eq CH₃MgBr', subLabel: 'Base first', tone: 'proton' },
        { id: 'xs-grig', label: 'Excess CH₃MgBr', subLabel: 'All sites', tone: 'incoming' },
        { id: 'nabh4', label: 'NaBH₄ / MeOH', subLabel: 'Mild H⁻', tone: 'reagent' },
      ],
      targets: [
        {
          id: 't-cooh',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'COO', unit: 'reactiveSite' },
              { text: 'H', unit: 'proton' },
            ],
          },
          label: 'Carboxylic Acid',
          outcomes: {
            '1eq-grig': { status: 'reacts', productLabel: 'RCOO⁻ + 1 CH₄↑' },
            'xs-grig': { status: 'partial', productLabel: 'Stops at RCOO⁻!' },
            nabh4: { status: 'inert', productLabel: 'No reduction' },
          },
        },
        {
          id: 't-oh',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'O', unit: 'reactiveSite' },
              { text: 'H', unit: 'proton' },
            ],
          },
          label: 'Alcohol (—OH)',
          outcomes: {
            '1eq-grig': { status: 'reacts', productLabel: 'RO⁻ + 1 CH₄↑' },
            'xs-grig': { status: 'reacts', productLabel: 'RO⁻ + 1 CH₄↑' },
            nabh4: { status: 'inert', productLabel: 'Inert (solvent!)' },
          },
        },
        {
          id: 't-amide',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'RCON', unit: 'backbone' },
              { text: 'H₂', unit: 'proton' },
            ],
          },
          label: '1° Amide',
          outcomes: {
            '1eq-grig': { status: 'reacts', productLabel: 'RCONH⁻ + 1 CH₄↑' },
            'xs-grig': { status: 'partial', productLabel: '2 CH₄↑ (no addⁿ)' },
            nabh4: { status: 'inert', productLabel: 'No reaction' },
          },
        },
        {
          id: 't-nitrile',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C', unit: 'backbone', bondAfter: 'triple', bondUnit: 'reagent' },
              { text: 'N', unit: 'reagent' },
            ],
          },
          label: 'Nitrile (No H)',
          outcomes: {
            '1eq-grig': { status: 'reacts', productLabel: 'Imine → Ketone' },
            'xs-grig': { status: 'partial', productLabel: 'Stops at Ketone!' },
            nabh4: { status: 'inert', productLabel: 'No reaction' },
          },
        },
      ],
      shortCaption:
        'Tap each reagent tab to compare how active-H acids/amides stop Grignards via deprotonation while nitriles stop cleanly at ketones.',
      detailNote:
        'Once —COOH loses H⁺, the anionic carboxylate R—COO⁻MgBr⁺ repels incoming CH₃ᵟ⁻ — so even excess Grignard halts at 1 mol CH₄ evolved (unlike R—Li, which can add to RCOO⁻Li⁺!).',
    },
  ],
};

const WE_1_3_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-1-3',
  lockedVisual: {
    kind: 'transformation',
    id: 'we13-locked',
    title: 'Active-H Count: 4-Hydroxybutanoic Acid',
    kicker: 'Predict Methane Evolved',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'H', unit: 'proton' },
          { text: 'O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
          { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COO', unit: 'reactiveSite' },
          { text: 'H', unit: 'proton' },
        ],
        subLabel: '2 active protons',
        subLabelUnit: 'proton',
      },
      {
        kind: 'arrow',
        top: 'CH₃MgBr (excess)',
        topUnit: 'incoming',
        bottom: 'dry Et₂O',
        bottomUnit: 'reagent',
      },
      {
        kind: 'masked',
        label: '? mol CH₄↑',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Spot both active H atoms (amber) and decide whether excess CH₃MgBr attacks the carboxylate after deprotonation.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we13-unlocked',
    title: 'Double Deprotonation Stops at Carboxylate Salt',
    kicker: '2-Step Acid–Base Mechanism',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'HO', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'COOH', unit: 'proton' },
          ],
        },
        { kind: 'arrow', top: '2 eq CH₃MgBr', topUnit: 'incoming' },
        {
          kind: 'linear',
          segments: [
            { text: '⁻O—(CH₂)₃—COO⁻', unit: 'reactiveSite' },
          ],
        },
        { kind: 'plus' },
        {
          kind: 'linear',
          segments: [{ text: '2 CH₄', unit: 'proton', gasUp: true }],
          subLabel: '44.8 L STP',
          subLabelUnit: 'proton',
        },
      ],
    },
    rows: [
      {
        id: 'we13-step1',
        stepNumber: 1,
        title: '1st CH₃MgBr Deprotonates —COOH (pKₐ ~5)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HO(CH₂)₃COO', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton', anchor: 'coo', bondAnchor: 'ohBond' },
              { text: 'H', unit: 'proton', anchor: 'h1' },
            ],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'CH₃', unit: 'incoming', charge: 'd-', lonePair: 'left', anchor: 'me1' },
          { kind: 'arrow', top: 'fast H⁺', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'HO(CH₂)₃COO', unit: 'reactiveSite', charge: '-' },
            ],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me1' }, to: { item: 0, anchor: 'h1' }, bend: 'up' },
          { from: { item: 0, anchor: 'ohBond' }, to: { item: 0, anchor: 'coo' }, bend: 'down' },
        ],
        shortCaption:
          'Most acidic —COOH proton transfers first, evolving 1 mol CH₄ and creating an electron-rich carboxylate —COO⁻.',
      },
      {
        id: 'we13-step2',
        stepNumber: 2,
        title: '2nd CH₃MgBr Deprotonates —OH, Then Halts Cold',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'proton', anchor: 'h2', bondAnchor: 'hoBond' },
              { text: 'O(CH₂)₃COO⁻', unit: 'reactiveSite', anchor: 'o2' },
            ],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'CH₃', unit: 'incoming', charge: 'd-', anchor: 'me2' },
          { kind: 'arrow', top: '2nd eq', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [{ text: '⁻O(CH₂)₃COO⁻', unit: 'reactiveSite' }],
            subLabel: 'Repels 3rd CH₃⁻',
            subLabelUnit: 'reactiveSite',
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me2' }, to: { item: 0, anchor: 'h2' }, bend: 'up' },
          { from: { item: 0, anchor: 'hoBond' }, to: { item: 0, anchor: 'o2' }, bend: 'down' },
        ],
        shortCaption:
          '2nd CH₃MgBr quenches the alcohol —OH (total = 2 mol CH₄↑); anionic —COO⁻ blocks any 3rd Grignard attack.',
        trapNote:
          'Total CH₃MgBr consumed = 2 mol (NOT 3 or 4), because RMgX cannot add to a carboxylate salt.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
  },
};

/* ============================================================================
   LESSON 1.4 — DIRECT CARBONYL ADDITION & ISOMER COUNTING
   ============================================================================ */

const LESSON_1_4_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-1-4-beats',
  beats: [
    // Beat 1: Genuine 2-step curved-arrow nucleophilic addition to a carbonyl
    {
      kind: 'mechanism',
      id: 'l14-b1-carbonyl-addn',
      title: 'Direct Nucleophilic Addition to C=O',
      kicker: 'Idea 1 · Why Ketones Consume Only 1 eq',
      overallReaction: {
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'R', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '(1) R′MgBr', topUnit: 'incoming', bottom: '(2) H₂O', bottomUnit: 'proton' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'R′', unit: 'incoming' },
            bottom: { text: 'R', unit: 'backbone' },
            subLabel: '3° Alcohol',
          },
        ],
      },
      rows: [
        {
          id: 'l14-step1',
          stepNumber: 1,
          title: 'R′ᵟ⁻ Attacks Electrophilic C=O π*',
          items: [
            { kind: 'reagent', text: 'R′', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'nu' },
            { kind: 'plus' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R', unit: 'backbone' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double', charge: 'd-' },
              centerCharge: 'd+',
            },
            { kind: 'arrow', top: 'Nu⁻ addⁿ', topUnit: 'incoming' },
            {
              kind: 'tetrahedral',
              top: { text: 'O', unit: 'reactiveSite', charge: '-' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R′', unit: 'incoming' },
              bottom: { text: 'R', unit: 'backbone' },
              subLabel: 'No leaving group',
              subLabelUnit: 'reactiveSite',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nu' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
            { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
          ],
          shortCaption:
            'R′ᵟ⁻ adds once to Cᵟ⁺ and breaks the π-bond; with no leaving group (H⁻ or R⁻ won’t leave), the alkoxide halts at 1 eq.',
        },
        {
          id: 'l14-step2',
          stepNumber: 2,
          title: 'Aqueous Workup Protonates Alkoxide',
          items: [
            {
              kind: 'tetrahedral',
              top: { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R′', unit: 'incoming' },
              bottom: { text: 'R', unit: 'backbone' },
            },
            { kind: 'plus' },
            {
              kind: 'linear',
              segments: [
                { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'h', bondAnchor: 'oh' },
                { text: 'OH', unit: 'reactiveSite', anchor: 'o' },
              ],
            },
            { kind: 'arrow', top: 'workup', topUnit: 'proton' },
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R′', unit: 'incoming' },
              bottom: { text: 'R', unit: 'backbone' },
              subLabel: '3° Alcohol',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'topAtom' }, to: { item: 2, anchor: 'h' }, bend: 'up' },
            { from: { item: 2, anchor: 'oh' }, to: { item: 2, anchor: 'o' }, bend: 'down' },
          ],
          shortCaption:
            'H₂O protonates O⁻ to furnish the alcohol: HCHO → 1°, RCHO → 2°, and ketones → 3° alcohol.',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
    },

    // Beat 2: Chemoselective π* >> σ* Transformation (ketone beats unactivated C—Cl; D₂O gives —OD)
    {
      kind: 'transformation',
      id: 'l14-b2-pi-beats-sigma',
      title: 'Chemoselectivity: Carbonyl π* Beats Unactivated C—Cl σ*',
      kicker: 'Idea 2 · Bifunctional Site Selection',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: '(CH₂)₃Cl', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          subLabel: 'π* reacts; C—Cl intact',
          subLabelUnit: 'reactiveSite',
        },
        {
          kind: 'arrow',
          top: '(1) 1 eq MeMgBr',
          topUnit: 'incoming',
          bottom: '(2) D₂O',
          bottomUnit: 'proton',
        },
        {
          kind: 'tetrahedral',
          top: { text: 'OD', unit: 'proton' },
          left: { text: 'Me', unit: 'backbone' },
          right: { text: '(CH₂)₃Cl', unit: 'backbone' },
          bottom: { text: 'Me', unit: 'incoming' },
          subLabel: '3° —OD; C—Cl untouched',
          subLabelUnit: 'incoming',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton'],
      shortCaption:
        'With 1 eq CH₃MgBr, polar ketone C=O (π*) reacts far faster than an unactivated sp³ C—Cl (σ*); D₂O workup gives —OD.',
      detailNote:
        'Unactivated primary alkyl halides resist Sₙ2 by RMgX at room temperature, so the halide handle survives cleanly for later cyclization if desired.',
    },

    // Beat 3: Compare Symmetrical (achiral) vs Unsymmetrical (chiral * ± racemate) carbonyl addition
    {
      kind: 'compare',
      id: 'l14-b3-stereocenter-compare',
      title: 'When Does Carbonyl Addition Create a Chiral Center (*)?',
      kicker: 'Idea 3 · Stereochemistry & Racemic Pairs',
      branches: [
        {
          id: 'l14-br-achiral',
          title: 'Two Identical Groups → Achiral',
          reagentTag: 'Acetone + MeMgBr',
          verdict: 'alt',
          verdictLabel: '1 product',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Me', unit: 'backbone' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: 'MeMgBr / H₂O', topUnit: 'incoming' },
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Me', unit: 'backbone' },
              subLabel: 't-BuOH (achiral)',
            },
          ],
          shortNote: 'Three identical Me groups → zero chiral centers (1 compound).',
        },
        {
          id: 'l14-br-chiral',
          title: 'Four Different Groups → Chiral * (±)',
          reagentTag: 'EtCHO + MeMgBr',
          verdict: 'favored',
          verdictLabel: '2 enantiomers',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'Et', unit: 'backbone' },
              right: { text: 'H', unit: 'proton' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: 'MeMgBr / H₂O', topUnit: 'incoming' },
            {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Et', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
              subLabel: '(±)-Butan-2-ol',
              subLabelUnit: 'proton',
            },
          ],
          shortNote: 'Planar C=O is attacked 50:50 from top & bottom → racemic (±).',
        },
      ],
      shortCaption:
        'Attack on planar sp² C=O happens equally from both faces: if 4 distinct groups end up on carbon, count 2 enantiomers (d/l).',
      trapNote:
        'Check if the incoming R′ matches an existing group on the ketone (e.g. Et—CO—Me + MeMgBr gives achiral, whereas EtCHO + MeMgBr is chiral!).',
    },
  ],
};

const WE_1_4_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-1-4',
  lockedVisual: {
    kind: 'transformation',
    id: 'we14-locked',
    title: 'Bifunctional Target: 5-Bromopentan-2-one',
    kicker: 'Ketone π* vs. Primary C—Br σ*',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Me', unit: 'backbone' },
        right: { text: '(CH₂)₃Br', unit: 'reactiveSite' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        subLabel: 'Two electrophilic sites',
      },
      {
        kind: 'arrow',
        top: '(1) 1 eq MeMgBr',
        topUnit: 'incoming',
        bottom: '(2) H₂O',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Major Product ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Compare the two electrophilic handles (ketone C=O vs. primary C—Br) and predict where 1 eq CH₃MgBr attacks.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we14-unlocked',
    title: 'Selective Addition to Ketone Leaves C—Br Intact',
    kicker: 'π* >> σ* Mechanism',
    overallReaction: {
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: '(CH₂)₃Br', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        { kind: 'arrow', top: '1 eq MeMgBr', topUnit: 'incoming', bottom: 'H₂O', bottomUnit: 'proton' },
        {
          kind: 'tetrahedral',
          top: { text: 'OH', unit: 'reactiveSite' },
          left: { text: 'Me', unit: 'backbone' },
          right: { text: '(CH₂)₃Br', unit: 'backbone' },
          bottom: { text: 'Me', unit: 'incoming' },
          subLabel: '3° Alcohol',
        },
      ],
    },
    rows: [
      {
        id: 'we14-step1',
        stepNumber: 1,
        title: 'CH₃ᵟ⁻ Attacks Ketone C=O (C—Br Spectators)',
        items: [
          { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: '(CH₂)₃Br', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double', charge: 'd-' },
            centerCharge: 'd+',
          },
          { kind: 'arrow', top: 'π* wins', topUnit: 'incoming' },
          {
            kind: 'tetrahedral',
            top: { text: 'O', unit: 'reactiveSite', charge: '-' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: '(CH₂)₃Br', unit: 'backbone' },
            bottom: { text: 'Me', unit: 'incoming' },
            subLabel: 'Alkoxide',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
        ],
        shortCaption:
          'Lower-energy sp² C=O π* LUMO captures CH₃ᵟ⁻ cleanly while the unactivated primary C—Br bond stays intact.',
      },
      {
        id: 'we14-step2',
        stepNumber: 2,
        title: 'H₂O Workup Yields 5-Bromo-2-methylpentan-2-ol',
        items: [
          {
            kind: 'tetrahedral',
            top: { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: '(CH₂)₃Br', unit: 'backbone' },
            bottom: { text: 'Me', unit: 'incoming' },
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'h', bondAnchor: 'oh' },
              { text: 'OH', unit: 'reactiveSite', anchor: 'o' },
            ],
          },
          { kind: 'arrow', top: 'H₂O', topUnit: 'proton' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'Me', unit: 'backbone' },
            right: { text: '(CH₂)₃Br', unit: 'backbone' },
            bottom: { text: 'Me', unit: 'incoming' },
            subLabel: 'C—Br preserved',
            subLabelUnit: 'reagent',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'topAtom' }, to: { item: 2, anchor: 'h' }, bend: 'up' },
          { from: { item: 2, anchor: 'oh' }, to: { item: 2, anchor: 'o' }, bend: 'down' },
        ],
        shortCaption:
          'Protonation gives 5-bromo-2-methylpentan-2-ol — a classic 3° alcohol with the primary bromide untouched.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
  },
};

/* ============================================================================
   LESSON 1.5 — STERIC β-HYDRIDE REDUCTION & ALCOHOL RETROSYNTHESIS
   ============================================================================ */

const LESSON_1_5_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-1-5-beats',
  beats: [
    // Beat 1: Steric β-hydride reduction transformation (bulky ketone + β-H Grignard → 2° alcohol + alkene)
    {
      kind: 'transformation',
      id: 'l15-b1-beta-hydride',
      title: 'Steric Crowding Triggers β-Hydride Reduction',
      kicker: 'Idea 1 · Cyclic 6-Ring H⁻ Transfer',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'i-Pr', unit: 'backbone' },
          right: { text: 'i-Pr', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          subLabel: 'Bulky ketone',
        },
        {
          kind: 'arrow',
          top: '(1) i-PrMgCl (β-H)',
          topUnit: 'proton',
          bottom: '(2) H₂O',
          bottomUnit: 'reagent',
        },
        {
          kind: 'tetrahedral',
          top: { text: 'OH', unit: 'reactiveSite' },
          left: { text: 'i-Pr', unit: 'backbone' },
          right: { text: 'i-Pr', unit: 'backbone' },
          bottom: { text: 'H', unit: 'proton' },
          subLabel: '2° Alcohol',
          subLabelUnit: 'proton',
        },
        { kind: 'plus' },
        {
          kind: 'linear',
          segments: [
            { text: 'MeCH', unit: 'reagent', bondAfter: 'double', bondUnit: 'reagent' },
            { text: 'CH₂', unit: 'reagent', gasUp: true },
          ],
          subLabel: 'Propene',
          subLabelUnit: 'reagent',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'proton', 'reagent'],
      shortCaption:
        'When both ketone and Grignard are bulky, a β-H transfers as H⁻ via a 6-ring TS — giving a 2° alcohol + alkene instead of C—C addition.',
      detailNote:
        'Mg coordinates carbonyl oxygen while a β-hydrogen from i-PrMgCl delivers hydride to the carbonyl carbon, eliminating propene cleanly (analogous to Meerwein–Ponndorf–Verley reduction).',
      trapNote:
        'If the bulky Grignard lacks β-hydrogens (e.g. MeMgBr or PhMgBr on a crowded α-H ketone), it deprotonates α-H instead (enolization)!',
    },

    // Beat 2: Compare disconnecting a 3° alcohol with 3 different groups vs 2 identical groups
    {
      kind: 'compare',
      id: 'l15-b2-retro-3deg',
      title: 'Disconnecting 3° Alcohols: Counting Grignard Routes',
      kicker: 'Idea 2 · Retrosynthetic Bond Cuts',
      branches: [
        {
          id: 'l15-br-3diff',
          title: '3 Different Groups (R¹ ≠ R² ≠ R³)',
          reagentTag: '3 Ketone Routes',
          verdict: 'favored',
          verdictLabel: '3 pairs',
          items: [
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Et', unit: 'incoming' },
              bottom: { text: 'Ph', unit: 'reagent' },
              subLabel: 'Cut any 1 C—C',
            },
            { kind: 'arrow', style: 'dashed', top: 'retro', topUnit: 'incoming' },
            {
              kind: 'badge',
              title: '3 Ketone + RMgX',
              subtitle: 'Me⁻ | Et⁻ | Ph⁻',
              tone: 'violet',
            },
          ],
          shortNote: 'Each of the 3 distinct C—C bonds gives 1 ketone + Grignard pair.',
        },
        {
          id: 'l15-br-2same',
          title: '2 Identical Groups (R¹ = R² ≠ R³)',
          reagentTag: 'Ketone OR Ester',
          verdict: 'alt',
          verdictLabel: '2K + 1 Ester',
          items: [
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Me', unit: 'incoming' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Ph', unit: 'backbone' },
              subLabel: 'Two identical Me',
            },
            { kind: 'arrow', style: 'dashed', top: '2× cut', topUnit: 'reagent' },
            {
              kind: 'badge',
              title: 'PhCOOMe + 2 Me⁻',
              subtitle: 'Plus 2 ketone routes',
              tone: 'teal',
            },
          ],
          shortNote: 'Cut both identical Me bonds at once → ester + 2 eq MeMgBr!',
        },
      ],
      shortCaption:
        'Cut one C—C bond on C—OH for a ketone route; cut TWO identical C—C bonds simultaneously to uncover the ester + 2 eq RMgX route.',
    },

    // Beat 3: Ranked retrosynthesis shortcut ladder (1° / 2° / 3° alcohols)
    {
      kind: 'ladder',
      id: 'l15-b3-retro-shortcuts',
      title: 'Instant Alcohol Retrosynthesis Map',
      kicker: 'Idea 3 · Match Alcohol Class to Electrophile',
      mode: 'ranked',
      directionLabel: '1° Alcohol → 2° Alcohol → 3° Alcohol',
      rungs: [
        {
          id: 'l15-r-1deg',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'incoming', bondAfter: 'single', bondUnit: 'incoming' },
              { text: 'CH₂OH', unit: 'reactiveSite' },
            ],
          },
          label: '1° Alcohol (+1C / +2C)',
          metric: 'HCHO or Oxirane',
          strength: 45,
          tone: 'reagent',
          note: 'HCHO (+1C) · Epoxide (+2C)',
        },
        {
          id: 'l15-r-2deg',
          molecule: {
            kind: 'linear',
            fontSize: 15.5,
            segments: [
              { text: 'R', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'incoming' },
              { text: 'R′', unit: 'incoming' },
            ],
          },
          label: '2° Alcohol',
          metric: 'RCHO + R′MgX',
          strength: 72,
          tone: 'incoming',
          note: 'Or HCOOR + 2 eq RMgX (if R = R′)',
        },
        {
          id: 'l15-r-3deg',
          molecule: {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'R¹', unit: 'backbone' },
            right: { text: 'R²', unit: 'incoming' },
            bottom: { text: 'R³', unit: 'reagent' },
          },
          label: '3° Alcohol',
          metric: 'Ketone / Ester',
          strength: 96,
          tone: 'reactiveSite',
          highlight: true,
          note: 'Ester if ≥2 groups match; CO(OR)₂ if all 3 match',
        },
      ],
      shortCaption:
        'Read the groups around C—OH directly: HCHO/oxirane for 1°, aldehyde/formate for 2°, ketone/ester/carbonate for 3°.',
    },
  ],
};

const WE_1_5_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-1-5',
  lockedVisual: {
    kind: 'transformation',
    id: 'we15-locked',
    title: 'Extreme Steric Hindrance: (i-Pr)₂C=O + t-BuMgBr',
    kicker: 'Predict the Major Pathway',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'i-Pr', unit: 'backbone' },
        right: { text: 'i-Pr', unit: 'backbone' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        subLabel: 'Severely branched',
      },
      {
        kind: 'arrow',
        top: '(1) t-BuMgBr (9 β-H)',
        topUnit: 'proton',
        bottom: '(2) H₂O',
        bottomUnit: 'reagent',
      },
      {
        kind: 'masked',
        label: '2° or 3° Alcohol ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Both partners are heavily branched, and t-BuMgBr carries 9 β-hydrogens. Predict what happens when direct C—C attack is blocked.',
  },
  unlockedVisual: {
    kind: 'compare',
    id: 'we15-unlocked',
    title: 'Direct C—C Attack Blocked vs. 6-Ring β-Hydride Transfer',
    kicker: 'Steric Outcome Explained',
    substrate: {
      label: 'Bulky Ketone + t-BuMgBr',
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'i-Pr', unit: 'backbone' },
          right: { text: 'i-Pr', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        { kind: 'plus' },
        {
          kind: 'linear',
          segments: [
            { text: 'Me₂C(CH₂', unit: 'reagent' },
            { text: 'H', unit: 'proton' },
            { text: ')', unit: 'reagent', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'MgBr', unit: 'reagent' },
          ],
          subLabel: '9 β-hydrogens',
          subLabelUnit: 'proton',
        },
      ],
    },
    branches: [
      {
        id: 'we15-br-blocked',
        title: 'Direct C—C Addition',
        reagentTag: 'Too crowded',
        verdict: 'blocked',
        verdictLabel: 'Blocked',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'i-Pr', unit: 'backbone' },
            right: { text: 'i-Pr', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', style: 'no-reaction', top: 't-Bu⁻ clash', topUnit: 'reactiveSite' },
          {
            kind: 'badge',
            title: '3° Alcohol',
            subtitle: 'Severe steric clash',
            tone: 'crimson',
          },
        ],
        shortNote: 'Quaternary t-Bu carbon cannot reach the shielded carbonyl C.',
      },
      {
        id: 'we15-br-favored',
        title: '6-Ring β-Hydride Transfer',
        reagentTag: 'H⁻ shift + H₂O',
        verdict: 'favored',
        verdictLabel: 'Major',
        items: [
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'i-Pr', unit: 'backbone' },
            right: { text: 'i-Pr', unit: 'backbone' },
            bottom: { text: 'H', unit: 'proton' },
            subLabel: '2° Alcohol',
            subLabelUnit: 'proton',
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C', unit: 'reagent', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'CH₂', unit: 'reagent', gasUp: true },
            ],
            subLabel: 'Isobutylene',
            subLabelUnit: 'reagent',
          },
        ],
        shortNote: 'Small β-H⁻ slips in via a cyclic 6-ring TS, releasing isobutylene.',
      },
    ],
    shortCaption:
      'Tiny β-H⁻ bypasses the steric wall via a 6-membered transition state, reducing (i-Pr)₂C=O to a 2° alcohol plus isobutylene.',
    detailNote:
      'Whenever both carbonyl and Grignard are bulky: β-H on RMgX → reduction (2° alcohol + alkene); no β-H on RMgX + α-H on ketone → enolization.',
  },
};

/* ============================================================================
   LESSON 2.1 — ACYL SₙAE & SOFT ORGANOMETALLICS
   ============================================================================ */

const LESSON_2_1_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-2-1-beats',
  beats: [
    // Beat 1: 3-Step Genuine Curved-Arrow Ester SₙAE Cascade
    {
      kind: 'mechanism',
      id: 'l21-b1-ester-snae',
      title: 'Acyl SₙAE Cascade on an Ester (2 eq RMgX)',
      kicker: 'Idea 1 · Why Esters Never Stop at Ketone',
      overallReaction: {
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'OR′', unit: 'reactiveSite' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '2 eq R″MgBr', topUnit: 'incoming', bottom: 'H₂O', bottomUnit: 'proton' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'R″', unit: 'incoming' },
            bottom: { text: 'R″', unit: 'incoming' },
            subLabel: 'Symm. 3° Alcohol',
          },
        ],
      },
      rows: [
        {
          id: 'l21-step1',
          stepNumber: 1,
          title: '1st R″ᵟ⁻ Attacks Ester C=O → Tetrahedral Intermediate',
          items: [
            { kind: 'reagent', text: 'R″', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'nu1' },
            { kind: 'plus' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OR′', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double', charge: 'd-' },
              centerCharge: 'd+',
            },
            { kind: 'arrow', top: '1st eq', topUnit: 'incoming' },
            {
              kind: 'tetrahedral',
              top: { text: 'O', unit: 'reactiveSite', charge: '-' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OR′', unit: 'reactiveSite' },
              bottom: { text: 'R″', unit: 'incoming' },
              subLabel: 'Tetrahedral int.',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nu1' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
            { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
          ],
          shortCaption:
            '1st equivalent adds to the ester carbonyl, forming a tetrahedral alkoxide carrying an —OR′ leaving group.',
        },
        {
          id: 'l21-step2',
          stepNumber: 2,
          title: 'Collapse Re-forms C=O & Expels R′O⁻ → Reactive Ketone',
          items: [
            {
              kind: 'tetrahedral',
              top: { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'OR′', unit: 'reactiveSite', bond: 'cleave' },
              bottom: { text: 'R″', unit: 'incoming' },
            },
            { kind: 'arrow', top: '− R′O⁻', topUnit: 'reactiveSite' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R″', unit: 'incoming' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
              subLabel: 'More electrophilic!',
              subLabelUnit: 'incoming',
            },
            { kind: 'plus' },
            { kind: 'reagent', text: 'R′O', unit: 'reactiveSite', charge: '-' },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'topAtom' }, to: { item: 0, anchor: 'topBond' }, bend: 'up' },
            { from: { item: 0, anchor: 'rightBond' }, to: { item: 0, anchor: 'rightAtom' }, bend: 'down' },
          ],
          shortCaption:
            'O⁻ pushes back down to expel R′O⁻; the resulting ketone lacks ester resonance donation and is MORE reactive than the ester.',
        },
        {
          id: 'l21-step3',
          stepNumber: 3,
          title: '2nd R″ᵟ⁻ Immediately Adds to the Ketone → 3° Alcohol',
          items: [
            { kind: 'reagent', text: 'R″', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'nu2' },
            { kind: 'plus' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R″', unit: 'incoming' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: '2nd eq', topUnit: 'incoming', bottom: 'then H₂O', bottomUnit: 'proton' },
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R″', unit: 'incoming' },
              bottom: { text: 'R″', unit: 'incoming' },
              subLabel: '3° Alcohol (2× R″)',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'nu2' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
            { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
          ],
          shortCaption:
            'A 2nd equivalent attacks the ketone instantly; aqueous workup yields a 3° alcohol with two identical R″ groups.',
        },
      ],
      traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
    },

    // Beat 2: Compare Cyclic Carbonate (3 eq → R₃COH + glycol) vs γ-Lactone (2 eq → 1,4-diol)
    {
      kind: 'compare',
      id: 'l21-b2-cyclic-esters',
      title: 'Cyclic Carbonate (3 eq) vs. γ-Lactone (2 eq)',
      kicker: 'Idea 2 · Counting Leaving Groups on C=O',
      branches: [
        {
          id: 'l21-br-carbonate',
          title: 'Cyclic Carbonate (2 O-LGs)',
          reagentTag: '3 eq MeMgBr',
          verdict: 'favored',
          verdictLabel: '3 mol',
          items: [
            {
              kind: 'ring',
              size: 5,
              heteroatoms: {
                1: { label: 'O', unit: 'reactiveSite' },
                4: { label: 'O', unit: 'reactiveSite' },
              },
              substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
              cleaveEdges: [0, 4],
            },
            { kind: 'arrow', top: '3 eq Me⁻', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
            {
              kind: 'linear',
              segments: [{ text: 'Me₃COH', unit: 'incoming' }],
              subLabel: '+ glycol',
            },
          ],
          shortNote: '2 acyl C—O bonds cleave + 1 ketone addⁿ = 3 eq → t-BuOH + diol.',
        },
        {
          id: 'l21-br-lactone',
          title: 'γ-Lactone (1 O-LG)',
          reagentTag: '2 eq MeMgBr',
          verdict: 'alt',
          verdictLabel: '2 mol',
          items: [
            {
              kind: 'ring',
              size: 5,
              heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
              substituents: [{ vertex: 1, label: 'O', unit: 'reactiveSite', bond: 'double' }],
              cleaveEdges: [0],
            },
            { kind: 'arrow', top: '2 eq Me⁻', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'HO(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C(OH)Me₂', unit: 'incoming' },
              ],
              subLabel: '1,4-Diol',
            },
          ],
          shortNote: '1 ring C—O bond unzips + 1 ketone addⁿ = 2 eq → single 1,4-diol.',
        },
      ],
      shortCaption:
        'Rule of thumb: Equivalents of RMgX consumed = (# of acyl leaving groups) + 1. Carbonates take 3 eq; lactones take 2 eq.',
    },

    // Beat 3: Compare Hard RMgX (over-adds to 3° OH) vs Soft R′₂Cd / R′₂CuLi (stops cleanly at Ketone!)
    {
      kind: 'compare',
      id: 'l21-b3-hard-vs-soft',
      title: 'Stopping Acid Chlorides at Ketone: Hard RMgX vs. Soft R′₂Cd',
      kicker: 'Idea 3 · Controlling Over-Addition',
      substrate: {
        label: 'Acid Chloride Substrate',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'R', unit: 'backbone' },
            right: { text: 'Cl', unit: 'reactiveSite' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
        ],
      },
      branches: [
        {
          id: 'l21-br-hard',
          title: 'Hard Grignard (R′MgBr)',
          reagentTag: 'Over-adds (2 eq)',
          verdict: 'blocked',
          verdictLabel: '3° Alcohol',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'Cl', unit: 'reactiveSite', bond: 'cleave' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: 'R′MgBr', topUnit: 'incoming', bottom: 'H₂O', bottomUnit: 'proton' },
            {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R′', unit: 'incoming' },
              bottom: { text: 'R′', unit: 'incoming' },
            },
          ],
          shortNote: 'Too ionic/reactive — immediately attacks the intermediate ketone.',
        },
        {
          id: 'l21-br-soft',
          title: 'Soft R′₂Cd or R′₂CuLi',
          reagentTag: 'Stops cleanly',
          verdict: 'favored',
          verdictLabel: 'Ketone!',
          items: [
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'Cl', unit: 'reactiveSite', bond: 'cleave' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            { kind: 'arrow', top: 'R′₂Cd / R′₂CuLi', topUnit: 'reagent' },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'R′', unit: 'reagent' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
              subLabel: 'Ketone isolated',
              subLabelUnit: 'reagent',
            },
          ],
          shortNote: 'Covalent C—Cd / C—Cu reacts with RCOCl only; inert to ketones.',
        },
      ],
      shortCaption:
        'To isolate a ketone from R—COCl, swap hard RMgX for softer dialkylcadmium (R′₂Cd) or Gilman cuprate (R′₂CuLi).',
    },
  ],
};

const WE_2_1_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-2-1',
  lockedVisual: {
    kind: 'transformation',
    id: 'we21-locked',
    title: 'Methyl Benzoate + Excess EtMgBr',
    kicker: 'Predict Final Product & Equivalents',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Ph', unit: 'backbone' },
        right: { text: 'OMe', unit: 'reactiveSite' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        subLabel: 'Aromatic ester',
      },
      {
        kind: 'arrow',
        top: '(1) EtMgBr (excess)',
        topUnit: 'incoming',
        bottom: '(2) H₂O',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Ketone or 3° OH ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Decide whether methyl benzoate stops at propiophenone (1 eq) or consumes a 2nd EtMgBr to form a 3° alcohol.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we21-unlocked',
    title: '2-Step SₙAE + Ketone Addition → 3-Phenylpentan-3-ol',
    kicker: '2 mol EtMgBr Consumed',
    overallReaction: {
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'Ph', unit: 'backbone' },
          right: { text: 'OMe', unit: 'reactiveSite' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        { kind: 'arrow', top: '2 eq EtMgBr', topUnit: 'incoming', bottom: 'H₂O', bottomUnit: 'proton' },
        {
          kind: 'tetrahedral',
          top: { text: 'OH', unit: 'reactiveSite' },
          left: { text: 'Ph', unit: 'backbone' },
          right: { text: 'Et', unit: 'incoming' },
          bottom: { text: 'Et', unit: 'incoming' },
          subLabel: '3-Phenylpentan-3-ol',
        },
      ],
    },
    rows: [
      {
        id: 'we21-step1',
        stepNumber: 1,
        title: 'SₙAE: 1st Etᵟ⁻ Displaces —OMe → Propiophenone',
        items: [
          { kind: 'reagent', text: 'Et', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'et1' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'OMe', unit: 'reactiveSite', bond: 'cleave' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '− MeO⁻', topUnit: 'reactiveSite' },
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'Et', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            subLabel: 'More reactive!',
            subLabelUnit: 'incoming',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'et1' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
        ],
        shortCaption:
          'Tetrahedral collapse expels methoxide (MeO⁻), yielding propiophenone — more electrophilic than the starting ester.',
      },
      {
        id: 'we21-step2',
        stepNumber: 2,
        title: 'Nu⁻ Addⁿ: 2nd Etᵟ⁻ Attacks Ketone + Workup',
        items: [
          { kind: 'reagent', text: 'Et', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'et2' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'Et', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '2nd eq', topUnit: 'incoming', bottom: 'then H₂O', bottomUnit: 'proton' },
          {
            kind: 'tetrahedral',
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'Et', unit: 'incoming' },
            bottom: { text: 'Et', unit: 'incoming' },
            subLabel: '+ MeOH',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'et2' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
        ],
        shortCaption:
          '2nd EtMgBr adds cleanly to propiophenone; workup yields symmetrical 3-phenylpentan-3-ol plus methanol.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
  },
};

/* ============================================================================
   LESSON 2.2 — RING-STRAIN RELEASE: EPOXIDES, OXETANE, CYCLOPROPANONE & AlCl₃
   ============================================================================ */

const LESSON_2_2_BEATS: LessonBeatsVisualSpec = {
  id: 'lesson-2-2-beats',
  beats: [
    // Beat 1: Ranked Ring-Strain Ladder with real 3-, 4-, and 5-membered oxygen rings
    {
      kind: 'ladder',
      id: 'l22-b1-ring-strain-ladder',
      title: 'Cyclic Ether Ring-Strain Reactivity Ladder',
      kicker: 'Idea 1 · Why Oxirane Springs Open While THF Is a Solvent',
      mode: 'ranked',
      directionLabel: 'Highest angle strain (fast opening) → Strain-free (inert)',
      rungs: [
        {
          id: 'l22-r-oxirane',
          molecule: {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          },
          label: 'Oxirane (3-ring)',
          metric: '~27 kcal/mol',
          strength: 98,
          tone: 'reactiveSite',
          highlight: true,
          note: 'Opens fast at RT (+2C alcohol)',
        },
        {
          id: 'l22-r-oxetane',
          molecule: {
            kind: 'ring',
            size: 4,
            heteroatoms: { 0: { label: 'O', unit: 'incoming' } },
          },
          label: 'Oxetane (4-ring)',
          metric: '~25 kcal/mol',
          strength: 74,
          tone: 'incoming',
          note: 'Opens slower (+3C alcohol)',
        },
        {
          id: 'l22-r-thf',
          molecule: {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'O', unit: 'reagent' } },
          },
          label: 'THF (5-ring)',
          metric: '~6 kcal/mol',
          strength: 18,
          tone: 'reagent',
          note: 'Inert Grignard solvent!',
        },
      ],
      shortCaption:
        'Severe bond-angle strain drives RMgX opening of 3-membered oxiranes (+2C) and 4-membered oxetanes (+3C), whereas 5-ring THF is inert.',
      detailNote:
        'Normal acyclic ethers (Et₂O) and THF solvate Mg²⁺ without breaking C—O bonds; only the ~25–27 kcal/mol strain relief of 3- and 4-membered rings lowers the Sₙ2 barrier enough for RMgX.',
    },

    // Beat 2: Compare 2,2-Dimethyloxirane + CH₃MgCl alone (Sₙ2 less hindered CH₂) vs + AlCl₃ (Meinwald → isobutanal → 2° alcohol)
    {
      kind: 'compare',
      id: 'l22-b2-epoxide-alcl3',
      title: 'Epoxide Regioselectivity: RMgX Alone vs. Lewis Acid (AlCl₃)',
      kicker: 'Idea 2 · Sₙ2 Opening vs. Meinwald Rearrangement',
      branches: [
        {
          id: 'l22-br-sn2',
          title: 'CH₃MgCl Alone (Sₙ2)',
          reagentTag: 'Less hindered CH₂',
          verdict: 'favored',
          verdictLabel: '3° Alcohol',
          items: [
            { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me' },
            { kind: 'plus' },
            {
              kind: 'ring',
              size: 3,
              heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
              substituents: [{ vertex: 2, label: 'Me₂', unit: 'backbone' }],
              cleaveEdges: [0],
            },
            { kind: 'arrow', top: 'Sₙ2 / H₃O⁺', topUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂C(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'incoming' },
                { text: 'Me', unit: 'incoming' },
              ],
              subLabel: '2-Me-butan-2-ol',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'me', dy: 8 }, to: { item: 2, anchor: 'v1', dy: 4 }, bend: -42 },
            { from: { item: 2, anchor: 'edge0', dx: 4, dy: -2 }, to: { item: 2, anchor: 'v0', dx: 9, dy: -4 }, bend: 24 },
          ],
          shortNote: 'Direct backside attack at unhindered CH₂ breaks C—O onto O.',
        },
        {
          id: 'l22-br-meinwald',
          title: 'With AlCl₃ / MgBr₂ (Meinwald)',
          reagentTag: '1,2-H⁻ shift first',
          verdict: 'alt',
          verdictLabel: '2° Alcohol!',
          items: [
            {
              kind: 'ring',
              size: 3,
              heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
              substituents: [{ vertex: 2, label: 'Me₂', unit: 'backbone' }],
            },
            { kind: 'arrow', top: 'AlCl₃ (rearr.)', topUnit: 'reagent', bottom: 'then Me⁻', bottomUnit: 'incoming' },
            {
              kind: 'linear',
              segments: [
                { text: 'Me₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'CH(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'incoming' },
                { text: 'Me', unit: 'incoming' },
              ],
              subLabel: 'Via i-PrCHO!',
              subLabelUnit: 'reagent',
            },
          ],
          shortNote: 'Lewis acid rearranges epoxide to isobutanal before Me⁻ adds.',
        },
      ],
      shortCaption:
        'Unassisted RMgX opens epoxides at the less hindered CH₂ (Sₙ2); strong Lewis acid (AlCl₃ / MgBr₂) triggers Meinwald rearrangement to an aldehyde first!',
      trapNote:
        'Watch for AlCl₃ or anhydrous MgBr₂ over the arrow with epoxides — it switches the product from a 3° alcohol to a rearranged 2° alcohol.',
    },

    // Beat 3: Compare Cyclopropanone 1:1 (cyclopropanol) vs 2:1 (ring-opened product / hemiketal behavior)
    {
      kind: 'compare',
      id: 'l22-b3-cyclopropanone',
      title: 'Strained Cyclopropanone: 1 eq vs. Excess RMgX',
      kicker: 'Idea 3 · Extreme 3-Ring Ketone Reactivity',
      branches: [
        {
          id: 'l22-br-1eq',
          title: '1 eq RMgX (Cold)',
          reagentTag: 'sp² → sp³ relief',
          verdict: 'favored',
          verdictLabel: '1-R-Cyclopropanol',
          items: [
            {
              kind: 'ring',
              size: 3,
              substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
            },
            { kind: 'arrow', top: '1 eq RMgX', topUnit: 'incoming', bottom: 'H₂O', bottomUnit: 'proton' },
            {
              kind: 'ring',
              size: 3,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'R', unit: 'incoming' },
              ],
            },
          ],
          shortNote: 'Re-hybridizing sp² (120°) → sp³ (109.5°) relieves ~13 kcal/mol strain.',
        },
        {
          id: 'l22-br-2eq',
          title: '2 eq RMgX / Warm',
          reagentTag: 'Ring opens!',
          verdict: 'alt',
          verdictLabel: 'Acyclic 3° OH',
          items: [
            {
              kind: 'ring',
              size: 3,
              substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
              cleaveEdges: [0],
            },
            { kind: 'arrow', top: '2 eq RMgX', topUnit: 'incoming', bottom: 'Δ / H₃O⁺', bottomUnit: 'proton' },
            {
              kind: 'linear',
              segments: [
                { text: 'Et', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'C(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'incoming' },
                { text: 'R₂', unit: 'incoming' },
              ],
              subLabel: 'Strain fully released',
            },
          ],
          shortNote: 'Magnesium cyclopropoxide opens to an ethyl ketone that traps 2nd RMgX.',
        },
      ],
      shortCaption:
        'Cyclopropanone relieves ~13 kcal/mol of angle strain on 1st addition (sp² → sp³); with excess RMgX/heat, the strained ring opens further.',
    },
  ],
};

const WE_2_2_VISUAL: WorkedExampleVisualStageSpec = {
  id: 'we-2-2',
  lockedVisual: {
    kind: 'transformation',
    id: 'we22-locked',
    title: 'Cyclic Ester Target: γ-Butyrolactone + Excess CH₃MgBr',
    kicker: 'Trace the Ring Oxygen',
    items: [
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
        substituents: [{ vertex: 1, label: 'O', unit: 'reactiveSite', bond: 'double' }],
        subLabel: 'γ-Butyrolactone',
      },
      {
        kind: 'arrow',
        top: '(1) CH₃MgBr (excess)',
        topUnit: 'incoming',
        bottom: '(2) H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'masked',
        label: 'Ring-Opened Product ?',
        subLabel: 'Decide below',
      },
    ],
    shortCaption:
      'Treat the 5-membered lactone as a tethered ester and decide what happens to the ring oxygen when the C(acyl)—O bond breaks.',
  },
  unlockedVisual: {
    kind: 'mechanism',
    id: 'we22-unlocked',
    title: 'Lactone Unzips to a Tethered Ketone, Then Forms 1,4-Diol',
    kicker: '2-Step Ring-Opening SₙAE Mechanism',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 5,
          heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          substituents: [{ vertex: 1, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          cleaveEdges: [0],
        },
        { kind: 'arrow', top: '2 eq MeMgBr', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'HO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'C(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'incoming' },
            { text: 'Me₂', unit: 'incoming' },
          ],
          subLabel: '4-Methylpentane-1,4-diol',
        },
      ],
    },
    rows: [
      {
        id: 'we22-step1',
        stepNumber: 1,
        title: '1st Meᵟ⁻ Attacks Lactone C=O & Unzips the Ring',
        items: [
          { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me1' },
          { kind: 'plus' },
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            substituents: [{ vertex: 1, label: 'O', unit: 'reactiveSite', bond: 'double' }],
            cleaveEdges: [0],
          },
          { kind: 'arrow', top: 'SₙAE unzip', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: '⁻O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: '(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'incoming' },
              { text: 'Me', unit: 'incoming' },
            ],
            subLabel: 'Tethered ketone',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me1', dy: 8 }, to: { item: 2, anchor: 'v1', dy: 4 }, bend: -40 },
          { from: { item: 2, anchor: 'edge0', dx: 3, dy: -3 }, to: { item: 2, anchor: 'v0', dx: 8, dy: -6 }, bend: 24 },
        ],
        shortCaption:
          'Attack at the acyl carbon breaks the C—O ring bond; the ejected oxygen stays tethered at C4 as —O⁻ with zero carbons lost.',
      },
      {
        id: 'we22-step2',
        stepNumber: 2,
        title: '2nd Meᵟ⁻ Adds to Tethered Ketone + H₃O⁺ Workup → 1,4-Diol',
        items: [
          { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'me2' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: '⁻O(CH₂)₃', unit: 'backbone' },
            right: { text: 'Me', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: '2nd eq', topUnit: 'incoming', bottom: 'H₃O⁺', bottomUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'HO(CH₂)₃', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'C(OH)Me₂', unit: 'incoming' },
            ],
            subLabel: '1° + 3° Diol',
            subLabelUnit: 'reagent',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me2' }, to: { item: 2, anchor: 'carbonylC' }, bend: 'down' },
          { from: { item: 2, anchor: 'piBond' }, to: { item: 2, anchor: 'carbonylO' }, bend: 'up' },
        ],
        shortCaption:
          '2nd CH₃MgBr converts the ketone to a 3° alkoxide; H₃O⁺ protonates both oxygens to yield 4-methylpentane-1,4-diol.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton', 'electrons'],
  },
};

/* ============================================================================
   REGISTRATION
   ============================================================================ */

export function registerUnit1And2LessonsA(): void {
  registerLessonBeatVisuals({
    '1-2': LESSON_1_2_BEATS,
    '1-3': LESSON_1_3_BEATS,
    '1-4': LESSON_1_4_BEATS,
    '1-5': LESSON_1_5_BEATS,
    '2-1': LESSON_2_1_BEATS,
    '2-2': LESSON_2_2_BEATS,
  });

  registerVisualWorkedExamples({
    'we-1-2': WE_1_2_VISUAL,
    'we-1-3': WE_1_3_VISUAL,
    'we-1-4': WE_1_4_VISUAL,
    'we-1-5': WE_1_5_VISUAL,
    'we-2-1': WE_2_1_VISUAL,
    'we-2-2': WE_2_2_VISUAL,
  });
}
