/**
 * Chapter 2 · Unit 1: Heating Effects & Decarboxylation (Q1–Q30)
 * Need-based 5-archetype visual specs:
 *  - 3 Concept Lessons (`c2-1-1`, `c2-1-2`, `c2-1-3`): 9 beat visuals
 *  - 3 Guided Worked Examples (`we-c2-1-1`, `we-c2-1-2`, `we-c2-1-3`): 6 visuals (locked + unlocked)
 *  - 30 MCQ Solutions (`c2-u1-q1-sol` .. `c2-u1-q30-sol`): 30 visuals
 * Total: 45 validated visuals.
 */

import {
  registerLessonBeatVisuals,
  registerMcqVisuals,
  registerVisualWorkedExamples,
} from '../mechanismRegistry';
import type {
  ChemVisualSpec,
  LessonBeatsVisualSpec,
  WorkedExampleVisualStageSpec,
} from '../mechanismTypes';

/* ============================================================================
   CONCEPT LESSONS (3 × 3 BEATS = 9 VISUALS)
   ============================================================================ */

const C2_LESSON_1_1: LessonBeatsVisualSpec = {
  id: 'c2-1-1',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l11-b1',
      title: '6-MCTS Decarboxylation of a β-Keto Acid',
      kicker: 'Step-by-Step Electron Flow',
      overallReaction: {
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'R—CO', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'CO₂H', unit: 'proton' },
            ],
            subLabel: 'β-Keto acid',
          },
          { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '6-MCTS', bottomUnit: 'reagent' },
          {
            kind: 'linear',
            segments: [
              { text: 'R—CO—CH₃', unit: 'incoming' },
              { text: ' + CO₂↑', unit: 'reactiveSite' },
            ],
            subLabel: 'Ketone product',
          },
        ],
      },
      rows: [
        {
          id: 'c2-l11-b1-r1',
          stepNumber: 1,
          title: 'Concerted 6-Membered Ring Proton & Bond Shift',
          items: [
            {
              kind: 'skeletal',
              width: 158,
              height: 88,
              bonds: [
                { x1: -62, y1: -8, x2: -44, y2: -18, unit: 'backbone' }, // R-C
                { x1: -44, y1: -18, x2: -18, y2: -28, kind: 'double', unit: 'reactiveSite', anchor: 'coPi' }, // C=O (ketone)
                { x1: -44, y1: -18, x2: -44, y2: 14, unit: 'backbone' }, // C-CH2
                { x1: -44, y1: 14, x2: -10, y2: 24, unit: 'backbone', anchor: 'alphaBond' }, // CH2-C(acid)
                { x1: -10, y1: 24, x2: 12, y2: 12, kind: 'double', unit: 'reactiveSite' }, // C=O (acid)
                { x1: -10, y1: 24, x2: 18, y2: -4, unit: 'proton', anchor: 'cOh' }, // C-OH
                { x1: 2, y1: -18, x2: -12, y2: -25, kind: 'dashed', unit: 'proton' }, // H...O=C
              ],
              atoms: [
                { x: -66, y: -6, text: 'R', unit: 'backbone', align: 'right' },
                { x: -16, y: -28, text: 'O', unit: 'reactiveSite', lonePair: 'top', anchor: 'ketoO' },
                { x: -46, y: 20, text: 'CH₂', unit: 'backbone', fontSize: 13.5, align: 'right' },
                { x: 18, y: -4, text: 'O—H', unit: 'proton', halo: true, align: 'left', anchor: 'acidOH' },
              ],
              anchors: {
                hTarget: { x: 8, y: -12 },
              },
              subLabel: '6-MCTS Cyclic TS',
            },
            { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−CO₂↑', bottomUnit: 'reactiveSite' },
            {
              kind: 'skeletal',
              width: 118,
              height: 76,
              bonds: [
                { x1: -40, y1: 6, x2: -18, y2: -8, unit: 'backbone' },
                { x1: -18, y1: -8, x2: 6, y2: 6, kind: 'double', unit: 'incoming' },
                { x1: -18, y1: -8, x2: -18, y2: -30, unit: 'proton' },
              ],
              atoms: [
                { x: -44, y: 8, text: 'R', unit: 'backbone', align: 'right' },
                { x: -18, y: -32, text: 'OH', unit: 'proton', halo: true },
                { x: 10, y: 8, text: 'CH₂', unit: 'incoming', align: 'left', fontSize: 14 },
              ],
              subLabel: 'Enol + CO₂↑',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'ketoO' }, to: { item: 0, anchor: 'hTarget' }, bend: 'up', label: 'e⁻' },
            { from: { item: 0, anchor: 'alphaBond' }, to: { item: 0, anchor: 'ketoO', dx: -16, dy: 20 }, bend: 'down' },
          ],
          shortCaption: 'Ketone oxygen captures the acidic H synchronously as the Cα—CO₂ bond forms a C=C enol and expels CO₂.',
        },
        {
          id: 'c2-l11-b1-r2',
          stepNumber: 2,
          title: 'Fast Enol → Ketone Tautomerization',
          items: [
            {
              kind: 'skeletal',
              width: 118,
              height: 76,
              bonds: [
                { x1: -40, y1: 6, x2: -18, y2: -8, unit: 'backbone' },
                { x1: -18, y1: -8, x2: 8, y2: 6, kind: 'double', unit: 'incoming', anchor: 'enolPi' },
                { x1: -18, y1: -8, x2: -18, y2: -30, unit: 'proton' },
              ],
              atoms: [
                { x: -44, y: 8, text: 'R', unit: 'backbone', align: 'right' },
                { x: -18, y: -32, text: 'OH', unit: 'proton', anchor: 'enolOH', halo: true },
                { x: 12, y: 8, text: 'CH₂', unit: 'incoming', align: 'left', anchor: 'enolC', fontSize: 13.5 },
              ],
              subLabel: 'Transient enol',
            },
            { kind: 'arrow', style: 'equilibrium', top: 'H⁺ tautomerize', topUnit: 'proton', width: 102 },
            {
              kind: 'carbonyl',
              left: { text: 'R', unit: 'backbone' },
              right: { text: 'CH₃', unit: 'incoming' },
              subLabel: 'Stable ketone',
            },
          ],
          curvedArrows: [
            { from: { item: 0, anchor: 'enolPi' }, to: { item: 0, anchor: 'enolC' }, bend: 'up' },
          ],
          shortCaption: 'Rapid tautomerization restores the C=O carbonyl and transfers the proton cleanly to the α-carbon.',
        },
      ],
      traceLegend: [
        { id: 'reactiveSite', label: 'Ketone / CO₂', formulaTag: 'C=O' },
        { id: 'proton', label: 'Transferred H', formulaTag: '—OH' },
        { id: 'incoming', label: 'New C=C / CH₃', formulaTag: 'Enol → CH₃' },
      ],
      globalNote:
        'The β-carbonyl oxygen accepts the acidic —OH proton via a 6-MCTS. Trap: decarboxylation never reduces C=O to an alcohol.',
    },
    {
      kind: 'compare',
      id: 'c2-l11-b2',
      title: 'β-Keto Gem-Diacid vs Isolated Malonic Center',
      kicker: 'Count Every Departing CO₂',
      branches: [
        {
          id: 'c2-l11-b2-a',
          title: 'β-Keto Gem-Diacid (Loses 2 CO₂)',
          reagentTag: 'Both α to C=O',
          verdict: 'favored',
          verdictLabel: '−2 CO₂',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
                { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
              ],
            },
            { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−2 CO₂', bottomUnit: 'reactiveSite' },
            {
              kind: 'ring',
              size: 6,
              substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }],
            },
          ],
          shortNote: 'Because C2 sits α to the ketone, the remaining —COOH stays β-keto and departs too.',
        },
        {
          id: 'c2-l11-b2-b',
          title: 'Isolated Malonic Pair (Loses 1 CO₂)',
          reagentTag: 'No β-ketone nearby',
          verdict: 'alt',
          verdictLabel: 'Stops at 1 CO₂',
          items: [
            {
              kind: 'tetrahedral',
              left: { text: 'Me', unit: 'backbone' },
              right: { text: 'Et', unit: 'backbone' },
              top: { text: 'CO₂H', unit: 'reactiveSite' },
              bottom: { text: 'CO₂H', unit: 'proton' },
            },
            { kind: 'arrow', top: 'Δ (−1 CO₂)', topUnit: 'reagent' },
            {
              kind: 'linear',
              segments: [{ text: 'MeEtCH—CO₂H', unit: 'incoming', chiralStar: true }],
              subLabel: 'd,l pair',
            },
          ],
          shortNote: 'First loss removes the activator; the remaining monocarboxylic acid cannot decarboxylate.',
        },
      ],
      shortCaption: 'Geminal acids next to a ketone lose 2 CO₂; isolated malonic centers stop strictly after 1 CO₂.',
    },
    {
      kind: 'compare',
      id: 'c2-l11-b3',
      title: 'Bredt’s Rule Blocks Bridgehead Decarboxylation',
      kicker: 'Geometry Gates Enol Formation',
      substrate: {
        label: 'Norbornanone-1,3,3-triacid (Q5 Scaffold)',
        items: [
          {
            kind: 'skeletal',
            width: 156,
            height: 92,
            bonds: [
              { x1: -28, y1: -10, x2: 0, y2: -28, unit: 'backbone' }, // C1-C7
              { x1: 28, y1: -10, x2: 0, y2: -28, unit: 'backbone' }, // C4-C7
              { x1: -28, y1: -10, x2: -22, y2: 20, unit: 'backbone' }, // C1-C2
              { x1: -22, y1: 20, x2: 18, y2: 20, unit: 'backbone' }, // C2-C3
              { x1: 18, y1: 20, x2: 28, y2: -10, unit: 'backbone' }, // C3-C4
              { x1: -28, y1: -10, x2: -54, y2: -22, unit: 'reactiveSite' }, // C1-CO2H
              { x1: -22, y1: 20, x2: -40, y2: 34, kind: 'double', unit: 'reagent' }, // C2=O
              { x1: 18, y1: 20, x2: 46, y2: 10, unit: 'proton' }, // C3-CO2H 1
              { x1: 18, y1: 20, x2: 38, y2: 36, unit: 'proton' }, // C3-CO2H 2
            ],
            atoms: [
              { x: -56, y: -23, text: 'CO₂H (C1)', unit: 'reactiveSite', align: 'right', fontSize: 12.5 },
              { x: -43, y: 36, text: 'O', unit: 'reagent', align: 'right', fontSize: 13 },
              { x: 48, y: 9, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 12.5 },
              { x: 40, y: 37, text: 'CO₂H (C3)', unit: 'proton', align: 'left', fontSize: 12.5 },
            ],
          },
        ],
      },
      branches: [
        {
          id: 'c2-l11-b3-a',
          title: 'C3 Non-Bridgehead (2 × CO₂H)',
          verdict: 'favored',
          verdictLabel: '−2 CO₂ Allowed',
          items: [
            {
              kind: 'skeletal',
              width: 116,
              height: 66,
              bonds: [
                { x1: -24, y1: -8, x2: 0, y2: -24, unit: 'backbone' },
                { x1: 24, y1: -8, x2: 0, y2: -24, unit: 'backbone' },
                { x1: -24, y1: -8, x2: -18, y2: 16, unit: 'backbone' },
                { x1: -18, y1: 16, x2: 18, y2: 16, kind: 'double', unit: 'incoming' },
                { x1: 18, y1: 16, x2: 24, y2: -8, unit: 'backbone' },
                { x1: -18, y1: 16, x2: -34, y2: 24, unit: 'proton' },
              ],
              atoms: [
                { x: -37, y: 25, text: 'HO', unit: 'proton', align: 'right', fontSize: 12 },
              ],
              subLabel: 'C2=C3 OK',
              subLabelUnit: 'incoming',
            },
          ],
          shortNote: 'C2=C3 sits away from bridgeheads, so both C3 —COOH groups decarboxylate smoothly.',
        },
        {
          id: 'c2-l11-b3-b',
          title: 'C1 Bridgehead —COOH',
          verdict: 'blocked',
          verdictLabel: '0 CO₂ (Locked)',
          items: [
            {
              kind: 'skeletal',
              width: 112,
              height: 80,
              bonds: [
                { x1: -26, y1: -8, x2: 0, y2: -24, unit: 'backbone' },
                { x1: 26, y1: -8, x2: 0, y2: -24, unit: 'backbone' },
                { x1: -26, y1: -8, x2: -20, y2: 18, kind: 'double', unit: 'reactiveSite' },
                { x1: -20, y1: 18, x2: 18, y2: 18, unit: 'backbone' },
                { x1: 18, y1: 18, x2: 26, y2: -8, unit: 'backbone' },
              ],
              atoms: [{ x: -32, y: 8, text: '✕ Bredt', unit: 'reactiveSite', align: 'right', fontSize: 12 }],
            },
          ],
          shortNote: 'Bredt’s rule forbids a C1=C2 bridgehead double bond, locking C1—COOH intact.',
        },
      ],
      shortCaption: 'Before counting β-keto CO₂ loss on a bicyclic ring, exclude every —COOH at a Bredt-locked bridgehead.',
      trapNote: 'Norbornanone-1,3,3-tricarboxylic acid loses ONLY 2 CO₂ (both at C3), never 3!',
    },
  ],
};

