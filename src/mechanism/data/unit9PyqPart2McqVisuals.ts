/**
 * Wave 3 — Batch 6: Unit 9 Extra Practice / PYQs Part 2 (Q49–Q98 = 50 MCQs)
 * - EP4 (Q49–Q65): Fused-Ring EAS, Phenol Acidity/pKa Orders, Anisole, Hydration, Ring Expansion & Cumene
 * - EP5 (Q66–Q85): Phenol Tests (FeCl3), HI Cleavage, Oxymercuration vs HB–Ox, Birch, TsCl/CN⁻, Bifunctional Grignard & Reimer–Tiemann
 * - EP6 (Q86–Q98): Neopentyl Shift, Bromonium Ring Opening, Allylic Williamson, THP/Alkynes, Phthalein Test, Conjugate Sₙ1' & MVK Grignard
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT9_PYQ_PART2_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // EP4 · EXTRA PRACTICE SET 4 (PYQ-49 TO PYQ-65)
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-49: EAS rate order across bicyclic rings (c < a < b < d)
  'u9-pyq-49': {
    kind: 'ladder',
    id: 'mcq-pyq-49',
    title: 'EAS Rate Order Across Fused Bicyclic Rings: c < a < b < d',
    kicker: 'Judge Only Groups Directly Attached to the Benzene Ring: −M C=O vs sp³ Ring vs One +M —OH vs Two +M Oxygens',
    mode: 'ranked',
    directionLabel: 'Slowest EAS (c) → Fastest EAS (d) · Direct Benzene Ring Substituents Control Density',
    rungs: [
      {
        id: 'pyq49-d',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH (+M)', unit: 'reagent' },
            { vertex: 1, label: 'OR (+M)', unit: 'incoming' },
          ],
        },
        label: 'd · Chroman-8-ol (Two +M O’s)',
        metric: 'Fastest EAS',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Direct phenolic —OH (+M) AND direct cyclic —O— (+M) flood the benzene ring with π-electron density.',
      },
      {
        id: 'pyq49-b',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH (+M)', unit: 'reagent' },
            { vertex: 1, label: 'CH₂ (+I)', unit: 'backbone' },
          ],
        },
        label: 'b · Tetrahydronaphthol (One +M)',
        metric: 'Fast EAS',
        strength: 76,
        tone: 'incoming',
        note: 'One direct +M —OH plus saturated —CH₂—CH₂— alkyl bridge activates ortho/para EAS.',
      },
      {
        id: 'pyq49-a',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'CH(OH)', unit: 'backbone' }],
        },
        label: 'a · Tetralin-1-ol (sp³ C)',
        metric: 'Moderate',
        strength: 48,
        tone: 'proton',
        note: '—OH sits on a saturated benzylic carbon (no +M into ring; weak −I tempered by alkyl ring).',
      },
      {
        id: 'pyq49-c',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'C=O (−M)', unit: 'reactiveSite' }],
        },
        label: 'c · α-Tetralone (Direct C=O)',
        metric: 'Slowest EAS',
        strength: 22,
        tone: 'reactiveSite',
        note: 'Direct carbonyl (−M, −I) drains π-electron density from the benzene ring → strongly deactivated.',
      },
    ],
    shortCaption: 'Direct ring groups dictate EAS speed: −M carbonyl c < benzylic alcohol a < single phenol b < bis-oxygenated chromanol d.',
  },

  // PYQ-50: Decreasing acidity order E > C > D > A > B
  'u9-pyq-50': {
    kind: 'ladder',
    id: 'mcq-pyq-50',
    title: 'Decreasing Acidity Rank: p-NO₂-PhOH > PhOH > p-MeO-PhOH > MeOH > t-BuOH',
    kicker: 'All Three Resonance-Stabilized Phenols (E, C, D) Outrank Aliphatic Alcohols (A, B)',
    mode: 'ranked',
    directionLabel: 'Strongest Acid E (pKₐ ≈ 7.2) → Weakest Acid B (pKₐ ≈ 18.0)',
    rungs: [
      {
        id: 'pyq50-e',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'NO₂', unit: 'reagent' },
          ],
        },
        label: 'E · p-Nitrophenol (−M, −I)',
        metric: 'pKₐ ≈ 7.2',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Delocalizes phenoxide negative charge onto both —NO₂ oxygens.',
      },
      {
        id: 'pyq50-c',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
        label: 'C · Phenol (Baseline PhO⁻)',
        metric: 'pKₐ ≈ 10.0',
        strength: 76,
        tone: 'incoming',
        note: 'Ring resonance stabilizes phenoxide far more than an aliphatic alkoxide.',
      },
      {
        id: 'pyq50-d',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'OMe', unit: 'proton' },
          ],
        },
        label: 'D · p-Methoxyphenol (+M)',
        metric: 'pKₐ ≈ 10.2',
        strength: 66,
        tone: 'proton',
        note: '+M lone-pair donation slightly destabilizes phenoxide vs unsubstituted phenol.',
      },
      {
        id: 'pyq50-a',
        molecule: { kind: 'linear', segments: [{ text: 'CH₃', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        label: 'A · Methanol (0 +I Me)',
        metric: 'pKₐ ≈ 15.5',
        strength: 38,
        tone: 'backbone',
        note: 'Well-solvated MeO⁻ outranks crowded, +I-destabilized 3° alkoxides.',
      },
      {
        id: 'pyq50-b',
        molecule: { kind: 'linear', segments: [{ text: 't-Bu', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        label: 'B · tert-Butanol (Three +I Me)',
        metric: 'pKₐ ≈ 18.0',
        strength: 18,
        tone: 'reactiveSite',
        note: 'Three +I methyls & poor solvation make t-BuO⁻ the strongest base / weakest acid.',
      },
    ],
    shortCaption: 'Decreasing acidity is E (p-NO₂-phenol) > C (phenol) > D (p-MeO-phenol) > A (CH₃OH) > B (t-BuOH).',
  },

  // PYQ-51: Incorrect method of preparation for alcohols (ozonolysis gives carbonyls)
  'u9-pyq-51': {
    kind: 'ladder',
    id: 'mcq-pyq-51',
    title: 'Four Routes Audited: Only Alkene Ozonolysis Gives Carbonyls Instead of R—OH!',
    kicker: 'Hydroboration–Oxidation, Ketone + RMgBr, and R—X + aq. NaOH Yield Alcohols; O₃ Splits C=C',
    mode: 'matrix',
    reagents: [
      { id: 'hbo', label: 'HB–Ox', subLabel: 'BH₃ / H₂O₂', tone: 'reagent' },
      { id: 'grig', label: 'Ketone+RMgX', subLabel: 'then H₃O⁺', tone: 'incoming' },
      { id: 'naoh', label: 'aq. NaOH', subLabel: 'R—X + OH⁻', tone: 'proton' },
      { id: 'ozon', label: 'Ozonolysis', subLabel: 'O₃, Zn/H₂O', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-alcohol',
        molecule: { kind: 'linear', segments: [{ text: 'R', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        label: 'Forms R—OH?',
        outcomes: {
          hbo: { status: 'reacts', productLabel: 'Anti-M R—OH ✓' },
          grig: { status: 'reacts', productLabel: '3° R₃C—OH ✓' },
          naoh: { status: 'reacts', productLabel: 'Sₙ2 R—OH ✓' },
          ozon: { status: 'inert', productLabel: 'NO! Gives C=O ✗' },
        },
      },
      {
        id: 't-bond',
        molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'H / R′', unit: 'proton' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
        label: 'Major Functional Group',
        outcomes: {
          hbo: { status: 'reacts', productLabel: 'Alkene → 1°/2° Alcohol' },
          grig: { status: 'reacts', productLabel: 'Ketone → 3° Alcohol' },
          naoh: { status: 'reacts', productLabel: 'Halide → Alcohol' },
          ozon: { status: 'inert', productLabel: 'Aldehydes / Ketones!' },
        },
      },
    ],
    shortCaption: 'Reductive ozonolysis cleaves alkenes into aldehydes/ketones—not alcohols—making (C) the lone incorrect alcohol route.',
  },

  // PYQ-52: Suitable reaction condition for anisole (PhO-Na+ + MeBr)
  'u9-pyq-52': {
    kind: 'compare',
    id: 'mcq-pyq-52',
    title: 'Williamson Anisole Synthesis: Aryl Ring Must Be Nucleophile (PhO⁻ + MeBr)',
    kicker: 'sp³ CH₃—Br Accepts Backside Sₙ2; sp² Ph—Br Blocks Sₙ2 Completely',
    branches: [
      {
        id: 'pyq52-fav',
        title: 'PhO⁻Na⁺ + CH₃—Br ✓',
        reagentTag: 'Clean Sₙ2 on sp³ Methyl',
        verdict: 'favored',
        verdictLabel: 'Anisole (High Yield)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'O⁻Na⁺', unit: 'reagent' }],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'Br', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'Sₙ2', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Ph', unit: 'backbone', bondAfter: 'single' }, { text: 'OCH₃', unit: 'incoming' }] },
        ],
        shortNote: 'Sodium phenoxide attacks unhindered sp³ methyl bromide cleanly to form Ph—O—CH₃.',
      },
      {
        id: 'pyq52-blk',
        title: 'Ph—Br + CH₃O⁻Na⁺ ✗',
        reagentTag: 'sp² C(aryl)—Br',
        verdict: 'blocked',
        verdictLabel: 'No Reaction',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'Br', unit: 'reactiveSite' }],
          },
          { kind: 'arrow', style: 'no-reaction', top: 'MeO⁻', topUnit: 'incoming' },
          { kind: 'badge', title: 'No PhOMe', subtitle: 'sp² C—Br inert', tone: 'crimson' },
        ],
        shortNote: 'Partial double-bond character & ring blocking prevent Sₙ2 displacement of aryl bromide.',
      },
    ],
    shortCaption: 'Anisole requires PhO⁻Na⁺ + MeBr so Sₙ2 happens at sp³ CH₃—Br rather than impossible attack at sp² Ph—Br.',
  },

  // PYQ-53: Butan-1-ol vs ethoxyethane boiling point
  'u9-pyq-53': {
    kind: 'compare',
    id: 'mcq-pyq-53',
    title: 'Isomeric C₄H₁₀O (74 g/mol): Extensive O—H···O H-Bonds Jump b.p. by +82 °C!',
    kicker: 'Assertion A True & Reason R Correctly Explains A · Butan-1-ol (117 °C) vs Ethoxyethane (35 °C)',
    branches: [
      {
        id: 'pyq53-alc',
        title: 'Butan-1-ol (b.p. 117 °C)',
        reagentTag: 'H-Bond Donor + Acceptor',
        verdict: 'favored',
        verdictLabel: 'Extensive Association',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Bu—O—H', unit: 'reactiveSite', bondAfter: 'dashed', bondUnit: 'proton' },
              { text: 'O(H)—Bu', unit: 'reagent' },
            ],
            subLabel: 'Strong O—H···O network',
          },
        ],
        shortNote: 'Acidic —OH forms continuous intermolecular H-bonds that require far more heat to vaporize.',
      },
      {
        id: 'pyq53-eth',
        title: 'Ethoxyethane (b.p. 35 °C)',
        reagentTag: 'No —OH Donor Proton',
        verdict: 'alt',
        verdictLabel: 'Weak Dipoles Only',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Et', unit: 'backbone', bondAfter: 'single' },
              { text: 'O', unit: 'backbone', bondAfter: 'single' },
              { text: 'Et', unit: 'backbone' },
            ],
            subLabel: 'Lacks intermolecular H-bonds',
          },
        ],
        shortNote: 'Despite identical 74 g/mol molar mass, absence of O—H H-bonds leaves boiling point low.',
      },
    ],
    shortCaption: 'Both A and R are true, and R explains A: extensive O—H···O H-bonding pushes butan-1-ol 82 °C above isomeric ethoxyethane.',
  },

  // PYQ-54: Water gas + H2 / Cobalt catalyst -> Methanol
  'u9-pyq-54': {
    kind: 'transformation',
    id: 'mcq-pyq-54',
    title: 'Catalytic Hydrogenation of Water Gas (CO + H₂): C₁ Reduction to Methanol',
    kicker: 'No C—C Coupling Occurs · 1 CO + 2 H₂ Reduces Triple-Bonded CO All the Way to CH₃OH',
    items: [
      { kind: 'linear', segments: [{ text: 'C≡O', unit: 'backbone' }], subLabel: '1 carbon' },
      { kind: 'plus' },
      { kind: 'reagent', text: '2 H₂', unit: 'proton', subLabel: 'Water gas + H₂' },
      { kind: 'arrow', top: 'Co catalyst · Δ, P', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃', unit: 'backbone', bondAfter: 'single' },
          { text: 'OH', unit: 'reactiveSite' },
        ],
        subLabel: 'Methanol (wood spirit)',
      },
    ],
    shortCaption: 'Water gas (CO + H₂) plus extra H₂ over a cobalt catalyst saturates CO to methanol (CH₃OH), preserving the single C—O unit.',
  },

  // PYQ-55: Strongest acid among meta-substituted phenols
  'u9-pyq-55': {
    kind: 'ladder',
    id: 'mcq-pyq-55',
    title: 'meta-Substituted Phenols: Pure Inductive Strength Order (−NO₂ > −Cl > −H > +I Me)',
    kicker: 'At the Meta Position (±M Resonance Cannot Reach Phenoxide O⁻), σ-Inductive Effect Rules',
    mode: 'ranked',
    directionLabel: 'Strongest Acid m-Nitrophenol (pKₐ 8.3) → Weakest m-Cresol (pKₐ 10.1)',
    rungs: [
      {
        id: 'pyq55-no2',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 2, label: 'NO₂ (−I)', unit: 'reagent' },
          ],
        },
        label: 'm-Nitrophenol (Strong −I)',
        metric: 'pKₐ ≈ 8.3',
        strength: 95,
        tone: 'reagent',
        highlight: true,
        note: 'Formal + charge on nitrogen gives —NO₂ the strongest meta −I electron pull.',
      },
      {
        id: 'pyq55-cl',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 2, label: 'Cl (−I)', unit: 'incoming' },
          ],
        },
        label: 'm-Chlorophenol (Moderate −I)',
        metric: 'pKₐ ≈ 9.0',
        strength: 72,
        tone: 'incoming',
        note: 'Electronegative —Cl pulls inductively but far less strongly than —NO₂.',
      },
      {
        id: 'pyq55-h',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
        label: 'Phenol (Baseline)',
        metric: 'pKₐ ≈ 10.0',
        strength: 50,
        tone: 'proton',
        note: 'Reference unsubstituted phenoxide stabilization.',
      },
      {
        id: 'pyq55-me',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 2, label: 'CH₃ (+I)', unit: 'backbone' },
          ],
        },
        label: 'm-Cresol (Weak +I Donor)',
        metric: 'pKₐ ≈ 10.1',
        strength: 38,
        tone: 'backbone',
        note: 'Weak +I methyl donates electron density, slightly weakening acidity.',
      },
    ],
    shortCaption: 'With resonance bypassed at meta, strong −I pull makes m-nitrophenol (pKₐ 8.3) the strongest acid of the four.',
  },

  // PYQ-56: Kinetic graph for Ph3C-Cl + OH- (Pyridine)
  'u9-pyq-56': {
    kind: 'mechanism',
    id: 'mcq-pyq-56',
    title: 'Sₙ1 Trityl Hydrolysis: Rate = k[Ph₃CCl]¹ (Linear vs [Substrate], 0th Order in [OH⁻])',
    kicker: 'Step 1 (RDS) Unimolecular Ionization to Planar Ph₃C⁺ Makes Rate Depend Only on [Ph₃CCl]',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Ph₃C', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'Cl', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'OH⁻ / Pyridine', topUnit: 'incoming', bottom: 'Rate = k[Ph₃CCl]', bottomUnit: 'reagent' },
        { kind: 'linear', segments: [{ text: 'Ph₃C', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'incoming' }] },
      ],
    },
    rows: [
      {
        id: 'pyq56-s1',
        stepNumber: 1,
        title: 'Slow RDS: Unimolecular C—Cl Ionization to Tri-Benzylic Trityl Cation (1st Order)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₃C', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cClBond' },
              { text: 'Cl', unit: 'reactiveSite', anchor: 'clAtom' },
            ],
          },
          { kind: 'arrow', top: 'Slow (RDS)', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'Ph₃C', unit: 'reagent', charge: '+' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Cl⁻', unit: 'reactiveSite' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cClBond' }, to: { item: 0, anchor: 'clAtom' }, bend: 'up' },
        ],
        shortCaption: 'Steric bulk blocks Sₙ2 while 3 phenyl rings stabilize Ph₃C⁺: rate = k[Ph₃CCl] rises linearly from origin.',
      },
      {
        id: 'pyq56-s2',
        stepNumber: 2,
        title: 'Fast Capture: OH⁻ Attacks Planar Ph₃C⁺ (0th Order in [OH⁻] & [Pyridine])',
        items: [
          { kind: 'linear', segments: [{ text: 'Ph₃C', unit: 'reagent', charge: '+', anchor: 'carb' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'HO⁻', unit: 'incoming', lonePair: 'top', anchor: 'oh' }] },
          { kind: 'arrow', top: 'Fast', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'Ph₃C—OH', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'oh' }, to: { item: 0, anchor: 'carb' }, bend: 'up' },
        ],
        shortCaption: 'Because OH⁻ enters AFTER the RDS, varying [OH⁻] or [Pyridine] leaves the rate flat (zero-order).',
      },
    ],
    globalNote: 'Graph A correctly shows a straight line through the origin when Rate is plotted against [(C₆H₅)₃C—Cl].',
  },

  // PYQ-57: Decreasing order of dehydration b > d > c > a
  'u9-pyq-57': {
    kind: 'ladder',
    id: 'mcq-pyq-57',
    title: 'Acid Dehydration Rate: Aromatic Drive (b) > Allylic (d) > 2° (c) > Phenol (a)',
    kicker: 'Transition-State Carbocation Stability & Product Aromatization Dictate Rate Order: b > d > c > a',
    mode: 'ranked',
    directionLabel: 'Fastest Dehydration b → Completely Unreactive Phenol a',
    rungs: [
      {
        id: 'pyq57-b',
        molecule: {
          kind: 'ring',
          size: 6,
          doubleEdges: [1, 3],
          substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }],
        },
        label: 'b · Cyclohexa-2,4-dien-1-ol',
        metric: '→ Benzene!',
        strength: 98,
        tone: 'reagent',
        highlight: true,
        note: 'Pentadienyl R⁺ deprotonates immediately into aromatic benzene (+150 kJ/mol).',
      },
      {
        id: 'pyq57-d',
        molecule: {
          kind: 'ring',
          size: 6,
          doubleEdges: [1],
          substituents: [{ vertex: 0, label: 'OH', unit: 'incoming' }],
        },
        label: 'd · Cyclohex-2-en-1-ol',
        metric: 'Allylic R⁺',
        strength: 75,
        tone: 'incoming',
        note: 'Forms resonance-stabilized allylic cation → conjugated 1,3-cyclohexadiene.',
      },
      {
        id: 'pyq57-c',
        molecule: {
          kind: 'ring',
          size: 6,
          substituents: [{ vertex: 0, label: 'OH', unit: 'proton' }],
        },
        label: 'c · Cyclohexanol',
        metric: '2° R⁺',
        strength: 45,
        tone: 'proton',
        note: 'Slow unimolecular loss via unstabilized secondary cyclohexyl cation.',
      },
      {
        id: 'pyq57-a',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
        label: 'a · Phenol (C(sp²)—OH)',
        metric: 'Inert',
        strength: 12,
        tone: 'reactiveSite',
        note: 'Partial double-bond C(sp²)—O resists loss of H₂O (no phenyl cation).',
      },
    ],
    shortCaption: 'Decreasing dehydration rate is b (aromatizes to benzene) > d (allylic cation) > c (2° cation) > a (inert phenol).',
  },

  // PYQ-58: C6H6O + Br2 in CS2 -> 4-bromophenol
  'u9-pyq-58': {
    kind: 'compare',
    id: 'mcq-pyq-58',
    title: 'Aromatic C₆H₆O (Phenol) + Br₂ in Low-Polarity CS₂ → Para-Bromophenol',
    kicker: 'Sooty Flame Reveals Benzene Ring (Phenol); Nonpolar Solvent Suppresses Phenoxide Ionization',
    substrate: {
      label: 'A (C₆H₆O · Sooty flame) = Phenol',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
      ],
    },
    branches: [
      {
        id: 'pyq58-cs2',
        title: 'Br₂ in CS₂ / CHCl₃ (Low Polarity) ✓',
        reagentTag: 'Neutral PhOH · Para Major',
        verdict: 'favored',
        verdictLabel: '4-Bromophenol (B)',
        items: [
          { kind: 'arrow', top: 'Br₂ / CS₂', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
            ],
            subLabel: '>80% para (unhindered)',
          },
        ],
        shortNote: 'Neutral —OH in CS₂ polarizes Br₂ mildly, stopping at unhindered para monobromination.',
      },
      {
        id: 'pyq58-h2o',
        title: 'Contrast: Br₂ / H₂O (Polar Solvent)',
        reagentTag: 'PhO⁻ Activation',
        verdict: 'alt',
        verdictLabel: '2,4,6-Tribromo',
        items: [
          { kind: 'arrow', top: 'Br₂ / H₂O', topUnit: 'proton' },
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
        shortNote: 'Only polar water ionizes phenol to PhO⁻ for white 2,4,6-tribromophenol precipitate.',
      },
    ],
    shortCaption: 'In low-polarity CS₂, phenol stays unionized and undergoes clean monobromination at the less hindered para position (4-bromophenol).',
  },

  // PYQ-59: pKa order b > d > a > c
  'u9-pyq-59': {
    kind: 'ladder',
    id: 'mcq-pyq-59',
    title: 'Highest pKₐ (Weakest Acid) to Lowest pKₐ: b (NMe₂) > d (i-Pr) > a (H) > c (NO₂)',
    kicker: 'Always Flip the Acidity Ranking When Ranked by pKₐ = −log Kₐ: Strongest Donor Gives Highest pKₐ',
    mode: 'ranked',
    directionLabel: 'Highest pKₐ b (Weakest Acid) → Lowest pKₐ c (Strongest Acid)',
    rungs: [
      {
        id: 'pyq59-b',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'NMe₂ (+M)', unit: 'proton' },
          ],
        },
        label: 'b · p-(NMe₂)phenol',
        metric: 'Highest pKₐ',
        strength: 95,
        tone: 'proton',
        highlight: true,
        note: 'Strongest +M lone-pair donor strongly destabilizes PhO⁻ → weakest acid.',
      },
      {
        id: 'pyq59-d',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'i-Pr (+I)', unit: 'incoming' },
          ],
        },
        label: 'd · p-Isopropylphenol',
        metric: 'pKₐ ≈ 10.3',
        strength: 74,
        tone: 'incoming',
        note: 'Alkyl +I donation weakens acidity mildly vs plain phenol.',
      },
      {
        id: 'pyq59-a',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
        label: 'a · Phenol (Unsubstituted)',
        metric: 'pKₐ ≈ 10.0',
        strength: 54,
        tone: 'backbone',
        note: 'Reference phenol.',
      },
      {
        id: 'pyq59-c',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'NO₂ (−M)', unit: 'reagent' },
          ],
        },
        label: 'c · p-Nitrophenol',
        metric: 'Lowest pKₐ (7.2)',
        strength: 22,
        tone: 'reagent',
        note: 'Strongest −M/−I withdrawal makes p-nitrophenol most acidic → lowest pKₐ.',
      },
    ],
    shortCaption: 'Acidity follows c > a > d > b, so decreasing pKₐ runs opposite: b (p-NMe₂) > d (p-i-Pr) > a (PhOH) > c (p-NO₂).',
  },

  // PYQ-60: 1-(1-methylcyclopentyl)ethan-1-ol + H3O+ -> 1,2-dimethylcyclohex-1-ene
  'u9-pyq-60': {
    kind: 'mechanism',
    id: 'mcq-pyq-60',
    title: 'α-Cyclopentyl Carbocation Drives 5 → 6 Ring Expansion & Zaitsev Alkene',
    kicker: '2° Exocyclic Cation Expands Ring to 3° Cyclohexyl Cation, Yielding Tetrasubstituted C=C',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 5,
          substituents: [
            { vertex: 0, label: 'Me', unit: 'backbone' },
            { vertex: 0, label: 'CH(OH)Me', unit: 'reactiveSite' },
          ],
        },
        { kind: 'arrow', top: 'H₃O⁺, Δ', topUnit: 'proton', bottom: '−H₂O', bottomUnit: 'reactiveSite' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [0],
          substituents: [
            { vertex: 0, label: 'Me', unit: 'incoming' },
            { vertex: 1, label: 'Me', unit: 'reagent' },
          ],
          subLabel: '1,2-Dimethylcyclohexene',
        },
      ],
    },
    rows: [
      {
        id: 'pyq60-s1',
        stepNumber: 1,
        title: 'Protonation & Dehydration Form a 2° Cation α to the Strained 5-Ring',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'c-Pent(Me)', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH(Me)', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cOH' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'oh2' },
            ],
          },
          { kind: 'arrow', top: '−H₂O', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'c-Pent(Me)', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH⁺Me', unit: 'reagent' },
            ],
            subLabel: 'α-Cyclopentyl 2° R⁺',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cOH' }, to: { item: 0, anchor: 'oh2' }, bend: 'up' },
        ],
        shortCaption: 'Any carbocation directly outside a 5-membered ring triggers fast 1,2-ring-bond expansion.',
      },
      {
        id: 'pyq60-s2',
        stepNumber: 2,
        title: '5 → 6 Ring Expansion (2° → 3° Cation) Then Zaitsev Elimination of H⁺',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Me (+)', unit: 'reagent', anchor: 'cat' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
            subLabel: '3° Cyclohexyl cation',
          },
          { kind: 'arrow', top: '−H⁺ (C1–C2)', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [
              { vertex: 0, label: 'Me', unit: 'incoming' },
              { vertex: 1, label: 'Me', unit: 'reagent' },
            ],
            subLabel: 'Tetrasubstituted!',
          },
        ],
        shortCaption: 'Deprotonation between C1 and C2 delivers the most stable tetrasubstituted 1,2-dimethylcyclohex-1-ene.',
      },
    ],
  },

  // PYQ-61: Increasing order of pKa for 5 named phenols: A < B < E < D < C
  'u9-pyq-61': {
    kind: 'ladder',
    id: 'mcq-pyq-61',
    title: 'Increasing pKₐ Across 5 Phenols: Strongest Acid A (4.1) → Weakest C (10.9)',
    kicker: 'Count Resonance −M (Nitro) vs Inductive −I (meta-Cl) vs +I Methyl Donors: A < B < E < D < C',
    mode: 'ranked',
    directionLabel: 'Increasing pKₐ Order (Lowest pKₐ / Strongest Acid A → Highest pKₐ / Weakest Acid C)',
    rungs: [
      {
        id: 'pyq61-a',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'NO₂', unit: 'reagent' },
            { vertex: 3, label: 'NO₂', unit: 'reagent' },
          ],
        },
        label: 'A · 2,4-Dinitrophenol',
        metric: 'pKₐ ≈ 4.1 (Lowest)',
        strength: 20,
        tone: 'reagent',
        highlight: true,
        note: 'Two −M/−I nitro groups maximize phenoxide stability → lowest pKₐ.',
      },
      {
        id: 'pyq61-b',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 3, label: 'NO₂', unit: 'reagent' },
          ],
        },
        label: 'B · 4-Nitrophenol',
        metric: 'pKₐ ≈ 7.2',
        strength: 42,
        tone: 'incoming',
        note: 'One para −M nitro group gives strong stabilization.',
      },
      {
        id: 'pyq61-e',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 2, label: 'Cl', unit: 'proton' },
          ],
        },
        label: 'E · 3-Chlorophenol (meta −I)',
        metric: 'pKₐ ≈ 9.0',
        strength: 60,
        tone: 'proton',
        note: 'Pure −I pull beats unsubstituted phenol, weaker than nitro −M.',
      },
      {
        id: 'pyq61-d',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
        label: 'D · Phenol',
        metric: 'pKₐ ≈ 10.0',
        strength: 76,
        tone: 'backbone',
        note: 'Neutral unsubstituted reference.',
      },
      {
        id: 'pyq61-c',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'Me', unit: 'backbone' },
            { vertex: 3, label: 'Me₂', unit: 'backbone' },
          ],
        },
        label: 'C · 2,4,5-Trimethylphenol',
        metric: 'pKₐ ≈ 10.9 (Highest)',
        strength: 95,
        tone: 'backbone',
        note: 'Three +I methyls destabilize phenoxide → weakest acid, highest pKₐ.',
      },
    ],
    shortCaption: 'From lowest pKₐ (most acidic) to highest pKₐ (least acidic): A < B < E < D < C.',
  },

  // PYQ-62: 2,2,6-trimethylcyclohexan-1-ol + conc. H2SO4, heat -> 1,2,3-trimethylcyclohexene
  'u9-pyq-62': {
    kind: 'mechanism',
    id: 'mcq-pyq-62',
    title: 'Quaternary C2 Methyl Shift Upgrades 2° → 3° Cation to 1,2,3-Trimethylcyclohexene',
    kicker: 'Direct Elimination Stops at Trisubstituted Alkene; 1,2-Me Shift Unlocks Tetrasubstituted Zaitsev Alkene',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'Me₂', unit: 'reagent' },
            { vertex: 5, label: 'Me', unit: 'backbone' },
          ],
        },
        { kind: 'arrow', top: 'conc. H₂SO₄, Δ', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [0],
          substituents: [
            { vertex: 0, label: 'Me', unit: 'reagent' },
            { vertex: 1, label: 'Me', unit: 'incoming' },
            { vertex: 5, label: 'Me', unit: 'backbone' },
          ],
          subLabel: '1,2,3-Trimethylcyclohexene',
        },
      ],
    },
    rows: [
      {
        id: 'pyq62-s1',
        stepNumber: 1,
        title: 'Dehydration at C1 Generates 2° Cation Beside Quaternary Gem-Dimethyl C2',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'OH₂⁺', unit: 'reactiveSite', anchor: 'oh2' },
              { vertex: 1, label: 'Me₂', unit: 'reagent' },
              { vertex: 5, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: '−H₂O', topUnit: 'reactiveSite' },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: '+', unit: 'reactiveSite' },
              { vertex: 1, label: 'Me₂', unit: 'reagent' },
              { vertex: 5, label: 'Me', unit: 'backbone' },
            ],
            subLabel: '2° R⁺ at C1',
          },
        ],
        shortCaption: 'Loss of water from C1 places a positive charge adjacent to C2—C(CH₃)₂.',
      },
      {
        id: 'pyq62-s2',
        stepNumber: 2,
        title: '1,2-Methyl Shift (C2 → C1) Creates 3° Cation at C2, Then Zaitsev Loss of C1—H',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'reagent', anchor: 'c1' },
              { vertex: 1, label: 'Me (+)', unit: 'incoming' },
              { vertex: 5, label: 'Me', unit: 'backbone' },
            ],
            subLabel: '3° R⁺ at C2',
          },
          { kind: 'arrow', top: '−H⁺ (C1)', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [
              { vertex: 0, label: 'Me', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'incoming' },
              { vertex: 5, label: 'Me', unit: 'backbone' },
            ],
            subLabel: 'Tetrasubstituted!',
          },
        ],
        shortCaption: 'Breaking the quaternary center lets H⁺ leave at C1, yielding 1,2,3-trimethylcyclohex-1-ene.',
      },
    ],
  },

  // PYQ-63: Cumene + air (O2) intermediate -> Cumene hydroperoxide
  'u9-pyq-63': {
    kind: 'transformation',
    id: 'mcq-pyq-63',
    title: 'Cumene Air Autoxidation: Radical O₂ Inserts Into 3° Benzylic C—H Bond',
    kicker: 'Isolable Intermediate Before Acid Cleavage Is Cumene Hydroperoxide (Ph—C(Me)₂—O—O—H)',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Ph', unit: 'backbone', bondAfter: 'single' },
          { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'proton' },
          { text: 'H', unit: 'proton' },
        ],
        subLabel: '3° Benzylic C—H',
      },
      { kind: 'arrow', top: 'O₂ (air) · 368–408 K', topUnit: 'reagent' },
      {
        kind: 'linear',
        segments: [
          { text: 'Ph', unit: 'backbone', bondAfter: 'single' },
          { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'O—O—H', unit: 'reagent' },
        ],
        subLabel: 'Cumene hydroperoxide',
      },
    ],
    shortCaption: 'Dioxygen inserts into the weak 3° benzylic C—H of cumene to isolate cumene hydroperoxide before H⁺ cleavage to phenol + acetone.',
  },

  // PYQ-64: Parallel HBr, Δ reactions on 4-(HOCH2)phenol and 4-MeO-phenol
  'u9-pyq-64': {
    kind: 'compare',
    id: 'mcq-pyq-64',
    title: 'Heated HBr Rule: Phenolic C(sp²)—O Never Breaks; Only sp³ C—O Reacts!',
    kicker: 'Reaction 1 Converts Benzylic —CH₂OH → —CH₂Br; Reaction 2 Cleaves Ether —OCH₃ → Hydroquinone',
    branches: [
      {
        id: 'pyq64-r1',
        title: 'Rxn 1: Benzylic —CH₂OH → —CH₂Br',
        reagentTag: 'sp³ Benzylic Substitution',
        verdict: 'favored',
        verdictLabel: 'A = p-HO—C₆H₄—CH₂Br',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 3, label: 'CH₂OH', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'HBr, Δ', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 3, label: 'CH₂Br', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Phenolic C(sp²)—OH stays intact while benzylic —CH₂OH converts cleanly to —CH₂Br.',
      },
      {
        id: 'pyq64-r2',
        title: 'Rxn 2: Aryl Ether —OCH₃ → —OH',
        reagentTag: 'Sₙ2 Cleavage at sp³ Methyl',
        verdict: 'favored',
        verdictLabel: 'B = Hydroquinone',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 3, label: 'OMe', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'HBr, Δ', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 3, label: 'OH', unit: 'reagent' },
            ],
            subLabel: '+ CH₃Br',
          },
        ],
        shortNote: 'Br⁻ attacks the unhindered sp³ methyl group, liberating CH₃Br and leaving quinol.',
      },
    ],
    shortCaption: 'In both reactions, C(sp²)—OH remains untouched while sp³ benzylic —CH₂OH gives —CH₂Br (A) and —OCH₃ cleaves to hydroquinone (B).',
  },

  // PYQ-65: Ethanol + conc. H2SO4 -> ethene gas -> cold dil. Baeyer's -> glycol
  'u9-pyq-65': {
    kind: 'transformation',
    id: 'mcq-pyq-65',
    title: 'Ethanol Dehydration (443 K) → Ethene Gas → Cold Dilute Baeyer’s Oxidation',
    kicker: 'Cold Dilute Alkaline KMnO₄ Performs Syn-Dihydroxylation Without C—C Bond Cleavage',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'CH₃CH₂', unit: 'backbone', bondAfter: 'single' },
          { text: 'OH', unit: 'reactiveSite' },
        ],
        subLabel: 'Ethanol',
      },
      { kind: 'arrow', top: 'H₂SO₄, Δ', topUnit: 'proton', bottom: '−H₂O', bottomUnit: 'reactiveSite' },
      {
        kind: 'alkene',
        tl: { text: 'H', unit: 'proton' },
        bl: { text: 'H', unit: 'proton' },
        tr: { text: 'H', unit: 'proton' },
        br: { text: 'H', unit: 'proton' },
        subLabel: 'Ethene gas',
      },
      { kind: 'arrow', top: 'Cold dil. KMnO₄', topUnit: 'reagent', bottom: 'OH⁻ (Baeyer’s)', bottomUnit: 'incoming' },
      {
        kind: 'linear',
        segments: [
          { text: 'HO', unit: 'reagent', bondAfter: 'single' },
          { text: 'CH₂CH₂', unit: 'backbone', bondAfter: 'single' },
          { text: 'OH', unit: 'reagent' },
        ],
        subLabel: 'Ethane-1,2-diol (glycol)',
      },
    ],
    shortCaption: 'Conc. H₂SO₄ dehydrates ethanol to ethene, and cold dilute Baeyer’s KMnO₄ adds two —OH groups to form ethylene glycol.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP5 · EXTRA PRACTICE SET 5 (PYQ-66 TO PYQ-85)
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-66: NaOH soluble, NaHCO3 insoluble, neutral FeCl3 violet -> Phenol
  'u9-pyq-66': {
    kind: 'ladder',
    id: 'mcq-pyq-66',
    title: 'Qualitative Diagnostic Matrix: aq. NaOH (+), aq. NaHCO₃ (−), FeCl₃ (Violet)',
    kicker: 'Phenol (pKₐ 10) Dissolves in NaOH (Not NaHCO₃) and Forms Violet [Fe(OPh)₆]³⁻ Complex',
    mode: 'matrix',
    reagents: [
      { id: 'naoh', label: 'aq. NaOH', subLabel: 'Soluble?', tone: 'reagent' },
      { id: 'nahco3', label: 'NaHCO₃', subLabel: 'CO₂ test', tone: 'proton' },
      { id: 'fecl3', label: 'FeCl₃ (n)', subLabel: 'Violet complex', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-phoh',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        label: 'Phenol (X ✓)',
        outcomes: {
          naoh: { status: 'reacts', productLabel: 'Soluble (PhO⁻Na⁺) ✓' },
          nahco3: { status: 'inert', productLabel: 'Insoluble (No CO₂) ✓' },
          fecl3: { status: 'reacts', productLabel: 'Violet complex ✓' },
        },
      },
      {
        id: 't-bn',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'backbone' }] },
        label: 'Benzyl alcohol',
        outcomes: {
          naoh: { status: 'inert', productLabel: 'Insoluble (pKₐ 15.4)' },
          nahco3: { status: 'inert', productLabel: 'Insoluble' },
          fecl3: { status: 'inert', productLabel: 'No violet colour ✗' },
        },
      },
      {
        id: 't-cy',
        molecule: { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'OH', unit: 'backbone' }] },
        label: 'Cyclohexanol',
        outcomes: {
          naoh: { status: 'inert', productLabel: 'Insoluble (pKₐ 17)' },
          nahco3: { status: 'inert', productLabel: 'Insoluble' },
          fecl3: { status: 'inert', productLabel: 'No violet colour ✗' },
        },
      },
    ],
    shortCaption: 'Only true phenolic —OH (directly on the benzene ring) passes both aq. NaOH solubility (not NaHCO₃) and the violet neutral FeCl₃ test.',
  },

  // PYQ-67: Isopropyl phenyl ether + conc. HI -> Phenol (A) -> Zn/Δ -> Benzene (B)
  'u9-pyq-67': {
    kind: 'transformation',
    id: 'mcq-pyq-67',
    title: 'Two-Step De-etherification & Deoxygenation: i-PrOPh → Phenol (A) → Benzene (B)',
    kicker: 'Conc. HI Cleaves the sp³ Isopropyl—O Bond; Hot Zinc Dust Removes Phenolic Oxygen as ZnO',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'O—i-Pr', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: 'conc. HI, Δ', topUnit: 'proton', bottom: '−i-PrI', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        subLabel: 'A = Phenol',
      },
      { kind: 'arrow', top: 'Zn dust, Δ', topUnit: 'reagent', bottom: '−ZnO', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        subLabel: 'B = Benzene',
      },
    ],
    shortCaption: 'HI cleaves only the sp³ C(i-Pr)—O bond to yield phenol (A), which zinc dust deoxygenates to benzene (B).',
  },

  // PYQ-68: Oxymercuration (Markovnikov) vs Hydroboration-Oxidation (anti-Markovnikov) on 3,3-dimethylbut-1-ene
  'u9-pyq-68': {
    kind: 'compare',
    id: 'mcq-pyq-68',
    title: '3,3-Dimethylbut-1-ene Hydration: Zero-Rearrangement Markovnikov vs Anti-Markovnikov',
    kicker: 'Hg(OAc)₂/NaBH₄ Opens Mercurinium at C2 (Markovnikov A); (BH₃)₂/H₂O₂ Places —OH at Terminal C1 (B)',
    substrate: {
      label: '3,3-Dimethylbut-1-ene',
      items: [
        {
          kind: 'alkene',
          tl: { text: 't-Bu', unit: 'backbone' },
          bl: { text: 'H', unit: 'proton' },
          tr: { text: 'H', unit: 'proton' },
          br: { text: 'H', unit: 'proton' },
        },
      ],
    },
    branches: [
      {
        id: 'pyq68-omdm',
        title: 'Hg(OAc)₂, H₂O / NaBH₄ → A',
        reagentTag: 'Markovnikov · No 1,2-Me Shift',
        verdict: 'favored',
        verdictLabel: '—OH on C-2',
        items: [
          { kind: 'arrow', top: 'OMDM', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 't-Bu', unit: 'backbone', bondAfter: 'single' }, { text: 'CH(OH)Me', unit: 'reactiveSite' }] },
        ],
        shortNote: 'Bridged mercurinium ion directs H₂O to internal C-2 cleanly without methyl shift.',
      },
      {
        id: 'pyq68-hbo',
        title: '(BH₃)₂ / H₂O₂, OH⁻ → B',
        reagentTag: 'Anti-Markovnikov · Syn',
        verdict: 'alt',
        verdictLabel: '—OH on C-1',
        items: [
          { kind: 'arrow', top: 'HB–Ox', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 't-BuCH₂', unit: 'backbone', bondAfter: 'single' }, { text: 'CH₂OH', unit: 'incoming' }] },
        ],
        shortNote: 'Bulky boron attacks less hindered terminal C-1, yielding primary alcohol B.',
      },
    ],
    shortCaption: 'Pathway A (oxymercuration) gives Markovnikov 3,3-dimethylbutan-2-ol; pathway B (hydroboration) gives anti-Markovnikov 3,3-dimethylbutan-1-ol.',
  },

  // PYQ-69: Benzene -> Cumene -> Phenol (P) -> A (p-benzoquinone) & B (4-bromophenol)
  'u9-pyq-69': {
    kind: 'compare',
    id: 'mcq-pyq-69',
    title: 'From Benzene → Phenol (P): Dichromate Gives p-Benzoquinone; Br₂/CS₂ Gives 4-Bromophenol',
    kicker: 'Intermediate P (via Cumene Route) Branches Depending on Oxidant vs Low-Polarity Halogen',
    substrate: {
      label: 'Benzene → Cumene → P = Phenol',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
      ],
    },
    branches: [
      {
        id: 'pyq69-ox',
        title: 'Na₂Cr₂O₇ / H₂SO₄ → A',
        reagentTag: 'Vigorous Chromic Oxidation',
        verdict: 'favored',
        verdictLabel: 'p-Benzoquinone',
        items: [
          { kind: 'arrow', top: 'Cr₂O₇²⁻ / H⁺', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1, 4],
            substituents: [
              { vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 3, label: '=O', unit: 'reactiveSite', bond: 'double' },
            ],
          },
        ],
        shortNote: 'Dichromate oxidizes phenol to the conjugated 1,4-diketone p-benzoquinone.',
      },
      {
        id: 'pyq69-br',
        title: 'Br₂ in CS₂ → B',
        reagentTag: 'Low-Polarity Monobromination',
        verdict: 'alt',
        verdictLabel: '4-Bromophenol',
        items: [
          { kind: 'arrow', top: 'Br₂ / CS₂', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Nonpolar CS₂ limits reaction to major para monobromination (not 2,4,6-tribromo).',
      },
    ],
    shortCaption: 'Cumene synthesis gives phenol (P), which dichromate oxidizes to p-benzoquinone (A) and Br₂/CS₂ brominates para to 4-bromophenol (B).',
  },

  // PYQ-70: 4-hydroxybenzyl alcohol + HCl -> A -> NaI -> B (4-(iodomethyl)phenol)
  'u9-pyq-70': {
    kind: 'transformation',
    id: 'mcq-pyq-70',
    title: 'Chemoselective Halogenation: Only Benzylic —CH₂OH Converts to —CH₂Cl → —CH₂I',
    kicker: 'Phenolic C(sp²)—OH Resists Both HCl Substitution and NaI Exchange',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'backbone' },
          { vertex: 3, label: 'CH₂OH', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'HCl, Δ', topUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'backbone' },
          { vertex: 3, label: 'CH₂Cl', unit: 'proton' },
        ],
        subLabel: 'Intermediate A',
      },
      { kind: 'arrow', top: 'NaI (Finkelstein)', topUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'backbone' },
          { vertex: 3, label: 'CH₂I', unit: 'incoming' },
        ],
        subLabel: '4-(Iodomethyl)phenol',
      },
    ],
    shortCaption: 'HCl replaces only the sp³ benzylic —OH with —Cl (A), and NaI exchanges —CH₂Cl via Sₙ2 to 4-(iodomethyl)phenol (B).',
  },

  // PYQ-71: Hydrolysis of PhN2+Cl- -> carbolic acid (phenol)
  'u9-pyq-71': {
    kind: 'transformation',
    id: 'mcq-pyq-71',
    title: 'Carbolic Acid = Phenol: Warm Aqueous Hydrolysis of Benzenediazonium Chloride',
    kicker: 'Superb N₂(g) Leaving Group Allows Mild Thermal Hydrolysis at C(sp²)—N₂⁺',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'N₂⁺Cl⁻', unit: 'reagent' }],
      },
      { kind: 'arrow', top: 'H₂O / Warm', topUnit: 'proton', bottom: '−N₂↑ −HCl', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        subLabel: 'Carbolic acid (Phenol)',
      },
    ],
    shortCaption: 'Benzenediazonium chloride hydrolyzes smoothly in warm water with N₂ gas loss to give carbolic acid (phenol).',
  },

  // PYQ-72: Solvent polarity effect in Phenol + Br2
  'u9-pyq-72': {
    kind: 'compare',
    id: 'mcq-pyq-72',
    title: 'Why CHCl₃ Gives Monobromophenol While H₂O Precipitates 2,4,6-Tribromophenol',
    kicker: 'High Dielectric Constant of H₂O (≈ 80) Ionizes Phenol to PhO⁻ and Polarizes Br₂; CHCl₃ (≈ 4.8) Does Not',
    branches: [
      {
        id: 'pyq72-h2o',
        title: 'Polar Water (ε ≈ 80)',
        reagentTag: 'PhOH ⇌ PhO⁻ + H⁺ + Brδ⁺—Brδ⁻',
        verdict: 'favored',
        verdictLabel: '2,4,6-Tribromophenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'O⁻', unit: 'reagent' },
              { vertex: 1, label: 'Br', unit: 'incoming' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
              { vertex: 5, label: 'Br', unit: 'incoming' },
            ],
            subLabel: 'Hyper-activated PhO⁻',
          },
        ],
        shortNote: 'Solvent polarity stabilizes phenoxide ions and heterolytic Br—Br polarization → exhaustive EAS.',
      },
      {
        id: 'pyq72-chcl3',
        title: 'Weakly Polar CHCl₃ (ε ≈ 4.8)',
        reagentTag: 'Neutral PhOH Only',
        verdict: 'alt',
        verdictLabel: '4-Bromophenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
            ],
            subLabel: 'Controlled mono-EAS',
          },
        ],
        shortNote: 'Low polarity prevents ionization so mild activation stops at para-bromophenol.',
      },
    ],
    shortCaption: 'Solvent polarity—not radicals or hyperconjugation—controls whether phenol stops at 4-bromophenol (CHCl₃) or tribrominates (H₂O).',
  },

  // PYQ-73: Ph2C(OH)CH3 from 1 mole PhMgBr -> Acetophenone
  'u9-pyq-73': {
    kind: 'compare',
    id: 'mcq-pyq-73',
    title: '1 Equivalent of PhMgBr → 3° Alcohol Ph₂C(OH)CH₃ Demands a Ketone (Acetophenone)',
    kicker: 'Already Bears One Ph + One CH₃ · Nitriles Stop at Ketone & Esters Need 2 Equivalents PhMgBr',
    branches: [
      {
        id: 'pyq73-ket',
        title: 'Acetophenone + 1 eq PhMgBr ✓',
        reagentTag: 'Direct 1:1 Ketone Addition',
        verdict: 'favored',
        verdictLabel: 'Ph₂C(OH)CH₃ ✓',
        items: [
          { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'CH₃', unit: 'backbone' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
          { kind: 'arrow', top: '1. PhMgBr (1 eq)', topUnit: 'reagent', bottom: '2. H₃O⁺', bottomUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Ph₂C(OH)CH₃', unit: 'incoming' }] },
        ],
        shortNote: 'Single addition converts the C=O directly into the target 1,1-diphenylethanol.',
      },
      {
        id: 'pyq73-est',
        title: 'Nitriles / Esters (1 eq PhMgBr) ✗',
        reagentTag: 'Stoichiometric Mismatch',
        verdict: 'blocked',
        verdictLabel: 'Stops at PhCOCH₃',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃C≡N / MeCO₂Ph', unit: 'backbone' }] },
          { kind: 'arrow', top: '1 eq PhMgBr, H₃O⁺', topUnit: 'proton' },
          { kind: 'carbonyl', left: { text: 'Ph', unit: 'incoming' }, right: { text: 'CH₃', unit: 'backbone' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
        ],
        shortNote: '1 mole of Grignard with CH₃CN or CH₃CO₂Ph halts at acetophenone instead of 3° alcohol.',
      },
    ],
    shortCaption: 'Because only 1 mole of PhMgBr is used, only acetophenone (PhCOCH₃) reaches 1,1-diphenylethanol directly.',
  },

  // PYQ-74: 2-nitroanisole Birch reduction
  'u9-pyq-74': {
    kind: 'transformation',
    id: 'mcq-pyq-74',
    title: 'Birch Reduction of 2-Nitroanisole: EDG (—OMe) Stays on C=C; EWG (—NO₂) Reduces to sp³',
    kicker: 'Electron-Withdrawing —NO₂ Stabilizes Ipso Carbanion; Electron-Donating —OMe Avoids Ipso Charge',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OMe (EDG)', unit: 'reagent' },
          { vertex: 1, label: 'NO₂ (EWG)', unit: 'incoming' },
        ],
        subLabel: '2-Nitroanisole',
      },
      { kind: 'arrow', top: 'Na / liq. NH₃, EtOH', topUnit: 'reagent', bottom: 'Ipso C—NO₂ reduced', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [2, 5],
        substituents: [
          { vertex: 0, label: 'OMe (sp²)', unit: 'reagent' },
          { vertex: 1, label: 'NO₂ (sp³)', unit: 'incoming' },
        ],
        subLabel: '1-MeO-6-nitrocyclohexa-1,4-diene',
      },
    ],
    shortCaption: 'Both Birch regioselectivity rules reinforce cleanly: —OMe remains on an sp² alkene carbon while —NO₂ lands on an sp³ reduced carbon.',
  },

  // PYQ-75: TsCl/Py then NaCN/DMF
  'u9-pyq-75': {
    kind: 'mechanism',
    id: 'mcq-pyq-75',
    title: 'Tosylation (100% Retention) + Sₙ2 Cyanide (100% Inversion) & 180° Molecular Rotation',
    kicker: 'C2—O Bond Never Breaks in Step 1; CN⁻ Inverts C2 While Spectator C3 Keeps Absolute Configuration',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'C3(Et)*', unit: 'backbone', bondAfter: 'single' }, { text: 'C2(OH)*', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: '(i) TsCl, Py', topUnit: 'reagent', bottom: '(ii) NaCN, DMF', bottomUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'C3(Et)* (Retained)', unit: 'backbone', bondAfter: 'single' }, { text: 'C2(CN)* (Inverted)', unit: 'incoming' }] },
      ],
    },
    rows: [
      {
        id: 'pyq75-s1',
        stepNumber: 1,
        title: 'Step (i): Tosyl Chloride Converts O—H to —OTs Without Touching C2 Stereocenter',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'R—CH(Me)', unit: 'backbone', bondAfter: 'single' },
              { text: 'OH', unit: 'reactiveSite', anchor: 'oh' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Ts', unit: 'reagent', bondAfter: 'single', anchor: 'ts' }, { text: 'Cl', unit: 'proton' }] },
          { kind: 'arrow', top: 'Pyridine (Retention!)', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'R—CH(Me)—OTs', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oh' }, to: { item: 2, anchor: 'ts' }, bend: 'up' },
        ],
        shortCaption: 'Only the O—H bond breaks; C2 keeps exact (R)/(S) configuration while becoming a great —OTs leaving group.',
      },
      {
        id: 'pyq75-s2',
        stepNumber: 2,
        title: 'Step (ii): Sₙ2 Attack by CN⁻ Inverts C2; 180° Vertical Flip Swaps Wedge & Dash View',
        items: [
          { kind: 'linear', segments: [{ text: 'NC⁻', unit: 'incoming', lonePair: 'top', anchor: 'cn' }] },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'C3(Et)*', unit: 'backbone', bondAfter: 'single' },
              { text: 'C2', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite', anchor: 'c2', bondAnchor: 'c2Ots' },
              { text: 'OTs', unit: 'reactiveSite', anchor: 'ots' },
            ],
          },
          { kind: 'arrow', top: 'Sₙ2 (DMF) + 180° view', topUnit: 'incoming' },
          { kind: 'badge', title: 'Wedge CN + Dash Et', subtitle: 'Matches R→S inversion at C2', tone: 'violet' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cn' }, to: { item: 2, anchor: 'c2' }, bend: 'up' },
          { from: { item: 2, anchor: 'c2Ots' }, to: { item: 2, anchor: 'ots' }, bend: 'down' },
        ],
        shortCaption: 'Check absolute configuration after flipping the backbone left-to-right: Option B shows inverted C2 and retained C3.',
      },
    ],
  },

  // PYQ-76: Glycerol + KHSO4 -> Acrolein (pungent, not fruity)
  'u9-pyq-76': {
    kind: 'transformation',
    id: 'mcq-pyq-76',
    title: 'Acrolein Test for Glycerol: Statement I True (−2 H₂O), Statement II False (Pungent Odour)',
    kicker: 'KHSO₄ Dehydrates Propane-1,2,3-triol to Propenal (Acrolein), Recognized by Sharp Acrid Smell',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HOCH₂—CH(OH)—CH₂OH', unit: 'backbone' },
        ],
        subLabel: 'Glycerol',
      },
      { kind: 'arrow', top: 'KHSO₄, Δ', topUnit: 'reagent', bottom: '−2 H₂O (Tautomerize)', bottomUnit: 'reactiveSite' },
      {
        kind: 'linear',
        segments: [
          { text: 'CH₂=CH', unit: 'incoming', bondAfter: 'single' },
          { text: 'CHO', unit: 'reactiveSite' },
        ],
        subLabel: 'Acrolein (pungent, NOT fruity!)',
      },
    ],
    shortCaption: 'Statement I is correct (KHSO₄ + Δ dehydrates glycerol to acrolein), whereas Statement II is false (acrolein smells pungent, not fruity).',
  },

  // PYQ-77: A (PhN2+Cl-) + EtOH -> Benzene -> (i) oleum (ii) NaOH (iii) HCl -> B (Phenol)
  'u9-pyq-77': {
    kind: 'transformation',
    id: 'mcq-pyq-77',
    title: 'Ethanol Diazonium Reduction to Benzene & Sulfonate Fusion to Phenol',
    kicker: 'A = C₆H₅N₂⁺Cl⁻ (Reduced by EtOH to PhH) · B = Phenol (via PhSO₃H + Molten NaOH + H⁺)',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'N₂⁺Cl⁻', unit: 'reagent' }],
        subLabel: 'A = Diazonium salt',
      },
      { kind: 'arrow', top: 'CH₃CH₂OH', topUnit: 'reagent', bottom: '−N₂ −MeCHO', bottomUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, subLabel: 'Benzene' },
      { kind: 'arrow', top: 'Oleum → NaOH, Δ → HCl', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        subLabel: 'B = Phenol',
      },
    ],
    shortCaption: 'EtOH reduces benzenediazonium chloride (A) to benzene; sulfonation followed by molten NaOH fusion and HCl yields phenol (B).',
  },

  // PYQ-78: Phenol acidity vs water & alcohols
  'u9-pyq-78': {
    kind: 'ladder',
    id: 'mcq-pyq-78',
    title: 'Phenol vs Water & Alcohols: Statement I True (Weak Acid), Statement II False (Stronger Than ROH!)',
    kicker: 'Phenoxide Resonance Makes Phenol ~10⁵ Times MORE Acidic Than Water and Aliphatic Alcohols',
    mode: 'ranked',
    directionLabel: 'Acidity Order: Phenol (pKₐ 10.0) > Water (15.7) > Methanol (15.5) > 2°/3° ROH (16–18)',
    rungs: [
      {
        id: 'pyq78-ph',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        label: 'Phenol (Resonance PhO⁻)',
        metric: 'pKₐ ≈ 10.0',
        strength: 95,
        tone: 'reagent',
        highlight: true,
        note: 'Dissolves freely in aq. NaOH; clearly MORE acidic than H₂O & alcohols!',
      },
      {
        id: 'pyq78-h2o',
        molecule: { kind: 'linear', segments: [{ text: 'H', unit: 'proton', bondAfter: 'single' }, { text: 'OH', unit: 'backbone' }] },
        label: 'Water (HO⁻)',
        metric: 'pKₐ ≈ 15.7',
        strength: 45,
        tone: 'proton',
        note: 'Much weaker acid than phenol.',
      },
      {
        id: 'pyq78-roh',
        molecule: { kind: 'linear', segments: [{ text: 'R', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        label: 'Aliphatic Alcohols (+I RO⁻)',
        metric: 'pKₐ ≈ 16–18',
        strength: 22,
        tone: 'reactiveSite',
        note: 'Alkyl +I donation destabilizes RO⁻, making alcohols weaker acids than phenol & water.',
      },
    ],
    shortCaption: 'Statement I is true (phenols are weak organic acids), while Statement II is false (phenols are stronger—not weaker—than H₂O & ROH).',
  },

  // PYQ-79: 2,2,5-trimethylcyclohexanol dehydration -> 1,2,4-trimethylcyclohexene
  'u9-pyq-79': {
    kind: 'mechanism',
    id: 'mcq-pyq-79',
    title: '2,2,5-Trimethylcyclohexan-1-ol Dehydration: 1,2-Me Shift → 1,2,4-Trimethylcyclohexene',
    kicker: 'H⁺ Ionizes C1—OH → C2 Methyl Shift Upgrades 2° to 3° Cation → Tetrasubstituted Alkene',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'Me₂', unit: 'reagent' },
            { vertex: 4, label: 'Me', unit: 'backbone' },
          ],
        },
        { kind: 'arrow', top: 'H⁺, Δ', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [0],
          substituents: [
            { vertex: 0, label: 'Me', unit: 'reagent' },
            { vertex: 1, label: 'Me', unit: 'incoming' },
            { vertex: 4, label: 'Me', unit: 'backbone' },
          ],
          subLabel: '1,2,4-Trimethylcyclohexene',
        },
      ],
    },
    rows: [
      {
        id: 'pyq79-s1',
        stepNumber: 1,
        title: 'Dehydration at C1 Forms 2° Cation Next to C2(Me)₂, Driving 1,2-Methyl Shift',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: '+', unit: 'reactiveSite' },
              { vertex: 1, label: 'Me₂', unit: 'reagent' },
              { vertex: 4, label: 'Me', unit: 'backbone' },
            ],
            subLabel: '2° R⁺ at C1',
          },
          { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'reagent' },
              { vertex: 1, label: 'Me (+)', unit: 'incoming' },
              { vertex: 4, label: 'Me', unit: 'backbone' },
            ],
            subLabel: 'Stable 3° R⁺ at C2',
          },
        ],
        shortCaption: 'Migrating one methyl from C2 to C1 converts the 2° cation cleanly into a tertiary carbocation.',
      },
      {
        id: 'pyq79-s2',
        stepNumber: 2,
        title: 'Loss of H⁺ From C1 Yields the Most Substituted Tetrasubstituted Internal Alkene',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Me', unit: 'reagent' },
              { vertex: 1, label: 'Me (+)', unit: 'incoming' },
              { vertex: 4, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: '−H⁺ (Zaitsev)', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [
              { vertex: 0, label: 'Me', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'incoming' },
              { vertex: 4, label: 'Me', unit: 'backbone' },
            ],
            subLabel: 'Tetrasubstituted!',
          },
        ],
        shortCaption: 'Zaitsev elimination installs the double bond between C1 and C2 → 1,2,4-trimethylcyclohexene.',
      },
    ],
  },

  // PYQ-80: Match 4 Phenol conversions
  'u9-pyq-80': {
    kind: 'ladder',
    id: 'mcq-pyq-80',
    title: 'Four Signature Phenol Reagents Matched: A–IV, B–III, C–II, D–I',
    kicker: 'CHCl₃/NaOH (Salicylaldehyde) · Zn (Benzene) · Na₂Cr₂O₇/H₂SO₄ (Quinone) · Br₂/CS₂ (4-Bromophenol)',
    mode: 'matrix',
    reagents: [
      { id: 'rt', label: 'CHCl₃/NaOH', subLabel: 'Reagent IV (A)', tone: 'incoming' },
      { id: 'zn', label: 'Zn dust', subLabel: 'Reagent III (B)', tone: 'reagent' },
      { id: 'cr', label: 'Cr₂O₇²⁻/H⁺', subLabel: 'Reagent II (C)', tone: 'reactiveSite' },
      { id: 'br', label: 'Br₂ / CS₂', subLabel: 'Reagent I (D)', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-phenol-prod',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        label: 'Product Formed',
        outcomes: {
          rt: { status: 'reacts', productLabel: 'A: Salicylaldehyde' },
          zn: { status: 'reacts', productLabel: 'B: Benzene' },
          cr: { status: 'reacts', productLabel: 'C: p-Benzoquinone' },
          br: { status: 'reacts', productLabel: 'D: 4-Bromophenol' },
        },
      },
      {
        id: 't-role',
        molecule: { kind: 'badge', title: 'Reaction Type', tone: 'neutral' },
        label: 'Class of Process',
        outcomes: {
          rt: { status: 'reacts', productLabel: 'Ortho Formylation' },
          zn: { status: 'reacts', productLabel: 'Deoxygenation' },
          cr: { status: 'reacts', productLabel: 'Oxidation' },
          br: { status: 'reacts', productLabel: 'Nonpolar Mono-Br' },
        },
      },
    ],
    shortCaption: 'Match A–IV (Reimer–Tiemann), B–III (Zn deoxygenation), C–II (Cr(VI) to benzoquinone), and D–I (Br₂/CS₂ para-bromination).',
  },

  // PYQ-81: BrMgCH2CH2MgBr + pentane-2,4-dione -> 1,3-dimethylcyclopentane-1,3-diol
  'u9-pyq-81': {
    kind: 'mechanism',
    id: 'mcq-pyq-81',
    title: 'Bis-Grignard [BrMg—CH₂CH₂—MgBr] + 1,3-Diketone Closes a 5-Membered 1,3-Diol',
    kicker: '2 Carbons From Bis-Grignard + 3 Central Diketone Carbons Form 1,3-Dimethylcyclopentane-1,3-diol',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'BrMg—(CH₂)₂—MgBr', unit: 'reagent' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'MeCO—CH₂—COMe', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. Et₂O  2. H₂O', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 5,
          substituents: [
            { vertex: 0, label: 'Me, OH', unit: 'incoming' },
            { vertex: 2, label: 'Me, OH', unit: 'incoming' },
          ],
        },
      ],
    },
    rows: [
      {
        id: 'pyq81-s1',
        stepNumber: 1,
        title: 'Each Grignard Tail Attacks One Ketone Carbonyl to Snap Closed a 5-Membered Ring',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'BrMg', unit: 'reagent', bondAfter: 'single' },
              { text: '(CH₂)₂', unit: 'reagent', anchor: 'g1' },
              { text: 'MgBr', unit: 'reagent' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'backbone' },
              { text: 'C(=O)', unit: 'reactiveSite', anchor: 'c2' },
              { text: 'CH₂COMe', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: '2× Cyclize', topUnit: 'reagent' },
          { kind: 'badge', title: '5-Ring Diol⁻', subtitle: '2C + 3C', tone: 'teal' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'g1' }, to: { item: 2, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Two nucleophilic C—MgBr additions weld C2–C3–C4 of the diketone with —CH₂CH₂— into a 5-ring.',
      },
      {
        id: 'pyq81-s2',
        stepNumber: 2,
        title: 'Aqueous Workup Protonates Both Tertiary Alkoxides at C-1 and C-3',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [
              { vertex: 0, label: 'Me, O⁻', unit: 'reactiveSite', anchor: 'o1' },
              { vertex: 2, label: 'Me, O⁻', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'H₂O workup', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 5,
            substituents: [
              { vertex: 0, label: 'Me, OH', unit: 'incoming' },
              { vertex: 2, label: 'Me, OH', unit: 'incoming' },
            ],
            subLabel: '1,3-Dimethylcyclopentane-1,3-diol',
          },
        ],
        shortCaption: 'Hydrolysis preserves the two original methyls on C-1 and C-3 alongside two new —OH groups.',
      },
    ],
  },

  // PYQ-82: 2 PhBr + Mg/THF + Methyl benzoate -> Ph3COH
  'u9-pyq-82': {
    kind: 'mechanism',
    id: 'mcq-pyq-82',
    title: 'Bromobenzene → 2 eq PhMgBr + Methyl Benzoate → Triphenylmethanol (Ph₃COH)',
    kicker: 'Ester Supplies One Ph + Carbinol C; 2 eq PhMgBr Generated From Bromobenzene (A) Deliver Two More Ph',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'Br', unit: 'reagent' }], subLabel: 'A = PhBr (2 eq)' },
        { kind: 'arrow', top: '1. Mg/THF  2. PhCO₂Me  3. H⁺', topUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'Ph₃C', unit: 'incoming', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }], subLabel: 'Triphenylmethanol' },
      ],
    },
    rows: [
      {
        id: 'pyq82-s1',
        stepNumber: 1,
        title: '1st eq PhMgBr (From PhBr + Mg) Adds to Ester & Expels —OCH₃ → Benzophenone',
        items: [
          { kind: 'linear', segments: [{ text: 'Ph', unit: 'incoming', bondAfter: 'single', anchor: 'ph1' }, { text: 'MgBr', unit: 'reagent' }] },
          { kind: 'plus' },
          { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'OMe', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double', anchor: 'cO' } },
          { kind: 'arrow', top: '−MeOMgBr', topUnit: 'reactiveSite' },
          { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'Ph', unit: 'incoming' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph1' }, to: { item: 2, anchor: 'cO' }, bend: 'up' },
        ],
        shortCaption: 'Nucleophilic acyl substitution converts methyl benzoate transiently into benzophenone (Ph₂C=O).',
      },
      {
        id: 'pyq82-s2',
        stepNumber: 2,
        title: '2nd eq PhMgBr Attacks Ketone Carbonyl → H₂O/H⁺ Yields Ph₃C—OH',
        items: [
          { kind: 'linear', segments: [{ text: 'Ph', unit: 'incoming', bondAfter: 'single', anchor: 'ph2' }, { text: 'MgBr', unit: 'reagent' }] },
          { kind: 'plus' },
          { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'Ph', unit: 'incoming' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double', anchor: 'ketO' } },
          { kind: 'arrow', top: 'H₂O / H⁺', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Ph₃C—OH', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph2' }, to: { item: 2, anchor: 'ketO' }, bend: 'up' },
        ],
        shortCaption: 'Only aryl bromide PhBr installs phenyl (Ph—) rings rather than benzyl (PhCH₂— from benzyl bromide).',
      },
    ],
  },

  // PYQ-83: 3-methylbutan-1-ol + dihydropyran / H+ -> THP ether at anomeric C-2
  'u9-pyq-83': {
    kind: 'mechanism',
    id: 'mcq-pyq-83',
    title: 'THP Protection: Protonation of DHP Creates C2 Oxocarbenium Trapped at Anomeric O—CH—O',
    kicker: 'Ring Oxygen Lone Pair Stabilizes Carbocation Exclusively at C-2 (Never at C-3)',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, doubleEdges: [1], heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } }, subLabel: 'DHP' },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'R—OH', unit: 'incoming' }] },
        { kind: 'arrow', top: 'cat. H⁺', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          substituents: [{ vertex: 1, label: 'OR', unit: 'incoming' }],
          subLabel: 'THP acetal (at C2)',
        },
      ],
    },
    rows: [
      {
        id: 'pyq83-s1',
        stepNumber: 1,
        title: 'H⁺ Adds to C-3 of Enol Ether So Ring Oxygen Stabilizes Positive Charge at C-2',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite', lonePair: 'top' } },
            subLabel: 'π at C2=C3',
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H⁺', unit: 'proton', anchor: 'hPlus' }] },
          { kind: 'arrow', top: 'Protonate C3', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            heteroatoms: { 0: { label: 'O⁺', unit: 'reagent' } },
            substituents: [{ vertex: 1, label: 'δ+', unit: 'incoming' }],
            subLabel: 'Oxocarbenium at C2',
          },
        ],
        shortCaption: 'Oxocarbenium resonance [O—C⁺H ↔ O⁺=CH] locks electrophilicity onto anomeric C-2 next to O.',
      },
      {
        id: 'pyq83-s2',
        stepNumber: 2,
        title: '3-Methylbutan-1-ol Attacks C-2 to Form the Acid-Labile O—CH—O THP Acetal',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'HO', unit: 'incoming', lonePair: 'top', anchor: 'roh', bondAfter: 'single' },
              { text: 'CH₂CH₂CHMe₂', unit: 'backbone' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'ring',
            size: 6,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            substituents: [{ vertex: 1, label: 'C2⁺', unit: 'reagent', anchor: 'c2' }],
          },
          { kind: 'arrow', top: '−H⁺', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            substituents: [{ vertex: 1, label: 'O—R', unit: 'incoming' }],
            subLabel: 'O—CH—O acetal',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'roh' }, to: { item: 2, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Both oxygens share the same anomeric C-2 carbon in the protected THP ether.',
      },
    ],
  },

  // PYQ-84: Reimer-Tiemann intermediate [X] = Sodium 2-(dichloromethyl)phenoxide
  'u9-pyq-84': {
    kind: 'mechanism',
    id: 'mcq-pyq-84',
    title: 'Reimer–Tiemann Intermediate [X]: Sodium 2-(Dichloromethyl)phenoxide',
    kicker: 'Aqueous NaOH Deprotonates Phenol to PhO⁻Na⁺ While CHCl₃ Eliminates to Neutral :CCl₂ Carbene',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'CHCl₃ / aq. NaOH', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'O⁻Na⁺', unit: 'reagent' },
            { vertex: 1, label: 'CHCl₂', unit: 'incoming' },
          ],
          subLabel: 'Intermediate [X]',
        },
      ],
    },
    rows: [
      {
        id: 'pyq84-s1',
        stepNumber: 1,
        title: 'Ortho Attack of Electron-Deficient :CCl₂ Carbene on Activated Phenoxide',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'O⁻', unit: 'reagent', lonePair: 'top', anchor: 'oNeg' },
              { vertex: 1, label: 'C2', unit: 'backbone', anchor: 'orthoC' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':CCl₂', unit: 'incoming', anchor: 'carbene' }] },
          { kind: 'arrow', top: 'Ortho carbene addition', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [2, 4],
            substituents: [
              { vertex: 0, label: '=O', unit: 'reagent', bond: 'double' },
              { vertex: 1, label: 'H, CCl₂⁻', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'orthoC' }, to: { item: 2, anchor: 'carbene' }, bend: 'up' },
        ],
        shortCaption: 'Neutral :CCl₂ carries 2 Cl atoms (not 3) and accepts ortho π-electrons cleanly.',
      },
      {
        id: 'pyq84-s2',
        stepNumber: 2,
        title: 'Rearomatization Yields Sodium 2-(Dichloromethyl)phenoxide [X]',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [2, 4],
            substituents: [
              { vertex: 0, label: '=O', unit: 'reagent', bond: 'double' },
              { vertex: 1, label: 'H, CCl₂⁻', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'H-shift (aq. NaOH)', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'O⁻Na⁺', unit: 'reagent' },
              { vertex: 1, label: 'CHCl₂', unit: 'incoming' },
            ],
            subLabel: 'Intermediate [X]',
          },
        ],
        shortCaption: 'Notice both features of [X]: —CHCl₂ at ortho AND basic phenoxide salt —O⁻Na⁺ before acid workup.',
      },
    ],
  },

  // PYQ-85: Cumene + O2 -> H+/H2O -> Phenol (A) and Acetone (B)
  'u9-pyq-85': {
    kind: 'mechanism',
    id: 'mcq-pyq-85',
    title: 'Acid Cleavage of Cumene Hydroperoxide: 1,2-Phenyl Shift → Phenol + Acetone',
    kicker: 'Phenyl Migrates Faster Than Methyl Onto Electron-Deficient Oxygen During H₂O Loss',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Ph—CH(Me)₂', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. O₂  2. H⁺ / H₂O', topUnit: 'reagent' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: 'Phenol (A)' },
        { kind: 'plus' },
        { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'incoming', bond: 'double' }, subLabel: 'Acetone (B)' },
      ],
    },
    rows: [
      {
        id: 'pyq85-s1',
        stepNumber: 1,
        title: 'Protonation & Concerted 1,2-Phenyl Migration Onto Oxygen as H₂O Departs',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph', unit: 'incoming', anchor: 'ph', bondAfter: 'single' },
              { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'O', unit: 'reagent', anchor: 'ox', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'ooBond' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'oh2' },
            ],
          },
          { kind: 'arrow', top: '1,2-Ph shift (−H₂O)', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'Ph—O', unit: 'reagent', bondAfter: 'single' },
              { text: 'C⁺(Me)₂', unit: 'backbone' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph' }, to: { item: 0, anchor: 'ox' }, bend: 'up' },
          { from: { item: 0, anchor: 'ooBond' }, to: { item: 0, anchor: 'oh2' }, bend: 'down' },
        ],
        shortCaption: 'Concerted aryl migration avoids high-energy O⁺ and builds the C(aryl)—O bond!',
      },
      {
        id: 'pyq85-s2',
        stepNumber: 2,
        title: 'Water Traps Oxocarbenium & Cleaves Hemiketal to Phenol + Acetone',
        items: [
          { kind: 'linear', segments: [{ text: 'PhO—C(OH)Me₂', unit: 'backbone' }] },
          { kind: 'arrow', top: 'H⁺ / H₂O', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
          { kind: 'plus' },
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'incoming', bond: 'double' } },
        ],
        shortCaption: 'One industrial route co-produces phenol and acetone (CH₃COCH₃) simultaneously in high yield.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP6 · EXTRA PRACTICE SET 6 (PYQ-86 TO PYQ-98)
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-86: 3,3-dimethylbutan-2-ol + conc H2SO4 -> 2,3-dimethylbut-2-ene
  'u9-pyq-86': {
    kind: 'mechanism',
    id: 'mcq-pyq-86',
    title: 'Neopentyl-Like 1,2-Methyl Shift: 3,3-Dimethylbutan-2-ol → 2,3-Dimethylbut-2-ene',
    kicker: 'Secondary Cation Next to t-Bu Shifts a Methyl to Form 3° Cation and Tetrasubstituted Alkene',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Me₃C—CH(OH)Me', unit: 'backbone' }] },
        { kind: 'arrow', top: 'conc. H₂SO₄, Δ', topUnit: 'proton' },
        {
          kind: 'alkene',
          tl: { text: 'Me', unit: 'reagent' },
          bl: { text: 'Me', unit: 'backbone' },
          tr: { text: 'Me', unit: 'incoming' },
          br: { text: 'Me', unit: 'backbone' },
          subLabel: '2,3-Dimethylbut-2-ene',
        },
      ],
    },
    rows: [
      {
        id: 'pyq86-s1',
        stepNumber: 1,
        title: 'Dehydration → 2° Cation → 1,2-Methyl Shift Produces Stable 3° Cation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'reagent', anchor: 'meShift', bondAfter: 'single' },
              { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH⁺Me', unit: 'reactiveSite', anchor: 'cPlus' },
            ],
          },
          { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C⁺', unit: 'incoming', bondAfter: 'single' },
              { text: 'CH(Me)₂', unit: 'backbone' },
            ],
            subLabel: '3° Carbocation',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'meShift' }, to: { item: 0, anchor: 'cPlus' }, bend: 'up' },
        ],
        shortCaption: 'Methyl migration converts a secondary cation directly into the much more stable tertiary isomer.',
      },
      {
        id: 'pyq86-s2',
        stepNumber: 2,
        title: 'Zaitsev Deprotonation Gives Symmetric Tetrasubstituted 2,3-Dimethylbut-2-ene',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₂C⁺—CH(Me)₂', unit: 'incoming' }] },
          { kind: 'arrow', top: '−H⁺ (Zaitsev)', topUnit: 'proton' },
          {
            kind: 'alkene',
            tl: { text: 'Me', unit: 'reagent' },
            bl: { text: 'Me', unit: 'backbone' },
            tr: { text: 'Me', unit: 'incoming' },
            br: { text: 'Me', unit: 'backbone' },
          },
        ],
        shortCaption: 'Eliminating the C-3 proton creates the stable tetrasubstituted internal double bond.',
      },
    ],
  },

  // PYQ-87: Propene + Br2/H2O -> 1-bromopropan-2-ol (Assertion/Reason both true & R explains A)
  'u9-pyq-87': {
    kind: 'mechanism',
    id: 'mcq-pyq-87',
    title: 'Propene + Br₂/H₂O: Water Opens Bromonium at δ⁺ Secondary C-2 → 1-Bromopropan-2-ol',
    kicker: 'Assertion (A) True & Reason (R) Correctly Explains (A) · —OH Priority Gives C-2 Numbering',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Me—CH=CH₂', unit: 'backbone' }] },
        { kind: 'arrow', top: 'Br₂ / H₂O', topUnit: 'reagent' },
        {
          kind: 'linear',
          segments: [
            { text: 'BrCH₂', unit: 'reagent', bondAfter: 'single' },
            { text: 'CH(OH)Me', unit: 'incoming' },
          ],
          subLabel: '1-Bromopropan-2-ol',
        },
      ],
    },
    rows: [
      {
        id: 'pyq87-s1',
        stepNumber: 1,
        title: 'Unsymmetrical Cyclic Bromonium Ion Carries Greater δ⁺ Character at C-2',
        items: [
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'Br⁺', unit: 'reagent' } },
            substituents: [
              { vertex: 1, label: 'H₂', unit: 'backbone' },
              { vertex: 2, label: 'Me (δ+)', unit: 'reactiveSite', anchor: 'c2' },
            ],
            subLabel: 'Weak longer C2—Br bond',
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H₂O:', unit: 'incoming', lonePair: 'top', anchor: 'h2o' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'h2o' }, to: { item: 0, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Methyl hyperconjugation stabilizes partial positive charge at C-2, pulling solvent H₂O there.',
      },
      {
        id: 'pyq87-s2',
        stepNumber: 2,
        title: 'Backside Opening Puts —OH on C-2 and Leaves —Br on Terminal C-1',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'BrCH₂', unit: 'reagent', bondAfter: 'single' },
              { text: 'CH(OH₂⁺)Me', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: '−H⁺', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'BrCH₂', unit: 'reagent', bondAfter: 'single' },
              { text: 'CH(OH)Me', unit: 'incoming' },
            ],
            subLabel: 'Markovnikov —OH at C2',
          },
        ],
        shortCaption: 'IUPAC prioritizes —OH (C2) over —Br (C1): product is 1-bromopropan-2-ol.',
      },
    ],
  },

  // PYQ-88: Phenol + 1-bromo-3-methylbut-2-ene in K2CO3/acetone (SN2)
  'u9-pyq-88': {
    kind: 'compare',
    id: 'mcq-pyq-88',
    title: 'K₂CO₃ / Acetone Sₙ2 Etherification: Attack Strictly at Primary C—Br (No Sₙ1′ Shift)',
    kicker: 'Prompt Specifies Sₙ2 · Phenoxide Displaces Br⁻ at C1 Without Carbocation Formation at C3',
    branches: [
      {
        id: 'pyq88-sn2',
        title: 'Concerted Sₙ2 at Primary —CH₂Br ✓',
        reagentTag: 'Unrearranged Prenyl Ether',
        verdict: 'favored',
        verdictLabel: 'PhO—CH₂—CH=CMe₂',
        items: [
          { kind: 'linear', segments: [{ text: 'PhO⁻', unit: 'reagent', lonePair: 'top', anchor: 'pho' }] },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'Br', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite', anchor: 'br', bondAnchor: 'cBr' },
              { text: 'CH₂', unit: 'incoming', anchor: 'c1', bondAfter: 'single' },
              { text: 'CH=CMe₂', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'Sₙ2 (acetone)', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'PhOCH₂CH=CMe₂', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'pho' }, to: { item: 2, anchor: 'c1' }, bend: 'up' },
          { from: { item: 2, anchor: 'cBr' }, to: { item: 2, anchor: 'br' }, bend: 'down' },
        ],
        shortNote: 'Direct displacement at primary CH₂Br yields (3-methylbut-2-en-1-yl) phenyl ether.',
      },
      {
        id: 'pyq88-sn1',
        title: 'Sₙ1 / Sₙ2′ Attack at 3° C-3 ✗',
        reagentTag: 'Excluded Under Sₙ2',
        verdict: 'blocked',
        verdictLabel: 'No Rearranged Vinyl',
        items: [
          { kind: 'linear', segments: [{ text: 'PhO—CMe₂—CH=CH₂', unit: 'reactiveSite' }] },
        ],
        shortNote: '3-Methyl-3-phenoxybut-1-ene would require Sₙ1 ionization or hindered Sₙ2′, ruled out here.',
      },
    ],
    shortCaption: 'Under concerted Sₙ2 conditions in acetone, phenoxide attacks directly at primary —CH₂Br to give (3-methylbut-2-en-1-yl) phenyl ether.',
  },

  // PYQ-89: Propyne -> NaNH2 -> 4-bromobutan-2-ol -> H2/Pd-C -> CrO3 -> Heptan-2-one
  'u9-pyq-89': {
    kind: 'transformation',
    id: 'mcq-pyq-89',
    title: '7-Carbon Assembly: Propynide Alkylation + Complete Pd/C Saturation + CrO₃ Oxidation',
    kicker: 'Unpoisoned H₂/Pd–C Saturates Alkyne Fully to Alkane; CrO₃ Converts C2 Secondary —OH to Ketone',
    items: [
      { kind: 'linear', segments: [{ text: 'MeC≡CH', unit: 'backbone' }], subLabel: 'C3' },
      { kind: 'arrow', top: '1. NaNH₂', topUnit: 'reagent', bottom: '2. Br(CH₂)₂CH(OH)Me', bottomUnit: 'proton' },
      { kind: 'linear', segments: [{ text: 'C₇ yne-ol', unit: 'incoming' }], subLabel: 'Hept-5-yn-2-ol (B)' },
      { kind: 'arrow', top: 'H₂ / Pd–C', topUnit: 'reagent', bottom: 'then CrO₃', bottomUnit: 'reactiveSite' },
      {
        kind: 'carbonyl',
        left: { text: 'C₅H₁₁', unit: 'backbone' },
        right: { text: 'Me', unit: 'backbone' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        subLabel: 'Heptan-2-one',
      },
    ],
    shortCaption: 'Complete Pd/C hydrogenation reduces the triple bond to heptan-2-ol (C), and CrO₃ oxidizes the C-2 2° alcohol to heptan-2-one (D).',
  },

  // PYQ-90: Ethyl phenyl ether Williamson A/R -> Assertion true, Reason false
  'u9-pyq-90': {
    kind: 'compare',
    id: 'mcq-pyq-90',
    title: 'Phenetole Williamson Synthesis: Assertion (A) True, Reason (R) False!',
    kicker: 'Sodium Phenoxide + Ethyl Bromide Succeeds Cleanly; Bromobenzene + Sodium Ethoxide Fails',
    branches: [
      {
        id: 'pyq90-true',
        title: 'True Route (Explains A) ✓',
        reagentTag: 'PhO⁻Na⁺ + Et—Br (sp³)',
        verdict: 'favored',
        verdictLabel: 'PhOEt (Clean Sₙ2)',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻', unit: 'reagent' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Et', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'Br', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'Sₙ2', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'PhOEt', unit: 'incoming' }] },
        ],
        shortNote: 'Williamson synthesis easily makes ethyl phenyl ether when ethyl carries the bromide.',
      },
      {
        id: 'pyq90-false',
        title: 'Statement R Pair (Fails!) ✗',
        reagentTag: 'Ph—Br (sp²) + EtO⁻Na⁺',
        verdict: 'blocked',
        verdictLabel: 'No Sₙ2 Reaction',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'Br', unit: 'reactiveSite' }] },
          { kind: 'arrow', style: 'no-reaction', top: 'EtO⁻Na⁺', topUnit: 'proton' },
          { kind: 'badge', title: 'R Is False!', subtitle: 'C(sp²)—Br blocks Sₙ2', tone: 'crimson' },
        ],
        shortNote: 'Partial double-bond character prevents backside attack on bromobenzene, falsifying Reason (R).',
      },
    ],
    shortCaption: 'Assertion (A) holds because PhO⁻ + EtBr works, but Reason (R) is false because EtO⁻ + bromobenzene fails Sₙ2.',
  },

  // PYQ-91: Phthalein dye test negative for p-cresol
  'u9-pyq-91': {
    kind: 'gallery',
    id: 'mcq-pyq-91',
    title: 'Phthalein Dye Test: Requires an Unsubstituted Carbon Para to Phenolic —OH!',
    kicker: 'Phthalic Anhydride + Conc. H₂SO₄ Condenses Exclusively Para to —OH; p-Cresol’s Para Position Is Blocked',
    groups: [
      {
        id: 'pyq91-neg',
        heading: 'Fails Phthalein Test (Para Blocked by —CH₃)',
        subtotalLabel: 'No dye formed',
        cards: [
          {
            id: 'pyq91-pcresol',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 3, label: 'CH₃ (Blocked)', unit: 'reactiveSite' },
              ],
            },
            name: 'p-Cresol',
            countBadge: 'Colourless (✗)',
            highlight: true,
            note: 'C-4 already carries —CH₃, blocking EAS condensation with phthalic anhydride.',
          },
        ],
      },
      {
        id: 'pyq91-pos',
        heading: 'Pass Phthalein Test (Free Para Position)',
        subtotalLabel: '3 positive phenols',
        cards: [
          {
            id: 'pyq91-phoh',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reagent' },
                { vertex: 3, label: 'H (free)', unit: 'incoming' },
              ],
            },
            name: 'Phenol',
            countBadge: 'Pink-red dye',
          },
          {
            id: 'pyq91-res',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reagent' },
                { vertex: 2, label: 'OH', unit: 'reagent' },
                { vertex: 3, label: 'H', unit: 'incoming' },
              ],
            },
            name: 'Resorcinol',
            countBadge: 'Fluorescein',
          },
          {
            id: 'pyq91-cat',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reagent' },
                { vertex: 1, label: 'OH', unit: 'reagent' },
                { vertex: 3, label: 'H', unit: 'incoming' },
              ],
            },
            name: 'Catechol',
            countBadge: 'Phthalein colour',
          },
        ],
      },
    ],
    totalSummary: { label: 'Fails Colour Test', formula: 'Blocked C-4 →', value: 'p-Cresol' },
    shortCaption: 'Phenol, resorcinol, and catechol each retain a free CH para to —OH; p-cresol fails because C-4 is blocked by methyl.',
  },

  // PYQ-92: Phenol + excess Br2/H2O vs Br2/CS2 < 5 °C
  'u9-pyq-92': {
    kind: 'compare',
    id: 'mcq-pyq-92',
    title: 'Phenol Bromination Split: Br₂/H₂O (A = 2,4,6-Tribromo) vs Br₂/CS₂ <5 °C (B = 4-Bromo)',
    kicker: 'Aqueous Medium Triggers Exhaustive o,o,p-Trisubstitution; Cold Nonpolar CS₂ Stops at Para',
    substrate: {
      label: 'Starting Substrate: Phenol',
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
      ],
    },
    branches: [
      {
        id: 'pyq92-a',
        title: 'Excess Br₂ / H₂O → Product A',
        reagentTag: 'Phenoxide Ionized · 3× EAS',
        verdict: 'favored',
        verdictLabel: '2,4,6-Tribromophenol',
        items: [
          { kind: 'arrow', top: 'Br₂ / H₂O (excess)', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'Br', unit: 'incoming' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
              { vertex: 5, label: 'Br', unit: 'incoming' },
            ],
            subLabel: 'White ppt (A)',
          },
        ],
        shortNote: 'Water ionizes phenol to PhO⁻ and polarizes Br₂ so all 3 ortho/para sites react at once.',
      },
      {
        id: 'pyq92-b',
        title: 'Br₂ / CS₂ (< 5 °C) → Product B',
        reagentTag: 'Neutral PhOH · Low Steric Path',
        verdict: 'alt',
        verdictLabel: '4-Bromophenol',
        items: [
          { kind: 'arrow', top: 'Br₂ / CS₂, <5 °C', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
            ],
            subLabel: 'Major para (B)',
          },
        ],
        shortNote: 'In cold CS₂, neutral —OH stays un-ionized and steric bulk favors para monobromination.',
      },
    ],
    shortCaption: 'Excess Br₂/H₂O produces 2,4,6-tribromophenol (A), whereas cold Br₂/CS₂ selectively stops at 4-bromophenol (B).',
  },

  // PYQ-93: Allylic hydroxy ester + conc. HBr -> (E)-methyl 2-(bromomethyl)but-2-enoate
  'u9-pyq-93': {
    kind: 'mechanism',
    id: 'mcq-pyq-93',
    title: 'Allylic Sₙ1′ Rearrangement in Conc. HBr Forms Conjugated Trisubstituted Ester',
    kicker: 'Terminal Capture of Resonance-Delocalized Allylic Cation Converts C=CH₂ Into More Stable Trisubstituted C=C',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'MeCH(OH)—C(=CH₂)CO₂Me', unit: 'backbone' }] },
        { kind: 'arrow', top: 'conc. HBr', topUnit: 'proton' },
        {
          kind: 'alkene',
          tl: { text: 'Me', unit: 'backbone' },
          bl: { text: 'H', unit: 'proton' },
          tr: { text: 'CO₂Me', unit: 'reagent' },
          br: { text: 'CH₂Br', unit: 'incoming' },
          subLabel: '(E)-2-(Bromomethyl)but-2-enoate',
        },
      ],
    },
    rows: [
      {
        id: 'pyq93-s1',
        stepNumber: 1,
        title: 'Dehydration Generates a Resonance-Delocalized Allylic Carbocation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me—CH', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cO' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'oh2' },
            ],
            subLabel: 'C(=CH₂)CO₂Me',
          },
          { kind: 'arrow', top: '−H₂O', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [{ text: 'MeCH=C(CO₂Me)—CH₂⁺', unit: 'reagent' }],
            subLabel: 'More substituted allylic resonance',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cO' }, to: { item: 0, anchor: 'oh2' }, bend: 'up' },
        ],
        shortCaption: 'Delocalizing (+) onto the terminal =CH₂ puts the C=C inside a conjugated trisubstituted alkene.',
      },
      {
        id: 'pyq93-s2',
        stepNumber: 2,
        title: 'Br⁻ Captures Less Hindered Primary Terminal Carbon to Lock in Trisubstituted (E)-Ester',
        items: [
          { kind: 'linear', segments: [{ text: 'MeCH=C(CO₂Me)—CH₂⁺', unit: 'reagent', anchor: 'ch2' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':Br⁻', unit: 'incoming', lonePair: 'top', anchor: 'br' }] },
          { kind: 'arrow', top: 'Sₙ1′ terminal attack', topUnit: 'incoming' },
          {
            kind: 'alkene',
            tl: { text: 'Me', unit: 'backbone' },
            bl: { text: 'H', unit: 'proton' },
            tr: { text: 'CO₂Me', unit: 'reagent' },
            br: { text: 'CH₂Br', unit: 'incoming' },
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'br' }, to: { item: 0, anchor: 'ch2' }, bend: 'up' },
        ],
        shortCaption: 'Sₙ1′ trapping gives (E)-methyl 2-(bromomethyl)but-2-enoate with maximal π-conjugation.',
      },
    ],
  },

  // PYQ-94: 1-phenylpropan-1-ol + conc. H2SO4 -> A (trans/E) major vs B (cis/Z) minor
  'u9-pyq-94': {
    kind: 'compare',
    id: 'mcq-pyq-94',
    title: 'E1 Stereoselectivity: Trans (E) Major Product (A) vs Strained Cis (Z) Minor (B)',
    kicker: 'Planar Benzylic Carbocation Eliminates H⁺ Favoring Coplanar Trans Ph/Me Arrangement',
    substrate: {
      label: '1-Phenylpropan-1-ol —(H₂SO₄, −H₂O)→ Benzylic Cation',
      items: [
        { kind: 'linear', segments: [{ text: 'Ph', unit: 'backbone', bondAfter: 'single' }, { text: 'CH⁺', unit: 'reagent', bondAfter: 'single' }, { text: 'CH₂Me', unit: 'incoming' }] },
      ],
    },
    branches: [
      {
        id: 'pyq94-trans',
        title: 'Isomer A: Trans / (E) (Major ✓)',
        reagentTag: 'Zero Ph···Me Clash · Coplanar π',
        verdict: 'favored',
        verdictLabel: 'Major Product A',
        items: [
          {
            kind: 'alkene',
            tl: { text: 'Ph', unit: 'backbone' },
            bl: { text: 'H', unit: 'proton' },
            tr: { text: 'H', unit: 'proton' },
            br: { text: 'Me', unit: 'incoming' },
          },
        ],
        shortNote: 'Ph and CH₃ sit opposite across C=C, maximizing ring–alkene π-overlap with minimal steric strain.',
      },
      {
        id: 'pyq94-cis',
        title: 'Isomer B: Cis / (Z) (Minor ✗)',
        reagentTag: 'Steric Clash Twists Phenyl Ring',
        verdict: 'blocked',
        verdictLabel: 'Minor Product B',
        items: [
          {
            kind: 'alkene',
            tl: { text: 'Ph', unit: 'backbone' },
            bl: { text: 'H', unit: 'proton' },
            tr: { text: 'Me', unit: 'reactiveSite' },
            br: { text: 'H', unit: 'proton' },
          },
        ],
        shortNote: 'Same-side crowding between Ph and CH₃ destabilizes both the TS and the product alkene.',
      },
    ],
    shortCaption: 'Acid dehydration yields trans-(E)-1-phenylprop-1-ene (A) as major product because opposite Ph and CH₃ groups avoid steric strain.',
  },

  // PYQ-95: Cyclohexylmethanol + H3PO4 -> (BH3)2/H2O2 -> 2-methylcyclohexan-1-ol
  'u9-pyq-95': {
    kind: 'transformation',
    id: 'mcq-pyq-95',
    title: 'Dehydration + 1,2-Hydride Shift → 1-Methylcyclohexene (A) → Hydroboration to 2° Alcohol (P)',
    kicker: 'H₃PO₄ (120 °C) Shifts C1—H to Escape 1° Cation; (BH₃)₂/H₂O₂ Installs —OH at Unsubstituted C-2',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'reactiveSite' }],
        subLabel: '1° Alcohol',
      },
      { kind: 'arrow', top: 'H₃PO₄, 120 °C', topUnit: 'proton', bottom: '1,2-H⁻ shift', bottomUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [0],
        substituents: [{ vertex: 0, label: 'Me', unit: 'backbone' }],
        subLabel: 'Intermediate A',
      },
      { kind: 'arrow', top: '(BH₃)₂ / H₂O₂, OH⁻', topUnit: 'incoming', bottom: 'anti-Markovnikov', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'Me', unit: 'backbone' },
          { vertex: 1, label: 'OH', unit: 'incoming' },
        ],
        subLabel: '2-Methylcyclohexan-1-ol',
      },
    ],
    shortCaption: '1,2-H⁻ shift converts cyclohexylmethanol into 1-methylcyclohexene (A); anti-Markovnikov hydroboration places —OH at C-2.',
  },

  // PYQ-96: MVK + EtMgBr then H2O, HCl -> 4-chloro-3-methylpentan-3-ol
  'u9-pyq-96': {
    kind: 'mechanism',
    id: 'mcq-pyq-96',
    title: 'Hard 1,2-EtMgBr Addition on Methyl Vinyl Ketone + Markovnikov HCl Addition',
    kicker: 'EtMgBr Targets C=O Carbon First; Excess Aqueous HCl Adds Proton to Terminal =CH₂ and Cl⁻ to C-4',
    overallReaction: {
      items: [
        { kind: 'carbonyl', left: { text: 'CH₂=CH', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
        { kind: 'arrow', top: '1. EtMgBr / Et₂O', topUnit: 'reagent', bottom: '2. H₂O, HCl', bottomUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'MeCH(Cl)—C(Me)(OH)Et', unit: 'incoming' }], subLabel: '4-Chloro-3-methylpentan-3-ol' },
      ],
    },
    rows: [
      {
        id: 'pyq96-s1',
        stepNumber: 1,
        title: '1,2-Addition of Hard Ethyl Grignard + Hydrolysis → 3-Methylpent-1-en-3-ol',
        items: [
          { kind: 'linear', segments: [{ text: 'Et', unit: 'reagent', bondAfter: 'single', anchor: 'et' }, { text: 'MgBr', unit: 'reagent' }] },
          { kind: 'plus' },
          { kind: 'carbonyl', left: { text: 'CH₂=CH', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double', anchor: 'ket' } },
          { kind: 'arrow', top: 'H₂O / H⁺', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'CH₂=CH', unit: 'backbone', bondAfter: 'single' }, { text: 'C(Me)(OH)Et', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'et' }, to: { item: 2, anchor: 'ket' }, bend: 'up' },
        ],
        shortCaption: 'Grignard Et⁻ attacks the C=O directly (1,2-addition) to form the allylic tertiary alcohol.',
      },
      {
        id: 'pyq96-s2',
        stepNumber: 2,
        title: 'Markovnikov HCl Addition Across Terminal Alkene Installs Cl at C-4',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂=CH', unit: 'backbone', anchor: 'pi', bondAfter: 'single' },
              { text: 'C(Me)(OH)Et', unit: 'reagent' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H', unit: 'proton', anchor: 'h', bondAfter: 'single' }, { text: 'Cl', unit: 'incoming' }] },
          { kind: 'arrow', top: 'Markovnikov', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'MeCH(Cl)—C(Me)(OH)Et', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'pi' }, to: { item: 2, anchor: 'h' }, bend: 'up' },
        ],
        shortCaption: 'Protonating CH₂= gives 2° carbocation trapped by Cl⁻ → 4-chloro-3-methylpentan-3-ol.',
      },
    ],
  },

  // PYQ-97: A(C6H6O) -> CHCl3/KOH -> B (Salicylaldehyde) <- PCC from C (2-hydroxybenzyl alcohol)
  'u9-pyq-97': {
    kind: 'gallery',
    id: 'mcq-pyq-97',
    title: 'Formula + Two Convergent Routes Pinpoint A (Phenol), B (Salicylaldehyde) & C (Salicyl Alcohol)',
    kicker: 'C₆H₆O + FeCl₃ Colour Fixes A = Phenol; Reimer–Tiemann & PCC Oxidation Both Converge on B',
    groups: [
      {
        id: 'pyq97-grp',
        heading: 'Identified Structures A, B, and C Across Both Pathways',
        subtotalLabel: '3 linked species',
        cards: [
          {
            id: 'pyq97-a',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
            name: 'A = Phenol (C₆H₆O)',
            countBadge: '+ FeCl₃ → Violet',
            note: 'Unique C₆H₆O phenol; reacts with CHCl₃/KOH to give B.',
          },
          {
            id: 'pyq97-b',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'CHO', unit: 'incoming' },
              ],
            },
            name: 'B = Salicylaldehyde',
            countBadge: 'Target B ✓',
            highlight: true,
            note: 'Formed ortho from A via Reimer–Tiemann and from C via PCC.',
          },
          {
            id: 'pyq97-c',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'CH₂OH', unit: 'proton' },
              ],
            },
            name: 'C = Salicyl alcohol',
            countBadge: '+ PCC → B',
            note: 'PCC oxidizes 1° benzylic —CH₂OH cleanly to —CHO without harming phenolic —OH.',
          },
        ],
      },
    ],
    totalSummary: { label: 'Solution Triple', formula: 'A → B ← C :', value: 'PhOH · Salicylaldehyde · 2-HO-PhCH₂OH' },
    shortCaption: 'A is phenol (C₆H₆O, FeCl₃+), B is salicylaldehyde (via CHCl₃/KOH), and C is 2-hydroxybenzyl alcohol (oxidized by PCC to B).',
  },

  // PYQ-98: 3-bromo-2,2-dimethylbutane + EtOH -> 2-ethoxy-2,3-dimethylbutane
  'u9-pyq-98': {
    kind: 'mechanism',
    id: 'mcq-pyq-98',
    title: 'Sₙ1 Ethanolysis + 1,2-Methyl Shift: 3-Bromo-2,2-dimethylbutane → 2-Ethoxy-2,3-dimethylbutane',
    kicker: 'Weakly Nucleophilic EtOH Triggers Sₙ1 Ionization + Methyl Shift to 3° Cation Before Solvent Capture',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Me₃C—CH(Br)Me', unit: 'backbone' }] },
        { kind: 'arrow', top: 'EtOH (Sₙ1)', topUnit: 'reagent', bottom: '1,2-Me shift', bottomUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'Me₂C(OEt)—CHMe₂', unit: 'incoming' }], subLabel: '2-Ethoxy-2,3-dimethylbutane' },
      ],
    },
    rows: [
      {
        id: 'pyq98-s1',
        stepNumber: 1,
        title: 'Loss of Br⁻ & Rapid 1,2-Methyl Shift Transform 2° Cation Into 3° Cation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'reagent', anchor: 'me', bondAfter: 'single' },
              { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH⁺Me', unit: 'reactiveSite', anchor: 'c3' },
            ],
            subLabel: '2° R⁺ after −Br⁻',
          },
          { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Me₂C⁺—CHMe₂', unit: 'incoming' }], subLabel: '3° R⁺ (C2)' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me' }, to: { item: 0, anchor: 'c3' }, bend: 'up' },
        ],
        shortCaption: 'Adjacent tert-butyl group shifts one —CH₃ rapidly to build a stable tertiary carbocation.',
      },
      {
        id: 'pyq98-s2',
        stepNumber: 2,
        title: 'Solvent Ethanol Trapping at Tertiary C-2 Gives 2-Ethoxy-2,3-dimethylbutane',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₂C⁺—CHMe₂', unit: 'incoming', anchor: 'c2' }] },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'HO', unit: 'reagent', lonePair: 'top', anchor: 'oEt', bondAfter: 'single' },
              { text: 'Et', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: '−H⁺', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Me₂C(OEt)—CHMe₂', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'oEt' }, to: { item: 0, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Renumbering places both —OEt and one methyl at C-2: 2-ethoxy-2,3-dimethylbutane.',
      },
    ],
  },
};

export function registerUnit9PyqPart2McqVisuals(): void {
  registerMcqVisuals(UNIT9_PYQ_PART2_MCQ_VISUALS);
}
