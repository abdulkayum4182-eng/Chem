/**
 * Wave 3 — Batch 4: All 41 Unit 9 Checkpoints 1–5 MCQ Visual Solutions
 * - Checkpoint 1 (6 MCQs): Ethers, Williamson Sₙ2, HI Cleavage & Alcohol Dehydration
 * - Checkpoint 2 (6 MCQs): Alkene Hydration Triad, HBO Stereochemistry, MnO₂ & Hot Cu
 * - Checkpoint 3 (6 MCQs): ¹⁴C Epoxides, Unsymmetrical/Spiro Pinacol, Lucas & Bredt's Rule
 * - Checkpoint 4 (12 MCQs): HIO₄ Diol Cleavage, Phenol Reactions, Acidity, Aspirin & Dyes
 * - Checkpoint 5 (11 MCQs): Victor Meyer RBC, Zn Dust, Meinwald Spiro-Epoxide & Synthesis Matrices
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT9_CHECKPOINTS_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // CHECKPOINT 1 · ETHERS, WILLIAMSON Sₙ2, HI CLEAVAGE & DEHYDRATION (6 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // CP1-1: Dihydric Phenol Isomers & Steam Volatility
  'cp1-q1-catechol-resorcinol-quinol': {
    kind: 'gallery',
    id: 'mcq-cp1-q1',
    title: 'Benzenediol Isomers: Catechol (1,2), Resorcinol (1,3) & Quinol (1,4)',
    kicker: 'Only the Ortho 1,2-Arrangement Closes an Internal H-Bond Ring → Steam-Volatile!',
    groups: [
      {
        id: 'cp1-q1-g1',
        heading: 'Three Dihydric Phenols & Internal Hydrogen-Bond Geometry',
        subtotalLabel: '1,2 chelate vs 1,3 / 1,4 network',
        cards: [
          {
            id: 'cp1-q1-c1',
            name: 'Catechol (1,2-Diol)',
            countBadge: 'Steam-Volatile ✓',
            highlight: true,
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'OH', unit: 'reagent' },
              ],
            },
            note: 'Intramolecular 5-ring H-bond!',
          },
          {
            id: 'cp1-q1-c2',
            name: 'Resorcinol (1,3-Diol)',
            countBadge: 'Inter-H-Bond ↑',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 2, label: 'OH', unit: 'backbone' },
              ],
            },
            note: 'Too far apart to chelate',
          },
          {
            id: 'cp1-q1-c3',
            name: 'Quinol / Hydroquinone (1,4)',
            countBadge: 'Highest m.p./b.p.',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 3, label: 'OH', unit: 'backbone' },
              ],
            },
            note: 'Extended linear H-bond polymeric sheet',
          },
        ],
      },
    ],
    totalSummary: { label: 'Lowest b.p. / Steam-Volatile', value: 'Ortho (Catechol / o-Nitrophenol)' },
    shortCaption: '1,2 = Catechol, 1,3 = Resorcinol, 1,4 = Quinol; ortho phenols chelate internally via H-bonding so intermolecular attraction drops and they steam-distill.',
  },

  // CP1-2: Williamson Synthesis Pair Selection for tert-Butyl Ethyl Ether (Compare!)
  'cp1-q2-williamson-tertbutyl-ethyl': {
    kind: 'compare',
    id: 'mcq-cp1-q2',
    title: 'Williamson Rule: Put 3° Bulky Carbon on Alkoxide, 1° on Alkyl Halide!',
    kicker: 't-BuO⁻ + EtBr Undergoes Smooth Sₙ2; EtO⁻ + t-BuBr Crashes Into E2 Isobutene',
    branches: [
      {
        id: 'cp1-q2-br1',
        title: 't-BuO⁻Na⁺ + Et—Br (1° Halide)',
        reagentTag: 'Unhindered C—Br Sₙ2 ✓',
        verdict: 'favored',
        verdictLabel: 't-Bu—O—Et (High Yield!)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 't-Bu—O⁻', unit: 'incoming', bondAfter: 'dashed', bondUnit: 'reagent' },
              { text: 'Et', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'Br', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: 'Clean Sₙ2', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 't-Bu—O', unit: 'incoming', bondAfter: 'single' },
              { text: 'Et', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Primary Et—Br welcomes backside attack by bulky t-BuO⁻ cleanly.',
      },
      {
        id: 'cp1-q2-br2',
        title: 'EtO⁻Na⁺ + t-Bu—Br (3° Halide)',
        reagentTag: 'Blocked 3° → E2 Elimination ✗',
        verdict: 'blocked',
        verdictLabel: 'Isobutene + EtOH (No Ether!)',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₂=C(Me)₂', unit: 'reactiveSite' }],
            subLabel: 'E2 alkene (+ EtOH)',
          },
        ],
        shortNote: 'Strong alkoxide base strips a β-proton from t-BuBr → isobutene.',
      },
    ],
    shortCaption: 'Williamson Sₙ2 demands a 1°/methyl electrophile: use t-BuO⁻Na⁺ + CH₃CH₂Br to build tert-butyl ethyl ether cleanly without E2 alkene.',
  },

  // CP1-3: HI Cleavage of Aryl tert-Butyl Ether vs Anisole (Compare!)
  'cp1-q3-hi-cleavage-anisole-tbu': {
    kind: 'compare',
    id: 'mcq-cp1-q3',
    title: 'Anhydrous HI Ether Cleavage: Anisole (Sₙ2) vs Aryl t-Butyl Ether (Sₙ1)!',
    kicker: 'sp² Ph—O Never Breaks; Protonated Ph—OH⁺—tBu Ionizes to 3° t-Bu⁺ → t-BuI',
    branches: [
      {
        id: 'cp1-q3-br1',
        title: 'Ph—O—C(CH₃)₃ + 1 eq HI',
        reagentTag: '3° Sₙ1 ionization wins ✓',
        verdict: 'favored',
        verdictLabel: 'PhOH + t-Bu—I',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
            subLabel: '+ (CH₃)₃C—I',
            subLabelUnit: 'incoming',
          },
        ],
        shortNote: 'Weak 3° C—O cleaves via Sₙ1 to phenol + (CH₃)₃C⁺, trapped by I⁻.',
      },
      {
        id: 'cp1-q3-br2',
        title: 'Anisole (Ph—O—CH₃) + 1 eq HI',
        reagentTag: '1°/Me Sₙ2 at methyl',
        verdict: 'alt',
        verdictLabel: 'PhOH + CH₃—I',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
            subLabel: '+ CH₃—I',
            subLabelUnit: 'reagent',
          },
        ],
        shortNote: 'I⁻ performs Sₙ2 on unhindered —CH₃; Ph—O partial C=O/C=C resists cleavage.',
      },
    ],
    shortCaption: 'In aryl ethers the sp² Ph—O bond stays intact; protonated Ph—O—tBu ionizes via Sₙ1 at the 3° carbon to yield PhOH + t-BuI (never PhI!).',
  },

  // CP1-4: Benzyl Methyl Ether With 1 eq Cold HI vs Excess Hot HI (Compare!)
  'cp1-q4-hi-excess-benzyl-methyl': {
    kind: 'compare',
    id: 'mcq-cp1-q4',
    title: 'Ph—CH₂—O—CH₃ + HI: Benzylic Resonance Flips 1 eq Cleavage to Sₙ1!',
    kicker: 'PhCH₂⁺ Stability Directs 1 eq I⁻ to Benzyl; Excess Hot HI Halides Both Fragments',
    branches: [
      {
        id: 'cp1-q4-br1',
        title: 'Route 1: 1 eq Cold HI',
        reagentTag: 'Benzylic PhCH₂⁺ Sₙ1 ✓',
        verdict: 'favored',
        verdictLabel: 'PhCH₂—I + CH₃OH',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'CH₂I', unit: 'incoming' }],
            subLabel: '+ CH₃OH',
            subLabelUnit: 'reagent',
          },
        ],
        shortNote: 'Unlike Ph—O—CH₃, benzylic C(sp³)—O cleaves selectively to PhCH₂⁺ → PhCH₂I.',
      },
      {
        id: 'cp1-q4-br2',
        title: 'Route 2: Excess Hot HI, Δ',
        reagentTag: 'CH₃OH also Sₙ2-halided',
        verdict: 'alt',
        verdictLabel: 'PhCH₂—I + CH₃—I',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'CH₂I', unit: 'incoming' }],
            subLabel: '+ CH₃—I + H₂O',
            subLabelUnit: 'reactiveSite',
          },
        ],
        shortNote: 'A 2nd equivalent of HI converts released CH₃OH cleanly into CH₃I + H₂O.',
      },
    ],
    shortCaption: 'Benzylic PhCH₂⁺ stabilization makes 1 eq HI cleave PhCH₂—O—CH₃ into PhCH₂I + CH₃OH; excess hot HI converts CH₃OH to CH₃I as well.',
  },

  // CP1-5: Temperature-Controlled Ethanol Dehydration: 413 K vs 443 K (Compare!)
  'cp1-q5-ethanol-413k-443k': {
    kind: 'compare',
    id: 'mcq-cp1-q5',
    title: 'Ethanol + Conc. H₂SO₄ Temperature Switch: 413 K (Sₙ2) vs 443 K (E2/E1)!',
    kicker: 'Moderate Heat Couples Excess EtOH Into Diethyl Ether; High Heat Drives ΔS > 0 Alkene',
    branches: [
      {
        id: 'cp1-q5-br1',
        title: '413 K (140 °C, Excess EtOH)',
        reagentTag: 'Bimolecular Sₙ2 substitution',
        verdict: 'favored',
        verdictLabel: 'Et—O—Et (Diethyl Ether)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'EtOH₂⁺', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'EtOH', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: '413 K Sₙ2', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Et—O—Et', unit: 'reagent' }] },
        ],
        shortNote: 'Second EtOH molecule displaces H₂O via Sₙ2.',
      },
      {
        id: 'cp1-q5-br2',
        title: '443 K (170 °C)',
        reagentTag: 'Entropy-favored elimination',
        verdict: 'alt',
        verdictLabel: 'CH₂=CH₂ (Ethene)',
        items: [
          {
            kind: 'linear',
            segments: [{ text: 'CH₃CH₂OH₂⁺', unit: 'reactiveSite' }],
          },
          { kind: 'arrow', top: '443 K −H₂O', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂', unit: 'backbone', bondAfter: 'double', bondUnit: 'incoming' },
              { text: 'CH₂', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'ΔG = ΔH − TΔS flips strongly toward unimolecular fragmentation at high T.',
      },
    ],
    shortCaption: 'Conc. H₂SO₄ with ethanol produces diethyl ether via Sₙ2 at 413 K, switching to elimination (ethene) at 443 K.',
  },

  // CP1-6: Neopentyl Alcohol Dehydration with Concerted 1,2-Methyl Shift (Mechanism!)
  'cp1-q6-neopentyl-dehydration-shift': {
    kind: 'mechanism',
    id: 'mcq-cp1-q6',
    title: 'Neopentyl Alcohol + H₂SO₄ (443 K): 1,2-CH₃ Shift → 2-Methylbut-2-ene!',
    kicker: 'Zero β-H on C2 Forces Concerted 1,2-Methyl Migration as H₂O Leaves → Zaitsev Alkene',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Me₃C', unit: 'backbone', bondAfter: 'single' },
            { text: 'CH₂OH', unit: 'reactiveSite' },
          ],
        },
        { kind: 'arrow', top: 'Conc. H₂SO₄', topUnit: 'reagent', bottom: '443 K', bottomUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'Me₂C', unit: 'incoming', bondAfter: 'double', bondUnit: 'reagent' },
            { text: 'CHMe', unit: 'backbone' },
          ],
          subLabel: '2-Methylbut-2-ene',
        },
      ],
    },
    rows: [
      {
        id: 'cp1-q6-s1',
        stepNumber: 1,
        title: '1,2-Methyl Shift Expels H₂O Concertedly to Form Stable 3° tert-Pentyl Cation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂(Me)C', unit: 'backbone', bondAfter: 'single', anchor: 'c2', bondAnchor: 'cMe' },
              { text: 'CH₂', unit: 'incoming', anchor: 'c1', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'coBond' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'lg' },
            ],
          },
          { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent', bottom: '−H₂O', bottomUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C⁺', unit: 'incoming', bondAfter: 'single' },
              { text: 'CH₂Me', unit: 'backbone' },
            ],
            subLabel: '3° Carbocation',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'c2', dx: 6, dy: -8 }, to: { item: 0, anchor: 'c1', dx: -4, dy: -8 }, bend: 'up' },
          { from: { item: 0, anchor: 'coBond', dx: 0, dy: 4 }, to: { item: 0, anchor: 'lg', dx: -6, dy: 8 }, bend: 'down' },
        ],
        shortCaption: 'Because C2 lacks any β-H, a methyl group shifts from C2 to C1 simultaneously as H₂O exits, generating a 3° carbocation.',
      },
      {
        id: 'cp1-q6-s2',
        stepNumber: 2,
        title: 'Zaitsev Deprotonation Gives Trisubstituted 2-Methylbut-2-ene (Major)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C⁺', unit: 'incoming', bondAfter: 'single', anchor: 'cPlus' },
              { text: 'CH(Me)', unit: 'backbone', bondAfter: 'single', bondAnchor: 'chBond', anchor: 'cBeta' },
              { text: 'H', unit: 'proton', anchor: 'hBeta' },
            ],
          },
          { kind: 'arrow', top: '−H⁺ (Zaitsev)', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C', unit: 'incoming', bondAfter: 'double', bondUnit: 'reagent' },
              { text: 'CHMe', unit: 'backbone' },
            ],
            subLabel: 'Trisubstituted (major)',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'chBond', dx: -2, dy: -6 }, to: { item: 0, anchor: 'cBeta', dx: -16, dy: -6 }, bend: 'up' },
        ],
        shortCaption: 'Loss of the internal —CH₂— proton maximizes alkene substitution → 2-methylbut-2-ene.',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'proton', 'reagent'],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CHECKPOINT 2 · ALKENE HYDRATION TRIAD, HBO, MnO₂ & HOT Cu (6 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // CP2-1: Hydration Triad on 3-Methylbut-1-ene (Interactive Matrix!)
  'cp2-q1-3me-butene-triad': {
    kind: 'ladder',
    id: 'mcq-cp2-q1',
    title: '3-Methylbut-1-ene Hydration Triad: Shift vs Unrearranged vs Anti-Markovnikov',
    kicker: 'Tap Each Reagent: Only Free-Carbocation H₂SO₄ Shifts 2° → 3°; OMDM Locks C2!',
    mode: 'matrix',
    reagents: [
      { id: 'r-h2so4', label: 'dil. H₂SO₄', subLabel: '1,2-H⁻ shift', tone: 'reactiveSite' },
      { id: 'r-omdm', label: 'OMDM', subLabel: 'Hg(OAc)₂ / NaBH₄', tone: 'reagent' },
      { id: 'r-hbo', label: 'HBO', subLabel: 'B₂H₆ / H₂O₂', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-3meb1',
        label: '3-Methylbut-1-ene (Me₂CH—CH=CH₂)',
        molecule: {
          kind: 'linear',
          segments: [
            { text: 'Me₂CH', unit: 'backbone', bondAfter: 'single' },
            { text: 'CH=CH₂', unit: 'incoming' },
          ],
        },
        outcomes: {
          'r-h2so4': { status: 'reacts', productLabel: '2-Methylbutan-2-ol (3° via 1,2-H⁻ shift!)' },
          'r-omdm': { status: 'partial', productLabel: '3-Methylbutan-2-ol (Markovnikov, zero shift!)' },
          'r-hbo': { status: 'reacts', productLabel: '3-Methylbutan-1-ol (Anti-Markovnikov!)' },
        },
      },
    ],
    shortCaption: 'Dilute H₂SO₄ shifts H⁻ to 3° 2-methylbutan-2-ol; cyclic mercurinium (OMDM) gives unrearranged 3-methylbutan-2-ol; HBO places —OH on C1.',
  },

  // CP2-2: Syn-Addition HBO Stereochemistry with BD₃ on 1-Methylcyclohexene
  'cp2-q2-hbo-stereochem-cyclohexene': {
    kind: 'transformation',
    id: 'mcq-cp2-q2',
    title: 'BD₃ + 1-Methylcyclohexene: Syn D + B at C1/C2 → cis-D/OH (trans-Me/OH)!',
    kicker: 'H₂O₂/OH⁻ Replaces C—B With 100% Retention → D (C1) & OH (C2) Stay Same-Face (cis)',
    items: [
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [0],
        substituents: [{ vertex: 0, label: 'Me', unit: 'backbone' }],
      },
      { kind: 'arrow', top: '1. BD₃ / THF', topUnit: 'proton', bottom: '(syn 4-ring)', bottomUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'D (wedge)', unit: 'proton', bond: 'wedge' },
          { vertex: 3, label: 'Me (dash)', unit: 'backbone', bond: 'dash' },
          { vertex: 1, label: 'BD₂ (wedge)', unit: 'reagent', bond: 'wedge' },
        ],
      },
      { kind: 'arrow', top: '2. H₂O₂ / OH⁻', topUnit: 'incoming', bottom: 'Retention', bottomUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'D (wedge)', unit: 'proton', bond: 'wedge' },
          { vertex: 1, label: 'OH (wedge)', unit: 'incoming', bond: 'wedge' },
        ],
        subLabel: 'trans-2-Me-cyclohexanol!',
      },
    ],
    traceLegend: ['backbone', 'proton', 'reagent', 'incoming'],
    shortCaption: 'Syn hydroboration places —D (C1) and —B (C2) on the same face; H₂O₂ oxidation retains C2 configuration so —D and —OH are cis (and —OH/—Me trans).',
  },

  // CP2-3: Chemoselective Oxidation of Polyol with Activated MnO₂ (Interactive Matrix!)
  'cp2-q3-mno2-allylic-benzylic': {
    kind: 'ladder',
    id: 'mcq-cp2-q3',
    title: 'Activated MnO₂ Target Check: Both Allylic & Benzylic Oxidize; Saturated Fails!',
    kicker: 'Tap Reagent: Mild MnO₂ Stops at Aldehyde/Ketone and Spares Saturated —CH₂CH₂OH',
    mode: 'matrix',
    reagents: [
      { id: 'r-mno2', label: 'Act. MnO₂', subLabel: '25 °C · π-selective', tone: 'reagent' },
      { id: 'r-jones', label: 'Jones CrO₃', subLabel: 'Strong non-selective', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-bn',
        label: '1° Benzylic (Ar—CH₂OH)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'reagent' }] },
        outcomes: {
          'r-mno2': { status: 'reacts', productLabel: 'Ar—CHO (Stops cleanly at aldehyde!)' },
          'r-jones': { status: 'reacts', productLabel: 'Ar—COOH (Over-oxidizes to acid)' },
        },
      },
      {
        id: 't-allyl',
        label: '2° Allylic (C=C—CH(OH)Me)',
        molecule: { kind: 'linear', segments: [{ text: 'C=C', unit: 'incoming', bondAfter: 'single' }, { text: 'CH(OH)Me', unit: 'reagent' }] },
        outcomes: {
          'r-mno2': { status: 'reacts', productLabel: 'C=C—C(=O)Me (α,β-Unsaturated ketone!)' },
          'r-jones': { status: 'reacts', productLabel: 'C=C—C(=O)Me' },
        },
      },
      {
        id: 't-sat',
        label: 'Saturated 1° (—CH₂CH₂OH)',
        molecule: { kind: 'linear', segments: [{ text: 'R—CH₂CH₂', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-mno2': { status: 'inert', productLabel: 'Unreacted! (No π-stabilization)' },
          'r-jones': { status: 'reacts', productLabel: 'R—CH₂COOH' },
        },
      },
    ],
    shortCaption: 'Activated MnO₂ selectively oxidizes BOTH benzylic (→ —CHO) and allylic (→ α,β-ketone) alcohols while leaving saturated —CH₂CH₂OH intact.',
  },

  // CP2-4: Hot Copper at 573 K Across 1°, 2°, 3° Alcohols (Interactive Matrix!)
  'cp2-q4-hot-cu-300c-classes': {
    kind: 'ladder',
    id: 'mcq-cp2-q4',
    title: 'Hot Copper (573 K / 300 °C) Across 1°, 2° & 3° Alcohols',
    kicker: '1° & 2° Dehydrogenate (−H₂); 3° Has Zero α-H and Switches to Dehydration (−H₂O)!',
    mode: 'matrix',
    reagents: [
      { id: 'r-cu', label: 'Cu · 573 K', subLabel: '300 °C vapor', tone: 'reagent' },
      { id: 'r-pcc', label: 'Cold PCC', subLabel: 'CrO₃ mild ox.', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-1deg',
        label: '1° Propan-1-ol',
        molecule: { kind: 'linear', segments: [{ text: 'EtCH₂', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-cu': { status: 'reacts', productLabel: 'Propanal (EtCHO) + H₂↑' },
          'r-pcc': { status: 'reacts', productLabel: 'Propanal (EtCHO)' },
        },
      },
      {
        id: 't-2deg',
        label: '2° Propan-2-ol',
        molecule: { kind: 'linear', segments: [{ text: 'Me₂CH', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-cu': { status: 'reacts', productLabel: 'Propanone (Me₂CO) + H₂↑' },
          'r-pcc': { status: 'reacts', productLabel: 'Propanone (Me₂CO)' },
        },
      },
      {
        id: 't-3deg',
        label: '3° tert-Butanol (0 α-H)',
        molecule: { kind: 'linear', segments: [{ text: 'Me₃C', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-cu': { status: 'partial', productLabel: 'Isobutene (CH₂=CMe₂) − H₂O!' },
          'r-pcc': { status: 'inert', productLabel: 'No Reaction!' },
        },
      },
    ],
    shortCaption: 'Over heated Cu at 573 K, 1° → aldehyde and 2° → ketone by losing H₂, while 3° (no α-H) dehydrates (−H₂O) to isobutene.',
  },

  // CP2-5: Phenetole + Excess HI → Phenol + EtI → Kolbe Carboxylation
  'cp2-q5-phenetole-excess-hi': {
    kind: 'transformation',
    id: 'mcq-cp2-q5',
    title: 'Phenetole + Excess HI → Phenol [P] + EtI [Q] → Kolbe CO₂ → Salicylic Acid [R]!',
    kicker: 'sp² Ph—O Bond Survives Excess HI Cleanly; Na⁺ Chelation Steers CO₂ Ortho at 400 K',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OEt', unit: 'incoming' }],
        subLabel: 'Phenetole',
      },
      { kind: 'arrow', top: 'Excess HI, Δ', topUnit: 'reactiveSite', bottom: 'Sₙ2 at Et', bottomUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        subLabel: 'P + EtI (Q)',
      },
      { kind: 'arrow', top: 'NaOH / CO₂', topUnit: 'incoming', bottom: '400 K → H⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'COOH', unit: 'incoming' },
        ],
        subLabel: 'R (Salicylic Acid)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton'],
    shortCaption: 'HI cleaves phenetole Sₙ2 at ethyl → Phenol [P] + CH₃CH₂I [Q]; Kolbe carboxylation (NaOH/CO₂/400 K) converts Phenol → Salicylic acid [R].',
  },

  // CP2-6: Grignard on Planar Aldehyde vs Unhindered Epoxide Carbon (Compare!)
  'cp2-q6-grignard-prochiral-inversion': {
    kind: 'compare',
    id: 'mcq-cp2-q6',
    title: 'Planar C=O Gives (±) Racemate [X]; Epoxide C3 Attack Preserves C2 Chirality [Y]!',
    kicker: 'Equal Re/Si Attack Destroys Optical Activity; Unbreaking C2—O Keeps Single (R) Enantiomer',
    branches: [
      {
        id: 'cp2-q6-br1',
        title: '(1) Ph—CHO + CH₃MgBr → X',
        reagentTag: '50:50 Re / Si attack',
        verdict: 'alt',
        verdictLabel: '(±)-Racemic (Opt. Inactive)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'H', unit: 'proton' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'MeMgBr', topUnit: 'incoming' },
          {
            kind: 'tetrahedral',
            chiralStar: true,
            top: { text: 'OH', unit: 'reactiveSite' },
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'Me', unit: 'incoming' },
            bottom: { text: 'H', unit: 'proton' },
            subLabel: '50% R + 50% S (±)',
          },
        ],
        shortNote: 'Trigonal planar aldehyde yields an equal racemic mixture.',
      },
      {
        id: 'cp2-q6-br2',
        title: '(2) (R)-2-Me-Oxirane + EtMgBr → Y',
        reagentTag: 'Sₙ2 at CH₂ (C2 untouched!) ✓',
        verdict: 'favored',
        verdictLabel: 'Single (R) Enantiomer (Active!)',
        items: [
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            substituents: [{ vertex: 2, label: '(R)-Me', unit: 'proton' }],
          },
          { kind: 'arrow', top: 'EtMgBr/CuI', topUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'EtCH₂', unit: 'reagent', bondAfter: 'single' },
              { text: '*CH(OH)Me', unit: 'proton', chiralStar: true },
            ],
            subLabel: 'Single pure enantiomer!',
          },
        ],
        shortNote: 'Nucleophile breaks only C3—O, leaving chiral (R)-C2 configuration 100% intact.',
      },
    ],
    shortCaption: 'Grignard addition to planar PhCHO makes a racemic mixture, whereas Sₙ2 opening of (R)-2-methyloxirane at unhindered C3 leaves chiral C2 intact.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CHECKPOINT 3 · ¹⁴C EPOXIDES, PINACOL, LUCAS & BREDT'S RULE (6 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // CP3-1: ¹⁴C-Labeled Unsymmetrical Epoxide: Acid vs Base (Compare!)
  'cp3-q1-epoxide-14c-acid-vs-base': {
    kind: 'compare',
    id: 'mcq-cp3-q1',
    title: '¹⁴C-2,2-Dimethyloxirane Regioselectivity Flip: Base vs Acid!',
    kicker: 'Strong Base Hits Less Hindered CH₂; Acidic MeOH Hits *C(Me)₂ Carrying δ⁺ Character',
    branches: [
      {
        id: 'cp3-q1-br1',
        title: 'Base (NaOMe / MeOH)',
        reagentTag: 'Steric-controlled Sₙ2 at CH₂ ✓',
        verdict: 'favored',
        verdictLabel: '—OMe at CH₂ (Anti)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂*C(OH)', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₂OMe', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Strong CH₃O⁻ attacks the sterically exposed CH₂ carbon cleanly.',
      },
      {
        id: 'cp3-q1-br2',
        title: 'Acid (cat. H₂SO₄ / MeOH)',
        reagentTag: 'δ⁺ build-up at 3° *C(Me)₂ ✓',
        verdict: 'alt',
        verdictLabel: '—OMe at *C(Me)₂ (Inversion)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂*C(OMe)', unit: 'incoming', bondAfter: 'single' },
              { text: 'CH₂OH', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Protonated epoxide weakens 3° *C—O bond most, pulling weak MeOH to *C(Me)₂.',
      },
    ],
    shortCaption: 'Basic NaOMe attacks less-hindered CH₂, while acidic H₂SO₄/MeOH attacks more-substituted δ⁺ *C(Me)₂ — both with 100% backside inversion.',
  },

  // CP3-2: Unsymmetrical Pinacol–Pinacolone Rearrangement (Mechanism!)
  'cp3-q2-pinacol-unsymmetrical-ph-me': {
    kind: 'mechanism',
    id: 'mcq-cp3-q2',
    title: 'Pinacol Rule #1: Most Stable Carbocation Forms FIRST (Ph₂C⁺ >> Me₂C⁺)!',
    kicker: 'Even Though Ph Beats Me on the Same Carbon, Ph₂C⁺ Ionizes First → Only Me Can Migrate',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Ph₂C(OH)', unit: 'backbone', bondAfter: 'single' },
            { text: 'C(OH)Me₂', unit: 'incoming' },
          ],
        },
        { kind: 'arrow', top: 'H₂SO₄, Δ', topUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'Ph₂(Me)C', unit: 'backbone', bondAfter: 'single' },
            { text: 'COMe', unit: 'incoming' },
          ],
          subLabel: '3-Me-3,3-Ph₂-butan-2-one!',
        },
      ],
    },
    rows: [
      {
        id: 'cp3-q2-s1',
        stepNumber: 1,
        title: 'Protonated —OH Leaves From Ph₂C Site to Form Stabilized Ph₂C⁺ Cation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₂C', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite', anchor: 'cPh2', bondAnchor: 'coBond' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'lg' },
            ],
          },
          { kind: 'arrow', top: '−H₂O (Ph₂C⁺ best!)', topUnit: 'reactiveSite' },
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₂C⁺', unit: 'backbone', bondAfter: 'single' },
              { text: 'C(OH)Me₂', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'coBond', dx: 0, dy: -6 }, to: { item: 0, anchor: 'lg', dx: -4, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Two phenyl rings stabilize Ph₂C⁺ dramatically better than two methyls stabilize Me₂C⁺.',
      },
      {
        id: 'cp3-q2-s2',
        stepNumber: 2,
        title: 'Adjacent Carbon Has Only Methyls → 1,2-CH₃ Shifts Onto Ph₂C⁺ → Ph₂MeC—COMe',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₂C⁺', unit: 'backbone', bondAfter: 'single', anchor: 'cPlus' },
              { text: 'C(OH)Me', unit: 'incoming', bondAfter: 'single', anchor: 'cAdj', bondAnchor: 'cMe' },
              { text: 'Me', unit: 'reagent', anchor: 'migMe' },
            ],
          },
          { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent', bottom: '−H⁺', bottomUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'Ph₂(Me)C', unit: 'backbone', bondAfter: 'single' },
              { text: 'COMe', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cMe', dx: 0, dy: -6 }, to: { item: 0, anchor: 'cPlus', dx: 6, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Once Ph₂C⁺ forms, only —CH₃ sits on the adjacent —C(OH)Me₂ carbon, giving Ph₂(Me)C—C(=O)Me.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
  },

  // CP3-3: Lucas Reagent Turbidity Rate Ladder (Ranked Ladder!)
  'cp3-q3-lucas-turbidity-order': {
    kind: 'ladder',
    id: 'mcq-cp3-q3',
    title: 'Lucas Reagent (ZnCl₂ / conc. HCl) Cloudiness Rate at 25 °C',
    kicker: 'Tracks Carbocation Stability: 3° & Benzylic Cloud Immediately; 1° Saturated Stays Clear!',
    mode: 'ranked',
    directionLabel: 'Fastest Cloudiness (< 2 s) → No Reaction Cold',
    rungs: [
      {
        id: 'cp3-q3-r1',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'reagent' }] },
        label: 'Benzyl Alcohol (1° Benzylic) ≈ t-BuOH (3°)',
        metric: 'Immediate! (< 2 s)',
        strength: 97,
        tone: 'reagent',
        highlight: true,
        note: 'Both form ultra-stable PhCH₂⁺ / 3° carbocations instantly.',
      },
      {
        id: 'cp3-q3-r2',
        molecule: { kind: 'linear', segments: [{ text: 'MeCH(OH)Et', unit: 'incoming' }] },
        label: 'Butan-2-ol (2° Saturated)',
        metric: '5–10 minutes',
        strength: 52,
        tone: 'incoming',
        note: 'Moderate 2° carbocation barrier.',
      },
      {
        id: 'cp3-q3-r3',
        molecule: { kind: 'linear', segments: [{ text: 'Bu—OH', unit: 'backbone' }] },
        label: 'Butan-1-ol (1° Saturated)',
        metric: 'Clear at 25 °C (No C⁺)',
        strength: 12,
        tone: 'reactiveSite',
        note: 'Requires heat; primary cation is too unstable cold.',
      },
    ],
    shortCaption: 'Immediate turbidity marks 3° t-BuOH and benzylic/allylic alcohols; 2° butan-2-ol takes 5–10 min, and 1° butan-1-ol stays clear at 25 °C.',
  },

  // CP3-4: Bredt's Rule in Bicyclic Dehydration (Compare!)
  'cp3-q4-bredt-bicyclic-dehydration': {
    kind: 'compare',
    id: 'mcq-cp3-q4',
    title: 'Bredt’s Rule: Bridgehead C1=C2 Alkene Is Forbidden → Exocyclic Alkene Wins!',
    kicker: 'Small Bicyclic Bridgeheads Cannot Twist p-Orbitals Parallel to Form a Planar π-Bond',
    branches: [
      {
        id: 'cp3-q4-br1',
        title: 'Exocyclic Methyl Deprotonation',
        reagentTag: 'Unstrained sp² C=CH₂ ✓',
        verdict: 'favored',
        verdictLabel: '2-Methylenenorbornane!',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 1, label: '=CH₂ (exo)', unit: 'reagent', bond: 'double' },
              { vertex: 0, label: 'CH₂ bridge', unit: 'backbone' },
            ],
            subLabel: 'No bridgehead π-bond!',
          },
        ],
        shortNote: 'Base cleanly pulls a methyl proton outside the bridgehead.',
      },
      {
        id: 'cp3-q4-br2',
        title: 'Bridgehead C1=C2 Alkene (Bredt)',
        reagentTag: 'Orthogonal p-orbitals ✗',
        verdict: 'blocked',
        verdictLabel: 'Forbidden (Extreme Strain)!',
        items: [
          { kind: 'badge', title: 'C1=C2 Twist Strain', subtitle: 'Breaks Bredt’s rule in [2.2.1]', tone: 'crimson' },
        ],
        shortNote: 'Never form a C=C double bond at a bridgehead in [2.2.1] / [2.2.2] systems.',
      },
    ],
    shortCaption: 'Bredt’s rule blocks formation of the bridgehead C1=C2 alkene in 2-methylbicyclo[2.2.1]heptan-2-ol, favoring unstrained exocyclic 2-methylenenorbornane.',
  },

  // CP3-5: Cyclic Pinacol Spiro Ring Expansion (Mechanism!)
  'cp3-q5-pinacol-stereochem-cyclic': {
    kind: 'mechanism',
    id: 'mcq-cp3-q5',
    title: '1,1′-Bicyclopentyl-1,1′-diol → Ring-Expanding Shift to Spiro[4.5]decan-6-one!',
    kicker: 'Ring C—C Bond Migrates Onto the 3° Cation, Enlarging a 5-Ring Into a Strain-Free 6-Ring',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 5,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 2, label: 'C5H8(OH)', unit: 'incoming' },
          ],
        },
        { kind: 'arrow', top: 'H₂SO₄, Δ', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
            { vertex: 1, label: 'spiro-C₅', unit: 'incoming' },
          ],
          subLabel: 'Spiro[4.5]decan-6-one',
        },
      ],
    },
    rows: [
      {
        id: 'cp3-q5-s1',
        stepNumber: 1,
        title: 'Dehydration Gives 3° Cyclopentyl Cation Next to the Second 5-Ring',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [
              { vertex: 0, label: 'C5⁺', unit: 'incoming', anchor: 'cPlus' },
              { vertex: 1, label: 'OH', unit: 'backbone' },
            ],
            cleaveEdges: [4],
            subLabel: '5-ring bond migrates!',
          },
          { kind: 'arrow', top: '1,2-ring shift', topUnit: 'reagent', bottom: '5 → 6 ring!', bottomUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 1, label: 'spiro-C₅', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'edge4', dx: -4, dy: -2 }, to: { item: 0, anchor: 'v0', dx: -8, dy: 4 }, bend: 'up' },
        ],
        shortCaption: 'Shifting a C—C σ-bond of the neighboring 5-membered ring expands it to a cyclohexanone fused at the spiro center → spiro[4.5]decan-6-one.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
  },

  // CP3-6: Unknown Alcohol C₄H₈O Diagnosis Matrix (Interactive Matrix!)
  'cp3-q6-lucas-allyl-vs-sec-butanol': {
    kind: 'ladder',
    id: 'mcq-cp3-q6',
    title: 'Diagnosing But-3-en-2-ol (C₄H₈O): Matches ALL 4 Clues Simultaneously!',
    kicker: 'Tap Each Test to Contrast 2° Allylic But-3-en-2-ol vs t-BuOH vs Butan-2-ol',
    mode: 'matrix',
    reagents: [
      { id: 'r-lucas', label: 'Lucas 25 °C', subLabel: 'Instant < 2 s?', tone: 'reactiveSite' },
      { id: 'r-mno2', label: 'Act. MnO₂', subLabel: 'Ketone forms?', tone: 'reagent' },
      { id: 'r-chi3', label: 'I₂ / NaOH', subLabel: 'Yellow CHI₃↓', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-butenol',
        label: 'But-3-en-2-ol (CH₂=CHCH(OH)Me)',
        molecule: { kind: 'linear', segments: [{ text: 'CH₂=CH', unit: 'incoming', bondAfter: 'single' }, { text: 'CH(OH)Me', unit: 'reagent' }] },
        outcomes: {
          'r-lucas': { status: 'reacts', productLabel: 'IMMEDIATE (Resonance allylic C⁺!)' },
          'r-mno2': { status: 'reacts', productLabel: 'Methyl vinyl ketone (CH₂=CHCOMe)!' },
          'r-chi3': { status: 'reacts', productLabel: 'Positive CHI₃↓ (CH₃CH(OH)— motif!)' },
        },
      },
      {
        id: 't-tbu',
        label: '3° tert-Butanol (Trap)',
        molecule: { kind: 'linear', segments: [{ text: 'Me₃C', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-lucas': { status: 'reacts', productLabel: 'Immediate (3° C⁺)' },
          'r-mno2': { status: 'inert', productLabel: 'Fails MnO₂ (Zero α-H!)' },
          'r-chi3': { status: 'inert', productLabel: 'Negative CHI₃' },
        },
      },
      {
        id: 't-2bu',
        label: 'Butan-2-ol (Saturated)',
        molecule: { kind: 'linear', segments: [{ text: 'EtCH(OH)', unit: 'backbone', bondAfter: 'single' }, { text: 'Me', unit: 'backbone' }] },
        outcomes: {
          'r-lucas': { status: 'partial', productLabel: 'Slow (5–10 min, 2° C⁺)' },
          'r-mno2': { status: 'inert', productLabel: 'Inert to MnO₂ (Not allylic)' },
          'r-chi3': { status: 'reacts', productLabel: 'Positive CHI₃↓' },
        },
      },
    ],
    shortCaption: 'Immediate Lucas + Br₂ decolorization + MnO₂ ketone oxidation pinpoints 2° allylic but-3-en-2-ol, which also passes Iodoform (—CH(OH)CH₃).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CHECKPOINT 4 · HIO₄ DIOL CLEAVAGE, PHENOL REACTIONS, ACIDITY & DYES (12)
  // ═══════════════════════════════════════════════════════════════════════════

  // CP4-1: Malaprade HIO₄ Stoichiometry on Glycerol
  'cp4-q1-hio4-glycol-moles': {
    kind: 'transformation',
    id: 'mcq-cp4-q1',
    title: 'Glycerol + Excess HIO₄: 2 Vicinal C—C Bonds → 2 HCHO + 1 HCOOH!',
    kicker: 'Each Cut Adds One OH-Equivalent: Terminal —CH₂OH → HCHO; Middle —CH(OH)— (2 Cuts!) → HCOOH',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'HOCH₂', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'CH(OH)', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'CH₂OH', unit: 'backbone' },
        ],
        subLabel: '2 adjacent cuts!',
      },
      { kind: 'arrow', top: '2 mol HIO₄', topUnit: 'reactiveSite' },
      {
        kind: 'linear',
        segments: [
          { text: '2 HCHO', unit: 'backbone', bondAfter: 'single' },
          { text: 'HCOOH', unit: 'reagent' },
        ],
        subLabel: '+ 2 HIO₃ + H₂O',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'reactiveSite'],
    shortCaption: 'Three adjacent OH-carbons have 2 cleavable C—C bonds (consumes 2 mol HIO₄): two outer —CH₂OH give 2 HCHO and twice-cut middle —CH(OH)— gives HCOOH.',
  },

  // CP4-2: HIO₄ Cyclic Periodate Ester Geometry: cis vs Locked trans Diol (Compare!)
  'cp4-q2-hio4-cis-vs-trans-diol': {
    kind: 'compare',
    id: 'mcq-cp4-q2',
    title: 'Malaprade Geometry Rule: cis-Diols Close a 5-Ring Ester; Locked trans-Diols Resist!',
    kicker: 'Periodic Acid Must Bridge Both Adjacent Oxygens Simultaneously Onto One Iodine Atom',
    branches: [
      {
        id: 'cp4-q2-br1',
        title: 'cis-Cyclopentane-1,2-diol',
        reagentTag: 'Coplanar syn —OH groups ✓',
        verdict: 'favored',
        verdictLabel: 'Rapidly Cleaves (Pentanedial)',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent', bond: 'wedge' },
              { vertex: 1, label: 'OH', unit: 'reagent', bond: 'wedge' },
            ],
            subLabel: 'Forms 5-ring periodate',
          },
        ],
        shortNote: 'Both wedges close onto HIO₄ cleanly → rapid C1—C2 fragmentation.',
      },
      {
        id: 'cp4-q2-br2',
        title: 'Locked trans-1,2-Diol (e.g. trans-Decalin)',
        reagentTag: 'Opposite faces / anti ✗',
        verdict: 'blocked',
        verdictLabel: 'Inert to Aqueous HIO₄',
        items: [
          {
            kind: 'ring',
            size: 5,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite', bond: 'wedge' },
              { vertex: 1, label: 'OH', unit: 'reactiveSite', bond: 'dash' },
            ],
            subLabel: 'Cannot span I atom!',
          },
        ],
        shortNote: 'Rigid trans —OHs sit too far apart to form the 5-membered cyclic ester.',
      },
    ],
    shortCaption: 'Because HIO₄ cleavage requires a 5-membered cyclic periodate diester, cis-1,2-diols cleave fast whereas rigidly locked trans-1,2-diols resist.',
  },

  // CP4-3: Which Functional Pair Resists Periodic Acid HIO₄? (Gallery!)
  'cp4-q3-hio4-alpha-hydroxy-carbonyl': {
    kind: 'gallery',
    id: 'mcq-cp4-q3',
    title: 'HIO₄ Requires ADJACENT (1,2) O/N Groups — 1,3-Diol Spacer Resists Cleavage!',
    kicker: 'Check Adjacent Carbons: 1,2-Diols, α-Hydroxyketones, α-Diketones & 1,2-Amino Alcohols All Cut',
    groups: [
      {
        id: 'cp4-q3-g1',
        heading: 'Substrates Screened With HIO₄ / Pb(OAc)₄',
        subtotalLabel: '1 inert · 3 cleave',
        cards: [
          {
            id: 'cp4-q3-c1',
            name: 'Propane-1,3-diol',
            countBadge: 'NO Cleavage ✓',
            highlight: true,
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'HOCH₂—CH₂', unit: 'reactiveSite', bondAfter: 'single' },
                { text: 'CH₂OH', unit: 'reactiveSite' },
              ],
            },
            note: '1,3-CH₂ spacer breaks 5-ring!',
          },
          {
            id: 'cp4-q3-c2',
            name: '3-Hydroxybutan-2-one',
            countBadge: 'Cleaves → Acid + Ald',
            molecule: { kind: 'linear', segments: [{ text: 'MeCO—CH(OH)Me', unit: 'reagent' }] },
            note: '1,2-α-hydroxyketone ✓',
          },
          {
            id: 'cp4-q3-c3',
            name: 'Butane-2,3-dione',
            countBadge: 'Cleaves → 2 AcOH',
            molecule: { kind: 'linear', segments: [{ text: 'MeCO—COMe', unit: 'reagent' }] },
            note: '1,2-α-diketone ✓',
          },
          {
            id: 'cp4-q3-c4',
            name: '2-Aminopropan-1-ol',
            countBadge: 'Cleaves → Ald + NH₃',
            molecule: { kind: 'linear', segments: [{ text: 'HOCH₂—CH(NH₂)Me', unit: 'reagent' }] },
            note: '1,2-amino alcohol ✓',
          },
        ],
      },
    ],
    totalSummary: { label: 'Inert Substrate', value: 'Propane-1,3-diol (1,3-relationship)' },
    shortCaption: 'Propane-1,3-diol separates its —OH groups by a —CH₂— spacer, preventing cyclic periodate formation; all 1,2-oxy/amino neighbors cleave cleanly.',
  },

  // CP4-4: Phenol Bromination: Br₂/H₂O vs Br₂/CS₂ (Compare!)
  'cp4-q4-phenol-br2-h2o-vs-cs2': {
    kind: 'compare',
    id: 'mcq-cp4-q4',
    title: 'Solvent Control on Phenol + Br₂: Polar Water (2,4,6-Tri-Br) vs Nonpolar CS₂ (Para)!',
    kicker: 'H₂O Ionizes Phenol to Hyper-Active Phenoxide (ArO⁻); CS₂ Keeps PhOH Neutral for Mono-Br',
    branches: [
      {
        id: 'cp4-q4-br1',
        title: 'Excess Br₂ / H₂O',
        reagentTag: 'PhOH ⇌ PhO⁻ hyper-active ✓',
        verdict: 'favored',
        verdictLabel: '2,4,6-Tribromophenol (White)',
        items: [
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
          },
        ],
        shortNote: 'White precipitate drops immediately at all three o/p sites.',
      },
      {
        id: 'cp4-q4-br2',
        title: 'Br₂ / CS₂ (273 K)',
        reagentTag: 'Suppresses ArO⁻ formation',
        verdict: 'alt',
        verdictLabel: 'p-Bromophenol (>80%)',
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
        shortNote: 'No FeBr₃ needed; nonpolar CS₂ stops cleanly at para monobromination.',
      },
    ],
    shortCaption: 'Aqueous Br₂ ionizes phenol to PhO⁻ to precipitate 2,4,6-tribromophenol immediately, whereas Br₂/CS₂ at 273 K stops at para-bromophenol.',
  },

  // CP4-5: Phenol Nitration: Dilute HNO₃ vs Sulfonated Picric Route (Compare!)
  'cp4-q5-phenol-nitration-dil-vs-conc': {
    kind: 'compare',
    id: 'mcq-cp4-q5',
    title: 'Phenol Nitration: Steam-Volatile Ortho (dil.) vs Two-Step Picric Acid Route!',
    kicker: 'Direct Conc. HNO₃ Oxidizes Phenol to Tar; Pre-Sulfonation Protects Ring Until Ipso Nitration',
    branches: [
      {
        id: 'cp4-q5-br1',
        title: 'dil. HNO₃ (298 K) → Separate by Steam',
        reagentTag: '6-ring internal H-bond ✓',
        verdict: 'favored',
        verdictLabel: 'o-Nitrophenol Steam-Distills',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'NO₂', unit: 'reagent' },
            ],
            subLabel: 'Lower b.p. than p-isomer',
          },
        ],
        shortNote: 'p-Nitrophenol stays non-volatile due to intermolecular H-bond chains.',
      },
      {
        id: 'cp4-q5-br2',
        title: '1. conc. H₂SO₄  2. conc. HNO₃ → Picric Acid',
        reagentTag: 'Disulfonic protection + ipso',
        verdict: 'alt',
        verdictLabel: '2,4,6-Trinitrophenol (pKₐ 0.4)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'NO₂', unit: 'incoming' },
              { vertex: 3, label: 'NO₂', unit: 'incoming' },
              { vertex: 5, label: 'NO₂', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Prevents oxidation; —SO₃H groups are swapped out cleanly by —NO₂.',
      },
    ],
    shortCaption: 'Dilute HNO₃ gives steam-volatile o-nitrophenol (+ p-nitrophenol); pure picric acid is prepared via phenol-2,4-disulfonic acid followed by conc. HNO₃.',
  },

  // CP4-6: Acidity Order Across Phenols, Water & Alcohols (Ranked Ladder!)
  'cp4-q6-acidity-order-phenols-alcohols': {
    kind: 'ladder',
    id: 'mcq-cp4-q6',
    title: 'Acidity Order: −M Nitro > Phenol > Water > 1° Ethanol > 3° tert-Butanol',
    kicker: 'Conjugate-Base Stability Controls pKₐ; Only Phenols Dissolve in Aq. NaOH',
    mode: 'ranked',
    directionLabel: 'Most Acidic (Low pKₐ) → Least Acidic (High pKₐ)',
    rungs: [
      {
        id: 'cp4-q6-r1',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'NO₂', unit: 'incoming' }] },
        label: 'p-Nitrophenol (−M, −I)',
        metric: 'pKₐ ≈ 7.2',
        strength: 95,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'cp4-q6-r2',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'incoming' }] },
        label: 'Phenol (Resonance ArO⁻)',
        metric: 'pKₐ ≈ 10.0',
        strength: 75,
        tone: 'incoming',
      },
      {
        id: 'cp4-q6-r3',
        molecule: { kind: 'linear', segments: [{ text: 'H—OH', unit: 'backbone' }] },
        label: 'Water (Zero +I push)',
        metric: 'pKₐ = 15.7',
        strength: 45,
        tone: 'backbone',
      },
      {
        id: 'cp4-q6-r4',
        molecule: { kind: 'linear', segments: [{ text: 'Et—OH', unit: 'proton' }] },
        label: 'Ethanol (1° +I Et)',
        metric: 'pKₐ ≈ 16.0',
        strength: 34,
        tone: 'proton',
      },
      {
        id: 'cp4-q6-r5',
        molecule: { kind: 'linear', segments: [{ text: 't-Bu—OH', unit: 'reactiveSite' }] },
        label: 'tert-Butanol (Three +I Me)',
        metric: 'pKₐ ≈ 18.0',
        strength: 16,
        tone: 'reactiveSite',
      },
    ],
    shortCaption: 'Nitro −M resonance makes p-nitrophenol strongest; phenoxide resonance beats water; +I alkyl groups destabilize alkoxide so H₂O > EtOH > t-BuOH.',
  },

  // CP4-7: Aspirin vs Oil of Wintergreen vs Salol (Gallery!)
  'cp4-q7-kolbe-aspirin-wintergreen-salol': {
    kind: 'gallery',
    id: 'mcq-cp4-q7',
    title: 'Salicylic Acid Derivatives: Aspirin, Oil of Wintergreen & Salol',
    kicker: 'Spot Which OH Group Stays Free: Only Aspirin Retains —COOH (+NaHCO₃) & Masks PhOH (−FeCl₃)!',
    groups: [
      {
        id: 'cp4-q7-g1',
        heading: 'Reagents & Diagnostic Readout From Salicylic Acid',
        subtotalLabel: '1 Aspirin (+NaHCO₃, −FeCl₃)',
        cards: [
          {
            id: 'cp4-q7-c1',
            name: 'Aspirin (Ac₂O / H⁺)',
            countBadge: '+NaHCO₃ · −FeCl₃',
            highlight: true,
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OAc', unit: 'incoming' },
                { vertex: 1, label: 'COOH', unit: 'reagent' },
              ],
            },
            note: 'Free —COOH, masked —OH!',
          },
          {
            id: 'cp4-q7-c2',
            name: 'Wintergreen (MeOH / H⁺)',
            countBadge: '−NaHCO₃ · +FeCl₃',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'COOMe', unit: 'backbone' },
              ],
            },
            note: 'Methyl ester, free PhOH!',
          },
          {
            id: 'cp4-q7-c3',
            name: 'Salol (PhOH / POCl₃)',
            countBadge: '−NaHCO₃ · +FeCl₃',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reactiveSite' },
                { vertex: 1, label: 'COOPh', unit: 'backbone' },
              ],
            },
            note: 'Phenyl salicylate antiseptic',
          },
        ],
      },
    ],
    totalSummary: { label: 'Aspirin Signature', value: '+NaHCO₃ (CO₂↑) · −Neutral FeCl₃' },
    shortCaption: 'Ac₂O/H⁺ acetylates phenolic —OH → Aspirin (+NaHCO₃, −FeCl₃); MeOH/H⁺ → Wintergreen and PhOH/POCl₃ → Salol both keep phenolic —OH (+FeCl₃).',
  },

  // CP4-8: Liebermann Nitroso Test on Phenols
  'cp4-q8-liebermann-nitroso-fecl3-tests': {
    kind: 'transformation',
    id: 'mcq-cp4-q8',
    title: 'Liebermann Nitroso Test: Requires Phenolic —OH + FREE Para C4 Site!',
    kicker: 'NaNO₂/H₂SO₄ Forms p-Nitrosophenol → Indophenol Indicator (Deep Green/Blue → Red H₂O → Blue NaOH)',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 3, label: 'H (free!)', unit: 'proton' },
        ],
      },
      { kind: 'arrow', top: 'NaNO₂ / conc. H₂SO₄', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1, 4],
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 3, label: 'N—OH', unit: 'incoming', bond: 'double' },
        ],
        subLabel: 'Quinone monoxime',
      },
      { kind: 'arrow', top: '+ PhOH / OH⁻', topUnit: 'reagent' },
      {
        kind: 'badge',
        title: 'Indophenol (Blue ↔ Red)',
        subtitle: 'Red in H₂O; Deep Blue in NaOH!',
        tone: 'teal',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton', 'incoming', 'reagent'],
    shortCaption: 'Electrophilic NO⁺ attacks phenol’s open para position and condenses with a 2nd phenol molecule into indophenol dye (p-cresol fails due to blocked C4).',
  },

  // CP4-9: LiBH₄ vs B₂H₆ Selectivity on Phenolic Ester-Acids (Compare!)
  'cp4-q9-libh4-vs-nabh4-ester-acid': {
    kind: 'compare',
    id: 'mcq-cp4-q9',
    title: 'Esters vs Acids Complement: LiBH₄ Cuts Ester Only; B₂H₆ Cuts —COOH Only!',
    kicker: 'Harder Li⁺ Lewis Acid Coordinates —COOMe Selective Over Unreactive —COOH & Phenolic —OH',
    branches: [
      {
        id: 'cp4-q9-br1',
        title: 'LiBH₄ / THF (Reduces Ester!)',
        reagentTag: 'Li⁺ activates —COOMe ✓',
        verdict: 'favored',
        verdictLabel: '—COOMe → —CH₂OH (—COOH intact)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 1, label: 'CH₂OH', unit: 'reagent' },
              { vertex: 3, label: 'COOH', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Stronger Li⁺ coordination beats NaBH₄ without reducing carboxylic acids.',
      },
      {
        id: 'cp4-q9-br2',
        title: 'B₂H₆ / THF (Opposite Chemoselectivity)',
        reagentTag: 'Boron attacks —COOH first',
        verdict: 'alt',
        verdictLabel: '—COOH → —CH₂OH (—COOMe intact)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 1, label: 'COOMe', unit: 'backbone' },
              { vertex: 3, label: 'CH₂OH', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Mirror reagent: reduces electron-rich —COOH while sparing esters.',
      },
    ],
    shortCaption: 'LiBH₄/THF selectively reduces methyl esters (—COOCH₃ → —CH₂OH) while leaving —COOH and phenolic —OH untouched (exact opposite of B₂H₆/THF).',
  },

  // CP4-10: Optimal pH for Phenol Azo Coupling (Compare!)
  'cp4-q10-phenol-azo-coupling-ph': {
    kind: 'compare',
    id: 'mcq-cp4-q10',
    title: 'Phenol + Benzenediazonium Chloride: Strictly Buffered pH 9–10 Wins!',
    kicker: 'Needs Nucleophilic PhO⁻ (Fails in Acid) Without Killing PhN₂⁺ Into Diazotate (Fails > pH 12)',
    branches: [
      {
        id: 'cp4-q10-br1',
        title: 'Mildly Alkaline Buffer (pH 9–10)',
        reagentTag: 'PhO⁻ + active Ph—N≡N⁺ ✓',
        verdict: 'favored',
        verdictLabel: 'Orange p-OH-Azobenzene!',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'N=N—Ph', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Both phenoxide nucleophile and diazonium cation thrive together at pH 9–10.',
      },
      {
        id: 'cp4-q10-br2',
        title: 'Acidic (pH < 5) or Strong Base (pH > 12)',
        reagentTag: 'Neutral PhOH OR Ar—N=N—O⁻ ✗',
        verdict: 'blocked',
        verdictLabel: 'Coupling Halts!',
        items: [
          { kind: 'badge', title: 'No Active Pair', subtitle: 'Aniline uses pH 4–5 instead!', tone: 'crimson' },
        ],
        shortNote: 'Too acidic leaves PhOH too weak; too basic traps PhN₂⁺ as inert diazotate.',
      },
    ],
    shortCaption: 'Buffering at pH 9–10 generates active PhO⁻ nucleophile without converting weak electrophile PhN₂⁺ into inactive diazotate ion (Ph—N=N—O⁻).',
  },

  // CP4-11: Phenol + Phthalic Anhydride → Phenolphthalein
  'cp4-q11-phenol-phthalic-anhydride-dye': {
    kind: 'transformation',
    id: 'mcq-cp4-q11',
    title: '2 Phenol (Para) + Phthalic Anhydride / H₂SO₄ → Phenolphthalein (pH 8.3–10 Pink)!',
    kicker: 'Condensation Forms Colorless Spirolactone in Acid That Opens to Pink Quinonoid Dianion in Base',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 3, label: 'H (×2 eq)', unit: 'proton' },
        ],
      },
      { kind: 'arrow', top: 'Phthalic Anhyd.', topUnit: 'incoming', bottom: 'H₂SO₄ (−H₂O)', bottomUnit: 'reagent' },
      { kind: 'badge', title: 'Phenolphthalein', subtitle: 'Colorless (pH < 8.2)', tone: 'teal' },
      { kind: 'arrow', top: 'aq. OH⁻', topUnit: 'reagent' },
      { kind: 'badge', title: 'Pink Dianion', subtitle: 'pH 8.3–10 · Resorcinol→Fluorescein', tone: 'amber' },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton', 'incoming', 'reagent'],
    shortCaption: 'Two equivalents of phenol condense para with phthalic anhydride in conc. H₂SO₄ to make phenolphthalein (colorless in acid, pink quinonoid dianion in base).',
  },

  // CP4-12: 10-Reaction Phenol Map (Gallery!)
  'cp4-q12-10-part-phenol-synthesis-table': {
    kind: 'gallery',
    id: 'mcq-cp4-q12',
    title: 'Master Phenol Map: Industrial Syntheses & Key Ring Substitutions',
    kicker: 'Dow (623 K/300 atm) & Cumene Build PhOH; Br₂/H₂O & H₂SO₄→HNO₃ Drive Full Substitution',
    groups: [
      {
        id: 'cp4-q12-g1',
        heading: 'Verified Phenol Syntheses & Complete EAS Reactions',
        subtotalLabel: '4 key transformations',
        cards: [
          {
            id: 'cp4-q12-c1',
            name: 'Dow’s Process',
            countBadge: '623 K · 300 atm ✓',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'Cl → OH', unit: 'reagent' }] },
            note: 'PhCl + NaOH → H⁺',
          },
          {
            id: 'cp4-q12-c2',
            name: 'Cumene Hydroperoxide',
            countBadge: 'PhOH + Acetone ✓',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHMe₂', unit: 'incoming' }] },
            note: 'O₂ then H₃O⁺',
          },
          {
            id: 'cp4-q12-c3',
            name: 'Br₂ / H₂O (Polar)',
            countBadge: '2,4,6-Tri-Br ppt ✓',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'Br', unit: 'incoming' }, { vertex: 3, label: 'Br', unit: 'incoming' }, { vertex: 5, label: 'Br', unit: 'incoming' }] },
            note: 'Br₂/CS₂ → p-Br only!',
          },
          {
            id: 'cp4-q12-c4',
            name: 'H₂SO₄ → conc. HNO₃',
            countBadge: 'Picric Acid ✓',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'NO₂', unit: 'incoming' }, { vertex: 3, label: 'NO₂', unit: 'incoming' }, { vertex: 5, label: 'NO₂', unit: 'incoming' }] },
            note: 'Ipso nitration',
          },
        ],
      },
    ],
    totalSummary: { label: 'Cumene Co-Product', value: 'Phenol + Acetone (not CH₃CHO)' },
    shortCaption: 'Dow’s process requires 623 K/300 atm; Br₂/H₂O precipitates 2,4,6-tribromophenol, and sulfonation followed by conc. HNO₃ yields picric acid cleanly.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CHECKPOINT 5 · VICTOR MEYER, ZN DUST, SPIRO-EPOXIDES & MATRICES (11 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // CP5-1: Victor Meyer "RBC" Sequence (Gallery!)
  'cp5-q1-victor-meyer-rbc-test': {
    kind: 'gallery',
    id: 'mcq-cp5-q1',
    title: 'Victor Meyer Test (P/I₂ → AgNO₂ → HNO₂ → KOH): 1° Red · 2° Blue · 3° Colorless!',
    kicker: 'Count α-H Atoms Remaining on R—C—NO₂ to Predict KOH Color Instantly',
    groups: [
      {
        id: 'cp5-q1-g1',
        heading: 'Three Isomeric Alcohols Through the Victor Meyer Cascade',
        subtotalLabel: 'R · B · C ladder',
        cards: [
          {
            id: 'cp5-q1-c1',
            name: '1° Butan-1-ol (2 α-H)',
            countBadge: 'BLOOD RED ✓',
            highlight: true,
            molecule: { kind: 'linear', segments: [{ text: 'Pr—CH₂', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
            note: 'Forms nitrolic acid salt',
          },
          {
            id: 'cp5-q1-c2',
            name: '2° Butan-2-ol (1 α-H)',
            countBadge: 'BLUE ✓',
            molecule: { kind: 'linear', segments: [{ text: 'EtCH(Me)', unit: 'incoming', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] },
            note: 'Forms pseudonitrole',
          },
          {
            id: 'cp5-q1-c3',
            name: '3° tert-Butanol (0 α-H)',
            countBadge: 'COLORLESS ✗',
            molecule: { kind: 'linear', segments: [{ text: 'Me₃C', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'proton' }] },
            note: 'No α-H → inert to HNO₂',
          },
        ],
      },
    ],
    totalSummary: { label: 'RBC Memory Key', value: '1° Red · 2° Blue · 3° Colorless' },
    shortCaption: 'P/I₂ → AgNO₂ → HNO₂ → KOH turns 1° alcohols blood-Red (nitrolic acid), 2° Blue (pseudonitrole), and 3° Colorless (zero α-H on C—NO₂).',
  },

  // CP5-2: Phenol & Substituted Phenols + Hot Zinc Dust (Compare!)
  'cp5-q2-phenol-zn-dust-deoxygenation': {
    kind: 'compare',
    id: 'mcq-cp5-q2',
    title: 'Hot Zinc Dust Removes ONLY Phenolic —OH (+ ZnO) — Other Substituents Survive!',
    kicker: 'Strong Ar—OH Cleaves to Ar—H While —CHO and —CH₃ Remain Completely Unreduced',
    branches: [
      {
        id: 'cp5-q2-br1',
        title: 'Salicylaldehyde + Zn dust, Δ',
        reagentTag: 'Leaves —CHO untouched ✓',
        verdict: 'favored',
        verdictLabel: 'Benzaldehyde (Ph—CHO)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHO', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'Zn dust, Δ', topUnit: 'reagent', bottom: '−ZnO', bottomUnit: 'reactiveSite' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'CHO', unit: 'incoming' }],
          },
        ],
        shortNote: 'Only phenolic —OH becomes —H; aldehyde —CHO survives cleanly.',
      },
      {
        id: 'cp5-q2-br2',
        title: 'p-Cresol + Zn dust, Δ',
        reagentTag: 'Leaves —CH₃ untouched ✓',
        verdict: 'favored',
        verdictLabel: 'Toluene (Ph—CH₃)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'Zn dust, Δ', topUnit: 'reagent', bottom: '−ZnO', bottomUnit: 'reactiveSite' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 3, label: 'Me', unit: 'backbone' }],
          },
        ],
        shortNote: 'Strips phenolic —OH cleanly to yield toluene + ZnO.',
      },
    ],
    shortCaption: 'Zinc dust distillation selectively removes phenolic —OH (as ZnO), converting salicylaldehyde → benzaldehyde and p-cresol → toluene.',
  },

  // CP5-3: Meinwald Spiro-Epoxide Rearrangement (Mechanism!)
  'cp5-q3-spiro-epoxide-acid-rearrangement': {
    kind: 'mechanism',
    id: 'mcq-cp5-q3',
    title: 'Meinwald Spiro-Epoxide Rearrangement: 3° C1⁺ Opens First → 1,2-H⁻ Shift → Aldehyde!',
    kicker: '1-Oxaspiro[2.4]heptane + BF₃·OEt₂ Breaks C1—O to 3° Cation, Then Shifts Hydride From —CH₂OBF₃⁻',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 5,
          substituents: [{ vertex: 0, label: 'spiro-CH₂O', unit: 'reactiveSite' }],
          subLabel: '1-Oxaspiro[2.4]heptane',
        },
        { kind: 'arrow', top: 'cat. BF₃·OEt₂', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 5,
          substituents: [{ vertex: 0, label: 'CHO', unit: 'incoming' }],
          subLabel: 'Cyclopentanecarbaldehyde',
        },
      ],
    },
    rows: [
      {
        id: 'cp5-q3-s1',
        stepNumber: 1,
        title: 'BF₃ Breaks Substituted 3° C1—O Bond First; 1,2-Hydride Shift Builds C=O',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Cy—C⁺', unit: 'backbone', bondAfter: 'single', anchor: 'cSpiro' },
              { text: 'CH(OBF₃⁻)', unit: 'reactiveSite', bondAfter: 'single', anchor: 'cCh2', bondAnchor: 'chBond' },
              { text: 'H', unit: 'proton', anchor: 'migH' },
            ],
            subLabel: 'Zwitterion',
          },
          { kind: 'arrow', top: '1,2-H⁻ shift', topUnit: 'proton', bottom: '−BF₃', bottomUnit: 'reagent' },
          {
            kind: 'ring',
            size: 5,
            substituents: [{ vertex: 0, label: 'CHO', unit: 'incoming' }],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'chBond', dx: 0, dy: -6 }, to: { item: 0, anchor: 'cSpiro', dx: 4, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Because 3° spiro C1⁺ beats primary CH₂⁺, C1—O opens first and a rapid 1,2-hydride shift yields cyclopentanecarbaldehyde.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton', 'reagent', 'incoming'],
  },

  // CP5-4: Matrix Match Across Diagnostic Alcohol Tests (Interactive Matrix!)
  'cp5-q4-matrix-match-alcohol-tests': {
    kind: 'ladder',
    id: 'mcq-cp5-q4',
    title: 'Four-Way Alcohol Diagnostic Matrix: Lucas, Victor Meyer & Iodoform / MnO₂',
    kicker: 'Tap Each Test Column: Ethanol Is Only 1° CHI₃(+); PhCH₂OH Clouds Lucas Immediately!',
    mode: 'matrix',
    reagents: [
      { id: 'r-vm', label: 'V. Meyer', subLabel: 'RBC test', tone: 'reactiveSite' },
      { id: 'r-luc', label: 'Lucas 25°C', subLabel: 'ZnCl₂/HCl', tone: 'reagent' },
      { id: 'r-sp', label: 'CHI₃/MnO₂', subLabel: 'Special handle', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-p',
        label: '(P) Butan-2-ol (2°)',
        molecule: { kind: 'linear', segments: [{ text: 'EtCH(OH)Me', unit: 'backbone' }] },
        outcomes: {
          'r-vm': { status: 'reacts', productLabel: 'BLUE (2° pseudonitrole)' },
          'r-luc': { status: 'partial', productLabel: '5–10 min turbidity' },
          'r-sp': { status: 'reacts', productLabel: 'Iodoform (+) yellow CHI₃↓!' },
        },
      },
      {
        id: 't-q',
        label: '(Q) tert-Butanol (3°)',
        molecule: { kind: 'linear', segments: [{ text: 'Me₃COH', unit: 'backbone' }] },
        outcomes: {
          'r-vm': { status: 'inert', productLabel: 'COLORLESS (0 α-H)' },
          'r-luc': { status: 'reacts', productLabel: 'IMMEDIATE (< 2 s)' },
          'r-sp': { status: 'partial', productLabel: 'Hot Cu → Isobutene!' },
        },
      },
      {
        id: 't-r',
        label: '(R) Benzyl Alcohol',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'reagent' }] },
        outcomes: {
          'r-vm': { status: 'reacts', productLabel: 'RED (1° CH₂—NO₂)' },
          'r-luc': { status: 'reacts', productLabel: 'IMMEDIATE (PhCH₂⁺!)' },
          'r-sp': { status: 'reacts', productLabel: 'MnO₂ → Benzaldehyde!' },
        },
      },
      {
        id: 't-s',
        label: '(S) Ethanol (1°)',
        molecule: { kind: 'linear', segments: [{ text: 'CH₃CH₂OH', unit: 'backbone' }] },
        outcomes: {
          'r-vm': { status: 'reacts', productLabel: 'RED (1° nitrolic acid)' },
          'r-luc': { status: 'inert', productLabel: 'Clear cold (No 1° C⁺)' },
          'r-sp': { status: 'reacts', productLabel: 'ONLY 1° Iodoform (+) CHI₃↓!' },
        },
      },
    ],
    shortCaption: 'Check all 4 rows cleanly: Butan-2-ol = Blue VM/+CHI₃; t-BuOH = Instant Lucas/Hot Cu alkene; BnOH = Instant Lucas/MnO₂→PhCHO; Ethanol = Red VM/+CHI₃.',
  },

  // CP5-5: Assertion–Reason: Aryl tert-Butyl Ether + HI (Compare!)
  'cp5-q5-assertion-reason-ether-phenol': {
    kind: 'compare',
    id: 'mcq-cp5-q5',
    title: 'Assertion–Reason Check: Causal Link Between Resonance & 3° Sₙ1 Ether Cleavage',
    kicker: 'Both Statements True AND Direct Cause: sp² C—O Resists Breaking While t-Bu⁺ Drives Sₙ1',
    branches: [
      {
        id: 'cp5-q5-br1',
        title: 'Assertion (A): Product Outcome ✓',
        reagentTag: 'Ph—O—tBu + 1 eq HI',
        verdict: 'favored',
        verdictLabel: 'TRUE: PhOH + t-Bu—I',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
            subLabel: '+ (CH₃)₃C—I',
          },
        ],
        shortNote: 'Never yields Ph—I + t-BuOH.',
      },
      {
        id: 'cp5-q5-br2',
        title: 'Reason (R): Causal Mechanism ✓',
        reagentTag: 'Explains (A) directly!',
        verdict: 'favored',
        verdictLabel: 'TRUE: Correct Explanation!',
        items: [
          { kind: 'badge', title: 'sp² Ph=O Partial Double + 3° t-Bu⁺', subtitle: '9 α-H stabilizes t-Bu⁺ TS cleanly', tone: 'teal' },
        ],
        shortNote: 'Inserting "because" between (A) and (R) holds 100% true.',
      },
    ],
    shortCaption: 'Both Assertion (PhOH + t-BuI formed) and Reason (sp² Ph—O resonance + 3° t-Bu⁺ Sₙ1 stability) are true, and (R) directly explains (A).',
  },

  // CP5-6: Assertion–Reason: p-Cresol Reimer–Tiemann Dienone Trap (Compare!)
  'cp5-q6-assertion-reason-rt-pcresol': {
    kind: 'compare',
    id: 'mcq-cp5-q6',
    title: 'p-Cresol R–T Causality: Blocked C4—H Stops Rearomatization & —CHCl₂ Hydrolysis!',
    kicker: 'C2 Proton Eliminates Cleanly to Ortho Aldehyde; C4 Methyl Traps Cyclohexadienone',
    branches: [
      {
        id: 'cp5-q6-br1',
        title: 'Normal Ortho C2 (Has Ar—H)',
        reagentTag: 'Eliminates H⁺ → Hydrolyzes ✓',
        verdict: 'favored',
        verdictLabel: 'Salicylaldehyde Derivative',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHO', unit: 'reagent' },
              { vertex: 3, label: 'Me', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Phenoxide push expels Cl⁻ cleanly to afford —CHO.',
      },
      {
        id: 'cp5-q6-br2',
        title: 'Abnormal Para C4 (Methylated, 0 H)',
        reagentTag: 'True explanation (A & R ✓)',
        verdict: 'alt',
        verdictLabel: 'Trapped —CHCl₂ Dienone',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1, 4],
            substituents: [
              { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 3, label: 'Me / CHCl₂', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Lack of C4—H locks non-aromatic dienone and preserves C—Cl bonds intact.',
      },
    ],
    shortCaption: 'Both (A) and (R) are true, and (R) explains (A): lack of a C4—H proton prevents rearomatization and halts hydrolysis of —CHCl₂ in p-cresol.',
  },

  // CP5-7: Four-Step Chain: Benzene → Cumene → Phenol → Salicylic → Aspirin
  'cp5-q7-multistep-cumene-kolbe-aspirin': {
    kind: 'transformation',
    id: 'mcq-cp5-q7',
    title: 'Industrial Synthesis Chain: Benzene → Cumene → Phenol (Q) → Salicylic (R) → Aspirin (S)!',
    kicker: 'Aspirin Keeps Free —COOH (Positive NaHCO₃ CO₂↑) While Acetylating —OH (Negative FeCl₃)',
    items: [
      { kind: 'ring', size: 6, aromatic: true, subLabel: 'Benzene' },
      { kind: 'arrow', top: 'Propene/H⁺ → O₂/H₃O⁺', topUnit: 'incoming' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: 'Q (Phenol)' },
      { kind: 'arrow', top: 'NaOH/CO₂ → H⁺', topUnit: 'reagent' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OAc', unit: 'incoming' },
          { vertex: 1, label: 'COOH', unit: 'reagent' },
        ],
        subLabel: 'R (AcOH) + Ac₂O → S (Aspirin)',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent'],
    shortCaption: 'Cumene process gives Phenol (Q); Kolbe–Schmitt with Na⁺ gives Salicylic acid (R); Ac₂O/H⁺ acetylates —OH to Aspirin (S: +NaHCO₃, −FeCl₃).',
  },

  // CP5-8: Five-Step Acetophenone → Styrene → 2-Phenylethanol → PhCH₂CHO
  'cp5-q8-multistep-haloform-lucas-reduction': {
    kind: 'transformation',
    id: 'mcq-cp5-q8',
    title: 'PhCOCH₃ → PhCH(OH)CH₃ [A] → Styrene [B] → PhCH₂CH₂OH [C] → PhCH₂CHO [D]!',
    kicker: 'Dehydration + Anti-Markovnikov HBO Shifts —OH From Benzylic C1 to Terminal C2; PCC Stops at Aldehyde',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH(OH)Me', unit: 'reactiveSite' }], subLabel: 'A (Lucas instant!)' },
      { kind: 'arrow', top: 'H₂SO₄, Δ', topUnit: 'reactiveSite', bottom: '→ B (Styrene)', bottomUnit: 'backbone' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂CH₂OH', unit: 'reagent' }], subLabel: 'C (HBO anti-M!)' },
      { kind: 'arrow', top: 'PCC / CH₂Cl₂', topUnit: 'incoming' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂CHO', unit: 'incoming' }], subLabel: 'D (+ Tollens’!)' },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'incoming'],
    shortCaption: 'NaBH₄ gives 2° benzylic 1-phenylethanol (A); dehydration + anti-Markovnikov HBO moves —OH out to 2-phenylethanol (C); PCC stops at PhCH₂CHO (D).',
  },

  // CP5-9: Pinacol With dil. H₂SO₄ vs Aqueous HIO₄ (Compare!)
  'cp5-q9-diol-pinacol-hio4-comparison': {
    kind: 'compare',
    id: 'mcq-cp5-q9',
    title: 'Same Pinacol (6C), Opposite Fate: H₂SO₄ Rearranges 6C; HIO₄ Splits Into 3C + 3C!',
    kicker: 'Both Products Give Yellow Iodoform (CH₃CO—), Yet Carbon Count & Connectivity Diverge Completely',
    branches: [
      {
        id: 'cp5-q9-br1',
        title: 'Flask 1: dil. H₂SO₄, Δ',
        reagentTag: 'All 6C retained via 1,2-Me shift ✓',
        verdict: 'favored',
        verdictLabel: 'Pinacolone (Me₃C—COMe)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 't-Bu', unit: 'backbone' },
            right: { text: 'Me', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            subLabel: '6C rearranged ketone',
          },
        ],
        shortNote: 'Dehydration + 1,2-methyl shift keeps the 6-carbon backbone intact.',
      },
      {
        id: 'cp5-q9-br2',
        title: 'Flask 2: Aqueous HIO₄',
        reagentTag: 'Oxidative C2—C3 cleavage',
        verdict: 'alt',
        verdictLabel: '2 × Acetone (3C + 3C)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Me', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            subLabel: '2 equivalents (3C each)',
          },
        ],
        shortNote: 'Cyclic periodate ester snaps the central C2—C3 bond into 2 acetone.',
      },
    ],
    shortCaption: 'Dilute H₂SO₄ converts 6C pinacol into 6C pinacolone via 1,2-CH₃ shift, whereas HIO₄ cleaves the central C—C bond into 2 equivalents of 3C acetone.',
  },

  // CP5-10: 5-Part Full Chapter Master Matrix (Interactive Matrix!)
  'cp5-q10-chapter-5part-synthesis-table': {
    kind: 'ladder',
    id: 'mcq-cp5-q10',
    title: 'Chapter Master Reactivity Table: Ethanol vs t-BuOH vs Phenol vs Anisole',
    kicker: 'Tap Each Reagent Column to Audit All Four Class Substrates Simultaneously',
    mode: 'matrix',
    reagents: [
      { id: 'r-naoh', label: 'aq. NaOH', subLabel: 'Base solubility', tone: 'reactiveSite' },
      { id: 'r-cu', label: 'Cu · 573 K', subLabel: 'Vapor 300 °C', tone: 'reagent' },
      { id: 'r-hi', label: 'conc. HI', subLabel: 'Ether cleavage', tone: 'incoming' },
      { id: 'r-pcc', label: 'PCC / DCM', subLabel: 'Mild oxidant', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-etoh',
        label: 'Ethanol (1° ROH)',
        molecule: { kind: 'linear', segments: [{ text: 'Et—OH', unit: 'backbone' }] },
        outcomes: {
          'r-naoh': { status: 'inert', productLabel: 'Insoluble (pKₐ 16 > H₂O 15.7; Na metal H₂↑)' },
          'r-cu': { status: 'reacts', productLabel: 'Acetaldehyde (CH₃CHO) + H₂↑' },
          'r-hi': { status: 'reacts', productLabel: 'Et—I + H₂O (excess HI)' },
          'r-pcc': { status: 'reacts', productLabel: 'Acetaldehyde (CH₃CHO)' },
        },
      },
      {
        id: 't-tbu',
        label: 'tert-Butanol (3° ROH)',
        molecule: { kind: 'linear', segments: [{ text: 't-Bu—OH', unit: 'backbone' }] },
        outcomes: {
          'r-naoh': { status: 'inert', productLabel: 'Insoluble (Na metal only)' },
          'r-cu': { status: 'partial', productLabel: 'Isobutene (−H₂O dehydration!)' },
          'r-hi': { status: 'reacts', productLabel: 't-Bu—I (instant Sₙ1)' },
          'r-pcc': { status: 'inert', productLabel: 'No reaction (0 α-H)' },
        },
      },
      {
        id: 't-phoh',
        label: 'Phenol (Ar—OH)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-naoh': { status: 'reacts', productLabel: 'Dissolves cleanly! (PhO⁻Na⁺)' },
          'r-cu': { status: 'inert', productLabel: 'Intact (Zn dust → PhH only)' },
          'r-hi': { status: 'inert', productLabel: 'Intact! (sp² Ph—O never cuts)' },
          'r-pcc': { status: 'inert', productLabel: 'No simple aldehyde/ketone' },
        },
      },
      {
        id: 't-anisole',
        label: 'Anisole (Ph—OMe)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OMe', unit: 'incoming' }] },
        outcomes: {
          'r-naoh': { status: 'inert', productLabel: 'Inert (no acidic H)' },
          'r-cu': { status: 'inert', productLabel: 'Inert ether' },
          'r-hi': { status: 'reacts', productLabel: 'PhOH + CH₃I (Sₙ2 at Me!)' },
          'r-pcc': { status: 'inert', productLabel: 'Inert' },
        },
      },
    ],
    shortCaption: 'Aq. NaOH dissolves ONLY phenol; Hot Cu turns EtOH→aldehyde & t-BuOH→alkene; HI cleaves anisole→PhOH+MeI; PCC oxidizes 1° EtOH while sparing 3°/phenol.',
  },

  // CP5-11: Capstone Stereochemical Tracking Through Oxidation & WKR
  'cp5-q11-capstone-stereochem-deoxygenation': {
    kind: 'transformation',
    id: 'mcq-cp5-q11',
    title: 'Capstone: (R)-3-Methylpentan-1-ol → Y (2 Diastereomers) → (R)-3-Methylhexane (Chiral!)',
    kicker: 'C3 Bond Never Breaks + Growth to n-Pr (3C) vs Et (2C) Keeps 4 Distinct Groups Around C3!',
    items: [
      {
        kind: 'tetrahedral',
        chiralStar: true,
        top: { text: 'Me', unit: 'incoming' },
        left: { text: 'Et', unit: 'backbone' },
        right: { text: '(CH₂)₂OH', unit: 'reactiveSite' },
        bottom: { text: 'H', unit: 'proton' },
        subLabel: '(R)-3-Me-C5-OH',
      },
      { kind: 'arrow', top: '1. PCC', topUnit: 'reagent', bottom: '2. MeMgBr', bottomUnit: 'incoming' },
      {
        kind: 'badge',
        title: 'Y: 2 Diastereomers',
        subtitle: '(2R,4R) & (2S,4R)',
        tone: 'amber',
      },
      { kind: 'arrow', top: '3. Jones', topUnit: 'reactiveSite', bottom: '4. WKR (Δ)', bottomUnit: 'reagent' },
      {
        kind: 'tetrahedral',
        chiralStar: true,
        top: { text: 'Me', unit: 'incoming' },
        left: { text: 'Et', unit: 'backbone' },
        right: { text: 'n-Pr', unit: 'reagent' },
        bottom: { text: 'H', unit: 'proton' },
        subLabel: 'Chiral (R)-hexane!',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent', 'proton'],
    shortCaption: 'Grignard adds 1 carbon so Y forms as 2 optically active diastereomers; Jones + Wolff–Kishner yields (R)-3-methylhexane (Et ≠ n-Pr, so C3 remains chiral!).',
  },
};

export function registerUnit9CheckpointsMcqVisuals(): void {
  registerMcqVisuals(UNIT9_CHECKPOINTS_MCQ_VISUALS);
}
