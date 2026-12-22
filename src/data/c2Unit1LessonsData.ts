import type { TeachLessonData } from './teachLessonsData';
import type { LessonWorkedExample } from './workedExamplesLessons';

/**
 * Chapter 2 · Unit 1: Heating Effects & Decarboxylation (Q1–Q30)
 * Covers β-keto acids, malonic acids, Bredt's rule, β,γ-unsaturated acids,
 * α-EWG carbanion stabilization, nitro/nitroso tautomerism, Hammick reaction,
 * tandem H₃O⁺/Δ hydrolysis, and O₃/H₂O₂ + Δ oxidative decarboxylation.
 */
export const C2_U1_TEACH_LESSONS: Readonly<Record<string, TeachLessonData>> = {
  'teach-c2-1-1': {
    id: 'teach-c2-1-1',
    eyebrow: 'Concept · Lesson 1.1',
    title: 'β-Keto Acids, Malonic Acids & Bredt’s Rule',
    lead: 'Gentle heat removes CO₂ from carboxylic acids whenever a six-membered cyclic transition state can form an enol—unless ring geometry forbids the double bond.',
    beats: [
      {
        id: 'c2-t11-b1',
        kicker: 'Idea 1 · Six-Membered Cyclic Transition State (6-MCTS)',
        heading: 'A β-carbonyl catches the proton as CO₂ departs',
        body: 'In a β-keto acid (R—CO—CH₂—COOH), the carbonyl oxygen sits directly across from the acidic —OH proton. Upon gentle heating, a concerted six-membered ring shifts electrons smoothly: CO₂ leaves, an enol forms transiently, and fast tautomerization delivers the ketone.',
        visual: {
          kind: 'reaction',
          leftLabel: 'β-Keto Acid',
          leftFormula: 'R—CO—CH₂—COOH',
          leftSub: 'β-carbonyl aligns with —OH',
          arrowTop: 'Δ (gentle)',
          arrowBottom: '6-MCTS → enol',
          rightLabel: 'Ketone + Gas',
          rightFormula: 'R—CO—CH₃  +  CO₂↑',
          rightSub: 'Tautomerizes from enol',
          accentTone: 'crimson',
        },
        keyPoint:
          'One β-keto —COOH loses one CO₂; geminal bis-acids at C2 or C6 each lose CO₂ sequentially until only the ketone remains.',
      },
      {
        id: 'c2-t11-b2',
        kicker: 'Idea 2 · Malonic Acids & Chiral Products',
        heading: 'Two geminal —COOH groups lose only ONE CO₂',
        body: 'Malonic acid (HOOC—CH₂—COOH) behaves like a β-keto acid where the second —COOH supplies the acceptor C=O. After the first CO₂ leaves, the product is a plain monocarboxylic acid (no β-carbonyl left!), so heating stops after losing exactly one molecule of CO₂.',
        visual: {
          kind: 'compare',
          leftTitle: 'β-Keto Gem-Diacid',
          leftFormula: 'C=O  +  C(COOH)₂',
          leftOutcome: 'Loses 2 CO₂ (both are β to ketone)',
          leftTone: 'sage',
          rightTitle: 'Isolated Malonic Center',
          rightFormula: '—C(COOH)₂—  (no β C=O)',
          rightOutcome: 'Loses ONLY 1 CO₂ (leaves —CH—COOH)',
          rightTone: 'sunset',
        },
        keyPoint:
          'If the α-carbon of a malonic acid carries two different groups (R¹ ≠ R²), decarboxylation creates a chiral center giving a racemic (d,l) pair.',
      },
      {
        id: 'c2-t11-b3',
        kicker: 'Idea 3 · Bredt’s Rule Exception',
        heading: 'Bridgehead β-keto acids refuse to decarboxylate',
        body: 'Decarboxylation of a β-keto acid must pass through a planar enol C=C double bond between the α and β carbons. At the bridgehead of a small bicyclic cage such as norbornanone, p-orbitals cannot overlap—so the bridgehead —COOH stays completely locked even under heat.',
        visual: {
          kind: 'compare',
          leftTitle: 'Non-Bridgehead C3 —COOH',
          leftFormula: 'Normal α-carbon (planar enol ok)',
          leftOutcome: 'Decarboxylates smoothly (−CO₂)',
          leftTone: 'sage',
          rightTitle: 'Bridgehead C1 —COOH',
          rightFormula: 'Bredt-forbidden double bond',
          rightOutcome: 'NO decarboxylation (stays intact!)',
          rightTone: 'crimson',
        },
        keyPoint:
          'Always inspect every —COOH attached to a bicyclic ring: count loss only at positions where an enol C=C is geometrically allowed.',
      },
    ],
    ruleSummary:
      'β-Keto acids and malonic acids decarboxylate via a 6-MCTS enol intermediate. Isolated gem-diacids lose 1 CO₂, β-keto gem-diacids lose 2 CO₂, and Bredt-blocked bridgehead —COOH groups never leave.',
  },

  'teach-c2-1-2': {
    id: 'teach-c2-1-2',
    eyebrow: 'Concept · Lesson 1.2',
    title: 'β,γ-Unsaturated Acids, α-EWG Traps & Aromatic Decarboxylation',
    lead: 'You do not need a C=O oxygen to trigger cyclic decarboxylation—a C=C bond, C=N bond, electron-withdrawing group, or ring nitrogen can drive CO₂ loss just as cleanly.',
    beats: [
      {
        id: 'c2-t12-b1',
        kicker: 'Idea 1 · Double-Bond Shift (β,γ → α,β)',
        heading: 'A β,γ C=C bond loses CO₂ and migrates one bond closer',
        body: 'In a β,γ-unsaturated carboxylic acid (C=C—C—COOH), the π bond takes the place of the carbonyl in the 6-membered transition state. As CO₂ escapes, the proton transfers to the γ-carbon and the double bond shifts precisely onto the α,β bond.',
        visual: {
          kind: 'reaction',
          leftLabel: 'β,γ-Unsaturated Acid',
          leftFormula: 'CH₂=CH—CH(Me)—COOH',
          leftSub: 'C=C sits β,γ to —COOH',
          arrowTop: 'Δ',
          arrowBottom: '6-MCTS shift',
          rightLabel: 'Shifted Alkene',
          rightFormula: 'CH₃—CH=CH—CH₃  +  CO₂↑',
          rightSub: 'trans (E) major + cis (Z)',
          accentTone: 'sage',
        },
        keyPoint:
          'Because a double-bond shift can unmask a second β,γ acid down the chain, check for sequential cascade decarboxylations after each CO₂ leaves.',
      },
      {
        id: 'c2-t12-b2',
        kicker: 'Idea 2 · α-EWG Carbanion & Tautomer Balance',
        heading: 'Nitro, nitroso, and aryl groups stabilize the departing α-anion',
        body: 'Electron-withdrawing substituents at the α-carbon lower the transition state by stabilizing negative charge (δ⁻) as CO₂ departs. Nitroacetic acid yields nitromethane (where nitro dominates over aci-nitro), whereas nitrosoacetic acid yields nitrosomethane which rapidly tautomerizes to the more stable oxime.',
        visual: {
          kind: 'compare',
          leftTitle: 'O₂N—CH₂—COOH + Δ',
          leftFormula: 'CH₃—NO₂  ⇌  CH₂=N(OH)→O',
          leftOutcome: 'Nitro form dominates (>)',
          leftTone: 'horizon',
          rightTitle: 'ON—CH₂—COOH + Δ',
          rightFormula: 'CH₃—N=O  ⇌  CH₂=N—OH',
          rightOutcome: 'Oxime form dominates (<)',
          rightTone: 'sage',
        },
        keyPoint:
          'In α-nitroso acids, never stop at CH₃—N=O: tautomerize the α-proton to oxygen to draw the favored formaldoxime (CH₂=N—OH).',
      },
      {
        id: 'c2-t12-b3',
        kicker: 'Idea 3 · Aromatic & Heteroaromatic Pathways',
        heading: 'Salicylic, triaminotrimesic, and picolinic acids lose CO₂ cleanly',
        body: 'Phenolic and amino groups positioned ortho/para to —COOH tautomerize to keto/imine forms placing —COOH β to C=O or C=NH. In pyridine-2-carboxylic acid (picolinic acid), proton transfer forms a zwitterion that drops CO₂ through a stabilized N-ylide (Hammick decarboxylation).',
        visual: {
          kind: 'ladder',
          caption: 'Key Non-Ketone Thermal Decarboxylation Triggers',
          rungs: [
            {
              label: 'Picolinic Acid (α to N)',
              detail: 'Zwitterion → N-ylide → Pyridine + CO₂',
              highlight: true,
            },
            {
              label: 'Salicylic Acid (o-OH)',
              detail: 'Keto tautomer β-loss → Phenol + CO₂',
            },
            {
              label: '2,4,6-Triaminotrimesic Acid',
              detail: 'Tri-imine tautomer → 1,3,5-Triaminobenzene + 3 CO₂',
            },
            {
              label: 'Phenylacetic Acid (PhCH₂COOH)',
              detail: 'Benzylic resonance anion → Toluene + CO₂',
            },
          ],
        },
        keyPoint:
          'In pyridine polyacids, ONLY the α (C2) carboxylic acid undergoes facile Hammick decarboxylation; β (C3) and γ (C4) acids stay intact.',
      },
    ],
    ruleSummary:
      'β,γ-Unsaturated acids shift their C=C bond upon losing CO₂ (opening cascades and E/Z or chiral retro-counts). α-NO₂ favors nitro, α-NO favors oxime, and α-pyridyl acids lose CO₂ via Hammick zwitterions.',
  },

  'teach-c2-1-3': {
    id: 'teach-c2-1-3',
    eyebrow: 'Concept · Lesson 1.3',
    title: 'Tandem Hydrolysis, Oxidative Cleavage & Thermal Rearrangements',
    lead: 'Multi-step heating problems hide β-keto or malonic acids inside esters, nitriles, imines, anhydrides, or polyenes—unmask them first, then decarboxylate.',
    beats: [
      {
        id: 'c2-t13-b1',
        kicker: 'Idea 1 · H₃O⁺ / Δ Unmasks Hidden Acids',
        heading: 'Hydrolyze esters, nitriles, imines, and anhydrides before counting CO₂',
        body: 'Acidic heating executes two steps in one pot: (1) complete hydrolysis (—COOR → —COOH + ROH, —CN → —COOH + NH₃, C=NH → C=O + NH₃, cyclic anhydride → diacid), followed immediately by (2) thermal decarboxylation of every resulting β-keto or malonic —COOH.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Hidden β-Keto Acid',
          leftFormula: 'EtOOC—CH₂—C(=NH)—CH₂—CN',
          leftSub: 'Ester + Imine + Nitrile',
          arrowTop: 'H₃O⁺ / Δ',
          arrowBottom: 'Hydrolyze, then −2 CO₂',
          rightLabel: 'Final Products',
          rightFormula: '(CH₃)₂C=O  +  2 CO₂ + EtOH + 2 NH₃',
          rightSub: 'Via HOOC—CH₂—CO—CH₂—COOH',
          accentTone: 'horizon',
        },
        keyPoint:
          'Always count carbons after hydrolysis! A nitrile carbon (—CN) stays attached to the chain as —COOH, then leaves as CO₂ only if activated.',
      },
      {
        id: 'c2-t13-b2',
        kicker: 'Idea 2 · O₃ / H₂O₂ Followed by Heat (Δ)',
        heading: 'Oxidative ozonolysis turns C=C into —COOH and C=O fragments',
        body: 'Workup with H₂O₂ oxidizes every cleaved alkene carbon to a carboxylic acid (terminal =CH₂ becomes HCOOH → CO₂; internal =CH— becomes —COOH) and leaves disubstituted =C(R)₂ as ketones. When a 1,4-diene cleavage builds a β-keto diacid (HOOC—CH₂—CO—CH₂—COOH), heating strips 2 CO₂ to yield acetone.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cleaved 1,5-Segment',
          leftFormula: 'HOOC—CH₂—CO—CH₂—COOH',
          leftSub: '3-Oxoglutaric acid',
          arrowTop: 'Δ',
          arrowBottom: 'Double β-keto loss',
          rightLabel: 'Ketone Product',
          rightFormula: 'CH₃—CO—CH₃  +  2 CO₂↑',
          rightSub: 'Every C—CO—C—COOH loses CO₂',
          accentTone: 'sunset',
        },
        keyPoint:
          'Track total carbon count from substrate = carbons in ketones/acids + number of CO₂ molecules evolved. It catches every missed cleavage instantly.',
      },
      {
        id: 'c2-t13-b3',
        kicker: 'Idea 3 · Special Ring Cleavages',
        heading: 'Glycidic acids give aldehydes; quinoline oxidizes to nicotinic acid',
        body: 'Heating oxirane-2-carboxylic acid (glycidic acid) triggers decarboxylative epoxide opening to acetaldehyde + CO₂. Treating quinoline with hot KMnO₄ cleaves the electron-rich benzene ring to quinolinic acid (pyridine-2,3-dicarboxylic acid), whose C2 acid then undergoes selective Hammick loss of CO₂ to leave nicotinic acid.',
        visual: {
          kind: 'compare',
          leftTitle: 'Glycidic Acid + Δ',
          leftFormula: 'Oxirane-2-COOH',
          leftOutcome: '→ CH₃—CHO  +  CO₂↑',
          leftTone: 'sage',
          rightTitle: 'Quinoline + KMnO₄ / Δ',
          rightFormula: 'Pyridine-2,3-(COOH)₂',
          rightOutcome: '→ Nicotinic acid (3-COOH) + CO₂↑',
          rightTone: 'horizon',
        },
        keyPoint:
          'In quinoline oxidation, the benzene ring burns away—not the pyridine ring—and only the C2 (α) carboxyl leaves as CO₂.',
      },
    ],
    ruleSummary:
      'In tandem reactions, unmask every acid/carbonyl first (via H₃O⁺ hydrolysis or O₃/H₂O₂ cleavage), check your carbon balance, and apply β-keto, malonic, or Hammick decarboxylation to the exact intermediate formed.',
  },
};

