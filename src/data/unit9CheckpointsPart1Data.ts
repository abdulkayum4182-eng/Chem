import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 9 — Chapter Synthesis Checkpoints 1–3 (18 Exam-Style Problems):
 *   CP1: Ethers, Williamson Synthesis, HI Cleavage & Dehydration (6 problems)
 *   CP2: Selective Oxidizers, Alkene Hydration Triad & Phenetole/Grignard (6 problems)
 *   CP3: Epoxides, Pinacol–Pinacolone, Lucas Kinetics & Bredt's Rule (6 problems)
 */
export const UNIT9_CP1_TO_CP3_QUESTIONS: readonly McqQuestion[] = [
  /* ==================== CHECKPOINT 1: ETHERS, HI & DEHYDRATION ==================== */
  {
    id: 'cp1-q1-catechol-resorcinol-quinol',
    pdfNumber: 'CP1-1',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Dihydric Phenol Isomers & Steam-Volatility Intramolecular H-Bonding',
    prompt:
      'Match the three benzene-diol isomers catechol, resorcinol, and quinol (hydroquinone) correctly, and identify which ortho-hydroxy phenol shows the lowest boiling point due to intramolecular H-bonding.',
    promptVisualKey: 'u91-q1-prompt',
    solutionVisualKey: 'u91-q1-sol',
    options: [
      {
        letter: 'A',
        label: '1,2 = Catechol, 1,3 = Resorcinol, 1,4 = Quinol; ortho isomer (Catechol / o-nitrophenol) is steam-volatile',
        visualKey: 'u91-q1-opt-a',
      },
      {
        letter: 'B',
        label: '1,2 = Resorcinol, 1,3 = Catechol, 1,4 = Quinol; para isomer is steam-volatile',
        visualKey: 'u91-q1-opt-b',
      },
      {
        letter: 'C',
        label: '1,2 = Quinol, 1,3 = Catechol, 1,4 = Resorcinol; meta isomer is steam-volatile',
        visualKey: 'u91-q1-opt-c',
      },
      {
        letter: 'D',
        label: '1,2 = Catechol, 1,3 = Quinol, 1,4 = Resorcinol; 1,4 isomer forms intramolecular H-bonds',
        visualKey: 'u91-q1-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Think alphabetically in positional order 1,2 → 1,3 → 1,4 (Catechol, Resorcinol, Quinol) and recall which geometry allows a 5- or 6-membered internal chelate H-bond.',
    verdict:
      'Benzene-1,2-diol is catechol, 1,3-diol is resorcinol, and 1,4-diol is quinol; only the ortho (1,2) arrangement closes an internal H-bond ring and weakens intermolecular association.',
    solutionSteps: [
      'Positional nomenclature: benzene-1,2-diol = Catechol; benzene-1,3-diol = Resorcinol; benzene-1,4-diol = Quinol (hydroquinone).',
      'Ortho-substituted phenols (catechol, o-nitrophenol, salicylaldehyde) form closed 5- or 6-membered intramolecular hydrogen bonds, lowering intermolecular attraction and boosting steam volatility.',
      'Meta and para isomers (resorcinol, quinol, p-nitrophenol) are too far apart to chelate internally, so they polymerize via intermolecular H-bonds and boil higher.',
    ],
    trapNote:
      'Do not mix up cresols (methylphenols) with dihydric phenols: o/m/p-cresol each have one —OH and one —CH₃, whereas catechol/resorcinol/quinol carry TWO —OH groups.',
  },
  {
    id: 'cp1-q2-williamson-tertbutyl-ethyl',
    pdfNumber: 'CP1-2',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Williamson Synthesis Pair Selection for tert-Butyl Ethyl Ether',
    prompt:
      'To synthesize tert-butyl ethyl ether ((CH₃)₃C—O—CH₂CH₃) in high yield by Williamson synthesis, which alkoxide + alkyl halide combination MUST be chosen?',
    promptVisualKey: 'u91-q2-prompt',
    solutionVisualKey: 'u91-q2-sol',
    options: [
      {
        letter: 'A',
        label: '(CH₃)₃C—O⁻Na⁺  +  CH₃CH₂—Br  (clean Sₙ2)',
        visualKey: 'u91-q2-opt-a',
      },
      {
        letter: 'B',
        label: 'CH₃CH₂—O⁻Na⁺  +  (CH₃)₃C—Br  (gives ether cleanly)',
        visualKey: 'u91-q2-opt-b',
      },
      {
        letter: 'C',
        label: 'Ph—O⁻Na⁺  +  (CH₃)₃C—Br  (Sₙ2 on 3° carbon)',
        visualKey: 'u91-q2-opt-c',
      },
      {
        letter: 'D',
        label: 'CH₃CH₂—OH  +  (CH₃)₃C—Cl  at 25 °C neutral pH',
        visualKey: 'u91-q2-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Williamson ether synthesis is an Sₙ2 displacement — put the bulky 3° group on the NUCLEOPHILE (alkoxide) and keep the ELECTROPHILE (R—X) primary or methyl!',
    verdict:
      'Sodium tert-butoxide ((CH₃)₃C—O⁻Na⁺) attacks primary ethyl bromide (CH₃CH₂Br) smoothly via Sₙ2 to give tert-butyl ethyl ether without elimination.',
    solutionSteps: [
      'Rule of Williamson Sₙ2: the alkyl halide R—X MUST be 1° (or methyl / allylic / benzylic) so backside attack beats E2 elimination.',
      'Combining CH₃CH₂O⁻ with 3° (CH₃)₃C—Br fails completely by E2 dehydrohalogenation, forming isobutene (CH₂=C(CH₃)₂) + EtOH instead of ether.',
      'Reversing polarity so bulky (CH₃)₃CO⁻ acts as the nucleophile on unhindered CH₃CH₂Br forces clean Sₙ2 substitution in high yield.',
    ],
    trapNote:
      'Aryl halides (Ar—Br) and vinyl halides also FAIL in Williamson Sₙ2 — to make anisole (PhOMe), always use PhO⁻Na⁺ + CH₃I, never PhBr + CH₃O⁻.',
  },
  {
    id: 'cp1-q3-hi-cleavage-anisole-tbu',
    pdfNumber: 'CP1-3',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Concentrated HI Cleavage: Aryl tert-Butyl Ether vs. Anisole',
    prompt:
      'Compare the cleavage of anisole (Ph—O—CH₃) and tert-butyl phenyl ether (Ph—O—C(CH₃)₃) with 1 equivalent of anhydrous HI. Predict the mechanism and products of tert-butyl phenyl ether.',
    promptVisualKey: 'u91-q3-prompt',
    solutionVisualKey: 'u91-q3-sol',
    options: [
      {
        letter: 'A',
        label: 'Sₙ1 path → Ph—OH + (CH₃)₃C—I  (3° carbocation controls)',
        visualKey: 'u91-q3-opt-a',
      },
      {
        letter: 'B',
        label: 'Sₙ2 path on phenyl → Ph—I + (CH₃)₃C—OH',
        visualKey: 'u91-q3-opt-b',
      },
      {
        letter: 'C',
        label: 'Sₙ2 attack on tert-butyl carbon → Ph—I + isobutene',
        visualKey: 'u91-q3-opt-c',
      },
      {
        letter: 'D',
        label: 'No reaction because both sides block Sₙ2 attack',
        visualKey: 'u91-q3-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Once ether oxygen is protonated, an sp² Ph—O bond NEVER breaks — and any 3°, benzylic, or allylic partner ionizes via Sₙ1 to the stable carbocation!',
    verdict:
      'Protonated Ph—OH⁺—C(CH₃)₃ rapidly ionizes via Sₙ1 to expel neutral phenol and the stable 3° tert-butyl cation, which traps I⁻ to give (CH₃)₃C—I + PhOH.',
    solutionSteps: [
      'Aryl C(sp²)—O bonds have partial double-bond character from lone-pair resonance and reject both Sₙ2 backside attack and unstable phenyl cation Sₙ1.',
      'For anisole (Ph—O—CH₃), I⁻ attacks the unhindered CH₃ group via Sₙ2 → Ph—OH + CH₃I.',
      'For Ph—O—C(CH₃)₃, protonation on O triggers rapid Sₙ1 dissociation of the 3° C—O bond → PhOH + (CH₃)₃C⁺ → PhOH + (CH₃)₃C—I.',
    ],
    trapNote:
      'Even with EXCESS hot HI, phenol (PhOH) does NOT convert to iodobenzene (PhI)! Aryl C(sp²)—OH resists nucleophilic displacement by I⁻.',
  },
  {
    id: 'cp1-q4-hi-excess-benzyl-methyl',
    pdfNumber: 'CP1-4',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'multiple',
    title: 'Benzyl Methyl Ether with Cold (1 eq) vs. Hot Excess HI',
    prompt:
      'Benzyl methyl ether (Ph—CH₂—O—CH₃) is treated with 1 equivalent of cold anhydrous HI (Route 1) and separately with EXCESS hot concentrated HI (Route 2). Select ALL true product statements.',
    promptVisualKey: 'u91-q4-prompt',
    solutionVisualKey: 'u91-q4-sol',
    options: [
      {
        letter: 'A',
        label: 'Route 1 (1 eq HI) follows Sₙ1 at benzylic C → Ph—CH₂—I + CH₃OH',
        visualKey: 'u91-q4-opt-a',
      },
      {
        letter: 'B',
        label: 'Route 2 (excess HI, Δ) converts both fragments → Ph—CH₂—I + CH₃—I',
        visualKey: 'u91-q4-opt-b',
      },
      {
        letter: 'C',
        label: 'Route 1 (1 eq HI) follows Sₙ2 at methyl → Ph—CH₂—OH + CH₃I',
        visualKey: 'u91-q4-opt-c',
      },
      {
        letter: 'D',
        label: 'Benzyl cation resonance stabilizes Sₙ1 cleavage over methyl Sₙ2',
        visualKey: 'u91-q4-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'D'],
    hint: 'Whenever ONE side of an ether can form a 3°, benzylic, or allylic carbocation, 1 eq HI switches from Sₙ2 to Sₙ1 so the iodide lands on that stabilized carbon!',
    verdict:
      'Benzylic resonance makes C—O cleavage Sₙ1-like: 1 eq HI gives PhCH₂I + CH₃OH, while excess hot HI converts the released CH₃OH into CH₃I as well.',
    solutionSteps: [
      'Check carbocation stability on both sides of Ph—CH₂—O—CH₃: benzylic PhCH₂⁺ is resonance-stabilized, triggering Sₙ1/borderline cleavage at the benzylic C—O bond.',
      'With 1 eq HI (Route 1), I⁻ captures the benzylic site to form benzyl iodide (Ph—CH₂—I) + methanol (CH₃OH).',
      'With excess hot HI (Route 2), CH₃OH is protonated and displaced via Sₙ2 by a second I⁻, leaving Ph—CH₂—I + CH₃I + H₂O.',
    ],
    trapNote:
      'Contrast Ph—O—CH₃ (sp² carbon — Sₙ1 impossible, so Sₙ2 gives PhOH + CH₃I) against Ph—CH₂—O—CH₃ (sp³ benzylic carbon — Sₙ1 gives PhCH₂I + CH₃OH!).',
  },
  {
    id: 'cp1-q5-ethanol-413k-443k',
    pdfNumber: 'CP1-5',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Temperature-Controlled Ethanol Dehydration: 413 K vs. 443 K',
    prompt:
      'Ethanol reacts with concentrated H₂SO₄ at 413 K (140 °C) to give major product P, and at 443 K (170 °C) to give major product Q. Identify P, Q, and their mechanisms.',
    promptVisualKey: 'u91-q5-prompt',
    solutionVisualKey: 'u91-q5-sol',
    options: [
      {
        letter: 'A',
        label: 'P = Et—O—Et (Sₙ2 substitution) at 413 K;  Q = CH₂=CH₂ (E1/E2 elimination) at 443 K',
        visualKey: 'u91-q5-opt-a',
      },
      {
        letter: 'B',
        label: 'P = CH₂=CH₂ at 413 K;  Q = Et—O—Et at 443 K',
        visualKey: 'u91-q5-opt-b',
      },
      {
        letter: 'C',
        label: 'P = EtOSO₃H at 413 K;  Q = Et—O—Et at 443 K',
        visualKey: 'u91-q5-opt-c',
      },
      {
        letter: 'D',
        label: 'Both 413 K and 443 K give CH₂=CH₂ with excess ethanol',
        visualKey: 'u91-q5-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Higher temperature favors entropy-driven elimination (ΔS > 0, breaking 1 molecule into alkene + H₂O), whereas lower temperature favors bimolecular Sₙ2 ether coupling.',
    verdict:
      'At 413 K, a second ethanol molecule displaces H₂O via Sₙ2 to yield diethyl ether; at 443 K, elimination dominates to yield ethene.',
    solutionSteps: [
      'Both pathways begin with protonation of ethanol to Et—OH₂⁺.',
      'At 413 K (excess alcohol, moderate heat), unprotonated EtOH attacks Et—OH₂⁺ by Sₙ2 → diethyl ether (Et—O—Et).',
      'At 443 K (higher temperature, ΔG = ΔH − TΔS favors positive ΔS), elimination of H₂O dominates → ethene (CH₂=CH₂).',
    ],
    trapNote:
      'Unsymmetrical 1° + 3° ether synthesis CANNOT use H₂SO₄ at 413 K reliably because 3° alcohols rapidly undergo E1 elimination to alkenes instead of Sₙ2.',
  },
  {
    id: 'cp1-q6-neopentyl-dehydration-shift',
    pdfNumber: 'CP1-6',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acid-Catalyzed Dehydration with 1,2-Methyl Shift (Neopentyl Alcohol)',
    prompt:
      'When 2,2-dimethylpropan-1-ol (neopentyl alcohol, (CH₃)₃C—CH₂OH) is heated with concentrated H₂SO₄ at 443 K, what major alkene is isolated?',
    promptVisualKey: 'u91-q6-prompt',
    solutionVisualKey: 'u91-q6-sol',
    options: [
      {
        letter: 'A',
        label: '2-Methylbut-2-ene (via 1,2-CH₃ shift → 3° cation → Zaitsev alkene)',
        visualKey: 'u91-q6-opt-a',
      },
      {
        letter: 'B',
        label: '3,3-Dimethylbut-1-ene (no skeletal change)',
        visualKey: 'u91-q6-opt-b',
      },
      {
        letter: 'C',
        label: '2-Methylbut-1-ene (Hofmann terminal alkene major)',
        visualKey: 'u91-q6-opt-c',
      },
      {
        letter: 'D',
        label: 'No alkene forms because neopentyl carbon has no β-hydrogen',
        visualKey: 'u91-q6-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Even though neopentyl alcohol has NO β-hydrogen on C2, concerted loss of H₂O + 1,2-methyl shift generates a stable 3° carbocation!',
    verdict:
      'Loss of H₂O coupled with a 1,2-methyl shift generates the 3° tert-pentyl carbocation, which loses a β-proton via Zaitsev’s rule to yield trisubstituted 2-methylbut-2-ene.',
    solutionSteps: [
      'Protonating (CH₃)₃C—CH₂OH gives a primary leaving group with zero β-hydrogens on the quaternary carbon.',
      'As H₂O departs, a concerted 1,2-CH₃ shift forms the stable 3° carbocation (CH₃)₂C⁺—CH₂CH₃.',
      'Deprotonation removes the internal CH₂ proton (Zaitsev regioselectivity) to give the more substituted trisubstituted alkene: 2-methylbut-2-ene.',
    ],
    trapNote:
      'To avoid carbocation rearrangements when dehydrating neopentyl-like alcohols, chemists use POCl₃/pyridine (E2 only if β-H exists) or Chugaev/xanthate pyrolysis.',
  },

  /* ==================== CHECKPOINT 2: SELECTIVE OXIDIZERS, HBO & OMDM ==================== */
  {
    id: 'cp2-q1-3me-butene-triad',
    pdfNumber: 'CP2-1',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Alkene Hydration Triad on 3-Methylbut-1-ene',
    prompt:
      '3-Methylbut-1-ene ((CH₃)₂CH—CH=CH₂) is hydrated by three routes: (1) dil. H₂SO₄, (2) Hg(OAc)₂/THF–H₂O then NaBH₄ (OMDM), and (3) B₂H₆/THF then H₂O₂/OH⁻ (HBO). Identify the three major alcohols.',
    promptVisualKey: 'u92-q1-prompt',
    solutionVisualKey: 'u92-q1-sol',
    options: [
      {
        letter: 'A',
        label: 'H₂SO₄ → 2-methylbutan-2-ol (shift);  OMDM → 3-methylbutan-2-ol;  HBO → 3-methylbutan-1-ol',
        visualKey: 'u92-q1-opt-a',
      },
      {
        letter: 'B',
        label: 'H₂SO₄ → 3-methylbutan-2-ol;  OMDM → 2-methylbutan-2-ol;  HBO → 3-methylbutan-1-ol',
        visualKey: 'u92-q1-opt-b',
      },
      {
        letter: 'C',
        label: 'All three give 3-methylbutan-2-ol because it is Markovnikov',
        visualKey: 'u92-q1-opt-c',
      },
      {
        letter: 'D',
        label: 'H₂SO₄ → 3-methylbutan-1-ol;  OMDM → 3-methylbutan-1-ol;  HBO → 2-methylbutan-2-ol',
        visualKey: 'u92-q1-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Only free-carbocation H₂SO₄ hydration rearranges (2° → 3° via 1,2-hydride shift); bridged mercurinium (OMDM) prevents shifts, and HBO reverses regioselectivity.',
    verdict:
      'Acidic hydration rearranges to 3° 2-methylbutan-2-ol, OMDM stops at unrearranged Markovnikov 3-methylbutan-2-ol, and HBO gives anti-Markovnikov 3-methylbutan-1-ol.',
    solutionSteps: [
      'Dilute H₂SO₄ forms a 2° carbocation that undergoes an immediate 1,2-H⁻ shift to the 3° cation → 2-methylbutan-2-ol.',
      'Oxymercuration–demercuration (OMDM) passes through a cyclic mercurinium ion that suppresses rearrangements → 3-methylbutan-2-ol (Markovnikov, zero shift).',
      'Hydroboration–oxidation (HBO) places —BH₂ then —OH at the less hindered terminal carbon → 3-methylbutan-1-ol (anti-Markovnikov).',
    ],
    trapNote:
      'Never draw a 1,2-hydride or 1,2-methyl shift in OMDM! The bridged mercurinium ring locks the carbon skeleton.',
  },
  {
    id: 'cp2-q2-hbo-stereochem-cyclohexene',
    pdfNumber: 'CP2-2',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'multiple',
    title: 'Hydroboration–Oxidation Regioselectivity & Syn Stereochemistry',
    prompt:
      '1-Methylcyclohexene reacts with (1) BD₃ / THF followed by (2) H₂O₂ / NaOH. Select ALL accurate statements about the product alcohol.',
    promptVisualKey: 'u92-q2-prompt',
    solutionVisualKey: 'u92-q2-sol',
    options: [
      {
        letter: 'A',
        label: 'D adds to C1 and —OH ends up on C2 (anti-Markovnikov)',
        visualKey: 'u92-q2-opt-a',
      },
      {
        letter: 'B',
        label: 'D and —OH end up CIS to each other (net SYN addition, giving trans-2-methylcyclohexanol + enantiomer)',
        visualKey: 'u92-q2-opt-b',
      },
      {
        letter: 'C',
        label: 'H₂O₂/OH⁻ oxidizes C—B with 100% RETENTION of configuration at C2',
        visualKey: 'u92-q2-opt-c',
      },
      {
        letter: 'D',
        label: 'D and —OH add ANTI across the ring, giving cis-2-methylcyclohexanol',
        visualKey: 'u92-q2-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Concerted 4-center syn addition puts —B at C2 and —D at C1 on the SAME face; H₂O₂/OH⁻ replaces B with OH with complete retention of configuration.',
    verdict:
      'Hydroboration installs —D at C1 and —B at C2 syn on the same face, and H₂O₂/OH⁻ replaces B with OH with retention — making —OH cis to —D (and trans to —CH₃).',
    solutionSteps: [
      'Borane (BD₃) undergoes concerted 4-membered syn addition across C1=C2: boron attaches to the less substituted C2 and deuterium attaches to C1 on the SAME ring face.',
      'Because —D and —B sit on the same face, the —CH₃ on C1 is pushed to the opposite face relative to —B.',
      'Alkaline H₂O₂ triggers a 1,2-alkyl shift onto oxygen with 100% stereochemical retention, keeping —OH cis to —D (and trans to —CH₃).',
    ],
    trapNote:
      'Read carefully: —OH and —D are CIS to each other (syn addition), which forces —OH and —CH₃ to be TRANS in trans-2-methylcyclohexanol!',
  },
  {
    id: 'cp2-q3-mno2-allylic-benzylic',
    pdfNumber: 'CP2-3',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Chemoselective Oxidation with Activated MnO₂ on Polyols',
    prompt:
      'A triol carries one benzylic —OH (Ar—CH₂OH), one allylic 2° —OH (C=C—CH(OH)Me), and one saturated 1° —OH (—CH₂CH₂OH). What happens on treatment with excess activated MnO₂ at 25 °C?',
    promptVisualKey: 'u92-q3-prompt',
    solutionVisualKey: 'u92-q3-sol',
    options: [
      {
        letter: 'A',
        label: 'BOTH the benzylic 1° —OH (→ —CHO) and allylic 2° —OH (→ α,β-ketone) oxidize; saturated —CH₂CH₂OH stays intact',
        visualKey: 'u92-q3-opt-a',
      },
      {
        letter: 'B',
        label: 'All three alcohols oxidize all the way to —COOH / ketones',
        visualKey: 'u92-q3-opt-b',
      },
      {
        letter: 'C',
        label: 'ONLY the saturated 1° —OH oxidizes to an aldehyde',
        visualKey: 'u92-q3-opt-c',
      },
      {
        letter: 'D',
        label: 'ONLY the allylic —OH oxidizes; benzylic —OH stays intact',
        visualKey: 'u92-q3-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Activated MnO₂ is a radical/surface-selective oxidant that targets ONLY π-activated (allylic, benzylic, or propargylic) C—OH bonds and stops at aldehyde/ketone.',
    verdict:
      'Activated MnO₂ selectively oxidizes BOTH allylic and benzylic alcohols to carbonyls while leaving unactivated saturated alcohols untouched.',
    solutionSteps: [
      'Activated MnO₂ stabilizes the radical intermediate formed at C—H α to an alkene (allylic) or aromatic ring (benzylic).',
      'Hence Ar—CH₂OH stops cleanly at Ar—CHO, and C=C—CH(OH)Me oxidizes to C=C—C(=O)Me.',
      'The unactivated saturated —CH₂CH₂OH lacks π-stabilization and remains completely unreacted under mild MnO₂.',
    ],
    trapNote:
      'MnO₂ oxidizes BOTH allylic and benzylic alcohols (not just one of them!) and NEVER over-oxidizes an aldehyde to a carboxylic acid.',
  },
  {
    id: 'cp2-q4-hot-cu-300c-classes',
    pdfNumber: 'CP2-4',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Vapors Over Hot Copper at 573 K (300 °C): 1° vs. 2° vs. 3° Alcohols',
    prompt:
      'Three alcohols — propan-1-ol (1°), propan-2-ol (2°), and 2-methylpropan-2-ol (3°) — are individually passed as vapors over heated Cu at 573 K (300 °C). Identify the three products.',
    promptVisualKey: 'u92-q4-prompt',
    solutionVisualKey: 'u92-q4-sol',
    options: [
      {
        letter: 'A',
        label: '1° → Propanal (−H₂);  2° → Propanone (−H₂);  3° → Isobutene (−H₂O, dehydration!)',
        visualKey: 'u92-q4-opt-a',
      },
      {
        letter: 'B',
        label: '1° → Propanoic acid;  2° → Propanone;  3° → No reaction',
        visualKey: 'u92-q4-opt-b',
      },
      {
        letter: 'C',
        label: 'All three alcohols dehydrate to alkenes over Cu at 573 K',
        visualKey: 'u92-q4-opt-c',
      },
      {
        letter: 'D',
        label: '1° → Propene;  2° → Propene;  3° → tert-Butyl radical',
        visualKey: 'u92-q4-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: '1° and 2° alcohols possess an α-H on the carbinol carbon, allowing dehydrogenation (−H₂); 3° alcohols have ZERO α-H, so hot Cu forces dehydration (−H₂O) instead!',
    verdict:
      'Over Cu at 573 K, 1° and 2° alcohols lose H₂ to give an aldehyde and ketone respectively, whereas 3° alcohols lack an α-H and dehydrate to an alkene.',
    solutionSteps: [
      'Propan-1-ol (1°) loses H₂ across C—H and O—H → Propanal (CH₃CH₂CHO).',
      'Propan-2-ol (2°) loses H₂ across C—H and O—H → Propanone (CH₃COCH₃).',
      '2-Methylpropan-2-ol (3°) has NO α-hydrogen on the C—OH carbon, so instead of dehydrogenation it undergoes E1/surface dehydration (−H₂O) → 2-methylpropene (isobutene).',
    ],
    trapNote:
      'Contrast Hot Cu/573 K against aqueous Jones/KMnO₄: in cold aqueous Cr(VI)/Mn(VII), 3° alcohols give NO reaction, whereas over hot Cu at 573 K they dehydrate to an alkene!',
  },
  {
    id: 'cp2-q5-phenetole-excess-hi',
    pdfNumber: 'CP2-5',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Phenetole Cleavage & Subsequent Kolbe Carboxylation',
    prompt:
      'Phenetole (ethoxybenzene, Ph—O—CH₂CH₃) is heated with excess conc. HI to yield aromatic product P and alkyl halide Q. Aromatic P is then treated with NaOH followed by CO₂ (400 K, 4–7 atm) and H⁺ to give R. Identify P, Q, and R.',
    promptVisualKey: 'u92-q5-prompt',
    solutionVisualKey: 'u92-q5-sol',
    options: [
      {
        letter: 'A',
        label: 'P = Phenol,  Q = CH₃CH₂I,  R = Salicylic acid (o-hydroxybenzoic acid)',
        visualKey: 'u92-q5-opt-a',
      },
      {
        letter: 'B',
        label: 'P = Iodobenzene,  Q = CH₃CH₂OH,  R = Benzoic acid',
        visualKey: 'u92-q5-opt-b',
      },
      {
        letter: 'C',
        label: 'P = Phenol,  Q = CH₃CH₂OH,  R = Aspirin',
        visualKey: 'u92-q5-opt-c',
      },
      {
        letter: 'D',
        label: 'P = Phenol,  Q = CH₃CH₂I,  R = Salicylaldehyde',
        visualKey: 'u92-q5-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'I⁻ performs Sₙ2 on the sp³ ethyl carbon of phenetole (leaving phenol intact), then NaOH + CO₂ at 400 K is Kolbe’s carboxylation!',
    verdict:
      'Phenetole cleaves via Sₙ2 at ethyl to give phenol [P] and ethyl iodide [Q]; Kolbe carboxylation of sodium phenoxide then produces salicylic acid [R].',
    solutionSteps: [
      'Protonation of phenetole gives Ph—OH⁺—CH₂CH₃. Because the aryl C(sp²)—O bond will not cleave, I⁻ attacks CH₂CH₃ via Sₙ2 → Phenol [P] + CH₃CH₂I [Q].',
      'Treating phenol [P] with NaOH gives sodium phenoxide, which undergoes ortho-chelated Kolbe carboxylation with CO₂ at 400 K, 4–7 atm, followed by acidification → Salicylic acid [R].',
      'Note: Salicylaldehyde requires Reimer–Tiemann (CHCl₃/NaOH), and Aspirin requires a subsequent Ac₂O acetylation step.',
    ],
    trapNote:
      'Excess HI converts aliphatic alcohols to alkyl iodides, NOT phenol to iodobenzene.',
  },
  {
    id: 'cp2-q6-grignard-prochiral-inversion',
    pdfNumber: 'CP2-6',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Grignard Stereochemistry: Prochiral Aldehyde vs. Chiral Epoxide',
    prompt:
      'Compare two reactions: (1) Benzaldehyde (Ph—CHO) + CH₃MgBr then H₃O⁺, and (2) (R)-2-methyloxirane + EtMgBr (1 eq, CuI cat.) then H₃O⁺. Predict the optical activity of products X and Y.',
    promptVisualKey: 'u92-q6-prompt',
    solutionVisualKey: 'u92-q6-sol',
    options: [
      {
        letter: 'A',
        label: 'X = Racemic (±) 1-phenylethanol (achiral planar C=O);  Y = Optically active single enantiomer (less-hindered C3 attack preserves C2 stereo)',
        visualKey: 'u92-q6-opt-a',
      },
      {
        letter: 'B',
        label: 'Both X and Y are racemic (±) mixtures',
        visualKey: 'u92-q6-opt-b',
      },
      {
        letter: 'C',
        label: 'X = Single (R)-enantiomer;  Y = Racemic mixture',
        visualKey: 'u92-q6-opt-c',
      },
      {
        letter: 'D',
        label: 'Y attacks the more-hindered C2 with racemization',
        visualKey: 'u92-q6-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Planar sp² aldehydes get attacked equally from Re and Si faces (50:50 racemate), whereas basic EtMgBr opens chiral 2-methyloxirane cleanly at unhindered C3 without breaking the chiral C2—O bond!',
    verdict:
      'Attack on planar PhCHO generates a 50:50 racemate X, while basic nucleophilic Sₙ2 opening of (R)-2-methyloxirane at C3 leaves the C2 stereocenter untouched, preserving optical activity in Y.',
    solutionSteps: [
      'In (1), benzaldehyde is trigonal planar (sp²) with no chiral catalyst, so CH₃MgBr attacks Re and Si faces equally → (±)-1-phenylethanol (optically inactive racemate).',
      'In (2), basic EtMgBr/CuI opens the epoxide via Sₙ2 exclusively at the less hindered CH₂ carbon (C3).',
      'Because no bond to the stereocenter C2 is broken, the chiral center remains intact as a single optically active enantiomer: (R)-pentan-2-ol.',
    ],
    trapNote:
      'Always check WHICH carbon of a chiral epoxide is attacked! If attack happens at the primary CH₂ carbon, the chiral C2 stays completely unperturbed.',
  },

  /* ==================== CHECKPOINT 3: EPOXIDES, PINACOL & LUCAS ==================== */
  {
    id: 'cp3-q1-epoxide-14c-acid-vs-base',
    pdfNumber: 'CP3-1',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: '¹⁴C-Labeled Unsymmetrical Epoxide: Acidic vs. Basic Opening',
    prompt:
      '2,2-Dimethyloxirane is isotopically labeled with ¹⁴C (*C) at the tertiary ring carbon (C2) and treated separately with (1) NaOCH₃ / CH₃OH and (2) cat. H₂SO₄ / CH₃OH. Where does the —OCH₃ attach in each product?',
    promptVisualKey: 'u93-q1-prompt',
    solutionVisualKey: 'u93-q1-sol',
    options: [
      {
        letter: 'A',
        label: 'Base (NaOMe): —OMe at CH₂ (less hindered);  Acid (H⁺/MeOH): —OMe at *C(Me)₂ (more substituted δ⁺)',
        visualKey: 'u93-q1-opt-a',
      },
      {
        letter: 'B',
        label: 'Base (NaOMe): —OMe at *C(Me)₂;  Acid (H⁺/MeOH): —OMe at CH₂',
        visualKey: 'u93-q1-opt-b',
      },
      {
        letter: 'C',
        label: 'Both basic and acidic methanolysis place —OMe at unhindered CH₂',
        visualKey: 'u93-q1-opt-c',
      },
      {
        letter: 'D',
        label: 'Both basic and acidic methanolysis place —OMe at *C(Me)₂',
        visualKey: 'u93-q1-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Basic nucleophiles obey sterics (attacking less hindered CH₂ via pure Sₙ2); protonated epoxides build strong δ⁺ on the 3° *C carbon, pulling weak MeOH there via Sₙ1-like Sₙ2!',
    verdict:
      'Under basic NaOMe/MeOH, methoxide attacks the less hindered CH₂ carbon; under acidic H⁺/MeOH, methanol attacks the more substituted *C(Me)₂ carbon carrying greater δ⁺ character.',
    solutionSteps: [
      'Basic route (NaOCH₃/CH₃OH): Strong nucleophile CH₃O⁻ attacks the sterically unhindered primary CH₂ carbon via pure Sₙ2 → (CH₃)₂*C(OH)—CH₂OCH₃.',
      'Acidic route (H₂SO₄/CH₃OH): Protonating the epoxide weakens the C—O bond to the 3° carbon most, placing a large δ⁺ on *C(CH₃)₂.',
      'Weak nucleophile CH₃OH therefore attacks *C(CH₃)₂ with inversion (loose Sₙ2 transition state) → (CH₃)₂*C(OCH₃)—CH₂OH.',
    ],
    trapNote:
      'Both acid- and base-catalyzed epoxide openings proceed with 100% backside inversion (anti stereochemistry) at the attacked carbon — ONLY the regioselectivity flips when one carbon is 3° or benzylic!',
  },
  {
    id: 'cp3-q2-pinacol-unsymmetrical-ph-me',
    pdfNumber: 'CP3-2',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Unsymmetrical Pinacol–Pinacolone Rearrangement (Carbocation First!)',
    prompt:
      '1,1-Diphenyl-2-methylpropane-1,2-diol (Ph₂C(OH)—C(OH)Me₂) is heated with dilute H₂SO₄. Predict the major pinacolone ketone.',
    promptVisualKey: 'u93-q2-prompt',
    solutionVisualKey: 'u93-q2-sol',
    options: [
      {
        letter: 'A',
        label: '3-Methyl-3,3-diphenylbutan-2-one (Ph₂C⁺ forms first, then —CH₃ shifts onto Ph₂C⁺)',
        visualKey: 'u93-q2-opt-a',
      },
      {
        letter: 'B',
        label: '2-Methyl-1,2-diphenylpropan-1-one (Me₂C⁺ forms first, then —Ph shifts)',
        visualKey: 'u93-q2-opt-b',
      },
      {
        letter: 'C',
        label: 'Equal 50 : 50 mixture because Ph > Me in migratory aptitude',
        visualKey: 'u93-q2-opt-c',
      },
      {
        letter: 'D',
        label: 'Ph₂C=C(Me)₂ conjugated diene via double dehydration',
        visualKey: 'u93-q2-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Always pick the MORE STABLE carbocation FIRST (dibenzhydryl Ph₂C⁺ >> 3° alkyl Me₂C⁺) before checking migratory aptitude of the neighbor!',
    verdict:
      'Protonation and dehydration occur exclusively at Ph₂C(OH)— to form the resonance-stabilized Ph₂C⁺ cation, forcing a 1,2-methyl shift from —C(OH)Me₂ to give Ph₂MeC—C(=O)Me.',
    solutionSteps: [
      'Step 1 (Pick which —OH leaves): Protonating Ph₂C(OH)— generates the doubly benzylic carbocation Ph₂C⁺—C(OH)Me₂, far more stable than Me₂C⁺.',
      'Step 2 (Shift from the remaining alcohol carbon): The adjacent —C(OH)Me₂ carbon ONLY carries methyl groups, so —CH₃ MUST migrate onto Ph₂C⁺.',
      'Step 3 (Deprotonation): The resulting protonated ketone Ph₂(Me)C—C(=OH⁺)Me loses H⁺ to yield Ph₂(Me)C—C(=O)Me.',
    ],
    trapNote:
      'Classic trap: "Ph > Me" applies ONLY when comparing TWO groups sitting on the SAME adjacent carbon (symmetrical pinacol or migrating toward an already chosen cation), NEVER when deciding which —OH leaves first!',
  },
  {
    id: 'cp3-q3-lucas-turbidity-order',
    pdfNumber: 'CP3-3',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Lucas Reagent (ZnCl₂ / conc. HCl) Turbidity Kinetics',
    prompt:
      'Equal moles of four alcohols — (I) benzyl alcohol, (II) 2-methylpropan-2-ol, (III) butan-2-ol, and (IV) butan-1-ol — are shaken with Lucas reagent (anhydrous ZnCl₂ / conc. HCl) at 25 °C. Rank them from fastest to slowest cloudiness.',
    promptVisualKey: 'u93-q3-prompt',
    solutionVisualKey: 'u93-q3-sol',
    options: [
      {
        letter: 'A',
        label: '3° t-BuOH ≈ Benzyl alcohol (immediate)  >  Butan-2-ol (5–10 min)  >>  Butan-1-ol (no cloudiness at 25 °C)',
        visualKey: 'u93-q3-opt-a',
      },
      {
        letter: 'B',
        label: 'Butan-1-ol (immediate)  >  Butan-2-ol  >  2-Methylpropan-2-ol',
        visualKey: 'u93-q3-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzyl alcohol (no reaction at 25 °C)  <  Butan-1-ol (5 min)',
        visualKey: 'u93-q3-opt-c',
      },
      {
        letter: 'D',
        label: 'Butan-2-ol (immediate)  >  2-Methylpropan-2-ol (5 min)',
        visualKey: 'u93-q3-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Lucas test rate tracks Sₙ1 carbocation stability (ZnCl₂ turns —OH into a leaving group): 3° / benzylic / allylic react immediately, 2° takes minutes, and 1° stays clear cold!',
    verdict:
      'Both 3° tert-butanol and benzylic alcohol form ultra-stable carbocations for immediate turbidity; 2° butan-2-ol clouds in 5–10 min, while 1° butan-1-ol stays clear at 25 °C.',
    solutionSteps: [
      'Anhydrous ZnCl₂ coordinates to the alcohol oxygen to create a strong leaving group, making carbocation formation (Sₙ1) rate-determining.',
      'Both 2-methylpropan-2-ol (3° cation) and benzyl alcohol (resonance-stabilized PhCH₂⁺) react within seconds to form insoluble R—Cl droplets (immediate cloudiness).',
      'Butan-2-ol (2° cation) requires ~5–10 minutes to turn cloudy, whereas 1° butan-1-ol shows no turbidity at room temperature (only reacts upon heating).',
    ],
    trapNote:
      'Never classify benzyl alcohol (PhCH₂OH) or allyl alcohol (CH₂=CH—CH₂OH) as "slow 1° alcohols" in the Lucas test! Their carbocations match or rival 3° cations, giving IMMEDIATE turbidity.',
  },
  {
    id: 'cp3-q4-bredt-bicyclic-dehydration',
    pdfNumber: 'CP3-4',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Bredt’s Rule in Acid-Catalyzed Dehydration of Bicyclic Alcohols',
    prompt:
      '2-Methylbicyclo[2.2.1]heptan-2-ol (2-methylnorbornan-2-ol) is warmed with H₃PO₄. Which alkene is FORBIDDEN as major product by Bredt’s rule, and which alkene actually forms?',
    promptVisualKey: 'u93-q4-prompt',
    solutionVisualKey: 'u93-q4-sol',
    options: [
      {
        letter: 'A',
        label: 'Bridgehead C1=C2 alkene is forbidden (too strained); exocyclic 2-methylenenorbornane forms cleanly',
        visualKey: 'u93-q4-opt-a',
      },
      {
        letter: 'B',
        label: 'Endocyclic bridgehead C1=C2 alkene forms via Zaitsev’s rule',
        visualKey: 'u93-q4-opt-b',
      },
      {
        letter: 'C',
        label: 'C2=C3 endocyclic alkene is forbidden by Bredt’s rule',
        visualKey: 'u93-q4-opt-c',
      },
      {
        letter: 'D',
        label: 'No dehydration occurs because bicyclic carbocations cannot form',
        visualKey: 'u93-q4-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Bredt’s rule bans a C=C double bond at a bridgehead carbon in small bridged bicyclic rings ([2.2.1], [2.2.2]) because p-orbitals cannot twist parallel!',
    verdict:
      'Because a bridgehead double bond at C1=C2 would suffer severe torsional twist (Bredt’s rule), deprotonation removes a methyl proton instead to form exocyclic 2-methylenenorbornane (plus 2-methylnorborn-2-ene if C3—H is accessible).',
    solutionSteps: [
      'Protonation and loss of H₂O gives the 3° norbornyl cation at C2.',
      'Two β-sites could lose H⁺: bridgehead C1—H (which would create a C1=C2 bridgehead alkene) or the exocyclic —CH₃ group.',
      'Bredt’s rule forbids placing an sp² π-bond at bridgehead C1 in a small [2.2.1] bicycle due to orthogonal p-orbital twist, so exocyclic deprotonation to 2-methylenenorbornane wins cleanly.',
    ],
    trapNote:
      'Notice the contrast: Bredt’s rule FORBIDS a bridgehead C=C in a small bicyclic ring, whereas Baeyer–Villiger oxidation of norcamphor DOES migrate bridgehead C1 onto oxygen (because an ester C—O single bond has no bridgehead π-twist!).',
  },
  {
    id: 'cp3-q5-pinacol-stereochem-cyclic',
    pdfNumber: 'CP3-5',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Cyclic Pinacol Ring Expansion: 1,1′-Bicyclopentyl-1,1′-diol',
    prompt:
      'When 1,1′-bicyclopentyl-1,1′-diol (two 5-membered cyclopentanol rings joined at C1—C1′) is heated with dilute H₂SO₄, what spiro-ketone forms by pinacol–pinacolone rearrangement?',
    promptVisualKey: 'u93-q5-prompt',
    solutionVisualKey: 'u93-q5-sol',
    options: [
      {
        letter: 'A',
        label: 'Spiro[4.5]decan-6-one (ring expansion turns one 5-ring into a 6-ring)',
        visualKey: 'u93-q5-opt-a',
      },
      {
        letter: 'B',
        label: 'Spiro[3.4]octan-1-one (ring contraction to a 4-ring)',
        visualKey: 'u93-q5-opt-b',
      },
      {
        letter: 'C',
        label: '1,1′-Bicyclopent-1-en-1′-ol (conjugated enol major)',
        visualKey: 'u93-q5-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclopentanone + cyclopentene by C1—C1′ cleavage',
        visualKey: 'u93-q5-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Loss of one —OH creates a 3° cyclopentyl cation at C1′; a ring C—C bond from the OTHER cyclopentane migrates onto C1′, expanding that ring from 5 carbons to 6!',
    verdict:
      'A 1,2-ring-bond shift expands the 5-membered carbocation ring into a strain-free 6-membered cyclohexanone ring fused at a spiro center, giving spiro[4.5]decan-6-one.',
    solutionSteps: [
      'Protonation and dehydration of either —OH generates a 3° cyclopentyl carbocation adjacent to the second cyclopentanol ring.',
      'A ring C1—C2 σ-bond on the carbocation side (or adjacent C1′—C2′) shifts across to relieve angle/eclipsing strain, expanding that 5-membered ring into a 6-membered ring.',
      'Deprotonation of the C=OH⁺ oxygen locks in spiro[4.5]decan-6-one (one 5-ring + one 6-ring sharing the quaternary spiro carbon).',
    ],
    trapNote:
      'Any time a carbocation forms right outside or joined to a 4- or 5-membered ring, check whether migrating a ring C—C bond produces a strain-relieved 5- or 6-membered ring!',
  },
  {
    id: 'cp3-q6-lucas-allyl-vs-sec-butanol',
    pdfNumber: 'CP3-6',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'multiple',
    title: 'Diagnosing Alcohols via Lucas, Iodoform, and Victor Meyer Patterns',
    prompt:
      'An unknown alcohol X (C₄H₈O) gives IMMEDIATE turbidity with Lucas reagent at 25 °C, decolorizes Br₂/CCl₄, and yields a ketone after MnO₂ oxidation. Which statements MUST be true about X?',
    promptVisualKey: 'u93-q6-prompt',
    solutionVisualKey: 'u93-q6-sol',
    options: [
      {
        letter: 'A',
        label: 'X is a 2° allylic alcohol: but-3-en-2-ol (CH₂=CH—CH(OH)—CH₃)',
        visualKey: 'u93-q6-opt-a',
      },
      {
        letter: 'B',
        label: 'Immediate Lucas cloudiness confirms resonance-stabilized allylic carbocation',
        visualKey: 'u93-q6-opt-b',
      },
      {
        letter: 'C',
        label: 'X also gives a positive yellow iodoform (CHI₃) test with I₂ / NaOH',
        visualKey: 'u93-q6-opt-c',
      },
      {
        letter: 'D',
        label: 'X must be a 3° saturated alcohol because Lucas was immediate',
        visualKey: 'u93-q6-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Formula C₄H₈O has DBE = 1 (one C=C double bond!). Both MnO₂ ketone formation and immediate Lucas reaction prove X is a 2° allylic alcohol with a —CH(OH)CH₃ tail.',
    verdict:
      'X is but-3-en-2-ol (CH₂=CH—CH(OH)CH₃): its DBE = 1 C=C explains Br₂ decolorization, its 2° allylic —OH gives immediate Lucas turbidity + MnO₂ ketone oxidation, and its —CH(OH)CH₃ group triggers yellow CHI₃!',
    solutionSteps: [
      'Molecular formula C₄H₈O has Degree of Unsaturation (DBE) = 1, matching one C=C double bond (which decolorizes Br₂/CCl₄).',
      'MnO₂ oxidizes X to a KETONE (methyl vinyl ketone, CH₂=CH—COCH₃), proving X is a 2° allylic alcohol rather than a 1° or 3° alcohol.',
      'Even though X is 2°, its allylic carbocation [CH₂=CH—CH⁺—CH₃] gives IMMEDIATE Lucas turbidity — and the —CH(OH)CH₃ motif guarantees a positive iodoform (CHI₃) precipitate!',
    ],
    trapNote:
      'Combining DBE + MnO₂ + Lucas + Iodoform catches two classic traps at once: (1) immediate Lucas does NOT force 3° when allylic/benzylic is present, and (2) 3° alcohols CANNOT oxidize to ketones with MnO₂!',
  },
] as const;