const C2_LESSON_1_2: LessonBeatsVisualSpec = {
  id: 'c2-1-2',
  beats: [
    {
      kind: 'transformation',
      id: 'c2-l12-b1',
      title: 'Double-Bond Migration in β,γ-Unsaturated Acids',
      kicker: 'β,γ → α,β Shift',
      items: [
        {
          kind: 'skeletal',
          width: 136,
          height: 84,
          bonds: [
            { x1: -44, y1: -12, x2: -22, y2: -26, kind: 'double', unit: 'reactiveSite', anchor: 'alkenePi' }, // Cγ=Cβ
            { x1: -22, y1: -26, x2: -18, y2: 8, unit: 'backbone' }, // Cβ-Cα
            { x1: -18, y1: 8, x2: -34, y2: 24, unit: 'backbone' }, // Cα-Me
            { x1: -18, y1: 8, x2: 14, y2: 18, unit: 'backbone', anchor: 'alphaC' }, // Cα-CO2H
            { x1: 14, y1: 18, x2: 32, y2: 4, kind: 'double', unit: 'reactiveSite' }, // C=O
            { x1: 14, y1: 18, x2: 14, y2: -10, unit: 'proton' }, // C-OH
            { x1: -44, y1: -12, x2: -4, y2: -14, kind: 'dashed', unit: 'proton' },
          ],
          atoms: [
            { x: -46, y: -12, text: 'CH₂', unit: 'reactiveSite', align: 'right', fontSize: 12.5, anchor: 'gammaC' },
            { x: -37, y: 27, text: 'Me', unit: 'backbone', align: 'right', fontSize: 12 },
            { x: 14, y: -14, text: 'OH', unit: 'proton', halo: true, fontSize: 13, anchor: 'ohH' },
          ],
          subLabel: '6-MCTS TS',
        },
        { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−CO₂↑', bottomUnit: 'reactiveSite' },
        {
          kind: 'skeletal',
          width: 118,
          height: 62,
          bonds: [
            { x1: -40, y1: 10, x2: -18, y2: -4, unit: 'backbone' },
            { x1: -18, y1: -4, x2: 14, y2: -4, kind: 'double', unit: 'incoming' },
            { x1: 14, y1: -4, x2: 36, y2: -18, unit: 'backbone' },
          ],
          atoms: [
            { x: -43, y: 12, text: 'CH₃', unit: 'backbone', align: 'right', fontSize: 12.5 },
            { x: 39, y: -19, text: 'CH₃', unit: 'backbone', align: 'left', fontSize: 12.5 },
          ],
          subLabel: 'trans-But-2-ene (shifted C=C)',
        },
      ],
      curvedArrows: [
        { from: { item: 0, anchor: 'alkenePi' }, to: { item: 0, anchor: 'ohH' }, bend: 'up' },
        { from: { item: 0, anchor: 'alphaC' }, to: { item: 0, anchor: 'gammaC', dx: 24, dy: 8 }, bend: 'down' },
      ],
      shortCaption: 'The C=C bond shifts one position toward the departing —COOH, opening the door to E/Z products and cascade losses.',
      trapNote: 'Never leave the alkene unshifted after decarboxylating a β,γ-unsaturated acid!',
    },
    {
      kind: 'compare',
      id: 'c2-l12-b2',
      title: 'Nitro vs Nitroso Tautomeric Preference',
      kicker: 'Check the Equilibrium!',
      branches: [
        {
          id: 'c2-l12-b2-a',
          title: 'O₂N—CH₂—COOH + Δ',
          verdict: 'favored',
          verdictLabel: 'Nitro Dominates (>)',
          items: [
            { kind: 'linear', segments: [{ text: 'CH₃—NO₂', unit: 'reagent' }], subLabel: 'Major' },
            { kind: 'arrow', style: 'equilibrium', top: '>>', topUnit: 'reagent' },
            { kind: 'linear', segments: [{ text: 'CH₂=N(OH)O', unit: 'reactiveSite' }], subLabel: 'aci-nitro' },
          ],
          shortNote: 'Resonance-stabilized N=O / N→O bonds keep nitromethane dominant.',
        },
        {
          id: 'c2-l12-b2-b',
          title: 'ON—CH₂—COOH + Δ',
          verdict: 'favored',
          verdictLabel: 'Oxime Dominates (<)',
          items: [
            { kind: 'linear', segments: [{ text: 'CH₃—N=O', unit: 'reactiveSite' }], subLabel: 'Nitroso' },
            { kind: 'arrow', style: 'equilibrium', top: '<<', topUnit: 'proton' },
            { kind: 'linear', segments: [{ text: 'CH₂=N—OH', unit: 'incoming' }], subLabel: 'Oxime major' },
          ],
          shortNote: 'C=N + O—H tautomerization rapidly converts nitrosomethane into formaldoxime.',
        },
      ],
      shortCaption: 'Both α-EWG acids lose CO₂ easily, but nitro favors CH₃NO₂ while nitroso tautomerizes to oxime CH₂=NOH.',
    },
    {
      kind: 'ladder',
      id: 'c2-l12-b3',
      title: 'Aromatic & Heteroaromatic Decarboxylation Triggers',
      kicker: 'Non-Ketone Pathways',
      mode: 'ranked',
      rungs: [
        {
          id: 'c2-l12-r1',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
            substituents: [{ vertex: 1, label: 'CO₂H', unit: 'proton' }],
          },
          label: 'Picolinic Acid (Hammick Zwitterion)',
          metric: 'N-ylide → Pyridine',
          strength: 95,
          highlight: true,
        },
        {
          id: 'c2-l12-r2',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CO₂H', unit: 'proton' },
            ],
          },
          label: 'Salicylic Acid (o-OH Keto Tautomer)',
          metric: '→ Phenol + CO₂',
          strength: 80,
        },
        {
          id: 'c2-l12-r3',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'NH₂', unit: 'reagent' },
              { vertex: 1, label: 'CO₂H', unit: 'proton' },
              { vertex: 2, label: 'NH₂', unit: 'reagent' },
              { vertex: 4, label: 'NH₂', unit: 'reagent' },
            ],
          },
          label: '2,4,6-Triaminotrimesic (Tri-Imine)',
          metric: '−3 CO₂ → 1,3,5-(NH₂)₃C₆H₃',
          strength: 76,
        },
        {
          id: 'c2-l12-r4',
          molecule: {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 1, label: 'CH₂CO₂H', unit: 'proton' }],
          },
          label: 'Phenylacetic Acid (Benzylic δ⁻)',
          metric: '→ Toluene + CO₂',
          strength: 64,
        },
      ],
      shortCaption: 'Aromatic rings lose CO₂ whenever tautomerization or ring nitrogen stabilizes negative charge at the departing carbon.',
    },
  ],
};