export const C2_U1_WORKED_EXAMPLES: Readonly<
  Record<string, LessonWorkedExample>
> = {
  'we-c2-1-1': {
    id: 'we-c2-1-1',
    eyebrow: 'Guided Example · Lesson 1.1',
    title: 'Counting CO₂ Lost from a Mixed β-Keto / Malonic Ring',
    problemStatement:
      'A cyclohexanone ring carries two geminal —COOH groups at C2 and two geminal —COOH groups at C4 (2,2,4,4-tetracarboxycyclohexanone). How many moles of CO₂ evolve upon heating?',
    substrateFormula: '2,2,4,4-(COOH)₄-cyclohexanone',
    reagentAbove: 'Δ (heat)',
    reagentBelow: 'Count activated sites',
    productFormula: '4-Oxocyclohexanecarboxylic acid + 3 CO₂',
    productName: '3 moles CO₂ evolved (1 —COOH remains)',
    interactiveCheck: {
      prompt: 'How many —COOH groups leave from the C4 geminal pair?',
      choices: [
        '0 — C4 is too far from the C=O ketone',
        '1 — C4 is a malonic center, so the first loss shuts off the second',
        '2 — both leave together because the ketone activates the whole ring',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly right! C4 is NOT β to the ketone, but the two —COOH groups on C4 act as a malonic acid pair—losing 1 CO₂ leaves a single unactivated —COOH at C4.',
      wrongFeedback:
        'Look closer at C4: it carries two geminal —COOH groups (a malonic acid). One —COOH activates the other, so exactly 1 CO₂ leaves while the remaining —COOH survives.',
    },
    steps: [
      {
        label: 'Classify the C2 geminal —COOH pair',
        detail:
          'C2 sits α to the C1 ketone, so both —COOH groups at C2 are β-keto acids. Losing the first CO₂ leaves one β-keto acid, which loses a second CO₂ cleanly.',
        formulaNote: 'C2 pair: −2 CO₂  (ketone remains β to both)',
      },
      {
        label: 'Classify the C4 geminal —COOH pair',
        detail:
          'C4 is γ to the C1 ketone, so the ketone cannot accept its proton. However, the two —COOH groups at C4 form a malonic acid pair: one leaves via 6-MCTS using the other as proton acceptor.',
        formulaNote: 'C4 pair: −1 CO₂  (1 isolated —COOH stays!)',
      },
      {
        label: 'Sum CO₂ and verify final structure',
        detail:
          'Combine both sites: 2 CO₂ from C2 + 1 CO₂ from C4 = 3 moles CO₂ total. The product is 4-oxocyclohexanecarboxylic acid.',
        formulaNote: 'Total: 3 CO₂↑ + 4-oxocyclohexanecarboxylic acid',
      },
    ],
    ruleSummary:
      'Evaluate every geminal —COOH pair independently: β-keto pairs lose 2 CO₂, isolated malonic pairs lose only 1 CO₂, and Bredt-locked bridgeheads lose 0 CO₂.',
  },

  'we-c2-1-2': {
    id: 'we-c2-1-2',
    eyebrow: 'Guided Example · Lesson 1.2',
    title: 'Cascade β,γ-Unsaturated Decarboxylation & Double-Bond Tracking',
    problemStatement:
      'A cyclohex-2-ene-1,4-dicarboxylic acid carries one —COOH at C1 (labeled with ¹⁴C at the adjacent ring carbon) and one —COOH at C4. Trace how both CO₂ molecules leave upon heating.',
    substrateFormula: 'Cyclohex-2-ene-1,4-(COOH)₂',
    reagentAbove: 'Δ',
    reagentBelow: 'Sequential β,γ shift',
    productFormula: 'Cyclohexene + 2 CO₂',
    productName: 'Cyclohexene (ring ¹⁴C retained)',
    interactiveCheck: {
      prompt: 'After the first —COOH leaves from C1, where does the ring C=C move?',
      choices: [
        'It shifts from C2=C3 to C1=C2, putting the C4 acid β,γ to the new alkene',
        'It disappears completely to form a cyclopropane ring',
        'It jumps directly to C4=C5 without involving C2',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! Losing C1—COOH shifts C2=C3 to C1=C2. That immediately positions the second C4—COOH β,γ to the new C1=C2 double bond, triggering a second CO₂ loss!',
      wrongFeedback:
        'In every β,γ → α,β decarboxylation, the double bond shifts by one bond onto the carbon that lost —COOH (C2=C3 moves to C1=C2).',
    },
    steps: [
      {
        label: 'First β,γ decarboxylation at C1',
        detail:
          'C1—COOH is β,γ to the C2=C3 double bond. A 6-MCTS releases CO₂ and shifts the double bond to C1=C2 while placing H at C3.',
        formulaNote: 'Step 1: −CO₂,  C2=C3  →  C1=C2',
      },
      {
        label: 'Inspect the remaining C4—COOH',
        detail:
          'With the double bond shifted to C1=C2, the second carboxyl at C4 stays conjugated with the migrating π-system inside the cyclohexene ring, positioning it to lose CO₂ in the second concerted step.',
        formulaNote: 'Step 2: −CO₂,  new C=C shifts into cyclohexene',
      },
      {
        label: 'Confirm gas count and isotope retention',
        detail:
          'The ring ¹⁴C stays inside the cyclohexene ring throughout both shifts. Total gas evolved is 2 moles of CO₂.',
        formulaNote: 'Final product: Cyclohexene + 2 CO₂↑',
      },
    ],
    ruleSummary:
      'Every β,γ-unsaturated decarboxylation shifts the C=C one bond toward the departing —COOH—always re-check the remaining —COOH groups afterward for cascade loss.',
  },

  'we-c2-1-3': {
    id: 'we-c2-1-3',
    eyebrow: 'Guided Example · Lesson 1.3',
    title: 'One-Pot H₃O⁺ / Δ Hydrolysis of a Cyano-β-Keto Ester',
    problemStatement:
      'Methyl 1-cyano-2-oxocyclohexanecarboxylate is heated with aqueous acid (H₃O⁺ / Δ). Identify the organic product and total CO₂ evolved.',
    substrateFormula: '2-Oxocyclohexane-1-(CN)(CO₂Me)',
    reagentAbove: 'H₃O⁺ / Δ',
    reagentBelow: 'Hydrolysis + decarboxylation',
    productFormula: 'Cyclohexanone + 2 CO₂ + MeOH + NH₃',
    productName: 'Cyclohexanone',
    interactiveCheck: {
      prompt: 'After acidic hydrolysis completes (before decarboxylation), what sits at C1?',
      choices: [
        'One —COOH (from CO₂Me) and one —CONH₂ permanently trapped',
        'Two geminal —COOH groups (both β to the C2 ketone)',
        'One —CH₂OH and one —CH₂NH₂',
      ],
      correctIndex: 1,
      correctFeedback:
        'Correct! Exhaustive H₃O⁺ / Δ hydrolyzes both the methyl ester (→ —COOH + MeOH) and the nitrile (→ —COOH + NH₃), producing a geminal β-keto diacid.',
      wrongFeedback:
        'Under hot aqueous acid (H₃O⁺ / Δ), both esters AND nitriles hydrolyze all the way to carboxylic acids (—COOH), releasing MeOH and NH₃.',
    },
    steps: [
      {
        label: 'Hydrolyze both functional groups at C1',
        detail:
          '—CO₂Me hydrolyzes to —COOH + MeOH, while —CN hydrolyzes through an amide to —COOH + NH₃ (present as NH₄⁺ in acid).',
        formulaNote: 'Intermediate: 2-oxocyclohexane-1,1-dicarboxylic acid',
      },
      {
        label: 'Recognize the β-keto gem-diacid',
        detail:
          'C1 sits α to the C2 ketone carbonyl, so BOTH newly formed —COOH groups are β-keto acids capable of 6-MCTS decarboxylation.',
        formulaNote: 'First −CO₂ → 2-oxocyclohexanecarboxylic acid',
      },
      {
        label: 'Complete the second decarboxylation',
        detail:
          'Heating drives off the second CO₂ through the cyclohexenol intermediate, furnishing cyclohexanone as the sole ring product.',
        formulaNote: 'Final: Cyclohexanone + 2 CO₂↑ + MeOH + NH₄⁺',
      },
    ],
    ruleSummary:
      'Hot aqueous acid (H₃O⁺ / Δ) converts —CN and —CO₂R completely to —COOH before decarboxylation—count every β-keto acid created by hydrolysis.',
  },
};