const C2_LESSON_1_3: LessonBeatsVisualSpec = {
  id: 'c2-1-3',
  beats: [
    {
      kind: 'mechanism',
      id: 'c2-l13-b1',
      title: 'H₃O⁺ / Δ Unmasks Hidden β-Keto Acids',
      kicker: 'Hydrolyze First, Count Second',
      rows: [
        {
          id: 'c2-l13-b1-r1',
          stepNumber: 1,
          title: 'Hydrolyze Ester, Imine & Nitrile to 3-Oxoglutaric Acid',
          items: [
            {
              kind: 'skeletal',
              width: 146,
              height: 68,
              bonds: [
                { x1: -44, y1: 12, x2: -22, y2: -4, unit: 'backbone' },
                { x1: -22, y1: -4, x2: 0, y2: 12, unit: 'backbone' },
                { x1: 0, y1: 12, x2: 0, y2: -14, kind: 'double', unit: 'reactiveSite' },
                { x1: 0, y1: 12, x2: 22, y2: -4, unit: 'backbone' },
                { x1: 22, y1: -4, x2: 44, y2: 12, unit: 'reagent' },
              ],
              atoms: [
                { x: -46, y: 14, text: 'EtO₂C', unit: 'proton', align: 'right', fontSize: 12 },
                { x: 0, y: -18, text: 'NH', unit: 'reagent', fontSize: 13 },
                { x: 46, y: 14, text: 'CN', unit: 'reagent', align: 'left', fontSize: 12.5 },
              ],
              subLabel: 'Masked diacid',
            },
            { kind: 'arrow', top: 'H₃O⁺ / Δ', topUnit: 'reagent', bottom: '−EtOH, −2 NH₃', bottomUnit: 'proton' },
            {
              kind: 'skeletal',
              width: 142,
              height: 68,
              bonds: [
                { x1: -42, y1: 12, x2: -20, y2: -4, unit: 'backbone' },
                { x1: -20, y1: -4, x2: 0, y2: 12, unit: 'backbone' },
                { x1: 0, y1: 12, x2: 0, y2: -14, kind: 'double', unit: 'reactiveSite' },
                { x1: 0, y1: 12, x2: 20, y2: -4, unit: 'backbone' },
                { x1: 20, y1: -4, x2: 42, y2: 12, unit: 'backbone' },
              ],
              atoms: [
                { x: -44, y: 14, text: 'HO₂C', unit: 'proton', align: 'right', fontSize: 12 },
                { x: 0, y: -18, text: 'O', unit: 'reactiveSite', fontSize: 13.5 },
                { x: 44, y: 14, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 12 },
              ],
              subLabel: '3-Oxoglutaric (5C)',
            },
          ],
          shortCaption: 'Hot aqueous acid converts —COOEt, C=NH, and —CN into carboxylic acid and ketone groups first.',
        },
        {
          id: 'c2-l13-b1-r2',
          stepNumber: 2,
          title: 'Two β-Keto CO₂ Losses → Acetone + 2 CO₂',
          items: [
            {
              kind: 'linear',
              segments: [
                { text: 'HO₂C', unit: 'proton' },
                { text: '—CH₂—C(=O)—CH₂—', unit: 'reactiveSite' },
                { text: 'CO₂H', unit: 'proton' },
              ],
              subLabel: '5 carbons',
            },
            { kind: 'arrow', top: 'Δ (−2 CO₂)', topUnit: 'reagent' },
            {
              kind: 'carbonyl',
              left: { text: 'CH₃', unit: 'incoming' },
              right: { text: 'CH₃', unit: 'incoming' },
              subLabel: 'Acetone + 2 CO₂↑',
            },
          ],
          shortCaption: 'Both newly unmasked carboxyls sit β to the ketone, shedding 2 CO₂ cleanly to deliver acetone.',
        },
      ],
      globalNote:
        'Hot aqueous acid unmasks esters, imines, and nitriles into β-keto acids first; track every NH₃ released by —CN / C=NH.',
    },
    {
      kind: 'transformation',
      id: 'c2-l13-b2',
      title: 'O₃ / H₂O₂ + Δ Cleavage to Ketones & CO₂',
      kicker: 'Always Check Carbon Balance',
      items: [
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [1, 4],
          subLabel: '1,4-Diene slice',
        },
        { kind: 'arrow', top: 'O₃ / H₂O₂', topUnit: 'reagent', bottom: 'Δ (−2 CO₂)', bottomUnit: 'reactiveSite' },
        {
          kind: 'carbonyl',
          left: { text: 'CH₃', unit: 'incoming' },
          right: { text: 'CH₃', unit: 'incoming' },
          subLabel: 'Acetone + 2 CO₂↑ (balance)',
        },
      ],
      shortCaption: 'Oxidative ozonolysis cleaves alkenes into ketone/acid fragments whose β-keto or terminal =CH₂ pieces decarboxylate on Δ.',
    },
    {
      kind: 'compare',
      id: 'c2-l13-b3',
      title: 'Special Ring-Cleavage Decarboxylations',
      kicker: 'Epoxide & Quinoline',
      branches: [
        {
          id: 'c2-l13-b3-a',
          title: 'Glycidic Acid (Oxirane-2-COOH)',
          verdict: 'favored',
          verdictLabel: 'Acetaldehyde + CO₂',
          items: [
            {
              kind: 'ring',
              size: 3,
              heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
              cleaveEdges: [0],
              substituents: [{ vertex: 1, label: 'CO₂H', unit: 'proton' }],
            },
            { kind: 'arrow', top: 'Δ', topUnit: 'reagent' },
            {
              kind: 'carbonyl',
              left: { text: 'CH₃', unit: 'incoming' },
              right: { text: 'H', unit: 'proton' },
              subLabel: '+ CO₂↑',
            },
          ],
          shortNote: 'Epoxide opens synchronously with CO₂ loss → vinyl alcohol → acetaldehyde.',
        },
        {
          id: 'c2-l13-b3-b',
          title: 'Quinoline + KMnO₄ / Δ',
          verdict: 'favored',
          verdictLabel: 'Nicotinic Acid + CO₂',
          items: [
            {
              kind: 'skeletal',
              width: 96,
              height: 58,
              bonds: [
                { x1: -19, y1: -22, x2: 0, y2: -11, unit: 'reactiveSite' },
                { x1: 0, y1: -11, x2: 0, y2: 11, unit: 'backbone' },
                { x1: 0, y1: 11, x2: -19, y2: 22, unit: 'reactiveSite' },
                { x1: -19, y1: 22, x2: -38, y2: 11, unit: 'reactiveSite' },
                { x1: -38, y1: 11, x2: -38, y2: -11, unit: 'reactiveSite' },
                { x1: -38, y1: -11, x2: -19, y2: -22, unit: 'reactiveSite' },
                { x1: 0, y1: -11, x2: 19, y2: -22, unit: 'reagent' },
                { x1: 19, y1: -22, x2: 38, y2: -11, unit: 'reagent' },
                { x1: 38, y1: -11, x2: 38, y2: 11, unit: 'reagent' },
                { x1: 38, y1: 11, x2: 19, y2: 22, unit: 'reagent' },
                { x1: 19, y1: 22, x2: 0, y2: 11, unit: 'reagent' },
              ],
              rings: [
                { cx: -19, cy: 0, r: 12, unit: 'reactiveSite' },
                { cx: 19, cy: 0, r: 12, unit: 'reagent' },
              ],
              atoms: [{ x: 19, y: 22, text: 'N', unit: 'reagent', halo: true, fontSize: 13.5 }],
              subLabel: 'Benzene cleaves',
            },
            { kind: 'arrow', top: 'KMnO₄ / Δ', topUnit: 'reagent' },
            {
              kind: 'ring',
              size: 6,
              aromatic: true,
              heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
              substituents: [{ vertex: 2, label: 'CO₂H', unit: 'incoming' }],
              subLabel: 'Nicotinic (+ CO₂)',
            },
          ],
          shortNote: 'Pyridine survives oxidation; only the C2 α-carboxyl leaves via Hammick loss.',
        },
      ],
      shortCaption: 'Glycidic acid opens to an aldehyde + CO₂, while quinoline oxidizes to quinolinic acid then selectively loses C2 CO₂.',
    },
  ],
};

/* ============================================================================
   GUIDED WORKED EXAMPLES (3 × LOCKED/UNLOCKED = 6 VISUALS)
   ============================================================================ */

const C2_WORKED_EXAMPLES: Record<string, WorkedExampleVisualStageSpec> = {
  'we-c2-1-1': {
    id: 'we-c2-1-1',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-1-1-lock',
      title: '2,2,4,4-Tetracarboxycyclohexanone on Heating',
      kicker: 'Classify Each Gem-Diacid Site',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
            { vertex: 1, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
            { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
            { vertex: 3, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
            { vertex: 3, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
          ],
          subLabel: 'C2 vs C4 sites',
        },
        { kind: 'arrow', top: 'Δ', topUnit: 'reagent' },
        { kind: 'masked', label: '?', subLabel: 'How many CO₂ evolve?' },
      ],
      shortCaption: 'Check whether C4 sits β to the C1 ketone before counting how many CO₂ leave from the C4 geminal pair.',
    },
    unlockedVisual: {
      kind: 'compare',
      id: 'we-c2-1-1-open',
      title: 'Site-by-Site Decarboxylation Tally: 2 + 1 = 3 CO₂',
      branches: [
        {
          id: 'we-c2-1-1-c2',
          title: 'C2 Gem-Diacid (β to Ketone)',
          verdict: 'favored',
          verdictLabel: '−2 CO₂',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'CO₂H', angleOffsetDeg: -24, unit: 'incoming' },
                { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'incoming' },
              ],
              subLabel: 'Both α to C=O leave',
            },
          ],
          shortNote: 'Ketone remains intact to activate both departing C2 acids.',
        },
        {
          id: 'we-c2-1-1-c4',
          title: 'C4 Gem-Diacid (Isolated Malonic)',
          verdict: 'alt',
          verdictLabel: '−1 CO₂ (1 stays)',
          items: [
            {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 3, label: 'CO₂H', unit: 'incoming' },
              ],
              subLabel: 'Final: 4-Oxo-1-acid',
            },
          ],
          shortNote: 'After 1 CO₂ leaves C4, the last —COOH stays → 3 CO₂ total.',
        },
      ],
      shortCaption: 'C2 loses 2 CO₂ (β-keto) and C4 loses 1 CO₂ (malonic), yielding 4-oxocyclohexanecarboxylic acid + 3 CO₂.',
    },
  },
  'we-c2-1-2': {
    id: 'we-c2-1-2',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-1-2-lock',
      title: 'Sequential β,γ Shift on Cyclohex-2-ene-1,4-diacid',
      kicker: 'Track the Alkene After −CO₂',
      items: [
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [1],
          substituents: [
            { vertex: 0, label: 'CO₂H (P)', unit: 'proton' },
            { vertex: 3, label: 'CO₂H (Q)', unit: 'proton' },
            { vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'incoming' },
          ],
          subLabel: '¹⁴C on ring',
        },
        { kind: 'arrow', top: 'Δ', topUnit: 'reagent' },
        { kind: 'masked', label: '?', subLabel: 'Where does C=C shift?' },
      ],
      shortCaption: 'Apply the β,γ → α,β rule to P (C1) first, then inspect where the shifted C=C leaves Q (C4).',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-1-2-open',
      title: 'Two Consecutive β,γ Losses → ¹⁴C-Cyclohexene + 2 CO₂',
      items: [
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [1],
          substituents: [
            { vertex: 0, label: 'CO₂H (P)', unit: 'proton' },
            { vertex: 3, label: 'CO₂H (Q)', unit: 'incoming' },
          ],
          subLabel: 'Both β,γ',
        },
        { kind: 'arrow', top: 'Δ (−P)', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [0],
          substituents: [
            { vertex: 3, label: 'CO₂H (Q)', unit: 'incoming' },
            { vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'incoming' },
          ],
          subLabel: 'Q now β,γ',
        },
        { kind: 'arrow', top: 'Δ (−Q)', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [1],
          substituents: [{ vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'incoming' }],
          subLabel: 'Cyclohexene + 2 CO₂',
        },
      ],
      shortCaption: 'P migrates the alkene into reach of Q, expelling 2 CO₂ while ¹⁴C stays inside the cyclohexene ring.',
    },
  },
  'we-c2-1-3': {
    id: 'we-c2-1-3',
    lockedVisual: {
      kind: 'transformation',
      id: 'we-c2-1-3-lock',
      title: 'Acid Hydrolysis + Heat on Cyano-β-Keto Ester',
      kicker: 'Unmask C1 First',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
            { vertex: 1, label: 'CN', angleOffsetDeg: -24, unit: 'reagent' },
            { vertex: 1, label: 'CO₂Me', angleOffsetDeg: 24, unit: 'proton' },
          ],
          subLabel: '2-Oxo-1-(CN)(CO₂Me)',
        },
        { kind: 'arrow', top: 'H₃O⁺ / Δ', topUnit: 'reagent' },
        { kind: 'masked', label: '?', subLabel: 'Hydrolyze both groups first' },
      ],
      shortCaption: 'Convert both —CN and —CO₂Me under hot aqueous acid before deciding how many CO₂ leave.',
    },
    unlockedVisual: {
      kind: 'transformation',
      id: 'we-c2-1-3-open',
      title: '2-Oxocyclohexane-1,1-diacid → Cyclohexanone + 2 CO₂',
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
            { vertex: 1, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
            { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
          ],
          subLabel: '+ MeOH + NH₃',
        },
        { kind: 'arrow', top: 'Δ (−2 CO₂)', topUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }],
          subLabel: 'Cyclohexanone + 2 CO₂↑',
        },
      ],
      shortCaption: 'Because C1 sits α to the C2 ketone, both unmasked —COOH groups depart cleanly as 2 CO₂.',
    },
  },
};

const C2_U1_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  'c2-u1-q1-sol': {
    kind: 'mechanism',
    id: 'c2-q1-v',
    title: '6-MCTS Decarboxylation of 2-Oxocyclohexanecarboxylic Acid',
    rows: [
      {
        id: 'c2-q1-r1',
        stepNumber: 1,
        title: 'Concerted 6-MCTS H-Transfer → Cyclohexenol + CO₂',
        items: [
          {
            kind: 'skeletal',
            width: 142,
            height: 82,
            bonds: [
              { x1: -22, y1: -24, x2: 2, y2: -11, unit: 'backbone' },
              { x1: 2, y1: -11, x2: 2, y2: 14, unit: 'backbone', anchor: 'c2' },
              { x1: 2, y1: 14, x2: -22, y2: 27, unit: 'backbone' },
              { x1: -22, y1: 27, x2: -45, y2: 14, unit: 'backbone' },
              { x1: -45, y1: 14, x2: -45, y2: -11, unit: 'backbone' },
              { x1: -45, y1: -11, x2: -22, y2: -24, unit: 'backbone' },
              { x1: 2, y1: -11, x2: 24, y2: -24, kind: 'double', unit: 'reactiveSite', anchor: 'coBond' },
              { x1: 2, y1: 14, x2: 28, y2: 24, unit: 'backbone', anchor: 'cCo2' },
              { x1: 28, y1: 24, x2: 46, y2: 14, kind: 'double', unit: 'reactiveSite' },
              { x1: 28, y1: 24, x2: 34, y2: -2, unit: 'proton' },
            ],
            atoms: [
              { x: 26, y: -26, text: 'O', unit: 'reactiveSite', lonePair: 'top', anchor: 'ketoO', fontSize: 13 },
              { x: 49, y: 15, text: 'O', unit: 'reactiveSite', align: 'left', fontSize: 12.5 },
              { x: 34, y: -6, text: 'OH', unit: 'proton', halo: true, anchor: 'acidH', fontSize: 12.5 },
            ],
            subLabel: 'β-Keto acid',
          },
          { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−1 CO₂↑', bottomUnit: 'reactiveSite', width: 92 },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'OH', unit: 'proton' }],
            subLabel: 'Enol (+ CO₂↑)',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ketoO' }, to: { item: 0, anchor: 'acidH' }, bend: 'up' },
          { from: { item: 0, anchor: 'cCo2' }, to: { item: 0, anchor: 'c2', dx: 6, dy: -12 }, bend: 'down' },
        ],
        shortCaption: 'Ketone O grabs the acidic proton synchronously while CO₂ exits cleanly.',
      },
      {
        id: 'c2-q1-r2',
        stepNumber: 2,
        title: 'Rapid Tautomerization → Cyclohexanone',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [{ vertex: 0, label: 'OH', unit: 'proton', anchor: 'enolO' }],
            subLabel: 'Cyclohexenol',
          },
          { kind: 'arrow', style: 'equilibrium', top: 'tautomerize', topUnit: 'incoming', width: 98 },
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }],
            subLabel: 'Cyclohexanone',
          },
        ],
        shortCaption: 'Enol tautomerizes quantitatively to cyclohexanone + 1 CO₂.',
      },
    ],
  },
  'c2-u1-q2-sol': {
    kind: 'transformation',
    id: 'c2-q2-v',
    title: 'All Four β-Keto Carboxyls at C2 & C6 Depart Sequentially',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 1, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
          { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
          { vertex: 5, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
          { vertex: 5, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
        ],
        subLabel: '4 β-keto sites',
      },
      { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−4 CO₂↑', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }],
        subLabel: 'Cyclohexanone',
      },
    ],
    shortCaption: 'Both C2 and C6 sit α to C=O, so all four —COOH groups leave cleanly to give cyclohexanone + 4 CO₂.',
  },
  'c2-u1-q3-sol': {
    kind: 'mechanism',
    id: 'c2-q3-v',
    title: 'Hydrolysis → 2× Malonic CO₂ Loss → Succinic Anhydride',
    rows: [
      {
        id: 'c2-q3-r1',
        stepNumber: 1,
        title: 'Hydrolysis Gives Tetraacid (−2 CO₂ on Heating)',
        items: [
          {
            kind: 'skeletal',
            width: 112,
            height: 68,
            bonds: [
              { x1: 0, y1: -14, x2: 0, y2: 14, unit: 'backbone' },
              { x1: 0, y1: -14, x2: -20, y2: -22, unit: 'reactiveSite' },
              { x1: -20, y1: -22, x2: -32, y2: 0, unit: 'reactiveSite' },
              { x1: -32, y1: 0, x2: -20, y2: 22, unit: 'reactiveSite' },
              { x1: -20, y1: 22, x2: 0, y2: 14, unit: 'reactiveSite' },
              { x1: 0, y1: -14, x2: 20, y2: -22, unit: 'reactiveSite' },
              { x1: 20, y1: -22, x2: 32, y2: 0, unit: 'reactiveSite' },
              { x1: 32, y1: 0, x2: 20, y2: 22, unit: 'reactiveSite' },
              { x1: 20, y1: 22, x2: 0, y2: 14, unit: 'reactiveSite' },
            ],
            atoms: [
              { x: -32, y: 0, text: 'O', unit: 'reactiveSite', halo: true, fontSize: 13 },
              { x: 32, y: 0, text: 'O', unit: 'reactiveSite', halo: true, fontSize: 13 },
            ],
            subLabel: 'Bis-anhydride',
          },
          { kind: 'arrow', top: 'H₃O⁺ / Δ', topUnit: 'reagent', bottom: '−2 CO₂', bottomUnit: 'proton', width: 98 },
          {
            kind: 'skeletal',
            width: 122,
            height: 58,
            bonds: [
              { x1: -20, y1: -12, x2: -20, y2: 12, unit: 'backbone' },
              { x1: -20, y1: 12, x2: 20, y2: 12, unit: 'backbone' },
              { x1: 20, y1: 12, x2: 20, y2: -12, unit: 'backbone' },
            ],
            atoms: [
              { x: -20, y: -16, text: 'CO₂H', unit: 'proton', fontSize: 12 },
              { x: 20, y: -16, text: 'CO₂H', unit: 'proton', fontSize: 12 },
            ],
            subLabel: 'Succinic acid',
          },
        ],
        shortCaption: 'Each hydrolysed malonic end loses strictly 1 CO₂ to form succinic acid.',
      },
      {
        id: 'c2-q3-r2',
        stepNumber: 2,
        title: 'Intramolecular S–G Dehydration (−H₂O)',
        items: [
          {
            kind: 'skeletal',
            width: 118,
            height: 54,
            bonds: [
              { x1: -18, y1: -10, x2: -18, y2: 12, unit: 'backbone' },
              { x1: -18, y1: 12, x2: 18, y2: 12, unit: 'backbone' },
              { x1: 18, y1: 12, x2: 18, y2: -10, unit: 'backbone' },
            ],
            atoms: [
              { x: -18, y: -14, text: 'CO₂H', unit: 'proton', fontSize: 12 },
              { x: 18, y: -14, text: 'CO₂H', unit: 'proton', fontSize: 12 },
            ],
            subLabel: '1,4-Diacid',
          },
          { kind: 'arrow', top: 'Δ (−H₂O)', topUnit: 'reagent', width: 92 },
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'O', unit: 'incoming' } },
            substituents: [
              { vertex: 1, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 4, label: 'O', bond: 'double', unit: 'reactiveSite' },
            ],
            subLabel: 'Succinic anhydride',
          },
        ],
        shortCaption: 'Continued heating closes succinic acid cleanly to the 5-ring anhydride.',
      },
    ],
  },
  'c2-u1-q4-sol': {
    kind: 'transformation',
    id: 'c2-q4-v',
    title: 'Aza-β,γ Decarboxylation Shifts C=N onto N=CH₂',
    items: [
      {
        kind: 'skeletal',
        width: 138,
        height: 68,
        bonds: [
          { x1: -50, y1: -14, x2: -34, y2: -14, unit: 'backbone' },
          { x1: -50, y1: -14, x2: -56, y2: 2, unit: 'backbone' },
          { x1: -56, y1: 2, x2: -42, y2: 14, unit: 'backbone' },
          { x1: -42, y1: 14, x2: -28, y2: 2, unit: 'backbone' },
          { x1: -34, y1: -14, x2: -28, y2: 2, unit: 'backbone' },
          { x1: -28, y1: 2, x2: -6, y2: 2, kind: 'double', unit: 'reactiveSite', anchor: 'imPi' },
          { x1: -6, y1: 2, x2: 14, y2: -10, unit: 'reagent' },
          { x1: 14, y1: -10, x2: 34, y2: 4, unit: 'proton', anchor: 'cCo2' },
        ],
        atoms: [
          { x: -6, y: 2, text: 'N', unit: 'reagent', halo: true, fontSize: 13 },
          { x: 38, y: 6, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 12 },
        ],
        anchors: { cRing: { x: -28, y: 2 } },
        subLabel: 'Imine β,γ-acid',
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 88 },
      {
        kind: 'skeletal',
        width: 124,
        height: 64,
        bonds: [
          { x1: -44, y1: -14, x2: -28, y2: -14, unit: 'backbone' },
          { x1: -44, y1: -14, x2: -50, y2: 2, unit: 'backbone' },
          { x1: -50, y1: 2, x2: -36, y2: 14, unit: 'backbone' },
          { x1: -36, y1: 14, x2: -22, y2: 2, unit: 'backbone' },
          { x1: -28, y1: -14, x2: -22, y2: 2, unit: 'backbone' },
          { x1: -22, y1: 2, x2: 2, y2: 2, unit: 'backbone' },
          { x1: 2, y1: 2, x2: 26, y2: 2, kind: 'double', unit: 'incoming' },
        ],
        atoms: [
          { x: 2, y: 2, text: 'N', unit: 'reagent', halo: true, fontSize: 13 },
          { x: 30, y: 4, text: 'CH₂', unit: 'incoming', align: 'left', fontSize: 12.5 },
        ],
        subLabel: 'Cyclopentyl—N=CH₂',
      },
    ],
    curvedArrows: [
      { from: { item: 0, anchor: 'cCo2' }, to: { item: 0, anchor: 'imPi', dx: 12, dy: -6 }, bend: 'up' },
      { from: { item: 0, anchor: 'imPi' }, to: { item: 0, anchor: 'cRing' }, bend: 'down' },
    ],
    shortCaption: 'Just like β,γ alkenoic acids, C—CO₂ electrons push into C—N, shifting the double bond onto N=CH₂.',
  },
  'c2-u1-q5-sol': {
    kind: 'compare',
    id: 'c2-q5-v',
    title: 'Norbornanone Cage: C3 Decarboxylates vs Bridgehead C1 Locked',
    branches: [
      {
        id: 'c2-q5-c3',
        title: 'C3 gem-(CO₂H)₂ (β-Keto)',
        verdict: 'favored',
        verdictLabel: '−2 CO₂',
        items: [
          {
            kind: 'skeletal',
            width: 116,
            height: 66,
            bonds: [
              { x1: -24, y1: -8, x2: 0, y2: -24, unit: 'backbone' },
              { x1: 24, y1: -8, x2: 0, y2: -24, unit: 'backbone' },
              { x1: -24, y1: -8, x2: -16, y2: 16, unit: 'backbone' },
              { x1: -16, y1: 16, x2: 16, y2: 16, kind: 'double', unit: 'incoming' },
              { x1: 16, y1: 16, x2: 24, y2: -8, unit: 'backbone' },
              { x1: -16, y1: 16, x2: -32, y2: 24, unit: 'proton' },
            ],
            atoms: [
              { x: -35, y: 25, text: 'HO', unit: 'proton', align: 'right', fontSize: 12 },
            ],
            subLabel: 'C2=C3 OK',
            subLabelUnit: 'incoming',
          },
        ],
        shortNote: 'Planar C2=C3 enol avoids bridgeheads, so both C3 —CO₂H groups leave.',
      },
      {
        id: 'c2-q5-c1',
        title: 'C1 Bridgehead —CO₂H',
        verdict: 'blocked',
        verdictLabel: '0 CO₂ (Bredt)',
        items: [
          {
            kind: 'skeletal',
            width: 112,
            height: 76,
            bonds: [
              { x1: -24, y1: -6, x2: 0, y2: -24, unit: 'backbone' },
              { x1: 24, y1: -6, x2: 0, y2: -24, unit: 'backbone' },
              { x1: -24, y1: -6, x2: -16, y2: 18, kind: 'double', unit: 'reactiveSite' },
              { x1: -16, y1: 18, x2: 16, y2: 18, unit: 'backbone' },
              { x1: 16, y1: 18, x2: 24, y2: -6, unit: 'backbone' },
            ],
            atoms: [{ x: -30, y: 8, text: '✕ Bredt', unit: 'reactiveSite', align: 'right', fontSize: 12 }],
          },
        ],
        shortNote: 'Bridgehead C1=C2 double bond is forbidden; C1—CO₂H stays intact.',
      },
    ],
    shortCaption: 'Total CO₂ evolved = 2 mol (both from C3); C1 bridgehead carboxyl never decarboxylates.',
  },
  'c2-u1-q6-sol': {
    kind: 'transformation',
    id: 'c2-q6-v',
    title: 'Planar Achiral Enol Protonates Equally on Both Faces → d,l Pair',
    items: [
      {
        kind: 'tetrahedral',
        top: { text: 'Me', unit: 'backbone' },
        bottom: { text: 'Et', unit: 'backbone' },
        left: { text: 'HO₂C', unit: 'proton' },
        right: { text: 'CO₂H', unit: 'reactiveSite' },
        subLabel: 'Malonic acid',
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 92 },
      {
        kind: 'alkene',
        tl: { text: 'Me', unit: 'backbone' },
        bl: { text: 'Et', unit: 'backbone' },
        tr: { text: 'OH', unit: 'proton' },
        br: { text: 'OH', unit: 'proton' },
        subLabel: 'Flat achiral enol',
      },
      { kind: 'arrow', top: 'H⁺ either face', topUnit: 'incoming', width: 96 },
      {
        kind: 'linear',
        segments: [{ text: 'MeEtCH—CO₂H', unit: 'incoming', chiralStar: true }],
        subLabel: '50:50 d,l racemate',
      },
    ],
    shortCaption: 'Losing 1 CO₂ builds a flat achiral 1,1-enediol, giving equal R and S (racemic) 2-methylbutanoic acid.',
  },
  'c2-u1-q7-sol': {
    kind: 'transformation',
    id: 'c2-q7-v',
    title: 'Concerted β,γ → α,β Shift Yields trans-But-2-ene',
    items: [
      {
        kind: 'skeletal',
        width: 130,
        height: 80,
        bonds: [
          { x1: -42, y1: -12, x2: -20, y2: -24, kind: 'double', unit: 'reactiveSite', anchor: 'alkPi' },
          { x1: -20, y1: -24, x2: -16, y2: 8, unit: 'backbone' },
          { x1: -16, y1: 8, x2: -34, y2: 24, unit: 'backbone' },
          { x1: -16, y1: 8, x2: 14, y2: 16, unit: 'backbone', anchor: 'cCo2' },
          { x1: 14, y1: 16, x2: 32, y2: 2, kind: 'double', unit: 'reactiveSite' },
          { x1: 14, y1: 16, x2: 14, y2: -10, unit: 'proton' },
          { x1: -42, y1: -12, x2: -2, y2: -14, kind: 'dashed', unit: 'proton' },
        ],
        atoms: [
          { x: -45, y: -12, text: 'CH₂', unit: 'reactiveSite', align: 'right', fontSize: 12, anchor: 'gC' },
          { x: -37, y: 27, text: 'Me', unit: 'backbone', align: 'right', fontSize: 12 },
          { x: 14, y: -14, text: 'OH', unit: 'proton', halo: true, fontSize: 12.5, anchor: 'ohH' },
        ],
        subLabel: '6-MCTS cyclic TS',
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 88 },
      {
        kind: 'skeletal',
        width: 112,
        height: 58,
        bonds: [
          { x1: -38, y1: 10, x2: -16, y2: -4, unit: 'backbone' },
          { x1: -16, y1: -4, x2: 14, y2: -4, kind: 'double', unit: 'incoming' },
          { x1: 14, y1: -4, x2: 36, y2: -18, unit: 'backbone' },
        ],
        atoms: [
          { x: -41, y: 12, text: 'CH₃', unit: 'backbone', align: 'right', fontSize: 12 },
          { x: 39, y: -19, text: 'CH₃', unit: 'backbone', align: 'left', fontSize: 12 },
        ],
        subLabel: 'trans-But-2-ene (E)',
      },
    ],
    curvedArrows: [
      { from: { item: 0, anchor: 'alkPi' }, to: { item: 0, anchor: 'ohH' }, bend: 'up' },
      { from: { item: 0, anchor: 'cCo2' }, to: { item: 0, anchor: 'gC', dx: 24, dy: 8 }, bend: 'down' },
    ],
    shortCaption: 'Concerted proton transfer + CO₂ expulsion shifts C=C from terminal C3=C4 to internal trans C2=C3.',
  },
  'c2-u1-q8-sol': {
    kind: 'transformation',
    id: 'c2-q8-v',
    title: 'Nitroacetic Acid Forms Nitromethane (Nitro > aci-Nitro)',
    items: [
      {
        kind: 'skeletal',
        width: 116,
        height: 54,
        bonds: [
          { x1: -22, y1: -8, x2: 0, y2: 8, unit: 'backbone' },
          { x1: 0, y1: 8, x2: 22, y2: -8, unit: 'proton' },
        ],
        atoms: [
          { x: -24, y: -9, text: 'O₂N', unit: 'reagent', align: 'right', fontSize: 12.5 },
          { x: 24, y: -9, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 12 },
        ],
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 88 },
      {
        kind: 'linear',
        segments: [{ text: 'CH₃—NO₂', unit: 'reagent' }],
        subLabel: 'Nitro form (>> aci)',
      },
    ],
    shortCaption: 'Alpha —NO₂ stabilizes carbanion δ⁻ for CO₂ loss; CH₃—NO₂ strongly dominates over CH₂=N(OH)→O.',
  },
  'c2-u1-q9-sol': {
    kind: 'transformation',
    id: 'c2-q9-v',
    title: 'Nitrosoacetic Acid → Nitrosomethane → Formaldoxime',
    items: [
      {
        kind: 'skeletal',
        width: 112,
        height: 54,
        bonds: [
          { x1: -22, y1: -8, x2: 0, y2: 8, unit: 'backbone' },
          { x1: 0, y1: 8, x2: 22, y2: -8, unit: 'proton' },
        ],
        atoms: [
          { x: -24, y: -9, text: 'O=N', unit: 'reagent', align: 'right', fontSize: 12.5 },
          { x: 24, y: -9, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 12 },
        ],
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 86 },
      { kind: 'linear', segments: [{ text: 'CH₃—N=O', unit: 'reactiveSite' }], subLabel: 'Transient' },
      { kind: 'arrow', style: 'equilibrium', top: 'tautomerize', topUnit: 'incoming', width: 92 },
      { kind: 'linear', segments: [{ text: 'CH₂=N—OH', unit: 'incoming' }], subLabel: 'Formaldoxime' },
    ],
    shortCaption: 'C=N + O—H bond stability drives quantitative tautomerization from nitrosomethane to formaldoxime.',
  },
  'c2-u1-q10-sol': {
    kind: 'transformation',
    id: 'c2-q10-v',
    title: 'Malonic Acid → Gem-Enediol → Acetic Acid',
    items: [
      {
        kind: 'skeletal',
        width: 116,
        height: 68,
        bonds: [
          { x1: -20, y1: 8, x2: 2, y2: -10, unit: 'backbone', anchor: 'malC' },
          { x1: 2, y1: -10, x2: 26, y2: 8, unit: 'proton', anchor: 'cCo2' },
          { x1: -20, y1: 8, x2: -20, y2: -14, kind: 'double', unit: 'reactiveSite', anchor: 'coO' },
          { x1: -20, y1: 8, x2: -38, y2: 20, unit: 'reactiveSite' },
        ],
        atoms: [
          { x: -20, y: -18, text: 'O', unit: 'reactiveSite', anchor: 'oTop', fontSize: 12.5 },
          { x: -40, y: 22, text: 'HO', unit: 'reactiveSite', align: 'right', fontSize: 12 },
          { x: 28, y: 11, text: 'CO₂H', unit: 'proton', align: 'left', anchor: 'ohG', fontSize: 12 },
        ],
        subLabel: 'Malonic acid',
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 88 },
      {
        kind: 'alkene',
        tl: { text: 'H', unit: 'proton' },
        bl: { text: 'H', unit: 'proton' },
        tr: { text: 'OH', unit: 'reactiveSite' },
        br: { text: 'OH', unit: 'reactiveSite' },
        subLabel: 'CH₂=C(OH)₂ enol',
      },
      { kind: 'arrow', top: 'tautomerize', topUnit: 'incoming', width: 88 },
      {
        kind: 'carbonyl',
        left: { text: 'CH₃', unit: 'incoming' },
        right: { text: 'OH', unit: 'reactiveSite' },
        subLabel: 'Acetic acid',
      },
    ],
    curvedArrows: [
      { from: { item: 0, anchor: 'oTop' }, to: { item: 0, anchor: 'ohG' }, bend: 'up' },
    ],
    shortCaption: 'One carboxyl oxygen captures H from the other, losing CO₂ via CH₂=C(OH)₂ to finish at CH₃COOH.',
  },
  'c2-u1-q11-sol': {
    kind: 'mechanism',
    id: 'c2-q11-v',
    title: 'Two Consecutive β,γ Shifts Expel Both CO₂ While Retaining ¹⁴C',
    rows: [
      {
        id: 'c2-q11-r1',
        stepNumber: 1,
        title: 'Loss of P Shifts C2=C3 → C1=C2 (Unlocking Q)',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [
              { vertex: 0, label: 'CO₂H (P)', bond: 'dashed', unit: 'proton' },
              { vertex: 3, label: 'CO₂H (Q)', unit: 'incoming' },
              { vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'reagent' },
            ],
            subLabel: 'P β,γ to C2=C3',
          },
          { kind: 'arrow', top: 'Δ (−P CO₂)', topUnit: 'proton', width: 92 },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [
              { vertex: 3, label: 'CO₂H (Q)', unit: 'incoming' },
              { vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'reagent' },
            ],
            subLabel: 'Q now β,γ to C1=C2',
          },
        ],
        shortCaption: 'First β,γ loss removes P and migrates the ring double bond to C1=C2.',
      },
      {
        id: 'c2-q11-r2',
        stepNumber: 2,
        title: 'Loss of Q Shifts C1=C2 → C2=C3 → ¹⁴C-Cyclohexene',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [0],
            substituents: [
              { vertex: 3, label: 'CO₂H (Q)', unit: 'incoming' },
              { vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'reagent' },
            ],
          },
          { kind: 'arrow', top: 'Δ (−Q CO₂)', topUnit: 'incoming', width: 92 },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [{ vertex: 5, label: '¹⁴C', bond: 'dashed', unit: 'reagent' }],
            subLabel: '¹⁴C-Cyclohexene + 2 CO₂',
          },
        ],
        shortCaption: 'Q departs smoothly as a second CO₂ while the ring ¹⁴C label stays inside cyclohexene.',
      },
    ],
  },
  'c2-u1-q12-sol': {
    kind: 'transformation',
    id: 'c2-q12-v',
    title: 'C2 β-Keto Gem-Diacid (−2 CO₂) vs C4 Malonic Center (−1 CO₂)',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 1, label: 'CO₂H', angleOffsetDeg: -24, unit: 'proton' },
          { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
          { vertex: 3, label: 'CO₂H', angleOffsetDeg: -24, unit: 'reagent' },
          { vertex: 3, label: 'CO₂H', angleOffsetDeg: 24, unit: 'incoming' },
        ],
        subLabel: '2 + 1 = 3 depart',
      },
      { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−3 CO₂↑', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 3, label: 'CO₂H', unit: 'incoming' },
        ],
        subLabel: '4-Oxo-1-acid',
      },
    ],
    shortCaption: 'Both C2 carboxyls sit β to C=O (−2 CO₂); C4 is an isolated malonic center (−1 CO₂), leaving 1 CO₂H intact.',
  },
  'c2-u1-q13-sol': {
    kind: 'mechanism',
    id: 'c2-q13-v',
    title: 'Salicylic Acid Tautomerizes to Keto Form → Phenol + CO₂',
    rows: [
      {
        id: 'c2-q13-r1',
        stepNumber: 1,
        title: 'Ortho-OH Tautomerizes to β-Keto Cyclohexadienone',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CO₂H', unit: 'proton' },
            ],
            subLabel: 'Salicylic acid',
          },
          { kind: 'arrow', style: 'equilibrium', top: 'keto shift', topUnit: 'reagent', width: 92 },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [2, 4],
            substituents: [
              { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 1, label: 'CO₂H', unit: 'proton' },
            ],
            subLabel: 'β-Keto tautomer',
          },
        ],
        shortCaption: 'Keto tautomer places the ortho —COOH directly α to the new C=O group.',
      },
      {
        id: 'c2-q13-r2',
        stepNumber: 2,
        title: 'β-Keto Decarboxylation Re-Aromatizes to Phenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [2, 4],
            substituents: [
              { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 1, label: 'CO₂H', unit: 'proton' },
            ],
          },
          { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 92 },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'incoming' }],
            subLabel: 'Phenol + CO₂↑',
          },
        ],
        shortCaption: 'Aromatic stabilization drives rapid 6-MCTS CO₂ loss back to phenol.',
      },
    ],
  },
  'c2-u1-q14-sol': {
    kind: 'transformation',
    id: 'c2-q14-v',
    title: 'Phenylacetic Acid Decarboxylates via Benzylic Carbanion Stabilization',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 1, label: 'CH₂CO₂H', unit: 'proton' }],
        subLabel: '8 carbons',
      },
      { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 96 },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 1, label: 'CH₃', unit: 'incoming' }],
        subLabel: 'Toluene (7C) + CO₂',
      },
    ],
    shortCaption: 'Benzylic δ⁻ delocalization into the benzene π system drives clean CO₂ loss to toluene.',
  },
  'c2-u1-q15-sol': {
    kind: 'compare',
    id: 'c2-q15-v',
    title: '2,4,6-Triaminotrimesic Acid: Dry Heat vs Aqueous Acid',
    branches: [
      {
        id: 'c2-q15-dry',
        title: 'Dry Heat (Δ) — Amines Stay Intact',
        verdict: 'favored',
        verdictLabel: '1,3,5-(NH₂)₃C₆H₃',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'NH₂', unit: 'reagent' },
              { vertex: 2, label: 'NH₂', unit: 'reagent' },
              { vertex: 4, label: 'NH₂', unit: 'reagent' },
            ],
            subLabel: '+ 3 CO₂↑',
          },
        ],
        shortNote: 'Tri-imine intermediates lose 3 CO₂ then re-aromatize back to —NH₂.',
      },
      {
        id: 'c2-q15-aq',
        title: 'H₃O⁺ / Δ — Imine Hydrolysis to —OH',
        verdict: 'favored',
        verdictLabel: 'Phloroglucinol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'incoming' },
              { vertex: 2, label: 'OH', unit: 'incoming' },
              { vertex: 4, label: 'OH', unit: 'incoming' },
            ],
            subLabel: '+ 3 CO₂ + 3 NH₃',
          },
        ],
        shortNote: 'Aqueous acid hydrolyzes all three =NH groups to C=O → phloroglucinol.',
      },
    ],
    shortCaption: 'Dry Δ gives 1,3,5-triaminobenzene; H₃O⁺ / Δ hydrolyzes the imines to phloroglucinol.',
  },
  'c2-u1-q16-sol': {
    kind: 'mechanism',
    id: 'c2-q16-v',
    title: 'Hammick Zwitterion Decarboxylation of Picolinic Acid',
    rows: [
      {
        id: 'c2-q16-r1',
        stepNumber: 1,
        title: 'Internal H⁺ Transfer Gives N⁺—C2(CO₂⁻) Zwitterion',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'N', unit: 'reagent', lonePair: 'top' } },
            substituents: [{ vertex: 2, label: 'CO₂H', unit: 'proton' }],
            subLabel: 'Picolinic acid',
          },
          { kind: 'arrow', top: 'H⁺ shift', topUnit: 'proton', width: 88 },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'NH', unit: 'reagent', charge: '+' } },
            substituents: [{ vertex: 2, label: 'CO₂⁻', unit: 'reactiveSite' }],
            subLabel: 'Zwitterion',
          },
        ],
        shortCaption: 'Basic ring N accepts the C2 carboxyl proton to set up zwitterionic departure.',
      },
      {
        id: 'c2-q16-r2',
        stepNumber: 2,
        title: 'Ylide Stabilizes C2⁻ → Pyridine + CO₂↑',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'NH', unit: 'reagent', charge: '+' } },
            substituents: [{ vertex: 2, label: '−', unit: 'electrons' }],
            subLabel: 'N-ylide (−CO₂)',
          },
          { kind: 'arrow', top: 'H⁺ transfer', topUnit: 'incoming', width: 92 },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'N', unit: 'incoming' } },
            subLabel: 'Pyridine + CO₂',
          },
        ],
        shortCaption: 'Adjacent N⁺ stabilizes the transient C2 carbanion before H-shift yields pyridine.',
      },
    ],
  },
  'c2-u1-q17-sol': {
    kind: 'transformation',
    id: 'c2-q17-v',
    title: 'Two 3-Oxoglutaric Acids Lose 4 CO₂ Total (10C → 6C + 4C)',
    items: [
      {
        kind: 'skeletal',
        width: 132,
        height: 66,
        bonds: [
          { x1: -36, y1: 12, x2: -18, y2: -4, unit: 'backbone' },
          { x1: -18, y1: -4, x2: 0, y2: 12, unit: 'backbone' },
          { x1: 0, y1: 12, x2: 0, y2: -14, kind: 'double', unit: 'reactiveSite' },
          { x1: 0, y1: 12, x2: 18, y2: -4, unit: 'backbone' },
          { x1: 18, y1: -4, x2: 36, y2: 12, unit: 'backbone' },
        ],
        atoms: [
          { x: -38, y: 14, text: 'HO₂C', unit: 'proton', align: 'right', fontSize: 11.5 },
          { x: 0, y: -18, text: 'O', unit: 'reactiveSite', fontSize: 13 },
          { x: 38, y: 14, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 11.5 },
        ],
        subLabel: '2 × (5C = 10C)',
      },
      { kind: 'arrow', top: 'Δ', topUnit: 'reagent', bottom: '−4 CO₂↑', bottomUnit: 'reactiveSite' },
      {
        kind: 'carbonyl',
        left: { text: 'CH₃', unit: 'incoming' },
        right: { text: 'CH₃', unit: 'incoming' },
        subLabel: '2 Acetone + 4 CO₂',
      },
    ],
    shortCaption: 'Each 5-carbon 3-oxoglutaric acid sheds 2 CO₂ to deliver 2 acetone + 4 CO₂ (exact 10C balance).',
  },
  'c2-u1-q18-sol': {
    kind: 'transformation',
    id: 'c2-q18-v',
    title: 'Exact 9-Carbon Tally: Acetone + Acetic Acid + 4 CO₂',
    items: [
      {
        kind: 'skeletal',
        width: 126,
        height: 62,
        bonds: [
          { x1: -34, y1: 10, x2: -16, y2: -4, unit: 'backbone' },
          { x1: -16, y1: -4, x2: 0, y2: 10, unit: 'backbone' },
          { x1: 0, y1: 10, x2: 0, y2: -14, kind: 'double', unit: 'reactiveSite' },
          { x1: 0, y1: 10, x2: 16, y2: -4, unit: 'backbone' },
          { x1: 16, y1: -4, x2: 34, y2: 10, unit: 'backbone' },
        ],
        atoms: [
          { x: -36, y: 12, text: 'HO₂C', unit: 'proton', align: 'right', fontSize: 11 },
          { x: 0, y: -18, text: 'O', unit: 'reactiveSite', fontSize: 12.5 },
          { x: 36, y: 12, text: 'CO₂H', unit: 'proton', align: 'left', fontSize: 11 },
        ],
        subLabel: '−2 CO₂ | Mal. −1 | =CH₂ −1',
      },
      { kind: 'arrow', top: 'O₃/H₂O₂', topUnit: 'reagent', bottom: 'Δ (−4 CO₂)', bottomUnit: 'reactiveSite', width: 96 },
      {
        kind: 'carbonyl',
        left: { text: 'CH₃', unit: 'incoming' },
        right: { text: 'CH₃', unit: 'incoming' },
        subLabel: '+ CH₃CO₂H + 4 CO₂',
      },
    ],
    shortCaption: '3-Oxoglutaric gives acetone (−2 CO₂), malonic gives acetic acid (−1 CO₂), and =CH₂ gives 1 CO₂ (3+2+4 = 9C).',
  },
  'c2-u1-q19-sol': {
    kind: 'transformation',
    id: 'c2-q19-v',
    title: 'Cleaving All 3 C=C Bonds Builds 2 × 3-Oxoglutaric → 2 Acetone + 4 CO₂',
    items: [
      {
        kind: 'skeletal',
        width: 128,
        height: 62,
        bonds: [
          { x1: -12, y1: 0, x2: 12, y2: 0, kind: 'double', unit: 'reactiveSite' },
          { x1: -12, y1: 0, x2: -24, y2: -18, unit: 'backbone' },
          { x1: -24, y1: -18, x2: -46, y2: -11, unit: 'backbone' },
          { x1: -46, y1: -11, x2: -46, y2: 11, kind: 'double', unit: 'proton' },
          { x1: -46, y1: 11, x2: -24, y2: 18, unit: 'backbone' },
          { x1: -24, y1: 18, x2: -12, y2: 0, unit: 'backbone' },
          { x1: 12, y1: 0, x2: 24, y2: -18, unit: 'backbone' },
          { x1: 24, y1: -18, x2: 46, y2: -11, unit: 'backbone' },
          { x1: 46, y1: -11, x2: 46, y2: 11, kind: 'double', unit: 'proton' },
          { x1: 46, y1: 11, x2: 24, y2: 18, unit: 'backbone' },
          { x1: 24, y1: 18, x2: 12, y2: 0, unit: 'backbone' },
        ],
        subLabel: '10C Triene (3 slices)',
      },
      { kind: 'arrow', top: 'O₃/H₂O₂', topUnit: 'reagent', bottom: 'Δ (−4 CO₂)', bottomUnit: 'reactiveSite', width: 96 },
      {
        kind: 'carbonyl',
        left: { text: 'CH₃', unit: 'incoming' },
        right: { text: 'CH₃', unit: 'incoming' },
        subLabel: '2 Acetone + 4 CO₂',
      },
    ],
    shortCaption: 'Central C=C yields 2 ketones and each ring C=C yields 2 β-keto —COOH groups → 2 acetone + 4 CO₂.',
  },
  'c2-u1-q20-sol': {
    kind: 'transformation',
    id: 'c2-q20-v',
    title: '3 Terminal =CH₂ Slices (3 CO₂) + Central 3-Oxoglutaric Loss (2 CO₂) = 5 CO₂',
    items: [
      {
        kind: 'skeletal',
        width: 132,
        height: 66,
        bonds: [
          { x1: -50, y1: 14, x2: -32, y2: 0, kind: 'double', unit: 'reactiveSite' },
          { x1: -32, y1: 0, x2: -16, y2: 14, unit: 'backbone' },
          { x1: -16, y1: 14, x2: 0, y2: 0, unit: 'backbone' },
          { x1: 0, y1: 0, x2: 0, y2: -22, kind: 'double', unit: 'reactiveSite' },
          { x1: 0, y1: 0, x2: 16, y2: 14, unit: 'backbone' },
          { x1: 16, y1: 14, x2: 32, y2: 0, unit: 'backbone' },
          { x1: 32, y1: 0, x2: 50, y2: 14, kind: 'double', unit: 'reactiveSite' },
        ],
        subLabel: '8C (3 × =CH₂)',
      },
      { kind: 'arrow', top: 'O₃/H₂O₂', topUnit: 'reagent', bottom: 'Δ (−5 CO₂)', bottomUnit: 'reactiveSite', width: 96 },
      {
        kind: 'carbonyl',
        left: { text: 'CH₃', unit: 'incoming' },
        right: { text: 'CH₃', unit: 'incoming' },
        subLabel: 'Acetone + 5 CO₂↑',
      },
    ],
    shortCaption: 'Three =CH₂ termini oxidize to 3 CO₂, plus 2 β-keto losses from the 5C core → 5 CO₂ total (3+5 = 8C).',
  },
  'c2-u1-q21-sol': {
    kind: 'transformation',
    id: 'c2-q21-v',
    title: 'Anthracene (14C) → 3× Birch → 2 Acetylacetone (10C) + 4 CO₂',
    items: [
      {
        kind: 'skeletal',
        width: 118,
        height: 54,
        bonds: [
          { x1: -48, y1: -10, x2: -32, y2: -19, unit: 'backbone' },
          { x1: -32, y1: -19, x2: -16, y2: -10, unit: 'backbone' },
          { x1: -16, y1: -10, x2: -16, y2: 10, unit: 'backbone' },
          { x1: -16, y1: 10, x2: -32, y2: 19, unit: 'backbone' },
          { x1: -32, y1: 19, x2: -48, y2: 10, unit: 'backbone' },
          { x1: -48, y1: 10, x2: -48, y2: -10, unit: 'backbone' },
          { x1: -16, y1: -10, x2: 0, y2: -19, unit: 'backbone' },
          { x1: 0, y1: -19, x2: 16, y2: -10, unit: 'backbone' },
          { x1: 16, y1: -10, x2: 16, y2: 10, unit: 'backbone' },
          { x1: 16, y1: 10, x2: 0, y2: 19, unit: 'backbone' },
          { x1: 0, y1: 19, x2: -16, y2: 10, unit: 'backbone' },
          { x1: 16, y1: -10, x2: 32, y2: -19, unit: 'backbone' },
          { x1: 32, y1: -19, x2: 48, y2: -10, unit: 'backbone' },
          { x1: 48, y1: -10, x2: 48, y2: 10, unit: 'backbone' },
          { x1: 48, y1: 10, x2: 32, y2: 19, unit: 'backbone' },
          { x1: 32, y1: 19, x2: 16, y2: 10, unit: 'backbone' },
        ],
        rings: [
          { cx: -32, cy: 0, r: 10, unit: 'backbone' },
          { cx: 0, cy: 0, r: 10, unit: 'backbone' },
          { cx: 32, cy: 0, r: 10, unit: 'backbone' },
        ],
        subLabel: '14C Anthracene',
      },
      { kind: 'arrow', top: '3× Birch', topUnit: 'reagent', bottom: 'O₃/H₂O₂, Δ', bottomUnit: 'reactiveSite', width: 96 },
      {
        kind: 'skeletal',
        width: 118,
        height: 60,
        bonds: [
          { x1: -36, y1: 10, x2: -18, y2: -4, unit: 'incoming' },
          { x1: -18, y1: -4, x2: -18, y2: -22, kind: 'double', unit: 'reactiveSite' },
          { x1: -18, y1: -4, x2: 0, y2: 10, unit: 'incoming' },
          { x1: 0, y1: 10, x2: 18, y2: -4, unit: 'incoming' },
          { x1: 18, y1: -4, x2: 18, y2: -22, kind: 'double', unit: 'reactiveSite' },
          { x1: 18, y1: -4, x2: 36, y2: 10, unit: 'incoming' },
        ],
        atoms: [
          { x: -18, y: -26, text: 'O', unit: 'reactiveSite', fontSize: 12 },
          { x: 18, y: -26, text: 'O', unit: 'reactiveSite', fontSize: 12 },
        ],
        subLabel: '2 Acetylacetone + 4 CO₂',
      },
    ],
    shortCaption: 'Cleaving Birch-reduced hexahydroanthracene P releases 2 C₇ β-keto diacids → 2 acetylacetone + 4 CO₂ (14C).',
  },
  'c2-u1-q22-sol': {
    kind: 'transformation',
    id: 'c2-q22-v',
    title: 'Triple Acid Hydrolysis + 2 β-Keto CO₂ Losses → Acetone',
    items: [
      {
        kind: 'skeletal',
        width: 130,
        height: 64,
        bonds: [
          { x1: -34, y1: 12, x2: -16, y2: -4, unit: 'backbone' },
          { x1: -16, y1: -4, x2: 0, y2: 12, unit: 'backbone' },
          { x1: 0, y1: 12, x2: 0, y2: -14, kind: 'double', unit: 'reagent' },
          { x1: 0, y1: 12, x2: 16, y2: -4, unit: 'backbone' },
          { x1: 16, y1: -4, x2: 34, y2: 12, unit: 'reagent' },
        ],
        atoms: [
          { x: -36, y: 14, text: 'EtO₂C', unit: 'proton', align: 'right', fontSize: 11.5 },
          { x: 0, y: -18, text: 'NH', unit: 'reagent', fontSize: 12 },
          { x: 36, y: 14, text: 'CN', unit: 'reagent', align: 'left', fontSize: 12 },
        ],
        subLabel: '→ 3-Oxoglutaric acid',
      },
      { kind: 'arrow', top: 'H₃O⁺ / Δ', topUnit: 'reagent', bottom: '−EtOH, −2 NH₃', bottomUnit: 'proton', width: 100 },
      {
        kind: 'carbonyl',
        left: { text: 'CH₃', unit: 'incoming' },
        right: { text: 'CH₃', unit: 'incoming' },
        subLabel: 'Acetone + 2 CO₂↑',
      },
    ],
    shortCaption: 'H₃O⁺ unmasks ester + imine + nitrile to 3-oxoglutaric acid, which loses 2 CO₂ to leave acetone.',
  },
  'c2-u1-q23-sol': {
    kind: 'mechanism',
    id: 'c2-q23-v',
    title: 'Glycidic Acid Opens Synchronously with CO₂ Loss → Acetaldehyde',
    rows: [
      {
        id: 'c2-q23-r1',
        stepNumber: 1,
        title: 'Strained Epoxide Opens as CO₂ Departs',
        items: [
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            cleaveEdges: [0],
            substituents: [{ vertex: 1, label: 'CO₂H', unit: 'proton' }],
            subLabel: 'Glycidic acid',
          },
          { kind: 'arrow', top: 'Δ (−CO₂)', topUnit: 'reagent', width: 92 },
          {
            kind: 'alkene',
            tl: { text: 'H', unit: 'proton' },
            bl: { text: 'H', unit: 'proton' },
            tr: { text: 'OH', unit: 'reactiveSite' },
            br: { text: 'H', unit: 'backbone' },
            subLabel: 'Vinyl alcohol',
          },
        ],
        shortCaption: 'Thermal CO₂ extrusion cleaves the strained 3-membered oxirane ring to vinyl alcohol.',
      },
      {
        id: 'c2-q23-r2',
        stepNumber: 2,
        title: 'Enol Tautomerizes → Acetaldehyde',
        items: [
          {
            kind: 'alkene',
            tr: { text: 'OH', unit: 'reactiveSite' },
            bl: { text: 'H', unit: 'proton' },
          },
          { kind: 'arrow', style: 'equilibrium', top: 'tautomerize', topUnit: 'incoming', width: 96 },
          {
            kind: 'carbonyl',
            left: { text: 'CH₃', unit: 'incoming' },
            right: { text: 'H', unit: 'proton' },
            subLabel: 'CH₃—CHO + CO₂',
          },
        ],
        shortCaption: 'Rapid enol–carbonyl tautomerization finishes quantitatively at acetaldehyde.',
      },
    ],
  },
  'c2-u1-q24-sol': {
    kind: 'mechanism',
    id: 'c2-q24-v',
    title: 'Quinoline Oxidation Cleaves Benzene → Selective C2 CO₂ Loss',
    rows: [
      {
        id: 'c2-q24-r1',
        stepNumber: 1,
        title: 'KMnO₄ Burns Fused Benzene → Quinolinic Acid',
        items: [
          {
            kind: 'skeletal',
            width: 94,
            height: 56,
            bonds: [
              { x1: -19, y1: -22, x2: 0, y2: -11, unit: 'reactiveSite' },
              { x1: 0, y1: -11, x2: 0, y2: 11, unit: 'backbone' },
              { x1: 0, y1: 11, x2: -19, y2: 22, unit: 'reactiveSite' },
              { x1: -19, y1: 22, x2: -38, y2: 11, unit: 'reactiveSite' },
              { x1: -38, y1: 11, x2: -38, y2: -11, unit: 'reactiveSite' },
              { x1: -38, y1: -11, x2: -19, y2: -22, unit: 'reactiveSite' },
              { x1: 0, y1: -11, x2: 19, y2: -22, unit: 'reagent' },
              { x1: 19, y1: -22, x2: 38, y2: -11, unit: 'reagent' },
              { x1: 38, y1: -11, x2: 38, y2: 11, unit: 'reagent' },
              { x1: 38, y1: 11, x2: 19, y2: 22, unit: 'reagent' },
              { x1: 19, y1: 22, x2: 0, y2: 11, unit: 'reagent' },
            ],
            rings: [
              { cx: -19, cy: 0, r: 12, unit: 'reactiveSite' },
              { cx: 19, cy: 0, r: 12, unit: 'reagent' },
            ],
            atoms: [{ x: 19, y: 22, text: 'N', unit: 'reagent', halo: true, fontSize: 13 }],
            subLabel: 'Quinoline',
          },
          { kind: 'arrow', top: 'KMnO₄ / Δ', topUnit: 'reagent', width: 92 },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'N', unit: 'reagent' } },
            substituents: [
              { vertex: 2, label: 'CO₂H (C2)', unit: 'proton' },
              { vertex: 1, label: 'CO₂H (C3)', unit: 'incoming' },
            ],
            subLabel: 'Quinolinic acid',
          },
        ],
        shortCaption: 'Pyridine survives oxidation, generating pyridine-2,3-dicarboxylic acid.',
      },
      {
        id: 'c2-q24-r2',
        stepNumber: 2,
        title: 'Hammick Decarboxylation Removes Only C2 → Nicotinic Acid',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'N', unit: 'reagent' } },
            substituents: [
              { vertex: 2, label: 'CO₂H', unit: 'proton' },
              { vertex: 1, label: 'CO₂H', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'Δ (−C2 CO₂)', topUnit: 'proton', width: 96 },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 3: { label: 'N', unit: 'reagent' } },
            substituents: [{ vertex: 1, label: 'CO₂H', unit: 'incoming' }],
            subLabel: 'Nicotinic acid + CO₂',
          },
        ],
        shortCaption: 'Only the α (C2) carboxyl lies next to ring N for ylide stabilization → nicotinic acid.',
      },
    ],
  },
  'c2-u1-q25-sol': {
    kind: 'transformation',
    id: 'c2-q25-v',
    title: '4-Carbon Methylmalonic Acid Loses 1 CO₂ → 3-Carbon Propanoic Acid',
    items: [
      {
        kind: 'skeletal',
        width: 112,
        height: 62,
        bonds: [
          { x1: -28, y1: 12, x2: -8, y2: -4, unit: 'backbone' },
          { x1: -8, y1: -4, x2: -8, y2: -24, unit: 'reagent' },
          { x1: -8, y1: -4, x2: 14, y2: 12, unit: 'proton' },
        ],
        atoms: [
          { x: -8, y: -27, text: 'CN', unit: 'reagent', fontSize: 12 },
          { x: 18, y: 14, text: 'CO₂Me', unit: 'proton', align: 'left', fontSize: 12 },
        ],
        subLabel: '4C acyl chain',
      },
      { kind: 'arrow', top: 'H₃O⁺ / Δ', topUnit: 'reagent', bottom: '−MeOH, −NH₃', bottomUnit: 'proton', width: 98 },
      {
        kind: 'skeletal',
        width: 112,
        height: 56,
        bonds: [
          { x1: -32, y1: 10, x2: -10, y2: -4, unit: 'incoming' },
          { x1: -10, y1: -4, x2: 12, y2: 10, unit: 'incoming' },
        ],
        atoms: [
          { x: 16, y: 12, text: 'CO₂H', unit: 'incoming', align: 'left', fontSize: 12.5 },
        ],
        subLabel: 'Propanoic (3C) + CO₂',
      },
    ],
    shortCaption: 'Hydrolysis forms 4C methylmalonic acid, which loses strictly 1 CO₂ to leave 3C propanoic acid.',
  },
  'c2-u1-q26-sol': {
    kind: 'transformation',
    id: 'c2-q26-v',
    title: 'Hydrolysis Unmasks Geminal β-Keto Diacid at C1 → −2 CO₂',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
          { vertex: 1, label: 'CN', angleOffsetDeg: -24, unit: 'reagent' },
          { vertex: 1, label: 'CO₂Me', angleOffsetDeg: 24, unit: 'proton' },
        ],
        subLabel: '→ 1,1-(CO₂H)₂',
      },
      { kind: 'arrow', top: 'H₃O⁺ / Δ', topUnit: 'reagent', bottom: '−2 CO₂↑', bottomUnit: 'reactiveSite', width: 96 },
      {
        kind: 'ring',
        size: 6,
        substituents: [{ vertex: 0, label: 'O', bond: 'double', unit: 'incoming' }],
        subLabel: 'Cyclohexanone',
      },
    ],
    shortCaption: 'Unmasked C1 gem-(CO₂H)₂ sits β to the C2 ketone, shedding both CO₂ groups (+ MeOH + NH₃).',
  },
  'c2-u1-q27-sol': {
    kind: 'gallery',
    id: 'c2-q27-v',
    title: '6 Stereoisomeric β-Keto Acids → 2-Methylcyclohexanone',
    groups: [
      {
        id: 'c2-q27-g',
        heading: 'Attach —COOH at α-Carbons (C2 & C6)',
        subtotalLabel: '2 + 4 = 6',
        cards: [
          {
            id: 'c2-q27-c1',
            name: '—CO₂H at C2 (C2*)',
            countBadge: '2 (d,l)',
            chiralStars: 1,
            molecule: {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'Me', angleOffsetDeg: -24, unit: 'backbone' },
                { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'proton' },
              ],
            },
            note: '1 chiral center (C2)',
          },
          {
            id: 'c2-q27-c2',
            name: '—CO₂H at C6 (C2*, C6*)',
            countBadge: '4 (2²)',
            chiralStars: 2,
            molecule: {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'Me', unit: 'backbone' },
                { vertex: 5, label: 'CO₂H', unit: 'incoming' },
              ],
            },
            note: '2 chiral centers',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total β-Keto Monoacids', value: '6 stereoisomers' },
    shortCaption: 'Count 2 enantiomers when —CO₂H shares C2 with Me, plus 2² = 4 stereoisomers when —CO₂H sits at C6.',
  },
  'c2-u1-q28-sol': {
    kind: 'gallery',
    id: 'c2-q28-v',
    title: '8 Stereoisomeric β-Keto Acids → 2-Deuteriocyclohexanone',
    groups: [
      {
        id: 'c2-q28-g',
        heading: 'Include —COOD Deuterium Transfer Template',
        subtotalLabel: '2 + 2 + 4 = 8',
        cards: [
          {
            id: 'c2-q28-c1',
            name: 'C2—CO₂D (D transfers)',
            countBadge: '2 (d,l)',
            chiralStars: 1,
            molecule: {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'CO₂D', unit: 'proton' },
              ],
            },
            note: 'Intramolecular D transfer',
          },
          {
            id: 'c2-q28-c2',
            name: 'C2(D)—CO₂H',
            countBadge: '2 (d,l)',
            chiralStars: 1,
            molecule: {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'D', angleOffsetDeg: -24, unit: 'proton' },
                { vertex: 1, label: 'CO₂H', angleOffsetDeg: 24, unit: 'incoming' },
              ],
            },
            note: 'D already on C2',
          },
          {
            id: 'c2-q28-c3',
            name: 'C2(D), C6—CO₂H',
            countBadge: '4 (2²)',
            chiralStars: 2,
            molecule: {
              kind: 'ring',
              size: 6,
              substituents: [
                { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
                { vertex: 1, label: 'D', unit: 'proton' },
                { vertex: 5, label: 'CO₂H', unit: 'incoming' },
              ],
            },
            note: '2 chiral centers',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total Isotopic Precursors', value: '8 stereoisomers' },
    shortCaption: 'Including C2—COOD transfer lifts the stereoisomer tally cleanly from 6 to 8.',
  },
  'c2-u1-q29-sol': {
    kind: 'gallery',
    id: 'c2-q29-v',
    title: '7 β,γ-Unsaturated Acids → 4-Ethyl-3-methylhex-3-ene',
    groups: [
      {
        id: 'c2-q29-g',
        heading: 'Three Distinct Double-Bond Shift Skeletons',
        subtotalLabel: '1 + 2 + 4 = 7',
        cards: [
          {
            id: 'c2-q29-c1',
            name: 'Exocyclic =CH₂ (Me site)',
            countBadge: '1 achiral',
            chiralStars: 0,
            molecule: {
              kind: 'alkene',
              tl: { text: 'H', unit: 'backbone' },
              bl: { text: 'H', unit: 'backbone' },
              tr: { text: 'Et', unit: 'backbone' },
              br: { text: 'C(Et)₂CO₂H', unit: 'proton' },
            },
            note: 'No E/Z, symmetric Et₂',
          },
          {
            id: 'c2-q29-c2',
            name: 'E/Z on C3-Et (E, Z)',
            countBadge: '2 (E/Z)',
            chiralStars: 0,
            molecule: {
              kind: 'alkene',
              tl: { text: 'Me', unit: 'incoming' },
              bl: { text: 'H', unit: 'backbone' },
              tr: { text: 'Me', unit: 'backbone' },
              br: { text: 'C(Et)₂CO₂H', unit: 'proton' },
            },
            note: 'GI only, no chiral C',
          },
          {
            id: 'c2-q29-c3',
            name: 'E/Z on C4-Et + Chiral C*',
            countBadge: '4 (E/Z × d/l)',
            chiralStars: 1,
            molecule: {
              kind: 'alkene',
              tl: { text: 'Me', unit: 'incoming' },
              bl: { text: 'H', unit: 'backbone' },
              tr: { text: 'Et', unit: 'backbone' },
              br: { text: 'C*(Et)(Me)CO₂H', unit: 'proton' },
            },
            note: '2 (E/Z) × 2 (d,l) = 4',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total β,γ-Unsaturated Acids', value: '7 stereoisomers' },
    shortCaption: 'Symmetry analysis of the three shifted alkene skeletons yields 1 + 2 + 4 = 7 stereoisomers.',
  },
  'c2-u1-q30-sol': {
    kind: 'mechanism',
    id: 'c2-q30-v',
    title: '6-CO₂ Cascade: 4 β-Keto Losses + 2 Sequential β,γ Shifts',
    rows: [
      {
        id: 'c2-q30-r1',
        stepNumber: 1,
        title: 'C2 & C6 Lose 4 CO₂ + Losing P Shifts C=C Exocyclic',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [2],
            substituents: [
              { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 1, label: '(CO₂H)₂', unit: 'proton' },
              { vertex: 5, label: '(CO₂H)₂', unit: 'proton' },
              { vertex: 3, label: 'P+Q', unit: 'incoming' },
            ],
            subLabel: '4 β-keto + P',
          },
          { kind: 'arrow', top: 'Δ (−5 CO₂)', topUnit: 'reagent', width: 92 },
          {
            kind: 'skeletal',
            width: 118,
            height: 76,
            bonds: [
              { x1: 0, y1: -26, x2: 18, y2: -14, unit: 'backbone' },
              { x1: 18, y1: -14, x2: 18, y2: 6, unit: 'backbone' },
              { x1: 18, y1: 6, x2: 0, y2: 18, unit: 'backbone' },
              { x1: 0, y1: 18, x2: -18, y2: 6, unit: 'backbone' },
              { x1: -18, y1: 6, x2: -18, y2: -14, unit: 'backbone' },
              { x1: -18, y1: -14, x2: 0, y2: -26, unit: 'backbone' },
              { x1: 0, y1: -26, x2: 0, y2: -38, kind: 'double', unit: 'reactiveSite' },
              { x1: 0, y1: 18, x2: 22, y2: 28, kind: 'double', unit: 'incoming' },
              { x1: 22, y1: 28, x2: 40, y2: 16, unit: 'proton' },
            ],
            atoms: [
              { x: 0, y: -40, text: 'O', unit: 'reactiveSite', fontSize: 12 },
              { x: 42, y: 15, text: 'Q (CO₂H)', unit: 'proton', align: 'left', fontSize: 11.5 },
            ],
            subLabel: 'Q unlocked as β,γ!',
          },
        ],
        shortCaption: 'After 4 β-keto CO₂ losses, losing P shifts C3=C4 exocyclic to C4=CH—unlocking Q.',
      },
      {
        id: 'c2-q30-r2',
        stepNumber: 2,
        title: 'Losing Q Shifts C=C to Side Chain → 6 CO₂ Total',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'O', bond: 'double', unit: 'reactiveSite' },
              { vertex: 3, label: 'CH=CHMe', unit: 'incoming' },
            ],
            subLabel: '4-(Prop-1-en-1-yl) + 6 CO₂',
          },
        ],
        shortCaption: 'Q departs as the 6th CO₂, moving C=C into CH=CHCH₃.',
      },
    ],
  },
};

export function registerC2Unit1Mechanisms(): void {
  registerLessonBeatVisuals({
    'c2-1-1': C2_LESSON_1_1,
    'c2-1-2': C2_LESSON_1_2,
    'c2-1-3': C2_LESSON_1_3,
  });
  registerVisualWorkedExamples(C2_WORKED_EXAMPLES);
  registerMcqVisuals(C2_U1_MCQ_VISUALS);
}
