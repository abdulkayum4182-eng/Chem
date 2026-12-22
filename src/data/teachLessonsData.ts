import type { ConceptVisualId } from './courseGraph';
import type { TextbookBlock } from './textbookBlocks';
import { C2_U1_TEACH_LESSONS } from './c2Unit1LessonsData';
import { C2_U1_PART2_TEACH_LESSONS } from './c2Unit1Part2LessonsData';
import { C2_U2_TEACH_LESSONS } from './c2Unit2LessonsData';
import { C2_U3_TEACH_LESSONS } from './c2Unit3LessonsData';
import { C2_U4_TEACH_LESSONS } from './c2Unit4LessonsData';

export interface ReactionDiagramSpec {
  kind: 'reaction';
  leftLabel: string;
  leftFormula: string;
  leftSub?: string;
  arrowTop: string;
  arrowBottom?: string;
  midLabel?: string;
  midFormula?: string;
  rightLabel: string;
  rightFormula: string;
  rightSub?: string;
  accentTone?: 'horizon' | 'sunset' | 'sage' | 'crimson';
}

export interface ComparisonPairSpec {
  kind: 'compare';
  leftTitle: string;
  leftFormula: string;
  leftOutcome: string;
  leftTone: 'sage' | 'horizon' | 'sunset' | 'crimson';
  rightTitle: string;
  rightFormula: string;
  rightOutcome: string;
  rightTone: 'sage' | 'horizon' | 'sunset' | 'crimson';
}

export interface OrderLadderSpec {
  kind: 'ladder';
  caption: string;
  rungs: readonly { label: string; detail: string; highlight?: boolean }[];
}

export interface InteractiveEmbedSpec {
  kind: 'interactive';
  visualId: ConceptVisualId;
}

export type TeachBeatVisual =
  | ReactionDiagramSpec
  | ComparisonPairSpec
  | OrderLadderSpec
  | InteractiveEmbedSpec;

export interface TeachBeat {
  id: string;
  kicker: string;
  heading: string;
  body: string;
  visual?: TeachBeatVisual;
  keyPoint: string;
  /** Fluid textbook-style write-up blocks (prose, equations, inline SVGs, reaction flows, tables, callouts) */
  writeup?: readonly TextbookBlock[];
}

export interface TeachLessonData {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Optional big-picture intro write-up shown above progressive beats */
  overviewWriteup?: readonly TextbookBlock[];
  beats: readonly TeachBeat[];
  ruleSummary: string;
  /** Optional fluid textbook synthesis rendered alongside ruleSummary after final beat */
  closingWriteup?: readonly TextbookBlock[];
}

export const TEACH_LESSONS: Readonly<Record<string, TeachLessonData>> = {
  'teach-1-1': {
    id: 'teach-1-1',
    eyebrow: 'Concept · Lesson 1.1',
    title: 'How Magnesium Turns an Electrophilic C—X Bond into a Carbanion',
    lead: 'Before Grignard reagents can build carbon–carbon bonds, we need to understand how Mg reverses carbon polarity and why even trace water destroys them.',
    beats: [
      {
        id: 't11-b1',
        kicker: 'Idea 1 · Umpolung (Polarity Reversal)',
        heading: 'Inserting Mg flips carbon from δ⁺ to δ⁻',
        body: 'In an alkyl or aryl halide (R—X), the electronegative halogen pulls electron density away, leaving carbon δ⁺. Dropping in Mg metal in dry ether inserts Mg between C and X—making carbon more electronegative than Mg, so carbon becomes a nucleophilic carbanion equivalent (Rᵟ⁻).',
        visual: {
          kind: 'reaction',
          leftLabel: 'Alkyl / Aryl Halide',
          leftFormula: 'Rᵟ⁺ — Xᵟ⁻',
          leftSub: 'Carbon is electrophilic',
          arrowTop: 'Mg / Dry Et₂O',
          arrowBottom: 'insertion',
          rightLabel: 'Grignard Reagent',
          rightFormula: 'Rᵟ⁻ — Mg²⁺X⁻',
          rightSub: 'Carbon is strongly basic & nucleophilic',
          accentTone: 'horizon',
        },
        keyPoint:
          'Halide reactivity toward Mg insertion follows bond weakness: R—I > R—Br > R—Cl >> R—F.',
      },
      {
        id: 't11-b2',
        kicker: 'Idea 2 · Isotopic Quenching (H₂O vs. D₂O / EtOD)',
        heading: 'The carbanion grabs the exact proton attached to O',
        body: 'When R—MgX meets H₂O, EtOH, D₂O, or EtOD, the carbanion Rᵟ⁻ acts as a super-strong base and pulls off H⁺ (or D⁺) exclusively from the O—H / O—D bond. The halogen position is replaced one-for-one by H or D with zero rearrangement.',
        visual: {
          kind: 'compare',
          leftTitle: 'With H₂O or EtOH',
          leftFormula: 'R—MgBr  +  H—OH',
          leftOutcome: '→ R—H  +  Mg(OH)Br',
          leftTone: 'horizon',
          rightTitle: 'With D₂O or EtOD',
          rightFormula: 'R—MgBr  +  D—OEt',
          rightOutcome: '→ R—D  (D lands exactly where X was!)',
          rightTone: 'sage',
        },
        keyPoint:
          'Only the acidic O—D proton transfers—C—H bonds on ethyl or phenyl groups never react.',
      },
      {
        id: 't11-b3',
        kicker: 'Idea 3 · Selective Mono-Deuteration on Dihalides',
        heading: '1 equivalent of Mg reacts only at the weaker C—Br bond',
        body: 'If an aromatic ring carries both —Br and —Cl (like 1-bromo-4-chlorobenzene), C—Br is much weaker than C—Cl. One equivalent of Mg inserts exclusively into C—Br; quenching with D₂O installs deuterium strictly at the bromo carbon while leaving —Cl intact.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Bromo-chloro Substrate',
          leftFormula: 'Br—C₆H₄—Cl',
          leftSub: 'C—Br is weaker than C—Cl',
          arrowTop: '(1) 1 eq Mg / Et₂O',
          arrowBottom: '(2) D₂O',
          rightLabel: 'Selective Labeling',
          rightFormula: 'D—C₆H₄—Cl',
          rightSub: 'C—Cl stays untouched until a 2nd Mg step',
          accentTone: 'sage',
        },
        keyPoint:
          'To label one site with D and leave another halogen (or swap it to H), always exploit C—I > C—Br > C—Cl.',
      },
    ],
    ruleSummary:
      'Mg/Et₂O converts R—X into Rᵟ⁻MgX; protic workup (H₂O/D₂O/EtOD) replaces X cleanly with H or D at the exact same carbon.',
  },

  'teach-1-2': {
    id: 'teach-1-2',
    eyebrow: 'Concept · Lesson 1.2',
    title: 'Retro-Grignard: Counting Every Possible R—X Precursor',
    lead: 'If R—X → RMgX → R—H replaces any halogen with hydrogen, then running the reaction backwards means counting every non-equivalent carbon in the alkane.',
    beats: [
      {
        id: 't12-b1',
        kicker: 'Idea 1 · Reverse Substitution',
        heading: 'Each chemically distinct C—H maps to one unique R—X',
        body: 'Because Mg insertion + H₂O workup simply swaps —X for —H at the exact same carbon skeleton, any constitutional isomer of R—X with the same carbon framework gives the identical alkane R—H.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Target Alkane',
          leftFormula: 'CH₃ — CH₂ — CH₃',
          leftSub: '2 distinct C—H types (1° ends vs. 2° middle)',
          arrowTop: 'Replace 1 H with X',
          arrowBottom: 'Retro-Grignard',
          rightLabel: '2 Distinct R—X',
          rightFormula: '1-X-propane  &  2-X-propane',
          rightSub: 'Both yield propane after Mg, then H₂O',
          accentTone: 'horizon',
        },
        keyPoint:
          'For simple R—H targets: Count the number of chemically non-equivalent hydrogens (symmetry sets) in the alkane.',
      },
      {
        id: 't12-b2',
        kicker: 'Idea 2 · Symmetry & Ring Positions',
        heading: 'Check planes of symmetry before counting ring carbons',
        body: 'In methylcyclohexane, the methyl group (1), C1 tertiary (2), C2/C6 ortho pair (3), C3/C5 meta pair (4), and C4 para (5) give 5 chemically distinct positions—not 7! Symmetry cuts duplicate halogens cleanly.',
        visual: {
          kind: 'ladder',
          caption: 'Quick Symmetry Check on Common Skeletons',
          rungs: [
            { label: 'Ethane (CH₃—CH₃)', detail: 'All 6 H are equivalent → 1 unique R—X' },
            { label: 'Propane / n-Butane', detail: '2 equivalent carbon sets → 2 unique R—X' },
            { label: 'Isopentane (2-methylbutane)', detail: '4 distinct carbon sets → 4 unique R—X' },
            { label: 'Methylcyclohexane', detail: 'CH₃ + C1 + (C2,C6) + (C3,C5) + C4 → 5 unique R—X', highlight: true },
          ],
        },
        keyPoint:
          'Always test whether rotating or reflecting the molecule maps two carbons onto each other—if yes, they produce the same R—X.',
      },
      {
        id: 't12-b3',
        kicker: 'Idea 3 · The Acid–Base Relay Trap with D₂O',
        heading: 'Watch out for terminal alkynes or N—H bonds during D₂O workup',
        body: 'When a target has deuterium on a heteroatom (like N—D) or on a terminal alkyne (—C≡C—D), R—MgX formed anywhere in the same molecule can deprotonate that acidic H first—so multiple halogen positions can relay the carbanion onto the acidic site before D₂O arrives!',
        visual: {
          kind: 'compare',
          leftTitle: 'Normal C—D Target',
          leftFormula: 'No acidic H present',
          leftOutcome: 'X must sit at the exact D carbon',
          leftTone: 'horizon',
          rightTitle: 'Acidic C≡C—D / N—D Target',
          rightFormula: 'RMgX deprotonates ≡C—H or N—H',
          rightOutcome: 'X can sit at ANY carbon that forms RMgX!',
          rightTone: 'sunset',
        },
        keyPoint:
          'Whenever D sits on an acidic site (≡C—D or N—D), check whether an internal acid–base proton transfer unlocks extra R—X isomers.',
      },
    ],
    ruleSummary:
      'For R—X → R—H, count distinct C—H symmetry sets. For R—D on an acidic site, also check acid–base proton relay.',
  },

  'teach-1-3': {
    id: 'teach-1-3',
    eyebrow: 'Concept · Lesson 1.3',
    title: 'Active-Hydrogen Acid–Base Quenching Beats Everything',
    lead: 'Before pushing a single arrow onto C=O or C—X, you must scan the substrate for acidic protons. Proton transfer is diffusion-controlled and wins every race.',
    beats: [
      {
        id: 't13-b1',
        kicker: 'Idea 1 · What Counts as an Active Hydrogen?',
        heading: 'Any proton bound to O, N, S, X, or sp carbon quenches RMgX',
        body: 'Because alkanes have a pKₐ around 50, CH₃ᵟ⁻ immediately rips H⁺ off —COOH, —SO₃H, —OH, —SH, —NH₂, —NHR, —C≡C—H, and even active methylene/nitro C—H bonds (like CH₃NO₂ or cyclopentadiene), releasing 1 mole of CH₄ gas per active H.',
        visual: {
          kind: 'ladder',
          caption: 'The Golden Grignard Priority Order',
          rungs: [
            { label: '1. Acid–Base (Active H)', detail: '—SO₃H, —COOH, —OH, —SH, —NH, ≡C—H, CH₃NO₂ → CH₄↑', highlight: true },
            { label: '2. Nucleophilic Addition (π*)', detail: 'Aldehyde > Ketone > Acid Chloride > Ester > Nitrile' },
            { label: '3. Nucleophilic Substitution (σ*)', detail: 'Strained epoxides, allylic/benzylic R—X (slowest)' },
          ],
        },
        keyPoint:
          'Tertiary amines (R₃N) and simple ethers (R—O—R) have NO active hydrogen → Zero acid–base reaction with RMgX!',
      },
      {
        id: 't13-b2',
        kicker: 'Idea 2 · Counting Total Moles Consumed (Stoichiometry)',
        heading: 'Add up active protons first, then add π* additions',
        body: 'Each active H consumes exactly 1 mole of CH₃MgBr (making CH₄). Then each aldehyde/ketone/nitrile consumes 1 mole, each ester/acid chloride/lactone consumes 2 moles (via SₙAE), and —COOH consumes 1 mole (stopping as the resonance-stabilized carboxylate R—COO⁻).',
        visual: {
          kind: 'compare',
          leftTitle: '1 Mole of CH₃MgBr Consumed',
          leftFormula: '—OH, —SH, —NH, —COOH, —CHO, —CN',
          leftOutcome: 'Each takes 1 eq (—NH₂ takes 1 eq at RT; 2 eq on heating)',
          leftTone: 'sunset',
          rightTitle: '2 Moles of CH₃MgBr Consumed',
          rightFormula: '—COCl, —COOR′, Anhydride (2 per C=O)',
          rightOutcome: '1st eq displaces leaving group → 2nd eq adds to ketone',
          rightTone: 'horizon',
        },
        keyPoint:
          '1 mole of CH₄ gas evolved = 22.4 L at STP (0 °C, 1 atm). Always check whether RMgX or substrate is the limiting reagent!',
      },
      {
        id: 't13-b3',
        kicker: 'Idea 3 · Interactive Competition Overview',
        heading: 'Compare —COOH, —CONH₂, and —C≡N with RMgX vs. H⁻',
        body: 'Toggle through carboxylic acids, amides, and nitriles below to see how active protons shut down carbon–carbon bond formation with Grignard reagents.',
        visual: {
          kind: 'interactive',
          visualId: 'nitrogen-acid',
        },
        keyPoint:
          'Always count active H first: if only 1 eq of RMgX is given and an —OH or —SH is present, C=O never gets touched.',
      },
    ],
    ruleSummary:
      'Scan every group for active H before touching C=O: 1 mol RMgX per active H → 1 mol CH₄↑ (22.4 L at STP).',
  },

  'teach-1-4': {
    id: 'teach-1-4',
    eyebrow: 'Concept · Lesson 1.4',
    title: 'Direct Carbonyl Addition, π* vs. σ* & Isomer Counting',
    lead: 'Once no acidic protons interfere, RMgX attacks the low-energy π* orbital of aldehydes and ketones cleanly—and stops after exactly one addition.',
    beats: [
      {
        id: 't14-b1',
        kicker: 'Idea 1 · Why Addition Stops After 1 Equivalent',
        heading: 'Aldehydes and ketones carry no leaving group',
        body: 'When R′ᵟ⁻ attacks C=O, the π-bond swings onto oxygen to give a negatively charged tetrahedral alkoxide. Neither H⁻ nor R⁻ can be expelled, and O⁻ repels a second carbanion—so even excess RMgX adds only once.',
        visual: {
          kind: 'interactive',
          visualId: 'aldehyde-ketone',
        },
        keyPoint:
          'HCHO → 1° alcohol · Other R—CHO → 2° alcohol · Ketones R₂C=O → 3° alcohol (whether 1 eq or excess!).',
      },
      {
        id: 't14-b2',
        kicker: 'Idea 2 · π* Carbonyl Always Beats Unactivated σ* Halide',
        heading: 'Why 1 eq RMgX attacks C=O instead of C—Cl',
        body: 'The sp² carbonyl carbon is unhindered and has a much lower-energy LUMO (π*) than an sp³ alkyl chloride (σ*). Thus 1 eq of CH₃MgBr adds selectively to C=O, leaving the alkyl chloride untouched. And if D₂O is used in workup, D⁺ protonates oxygen to give —OD.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Keto-Alkyl Chloride',
          leftFormula: 'CH₃—CO—(CH₂)₃—Cl',
          leftSub: 'Competing π* (C=O) vs σ* (C—Cl)',
          arrowTop: '(1) 1 eq CH₃MgBr',
          arrowBottom: '(2) H₂O (or D₂O → —OD)',
          rightLabel: 'Chemoselective 3° Alcohol',
          rightFormula: 'CH₃—C(OH)(CH₃)—(CH₂)₃—Cl',
          rightSub: 'C—Cl survives intact',
          accentTone: 'horizon',
        },
        keyPoint:
          'Workup with D₂O protonates the alkoxide oxygen (—O⁻ → —OD), never the carbon skeleton.',
      },
      {
        id: 't14-b3',
        kicker: 'Idea 3 · Counting Total Alcohol Products (Including Stereoisomers)',
        heading: 'Check every carbonyl isomer AND whether a new chiral center forms',
        body: 'When asked for total products from a formula like C₄H₈O + CH₃MgBr, list ALL aldehyde and ketone constitutional isomers first. If an unsymmetrical C=O becomes a chiral carbon (4 different groups on C—OH), attack from both planar faces yields a (±) racemic pair—count that as 2 stereoisomers!',
        visual: {
          kind: 'compare',
          leftTitle: 'Symmetrical Attack (Achiral)',
          leftFormula: 'CH₃COCH₃ + CH₃MgBr → t-BuOH',
          leftOutcome: 'Two identical —CH₃ groups → 1 product',
          leftTone: 'horizon',
          rightTitle: 'Unsymmetrical Attack (Chiral *)',
          rightFormula: 'CH₃CH₂CHO + CH₃MgBr → (±)-Butan-2-ol',
          rightOutcome: '4 different groups on C* → 2 enantiomers (d + l)',
          rightTone: 'sage',
        },
        keyPoint:
          'Never skip counting enantiomer pairs (d/l) when the problem asks for "Total products obtained" (structural + stereoisomers).',
      },
    ],
    ruleSummary:
      'Aldehydes/ketones add RMgX once (π* >> σ*), D₂O gives —OD, and unsymmetrical additions create (±) racemic pairs.',
  },

  'teach-1-5': {
    id: 'teach-1-5',
    eyebrow: 'Concept · Lesson 1.5',
    title: 'Steric β-Hydride Reduction & Grignard Alcohol Retrosynthesis',
    lead: 'When a ketone and a Grignard reagent are both bulky, normal addition slows down and a surprising 6-membered hydride transfer takes over. Meanwhile, disconnecting C—OH builds any target alcohol backwards.',
    beats: [
      {
        id: 't15-b1',
        kicker: 'Idea 1 · The Steric Hindrance Escape Route',
        heading: 'Bulky ketone + Grignard with β-H → Reduction (Alcohol + Alkene)',
        body: 'When a heavily hindered ketone (like di-tert-butyl or diisopropyl ketone) meets a Grignard reagent that carries β-hydrogens (like i-PrMgCl or t-BuMgCl), direct C—C attack is blocked. Instead, Mg coordinates to C=O and transfers a β-hydride through a 6-membered cyclic transition state—reducing the ketone to a 2° alcohol while releasing propene/isobutene gas!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Hindered Ketone + i-PrMgCl',
          leftFormula: 'R₂C=O  +  (CH₃)₂CH—MgCl',
          leftSub: 'β-H sits 2 carbons away from Mg',
          arrowTop: '6-membered cyclic TS',
          arrowBottom: 'β-hydride transfer',
          rightLabel: '2° Alcohol + Alkene',
          rightFormula: 'R₂CH—OH  +  CH₃—CH=CH₂↑',
          rightSub: 'Reduction beats hindered addition',
          accentTone: 'sunset',
        },
        keyPoint:
          'Remember: CH₃MgBr and PhMgBr have NO β-hydrogens, so they cannot perform β-hydride reduction.',
      },
      {
        id: 't15-b2',
        kicker: 'Idea 2 · Disconnecting Any 2° or 3° Alcohol Backwards',
        heading: 'Cut one C—C bond at the carbinol carbon (C—OH)',
        body: 'To synthesize an alcohol R¹R²R³C—OH via Grignard addition, detach ANY one of the carbon groups as R—MgX and convert the remaining C—OH back into C=O. A 3° alcohol with 3 different groups has 3 distinct (Ketone + RMgX) syntheses; if two groups are identical, an ester + 2 eq RMgX also works!',
        visual: {
          kind: 'compare',
          leftTitle: 'All 3 Groups Different',
          leftFormula: 'Ph—C(OH)(Me)(Et)',
          leftOutcome: '3 unique (Ketone + RMgX) pairs',
          leftTone: 'horizon',
          rightTitle: '2 Identical Groups (R¹=R²)',
          rightFormula: 'Ph—C(OH)(Me)₂',
          rightOutcome: '2 ketone pairs + 1 Ester (PhCOOR + 2 MeMgBr)',
          rightTone: 'sage',
        },
        keyPoint:
          'Watch for symmetrical methyl/alkyl groups—cutting either identical bond gives the exact same ketone + RMgX pair, so do not double-count!',
      },
      {
        id: 't15-b3',
        kicker: 'Idea 3 · Formaldehyde & Acetaldehyde Shortcuts',
        heading: 'Match the target alcohol class instantly',
        body: 'Need a 1° alcohol (R—CH₂OH)? Pair R—MgX with HCHO (or epoxide for +2 carbons). Need a 2° alcohol like butan-2-ol from CH₃—CHO? Just attach the remaining ethyl fragment as EtMgBr!',
        visual: {
          kind: 'ladder',
          caption: 'Alcohol Class → Carbonyl Partner',
          rungs: [
            { label: '1° Alcohol (R—CH₂OH)', detail: 'HCHO + RMgX (adds 1 carbon)' },
            { label: '2° Alcohol (R—CH(OH)—R′)', detail: 'R—CHO + R′MgX  (or HCOOEt + 2 RMgX if R = R′)' },
            { label: '3° Alcohol (R¹R²R³C—OH)', detail: 'Ketone + RMgX  (or Ester + 2 RMgX if two groups match)', highlight: true },
          ],
        },
        keyPoint:
          'Always verify carbon count on both fragments before locking in your retrosynthesis route.',
      },
    ],
    ruleSummary:
      'Bulky ketones + β-H Grignards undergo β-hydride reduction to 2° alcohol + alkene; disconnect C—OH one C—C bond at a time for retrosynthesis.',
  },

  'teach-2-1': {
    id: 'teach-2-1',
    eyebrow: 'Concept · Lesson 2.1',
    title: 'Acyl Derivatives (SₙAE), Cyclic Rings & Soft Organometallics',
    lead: 'Unlike aldehydes and ketones, acyl derivatives carry leaving groups (—Cl, —OR′, —OCOR)—which opens the door to a second nucleophilic addition unless you soften the organometallic.',
    beats: [
      {
        id: 't21-b1',
        kicker: 'Idea 1 · The Two-Step SₙAE Cascade',
        heading: 'Expelling a leaving group creates a MORE reactive ketone',
        body: 'When RMgX attacks an acid chloride, ester, or anhydride, the tetrahedral intermediate collapses and kicks out Cl⁻, RO⁻, or RCOO⁻ to form a ketone. Because ketones are more electrophilic than esters, a second equivalent of RMgX immediately adds to form a symmetrical 3° alcohol.',
        visual: {
          kind: 'interactive',
          visualId: 'acyl-derivatives',
        },
        keyPoint:
          'Excess RMgX on R—COCl, R—COOR′, or cyclic esters (lactones) always installs TWO identical R groups.',
      },
      {
        id: 't21-b2',
        kicker: 'Idea 2 · Cyclic Anhydrides, Carbonates & Lactones',
        heading: 'Every leaving-group bond breaks open the ring',
        body: 'In ethylene carbonate (cyclic carbonate), TWO —OR leaving groups sit on the same carbonyl carbon—so excess CH₃MgBr adds THREE times to give tert-butanol + ethylene glycol! In succinic anhydride (2 carbonyls), excess RMgX opens the ring and adds to both carbonyls (4 eq → symmetrical diol).',
        visual: {
          kind: 'compare',
          leftTitle: 'Cyclic Carbonate + Excess MeMgBr',
          leftFormula: 'O=C(O—CH₂—CH₂—O)',
          leftOutcome: '3 eq MeMgBr → t-BuOH + HOCH₂CH₂OH',
          leftTone: 'sunset',
          rightTitle: 'Lactone / Cyclic Anhydride (1 eq vs Excess)',
          rightFormula: '1 eq opens ring → hydroxy-ketone / keto-acid',
          rightOutcome: 'Excess drives all C=O → 3° alcohol diol',
          rightTone: 'horizon',
        },
        keyPoint:
          'Count how many C—O leaving bonds are attached to the carbonyl carbon: 1 bond → 2 eq RMgX; 2 bonds (carbonate/phosgene) → 3 eq RMgX!',
      },
      {
        id: 't21-b3',
        kicker: 'Idea 3 · Stopping Cleanly at the Ketone with Soft R₂Cd / R₂CuLi',
        heading: 'Lower ΔEN softens the carbanion so ketones survive',
        body: 'Hard organometallics (RLi, RMgX) blast right past ketones. Transmetallating to softer diorganocadmium (R₂Cd) or Gilman cuprate (R₂CuLi) lowers carbanion reactivity: it still reacts with super-electrophilic acid chlorides (R—COCl), but stops dead at the ketone!',
        visual: {
          kind: 'interactive',
          visualId: 'organometallics',
        },
        keyPoint:
          'R—COCl + R′₂Cd (or R′₂CuLi) → Ketone (R—CO—R′) cleanly, with zero over-addition to 3° alcohol.',
      },
    ],
    ruleSummary:
      'Leaving groups on acyl derivatives drive 2-eq (or 3-eq for carbonates) RMgX cascades; switch to soft R₂Cd / R₂CuLi to stop acid chlorides at the ketone.',
  },

  'teach-2-2': {
    id: 'teach-2-2',
    eyebrow: 'Concept · Lesson 2.2',
    title: 'Ring-Strain Release: Epoxides, Oxetane, Cyclopropanone & AlCl₃',
    lead: 'Ordinary ethers like THF and Et₂O are completely inert to Grignard reagents—that is why we use them as solvents! Shrink the ring to 3 or 4 atoms, and angle strain turns C—O into a spring-loaded electrophile.',
    beats: [
      {
        id: 't22-b1',
        kicker: 'Idea 1 · 3- & 4-Membered Ethers Pop Open; 5-Membered THF Does Not',
        heading: 'Angle strain controls whether a cyclic ether reacts',
        body: 'Epoxides (oxiranes, 60° bond angles) and oxetanes (90° angles) release ~25–27 kcal/mol of strain when RMgX attacks carbon and pops the C—O bond. Five-membered THF has almost zero strain—no reaction!',
        visual: {
          kind: 'ladder',
          caption: 'Cyclic Ether Reactivity with RMgX',
          rungs: [
            { label: 'Oxirane (3-membered epoxide)', detail: 'Fast Sₙ2 ring opening → extends chain by +2 carbons', highlight: true },
            { label: 'Oxetane (4-membered ether)', detail: 'Opens on heating → extends chain by +3 carbons' },
            { label: 'THF / Et₂O (5-membered / acyclic)', detail: 'Unstrained → No reaction (used as Grignard solvent!)' },
          ],
        },
        keyPoint:
          'Epoxide + RMgX → R—CH₂—CH₂—OH (+2 carbons); Oxetane + RMgX → R—CH₂—CH₂—CH₂—OH (+3 carbons).',
      },
      {
        id: 't22-b2',
        kicker: 'Idea 2 · Uncatalyzed Sₙ2 vs. Lewis-Acid (AlCl₃) Opening of Unsymmetrical Epoxides',
        heading: 'Sterics win in base; carbocation stability wins with AlCl₃',
        body: 'With an unsymmetrical epoxide like 2,2-dimethyloxirane, basic CH₃MgCl alone attacks the LESS hindered carbon (Sₙ2). Adding a strong Lewis acid like AlCl₃ coordinates oxygen and builds δ⁺ on the MORE substituted carbon (or triggers Meinwald rearrangement to aldehyde first!), completely flipping regioselectivity.',
        visual: {
          kind: 'compare',
          leftTitle: 'CH₃MgCl Alone (Sₙ2 Steric Control)',
          leftFormula: 'Attacks LESS hindered —CH₂— carbon',
          leftOutcome: '→ 2-Methylbutan-2-ol (3° alcohol)',
          leftTone: 'horizon',
          rightTitle: 'With Lewis Acid AlCl₃ (Carbocation / Rearrangement)',
          rightFormula: 'Epoxide rearranges via 3° carbocation → isobutanal',
          rightOutcome: 'CH₃MgCl adds to aldehyde → 3-Methylbutan-2-ol (2° alcohol)!',
          rightTone: 'sunset',
        },
        keyPoint:
          'Watch for AlCl₃ or MgBr₂/Δ with epoxides: Lewis acids can cause 1,2-hydride shift (Meinwald rearrangement) before Grignard addition!',
      },
      {
        id: 't22-b3',
        kicker: 'Idea 3 · Cyclopropanone Stoichiometry (1:1 vs. 2:1 vs. 1:2)',
        heading: 'Release of cyclopropanone angle strain drives addition and ring opening',
        body: 'Cyclopropanone (sp² carbonyl inside a 3-membered ring!) has extreme angle strain. With 1:1 RMgX it forms the 1-alkylcyclopropanol alkoxide; with excess RMgX (2:1) or excess cyclopropanone (1:2), ring cleavage or tandem cyclopropoxide attack opens into branched ketones/alcohols.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cyclopropanone',
          leftFormula: '3-ring C=O (sp² in 60° ring)',
          leftSub: 'Massive Baeyer angle strain',
          arrowTop: '1:1 vs 2:1 CH₃MgCl',
          arrowBottom: 'then H₂O',
          rightLabel: 'Addition → Ring Cleavage',
          rightFormula: '1-Me-cyclopropanol  /  Ring-opened ketone',
          rightSub: 'Ratio determines whether ring stays intact or opens',
          accentTone: 'sage',
        },
        keyPoint:
          'Always read the exact molar ratio written below the reaction arrow (1:1 vs. 2:1 vs. 1:2) on cyclopropanone problems.',
      },
    ],
    ruleSummary:
      'Epoxides/oxetanes open via Sₙ2 at the less hindered carbon; THF does not react; AlCl₃ flips regioselectivity via rearrangement/carbocation.',
  },

  'teach-2-3': {
    id: 'teach-2-3',
    eyebrow: 'Concept · Lesson 2.3',
    title: 'σ* Substitution Scope & Intramolecular Grignard Cyclization',
    lead: 'When no C=O or acidic H is around, can RMgX displace a halogen via Sₙ2? Only on activated carbons—never on sp² vinyl/aryl carbons or crowded 3° halides.',
    beats: [
      {
        id: 't23-b1',
        kicker: 'Idea 1 · Which C—X Bonds Undergo Sₙ2 Coupling with RMgX?',
        heading: 'Allyl & benzyl react fast; vinyl & aryl never undergo Sₙ2',
        body: 'In vinyl chloride (CH₂=CH—Cl) and chlorobenzene (Ph—Cl), partial double-bond character from lone-pair resonance plus sp² geometry blocks backside Sₙ2 attack completely. Allyl chloride and benzyl chloride stabilize the Sₙ2 transition state by π-overlap and couple cleanly.',
        visual: {
          kind: 'compare',
          leftTitle: 'Clean Sₙ2 Coupling',
          leftFormula: 'Allyl—Cl  ·  Benzyl—Cl',
          leftOutcome: 'CH₃MgCl displaces Cl⁻ → C—C coupling',
          leftTone: 'sage',
          rightTitle: 'No Sₙ2 Coupling',
          rightFormula: 'Vinyl—Cl  ·  Ph—Cl  (sp² C—Cl)',
          rightOutcome: 'No reaction (and 3° R—Cl undergoes E2 → alkene + CH₄!)',
          rightTone: 'crimson',
        },
        keyPoint:
          'With a 3° alkyl halide (t-BuCl), CH₃MgCl acts as a strong base (E2 elimination) → isobutylene + CH₄, NOT neopentane!',
      },
      {
        id: 't23-b2',
        kicker: 'Idea 2 · Intramolecular Cyclization Beats Intermolecular Attack',
        heading: 'An alkoxide tethered 4–5 atoms from C—Cl snaps shut into a ring',
        body: 'When 4-chlorobutan-1-ol (HO—(CH₂)₄—Cl) reacts with CH₃MgBr, the first equivalent deprotonates —OH to —O⁻. Because the oxygen nucleophile is tethered right next to the terminal C—Cl bond, fast intramolecular Sₙ2 (Williamson-style) snaps shut into 5-membered THF!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Halo-Alcohol',
          leftFormula: 'HO—(CH₂)₄—Cl',
          leftSub: 'Acidic —OH + terminal C—Cl',
          arrowTop: 'CH₃MgBr',
          arrowBottom: '−CH₄, then intra-Sₙ2',
          rightLabel: '5-Membered Cyclic Ether',
          rightFormula: 'THF (Tetrahydrofuran)',
          rightSub: '5- and 6-membered rings snap shut rapidly',
          accentTone: 'horizon',
        },
        keyPoint:
          'Whenever Mg or RMgX creates a nucleophile (—O⁻ or —MgCl) 4–6 atoms away from C=O or C—X in the SAME molecule, check for intramolecular ring closure!',
      },
      {
        id: 't23-b3',
        kicker: 'Idea 3 · Incompatible Groups During Grignard Preparation',
        heading: 'You cannot make a Grignard reagent inside a molecule that has an unprotected C=O',
        body: 'If you drop Mg/THF onto a halo-ketone like 5-chloropentan-2-one, the moment C—MgCl forms, it attacks its OWN ketone carbonyl (or a neighboring molecule’s ketone) instead of waiting for your external electrophile!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Halo-Ketone + Mg',
          leftFormula: 'Cl—(CH₂)₃—CO—CH₃',
          leftSub: 'Unprotected C=O in same molecule',
          arrowTop: 'Mg / THF',
          arrowBottom: 'self-quenching!',
          rightLabel: 'Intramolecular Cyclization',
          rightFormula: '1-Methylcyclobutan-1-ol (after H₂O)',
          rightSub: 'Must protect C=O as acetal first to prevent this',
          accentTone: 'sunset',
        },
        keyPoint:
          'Protect C=O (as cyclic acetal) or —OH (as silyl/THP ether) before forming a Grignard reagent in the same molecule.',
      },
    ],
    ruleSummary:
      'Allyl/benzyl halides couple via Sₙ2; vinyl/aryl halides do not react; 3° halides eliminate (E2); tethered nucleophiles cyclize intramolecularly.',
  },

  'teach-2-4': {
    id: 'teach-2-4',
    eyebrow: 'Concept · Lesson 2.4',
    title: 'Heterocumulenes & Inorganic Electrophiles (CO₂, SO₃, CS₂, O₂, SO₂)',
    lead: 'Grignard carbanions do not only attack organic carbonyls—they add cleanly across any polarized X=Y double bond, including CO₂, CS₂, SO₂, SO₃, S₈, and O₂.',
    beats: [
      {
        id: 't24-b1',
        kicker: 'Idea 1 · Carboxylation (CO₂) & Thiocarboxylation (CS₂)',
        heading: 'One clean π-addition extends the chain by 1 carbon to —COOH or —CSSH',
        body: 'CO₂ (O=C=O) and CS₂ (S=C=S) are linear electrophiles. Rᵟ⁻ attacks the central carbon once, stopping at the negatively charged carboxylate (R—COO⁻) or dithiocarboxylate (R—CSS⁻) salt—so excess RMgX does NOT over-add. Acidic workup yields R—COOH or R—CSSH.',
        visual: {
          kind: 'compare',
          leftTitle: 'CO₂ (Dry Ice) + RMgX',
          leftFormula: 'R—MgX + O=C=O → R—COO⁻',
          leftOutcome: 'H₃O⁺ → Carboxylic acid (R—COOH)',
          leftTone: 'horizon',
          rightTitle: 'CS₂ + RMgX',
          rightFormula: 'R—MgX + S=C=S → R—CSS⁻',
          rightOutcome: 'H₃O⁺ → Dithiocarboxylic acid (R—CSSH)',
          rightTone: 'sage',
        },
        keyPoint:
          'This is the classic 1-carbon chain-extension route from any aryl or alkyl halide (Ar—X → ArMgX → Ar—COOH).',
      },
      {
        id: 't24-b2',
        kicker: 'Idea 2 · Sulfur Electrophiles: SO₃, SO₂ & Elemental S',
        heading: 'Match the oxidation state of sulfur directly to the product',
        body: 'Just as CO₂ gives carboxylic acids, SO₃ (S⁺⁶) gives sulfonic acids (R—SO₃H), SO₂ (S⁺⁴) gives sulfinic acids (R—SO₂H), and elemental sulfur S₈ (S⁰) inserts cleanly to give thiols (R—SH) after workup.',
        visual: {
          kind: 'ladder',
          caption: 'Sulfur Electrophile → Product Map',
          rungs: [
            { label: 'RMgX + SO₃ → H₃O⁺', detail: 'R—SO₃H (Sulfonic acid)' },
            { label: 'RMgX + SO₂ → H₃O⁺', detail: 'R—SO₂H (Sulfinic acid)' },
            { label: 'RMgX + S (elemental) → H₃O⁺', detail: 'R—SH (Thiol)', highlight: true },
          ],
        },
        keyPoint:
          'No oxygen atoms are gained or lost on sulfur—just attach R to S and protonate the negative O⁻ or S⁻!',
      },
      {
        id: 't24-b3',
        kicker: 'Idea 3 · Molecular Oxygen (O₂): 1:1 vs. 2:1 Stoichiometry',
        heading: '1 eq RMgX gives hydroperoxide; 2 eq RMgX reduces it to alcohol',
        body: 'With 1 eq CH₃MgCl + 1 eq O₂, radical insertion gives the alkyl hydroperoxide (CH₃—O—OH after H₂O). When 2 eq of CH₃MgCl react with 1 eq O₂, the second equivalent cleaves the weak O—O peroxide bond to produce 2 moles of methanol (CH₃—OH)!',
        visual: {
          kind: 'compare',
          leftTitle: '1 : 1 Ratio (RMgX : O₂)',
          leftFormula: 'CH₃MgCl + O₂ → CH₃—O—O⁻MgCl⁺',
          leftOutcome: 'H₂O → CH₃—O—OH (Hydroperoxide)',
          leftTone: 'sunset',
          rightTitle: '2 : 1 Ratio (RMgX : O₂)',
          rightFormula: '2 CH₃MgCl + O₂ → 2 CH₃—O⁻MgCl⁺',
          rightOutcome: 'H₂O → 2 CH₃—OH (Alcohol)',
          rightTone: 'sage',
        },
        keyPoint:
          'Check the ratio under the arrow! 1:1 O₂ stops at R—OOH; 2:1 O₂ cleaves O—O to give 2 R—OH.',
      },
    ],
    ruleSummary:
      'CO₂ → RCOOH · CS₂ → RCSSH · SO₃ → RSO₃H · SO₂ → RSO₂H · S → RSH · O₂ (1:1 → ROOH; 2:1 → 2 ROH).',
  },

  'teach-2-5': {
    id: 'teach-2-5',
    eyebrow: 'Concept · Lesson 2.5',
    title: 'Electrophilic N/CN Traps & Metal-Halide Transmetallation',
    lead: 'When nitrogen carries a good leaving group (—Cl, —OEt, —OPh), it flips into an electrophile! Meanwhile, metal halides swap ligands with RMgX to build new organometallics.',
    beats: [
      {
        id: 't25-b1',
        kicker: 'Idea 1 · Electrophilic Amination (NH₂—Cl, NH₂—OEt, PhO—NH₂)',
        heading: 'First eq quenches N—H; second eq installs —NH₂ via Sₙ2 at nitrogen',
        body: 'Chloramine (H₂N—Cl) has BOTH acidic N—H protons AND a weak N—Cl leaving group! With 2 equivalents of CH₃MgCl: the 1st equivalent does fast acid–base (making CH₄), or nucleophilic attack kicks out Cl⁻/EtO⁻/PhO⁻ to deliver primary amine CH₃—NH₂!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Electrophilic Nitrogen',
          leftFormula: 'H₂N — X  (X = Cl, OEt, OPh)',
          leftSub: 'Weak N—X bond + acidic N—H',
          arrowTop: '2 eq CH₃MgCl',
          arrowBottom: 'Acid–Base + Sₙ2 at N',
          rightLabel: 'Primary Amine + CH₄',
          rightFormula: 'CH₃—NH₂  +  CH₄↑',
          rightSub: '1 eq makes CH₄; 1 eq forms C—N bond',
          accentTone: 'horizon',
        },
        keyPoint:
          'Watch stoichiometry: H₂N—Cl + 2 CH₃MgCl → CH₄ + CH₃NH₂ (electrophilic amination).',
      },
      {
        id: 't25-b2',
        kicker: 'Idea 2 · Cyanogen (N≡C—C≡N) at 1:1 vs. 2:1',
        heading: 'CN⁻ acts as a pseudohalide leaving group first',
        body: 'Cyanogen (NC—CN) behaves like a dihalide/acyl-cyanide: 1 eq of CH₃MgCl displaces CN⁻ cleanly to form acetonitrile (CH₃—C≡N). A 2nd equivalent then adds across the nitrile to yield acetone (CH₃COCH₃) after hydrolysis!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cyanogen',
          leftFormula: 'N≡C — C≡N',
          arrowTop: '1 eq CH₃MgCl',
          arrowBottom: '−MgCl(CN)',
          midLabel: '1:1 Product',
          midFormula: 'CH₃—C≡N',
          rightLabel: '2:1 (+ H₃O⁺)',
          rightFormula: 'CH₃—CO—CH₃',
          rightSub: 'Nitrile → Ketone',
          accentTone: 'sage',
        },
        keyPoint:
          '1 eq NC—CN → CH₃CN (substitution of CN⁻); 2 eq → ketone after hydrolysis.',
      },
      {
        id: 't25-b3',
        kicker: 'Idea 3 · Transmetallation with Metal Halides (MXₙ)',
        heading: 'Excess RMgX replaces EVERY halide on a less electropositive metal',
        body: 'Because Mg is more electropositive (ΔEN larger) than Zn, Cu, Sn, Ti, or Pb, mixing excess CH₃MgCl with MClₙ transfers methyl groups onto the heavier metal until every Cl is replaced: SnCl₄ → (CH₃)₄Sn, ZnCl₂ → (CH₃)₂Zn, TiCl₃ → (CH₃)₃Ti, CuCl → CH₃Cu, PbCl₄ → (CH₃)₄Pb!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Metal Halide (MXₙ)',
          leftFormula: 'SnCl₄  ·  ZnCl₂  ·  PbCl₄',
          leftSub: 'M is less electropositive than Mg',
          arrowTop: 'n eq CH₃MgCl',
          arrowBottom: 'Transmetallation',
          rightLabel: 'Organometallic',
          rightFormula: '(CH₃)₄Sn  ·  (CH₃)₂Zn  ·  (CH₃)₄Pb',
          rightSub: 'Driven by stable MgCl₂ salt formation',
          accentTone: 'sunset',
        },
        keyPoint:
          'Match the number of methyl groups to the metal’s oxidation state (valence n in MClₙ).',
      },
    ],
    ruleSummary:
      'NH₂—X gives R—NH₂ (+ CH₄); NC—CN gives R—CN (1:1); metal halides MClₙ transmetallate with excess RMgX to RₙM.',
  },

  'teach-3-1': {
    id: 'teach-3-1',
    eyebrow: 'Concept · Lesson 3.1',
    title: 'LiAlH₄ & B₂H₆ on Nitrogen Groups and 1°/2°/3° Amides',
    lead: 'Now we transition from carbon nucleophiles (RMgX) to metallic hydrides (H⁻). Start by mastering how LiAlH₄ and electrophilic B₂H₆ reduce nitrogen functional groups cleanly to amines.',
    beats: [
      {
        id: 't31-b1',
        kicker: 'Idea 1 · LiAlH₄ Reduces Every Nitrogen Group to an Amine',
        heading: 'Count the C—N bonds to predict 1° vs. 2° amine',
        body: 'LiAlH₄ in dry THF/Et₂O is a powerhouse nucleophilic hydride. It strips oxygen off aliphatic nitro compounds (R—NO₂ → R—NH₂), extrudes N₂ gas from azides (R—N₃ → R—NH₂ + N₂↑), and reduces isocyanides (R—N≡C) to N-methyl 2° amines (R—NH—CH₃)!',
        visual: {
          kind: 'ladder',
          caption: 'LiAlH₄ on Nitrogen Functional Groups',
          rungs: [
            { label: 'Aliphatic R—NO₂  +  LAH', detail: '→ R—NH₂ (1° amine)  [Note: Ar—NO₂ gives azobenzene Ar—N=N—Ar!]', highlight: true },
            { label: 'Alkyl Azide R—N₃  +  LAH', detail: '→ R—NH₂ (1° amine) + N₂↑' },
            { label: 'Isocyanide R—N≡C  +  LAH', detail: '→ R—NH—CH₃ (2° amine — carbon stays on N!)' },
          ],
        },
        keyPoint:
          'Distinguish nitrile vs. isocyanide: R—C≡N + LAH → R—CH₂—NH₂ (1° amine), whereas R—N≡C + LAH → R—NH—CH₃ (2° amine)!',
      },
      {
        id: 't31-b2',
        kicker: 'Idea 2 · Amide Deoxygenation (C=O → CH₂)',
        heading: 'Both LiAlH₄ and B₂H₆ erase C=O without breaking C—N',
        body: 'Unlike esters (which cleave into two alcohols), amides keep their C—N bond intact! Both LiAlH₄ and B₂H₆ convert C=O directly into —CH₂—: 1° amide → 1° amine, 2° amide → 2° amine, 3° amide → 3° amine.',
        visual: {
          kind: 'reaction',
          leftLabel: '1°, 2°, or 3° Amide',
          leftFormula: 'R—CO—NR′₂',
          leftSub: 'C—N bond stays intact',
          arrowTop: 'LiAlH₄  or  B₂H₆ / THF',
          arrowBottom: 'then H₂O',
          rightLabel: 'Matching Amine',
          rightFormula: 'R—CH₂—NR′₂',
          rightSub: 'C=O replaced by —CH₂— (NO cleavage!)',
          accentTone: 'sage',
        },
        keyPoint:
          'Amides NEVER form alcohols with LiAlH₄ or B₂H₆—oxygen leaves as aluminate/borate while nitrogen stays bonded to carbon.',
      },
      {
        id: 't31-b3',
        kicker: 'Idea 3 · Why Electrophilic B₂H₆ Loves Electron-Rich Carbonyls',
        heading: 'Borane coordinates to the most electron-rich oxygen first',
        body: 'BH₃·THF has an empty p-orbital (electrophilic reducing agent). That flips normal reactivity: B₂H₆ reduces electron-rich —COOH and amides rapidly, whereas electron-poor acid chlorides (—COCl) do NOT react with B₂H₆ at all!',
        visual: {
          kind: 'compare',
          leftTitle: 'B₂H₆ Reduces Fast',
          leftFormula: '—COOH  >  Amide  >  Alkene  >  Ketone',
          leftOutcome: 'Prefers electron-rich groups',
          leftTone: 'sage',
          rightTitle: 'B₂H₆ Spares Completely',
          rightFormula: 'R—CO—Cl  (Acid Chloride)',
          rightOutcome: 'No reaction with B₂H₆!',
          rightTone: 'sunset',
        },
        keyPoint:
          'Remember this iconic contrast: NaBH₄ reduces —COCl easily, while B₂H₆ leaves —COCl untouched!',
      },
    ],
    ruleSummary:
      'LiAlH₄ converts R—NO₂ & R—N₃ → 1° amine, R—NC → 2° amine, and all amides → matching amines (C=O → CH₂). B₂H₆ also deoxygenates amides & —COOH while sparing —COCl.',
  },

  'teach-3-2': {
    id: 'teach-3-2',
    eyebrow: 'Concept · Lesson 3.2',
    title: 'NaBH₄ Selectivity: Aldehydes, Ketones, Sugars & Imines',
    lead: 'Sodium borohydride (NaBH₄ / EtOH) is the gentle, chemoselective workhorse: it targets ONLY 4 functional groups and spares almost everything else.',
    beats: [
      {
        id: 't32-b1',
        kicker: 'Idea 1 · The Exact 4-Group Ceiling of NaBH₄',
        heading: 'Memorize the 4 groups NaBH₄ reduces (and everything it ignores)',
        body: 'In protic solvents (EtOH/MeOH), NaBH₄ reduces ONLY: (1) Acid halides (—COCl), (2) Aldehydes (—CHO), (3) Ketones (C=O), and (4) Imines (C=N). It CANNOT reduce esters, carboxylic acids, amides, nitriles, or isolated alkenes.',
        visual: {
          kind: 'compare',
          leftTitle: 'NaBH₄ Reduces Cleanly',
          leftFormula: '—COCl · —CHO · C=O · C=N',
          leftOutcome: 'Gives 1°/2° alcohols & amines',
          leftTone: 'sage',
          rightTitle: 'NaBH₄ Leaves Untouched',
          rightFormula: '—COOR′ · —COOH · —CONH₂ · —C≡N · C=C',
          rightOutcome: 'Zero reaction under standard EtOH conditions',
          rightTone: 'horizon',
        },
        keyPoint:
          'Need to reduce an ester too without using harsh LAH? Swap Na⁺ for Li⁺: LiBH₄ = NaBH₄ + Esters!',
      },
      {
        id: 't32-b2',
        kicker: 'Idea 2 · Sugars: D-Glucose vs. D-Fructose with NaBH₄',
        heading: 'Aldose gives 1 alditol; ketose creates a new chiral center (2 epimers!)',
        body: 'D-Glucose is an aldohexose (C1 is —CHO). Reducing C1 to —CH₂OH creates NO new chiral center → 1 single product (D-sorbitol). D-Fructose is a ketohexose (C2 is C=O). Attack from both faces of planar C2 generates a new chiral center → a mixture of TWO C2-epimers: D-sorbitol + D-mannitol!',
        visual: {
          kind: 'compare',
          leftTitle: 'D-Glucose (C1 —CHO) + NaBH₄',
          leftFormula: '—CHO → —CH₂OH (achiral C1)',
          leftOutcome: 'Single product: D-Sorbitol only',
          leftTone: 'horizon',
          rightTitle: 'D-Fructose (C2 C=O) + NaBH₄',
          rightFormula: 'C=O → C*(H)(OH) (new stereocenter!)',
          rightOutcome: '2 C2-epimers: D-Sorbitol + D-Mannitol',
          rightTone: 'sunset',
        },
        keyPoint:
          'This exact glucose vs. fructose contrast is a classic exam favorite—always check whether C=O reduction creates a new stereocenter.',
      },
      {
        id: 't32-b3',
        kicker: 'Idea 3 · Imines & Imine–Ketone Molecules',
        heading: 'NaBH₄ reduces C=N to CH—NH right alongside C=O',
        body: 'Because C=N is polar like C=O, NaBH₄ in EtOH reduces imines (R—CH=NR′) smoothly to secondary amines (R—CH₂—NHR′). If a molecule contains BOTH a ketone and an imine, excess NaBH₄ reduces both to the amino-alcohol.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Imine (Schiff Base)',
          leftFormula: 'R₂C=N—R′',
          leftSub: 'Polar π-bond like C=O',
          arrowTop: 'NaBH₄ / EtOH',
          arrowBottom: 'hydride + proton',
          rightLabel: 'Secondary Amine',
          rightFormula: 'R₂CH—NH—R′',
          rightSub: 'Clean reductive amination step',
          accentTone: 'sage',
        },
        keyPoint:
          'When both C=O and C=N sit in one molecule, remember NaBH₄ reduces BOTH.',
      },
    ],
    ruleSummary:
      'NaBH₄ reduces ONLY —COCl, —CHO, C=O, and C=N. D-Glucose gives 1 alditol (sorbitol); D-Fructose gives 2 C2-epimers (sorbitol + mannitol).',
  },

  'teach-3-3': {
    id: 'teach-3-3',
    eyebrow: 'Concept · Lesson 3.3',
    title: 'All 5 Reagents Head-to-Head on Aldehydes & Ketones',
    lead: 'Now that you have learned RMgX, LiAlH₄, NaBH₄, DIBAL-H, and B₂H₆ individually, you are finally ready to compare all five side-by-side on the exact same carbonyl!',
    beats: [
      {
        id: 't33-b1',
        kicker: 'Idea 1 · The 5-Reagent Lineup on Simple Aldehydes & Ketones',
        heading: 'RMgX adds a carbon; all four hydrides deliver H⁻',
        body: 'On a plain aldehyde (CH₃CHO) or ketone (acetone), ALL FOUR hydrides (LiAlH₄, NaBH₄, DIBAL-H, B₂H₆) deliver the exact same product—reducing aldehyde → 1° alcohol and ketone → 2° alcohol. Only CH₃MgBr grows the carbon chain (+1 C) to give a 2° or 3° alcohol.',
        visual: {
          kind: 'interactive',
          visualId: 'metallic-hydrides',
        },
        keyPoint:
          'On simple aldehydes/ketones, hydride selectivity doesn’t diverge yet—watch what happens the moment a SECOND group (like —COOH) joins the ring!',
      },
      {
        id: 't33-b2',
        kicker: 'Idea 2 · When a Second Group Competes (γ-Keto Acid)',
        heading: 'Filter the 5 reagents by which ones spare —COOH',
        body: 'Put a ketone and a carboxylic acid in the same molecule (like 4-oxo-4-phenylbutanoic acid). LiAlH₄ and B₂H₆ reduce BOTH groups to a 1,4-diol. Only mild NaBH₄ and 1 eq cold DIBAL-H (−78 °C) reduce just the ketone while leaving —COOH untouched!',
        visual: {
          kind: 'compare',
          leftTitle: 'Reduce ONLY Ketone (Spare —COOH)',
          leftFormula: 'NaBH₄ / EtOH  ·  DIBAL-H (1 eq, −78 °C)',
          leftOutcome: '→ γ-Hydroxy acid',
          leftTone: 'sage',
          rightTitle: 'Reduce BOTH Ketone & —COOH',
          rightFormula: 'LiAlH₄ (excess)  ·  B₂H₆ / THF',
          rightOutcome: '→ 1,4-Diol (B₂H₆ actually hits —COOH first!)',
          rightTone: 'crimson',
        },
        keyPoint:
          'Always check EVERY functional group in the molecule against the hydride matrix before clicking an option.',
      },
      {
        id: 't33-b3',
        kicker: 'Idea 3 · Stereochemistry on Substituted Cyclohexanones',
        heading: 'Existing stereocenters stay untouched; check the plane of symmetry!',
        body: 'When RMgX or NaBH₄ attacks a planar sp² cyclohexanone at C1 from top or bottom face: (a) an existing C3 dashed methyl stays dashed → diastereomeric pair (cis/trans, optically active); (b) a C4 wedged methyl lies on the C1–C4 mirror plane → achiral cis/trans diastereomers!',
        visual: {
          kind: 'compare',
          leftTitle: '3-Methylcyclohexanone + MeMgBr',
          leftFormula: 'C3 dash stays fixed; C1 becomes chiral *',
          leftOutcome: 'Chiral cis & trans diastereomers (NOT enantiomers!)',
          leftTone: 'horizon',
          rightTitle: '4-Methylcyclohexanone + NaBH₄',
          rightFormula: 'Mirror plane passes straight through C1—C4',
          rightOutcome: 'Achiral cis & trans geometrical isomers',
          rightTone: 'sunset',
        },
        keyPoint:
          'Attack at a planar C=O in a molecule that ALREADY has a fixed stereocenter yields DIASTEREOMERS, never a racemic pair of enantiomers.',
      },
    ],
    ruleSummary:
      'All 4 hydrides reduce plain C=O to alcohol; NaBH₄ & 1 eq DIBAL-H spare —COOH; C3-substituted rings give chiral diastereomers while C4 rings have a C1–C4 mirror plane.',
  },

  'teach-3-4': {
    id: 'teach-3-4',
    eyebrow: 'Concept · Lesson 3.4',
    title: 'All 5 Reagents on Acyl Chlorides, Esters, Anhydrides & Nitriles',
    lead: 'Now the 5 reagents split dramatically! Every acyl derivative and nitrile reacts differently with RMgX, LAH, SBH, cold DIBAL-H, and B₂H₆.',
    beats: [
      {
        id: 't34-b1',
        kicker: 'Idea 1 · Cold DIBAL-H (−78 °C) Stops at the Aldehyde',
        heading: 'One hydride transfer + bulky aluminum traps the hemiacetal intermediate',
        body: 'At −78 °C in a non-polar solvent, 1 eq of DIBAL-H transfers just ONE H⁻ to an acid chloride, ester, lactone, or nitrile. The bulky aluminum intermediate stays frozen until aqueous workup—preventing over-reduction and isolating the ALDEHYDE (or lactol from a lactone)!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Ester / Acid Chloride / Nitrile',
          leftFormula: 'R—COOR′  ·  R—COCl  ·  R—C≡N',
          arrowTop: '(1) DIBAL-H (1 eq, −78 °C)',
          arrowBottom: '(2) H₂O workup',
          rightLabel: 'Stops Cleanly at Aldehyde!',
          rightFormula: 'R—CHO',
          rightSub: 'Lactone → Cyclic Hemiacetal (Lactol)',
          accentTone: 'sage',
        },
        keyPoint:
          'Cold DIBAL-H (−78 °C) is the #1 exam reagent for stopping esters, acid chlorides, and nitriles at the aldehyde.',
      },
      {
        id: 't34-b2',
        kicker: 'Idea 2 · The Acid Chloride vs. Ester 5-Reagent Split',
        heading: 'Spot the two famous "No Reaction" cells in the 5-reagent matrix',
        body: 'Compare CH₃COCl vs. CH₃COOCH₃ across all 5 reagents: (1) With CH₃COCl, B₂H₆ gives NO REACTION while NaBH₄ reduces it to EtOH! (2) With CH₃COOCH₃, NaBH₄ gives NO REACTION while LiAlH₄ reduces it to EtOH + MeOH! (3) With phosgene (COCl₂), excess RMgX gives t-BuOH (3 eq), LAH/SBH give CH₃OH, and B₂H₆ gives NO REACTION.',
        visual: {
          kind: 'compare',
          leftTitle: 'Acid Chloride (CH₃COCl)',
          leftFormula: 'LAH, SBH → EtOH · DIBAL → CH₃CHO',
          leftOutcome: 'B₂H₆ → NO REACTION!  ·  MeMgBr → t-BuOH',
          leftTone: 'sunset',
          rightTitle: 'Ester (CH₃COOCH₃)',
          rightFormula: 'LAH → EtOH + MeOH · DIBAL → CH₃CHO',
          rightOutcome: 'NaBH₄ → NO REACTION!  ·  MeMgBr → t-BuOH',
          rightTone: 'horizon',
        },
        keyPoint:
          'Memorize the opposite zeroes: B₂H₆ ignores —COCl; NaBH₄ ignores —COOR′ and —C≡N.',
      },
      {
        id: 't34-b3',
        kicker: 'Idea 3 · Nitriles (R—C≡N) Across All 5 Reagents',
        heading: 'Ketone (RMgX), Aldehyde (DIBAL-H), 1° Amine (LAH/B₂H₆), or Zero (NaBH₄)',
        body: 'Acetonitrile (CH₃—C≡N) shows off every reagent’s personality: CH₃MgBr stops at acetone (ketone); DIBAL-H stops at acetaldehyde; LiAlH₄ and B₂H₆ push all the way to ethylamine (1° amine); NaBH₄ does nothing!',
        visual: {
          kind: 'ladder',
          caption: 'CH₃—C≡N Across the 5 Standard Reagents',
          rungs: [
            { label: '1. CH₃MgBr, then H₃O⁺', detail: '→ CH₃—CO—CH₃ (Ketone via imine anion)' },
            { label: '2. LiAlH₄  or  B₂H₆, then H₂O', detail: '→ CH₃—CH₂—NH₂ (1° Amine)' },
            { label: '3. DIBAL-H (−78 °C), then H₂O', detail: '→ CH₃—CHO (Aldehyde)', highlight: true },
            { label: '4. NaBH₄ / EtOH', detail: '→ No Reaction' },
          ],
        },
        keyPoint:
          'In a keto-nitrile (like 4-acetylbenzonitrile + excess RMgX), ketone becomes 3° alcohol AND nitrile becomes ketone!',
      },
    ],
    ruleSummary:
      'DIBAL-H (−78 °C) stops acyls & nitriles at aldehydes; B₂H₆ skips —COCl; NaBH₄ skips esters, nitriles & anhydrides.',
  },

  'teach-3-5': {
    id: 'teach-3-5',
    eyebrow: 'Concept · Lesson 3.5',
    title: 'Chemoselective Hydride Decision Trees on Polyfunctional Molecules',
    lead: 'When a single molecule carries an acid chloride + ketone, or aldehyde + nitrile, or ketone + alkene + —COOH, you win by matching the reagent’s exact selectivity ceiling.',
    beats: [
      {
        id: 't35-b1',
        kicker: 'Idea 1 · Reducing —COCl Without Touching a Ketone',
        heading: 'Use reactivity order (—COCl > Ketone) with a controlled hydride',
        body: 'An acid chloride is far more electrophilic than a ketone because —Cl withdraws inductively with weak 2p–3p resonance. Controlled mild reduction (such as NaBH₄ at low temp / 1 eq or Zn(BH₄)₂ / LiAlH(O-t-Bu)₃) converts —COCl selectively while sparing the ketone, whereas LiAlH₄ reduces both.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Keto-Acid Chloride',
          leftFormula: 'O=C(Cl) — ring — C=O',
          leftSub: '—COCl is far more reactive than ketone',
          arrowTop: '1 eq mild NaBH₄ / MeOH',
          arrowBottom: 'selectivity control',
          rightLabel: 'Keto-Alcohol',
          rightFormula: 'HO—CH₂ — ring — C=O',
          rightSub: 'Ketone carbonyl survives',
          accentTone: 'horizon',
        },
        keyPoint:
          'Electrophilicity ladder for nucleophilic hydrides: —COCl > —CHO > Ketone > Ester > —COOH.',
      },
      {
        id: 't35-b2',
        kicker: 'Idea 2 · DIBAL-H When an Aldehyde Competes with —CN or Lactone',
        heading: 'With excess DIBAL-H, aldehyde → 1° alcohol AND —CN / lactone → aldehyde/lactol',
        body: 'In 3-formylbenzonitrile (OHC—Ar—CN) treated with DIBAL-H then H₂O: the already-present aldehyde reduces to —CH₂OH while the nitrile reduces one step to —CHO (or with 1 eq, the more reactive —CHO reduces first). Always track the equivalence and functional-group hierarchy!',
        visual: {
          kind: 'compare',
          leftTitle: 'Aldehyde + Nitrile + DIBAL-H',
          leftFormula: '—CHO → —CH₂OH  |  —CN → —CHO',
          leftOutcome: 'Nitrile stops at aldehyde; aldehyde goes to 1° alcohol',
          leftTone: 'sage',
          rightTitle: 'Ketone + Alkene + —COOH + NaBH₄',
          rightFormula: 'NaBH₄ ignores BOTH C=C and —COOH',
          rightOutcome: 'Only ketone C=O reduces → hydroxy-alkene-acid',
          rightTone: 'horizon',
        },
        keyPoint:
          'B₂H₆ would hydroborate an alkene C=C AND reduce —COOH—so NEVER pick B₂H₆ when you want to spare an alkene or —COOH!',
      },
      {
        id: 't35-b3',
        kicker: 'Idea 3 · Board Walkthrough of Five Classic Multi-Group Cases',
        heading: 'Review five competing-group substrates side by side',
        body: 'Use this interactive board summary to cement your reagent decision tree before tackling Q97–Q100 and the Unit 1–3 synthesis capstone.',
        visual: {
          kind: 'interactive',
          visualId: 'worked-examples',
        },
        keyPoint:
          'List every functional group in the substrate first, cross out groups each reagent ignores, and the unique winner jumps right out.',
      },
    ],
    ruleSummary:
      'Match the exact ceiling: NaBH₄ spares C=C, —COOR′, —COOH, —CN; B₂H₆ attacks C=C & —COOH but spares —COCl; DIBAL-H stops esters/nitriles at —CHO.',
  },

  'teach-4-1': {
    id: 'teach-4-1',
    eyebrow: 'Concept · Lesson 4.1',
    title: 'Complete Carbonyl Deoxygenation: Clemmensen, Wolff–Kishner & Red P/HI',
    lead: 'Hydrides stop at alcohols (C=O → CH—OH). To erase oxygen completely all the way to an alkane (C=O → CH₂), we choose among three deoxygenation heavyweights.',
    beats: [
      {
        id: 't41-b1',
        kicker: 'Idea 1 · Three Ways to Turn C=O into —CH₂—',
        heading: 'Same carbonyl outcome, completely different reaction media',
        body: 'Clemmensen (Zn–Hg / conc. HCl) works in strong acid. Wolff–Kishner (NH₂—NH₂ / KOH, ethylene glycol, Δ) works in strong hot base. Red P / HI (Δ) is the "universal bulldozer" that strips oxygen out of almost EVERY oxygen-containing group (alcohols, aldehydes, ketones, AND carboxylic acids) all the way to alkanes!',
        visual: {
          kind: 'ladder',
          caption: 'The 3 Complete Deoxygenation Reagents',
          rungs: [
            { label: 'Clemmensen (Zn–Hg / conc. HCl)', detail: 'Acidic medium · Reduces ONLY aldehydes & ketones (spares —COOH)' },
            { label: 'Wolff–Kishner (N₂H₄ / KOH, Δ)', detail: 'Basic medium · Reduces ONLY aldehydes & ketones (spares —COOH as COO⁻)' },
            { label: 'Red P / HI, Δ (Universal Reducer)', detail: 'Strips C=O, —OH, AND —COOH completely to —CH₂— / —CH₃!', highlight: true },
          ],
        },
        keyPoint:
          'On a γ-keto acid (Ph—CO—CH₂CH₂—COOH): Clemmensen & WKR leave —COOH intact (giving Ph(CH₂)₃COOH), while Red P/HI turns the ENTIRE chain into n-butylbenzene!',
      },
      {
        id: 't41-b2',
        kicker: 'Idea 2 · Inside the Wolff–Kishner Mechanism + 3D Geometry Lab',
        heading: 'Irreversible N₂ gas extrusion drives carbanion formation',
        body: 'Hydrazine condenses with C=O to form a hydrazone. Hot OH⁻ pulls protons off the terminal —NH₂, creating a diazene anion that kicks out ultra-stable N≡N gas—leaving a carbanion that immediately grabs H⁺ from solvent to become —CH₂—. Click any step below or open the 3D Molecular Lab.',
        visual: {
          kind: 'interactive',
          visualId: 'wolff-kishner-3d',
        },
        keyPoint:
          'Loss of N₂↑ gas makes Wolff–Kishner thermodynamically irreversible.',
      },
      {
        id: 't41-b3',
        kicker: 'Idea 3 · Stereochemistry Alert on Chiral Ketones',
        heading: 'Erasing C=O can create a mirror plane and destroy optical activity',
        body: 'Look at (3R)-3-methylcyclohexanone: C3 is chiral because going clockwise hits C=O at C1 while going counterclockwise hits CH₂ at C5. The moment you reduce C=O → CH₂, both paths around the ring become identical (methylcyclohexane)—C3 loses chirality and optical activity vanishes!',
        visual: {
          kind: 'reaction',
          leftLabel: '(3R)-3-Methylcyclohexanone',
          leftFormula: 'Optically Active (C3 is chiral *)',
          arrowTop: 'C.R. / W.K.R. / Red P+HI',
          arrowBottom: 'C=O → CH₂',
          rightLabel: 'Methylcyclohexane',
          rightFormula: 'Optically INACTIVE (Plane of symmetry!)',
          rightSub: 'Both ring paths are now identical',
          accentTone: 'sunset',
        },
        keyPoint:
          'Always re-check symmetry after converting C=O → CH₂—many chiral ketones turn into achiral alkanes.',
      },
    ],
    ruleSummary:
      'Clemmensen (acid) and WKR (base) reduce aldehydes/ketones while sparing —COOH; Red P/HI deoxygenates —OH, C=O, and —COOH all the way to alkanes.',
  },

  'teach-4-2': {
    id: 'teach-4-2',
    eyebrow: 'Concept · Lesson 4.2',
    title: 'Acid-Sensitive vs. Base-Sensitive Spectator Traps',
    lead: 'When a molecule carries a second functional group alongside C=O, picking the wrong deoxygenation medium destroys the spectator group.',
    beats: [
      {
        id: 't42-b1',
        kicker: 'Idea 1 · What Strong Acid (Clemmensen) Attacks',
        heading: 'Keep Clemmensen away from —OH, cyclic acetals, alkenes & —NO₂',
        body: 'Concentrated HCl protonates alcohols (turning —OH into —Cl or eliminating to alkene) and hydrolyzes cyclic acetals right back to ketones! Plus, Zn/HCl reduces aromatic nitro groups (—NO₂ → —NH₂). Whenever you see —OH, acetal, or —NO₂ that must survive, pick basic Wolff–Kishner!',
        visual: {
          kind: 'compare',
          leftTitle: 'Acid-Sensitive (Use Wolff–Kishner!)',
          leftFormula: '—OH · Cyclic Acetal · Alkene · —NO₂',
          leftOutcome: 'Base spares —OH & acetals cleanly',
          leftTone: 'horizon',
          rightTitle: 'Base-Sensitive (Use Clemmensen!)',
          rightFormula: '—Br / —Cl · —⁺NMe₃ · Ester / Lactone',
          rightOutcome: 'Hot KOH triggers E2 / Hofmann / hydrolysis!',
          rightTone: 'crimson',
        },
        keyPoint:
          'Memorize the exact mirror rule: preserve —OH / acetal with WKR; preserve —Cl / —Br / —⁺NMe₃ with Clemmensen.',
      },
      {
        id: 't42-b2',
        kicker: 'Idea 2 · Sugars Under Red P/HI vs. Ac₂O/Pyridine',
        heading: 'Red P/HI strips all 6 oxygens of glucose/fructose to n-hexane',
        body: 'D-Glucose and D-Fructose both have a linear 6-carbon chain packed with —OH and C=O groups. Boiling either with Red P/HI strips every single oxygen atom → n-hexane (proving the straight 6-C chain!). By contrast, excess Ac₂O/pyridine simply acetylates all five —OH groups into penta-acetate without removing oxygen.',
        visual: {
          kind: 'compare',
          leftTitle: 'D-Glucose / D-Fructose + Red P/HI',
          leftFormula: 'C₆H₁₂O₆  →  all O stripped',
          leftOutcome: '→ n-Hexane (CH₃(CH₂)₄CH₃)',
          leftTone: 'sunset',
          rightTitle: 'D-Glucose + Excess Ac₂O / Pyridine',
          rightFormula: '5 free —OH groups acetylated',
          rightOutcome: '→ Glucose penta-acetate (proves 5 —OH groups)',
          rightTone: 'sage',
        },
        keyPoint:
          'Starting from a pre-formed hydrazone (>C=N—NH₂), you only need KOH / ethylene glycol, Δ (no extra hydrazine) to extrude N₂ and get —CH₂—.',
      },
      {
        id: 't42-b3',
        kicker: 'Idea 3 · Full Clemmensen vs. Wolff–Kishner Reference Matrix',
        heading: 'Compare reagents, intermediates, media, and side reactions',
        body: 'Review the comparison matrix and test yourself on the 4-card quick check below before solving Q119–Q124.',
        visual: {
          kind: 'interactive',
          visualId: 'clemmensen-wkr-table',
        },
        keyPoint:
          'Scan every spectator group for acid or base lability BEFORE predicting the deoxygenation product.',
      },
    ],
    ruleSummary:
      'Acid-labile (—OH, acetal, —NO₂) → Wolff–Kishner; Base-labile (—Cl/—Br, —⁺NMe₃, ester) → Clemmensen; Sugars + Red P/HI → n-hexane.',
  },

  'teach-4-3': {
    id: 'teach-4-3',
    eyebrow: 'Concept · Lesson 4.3',
    title: 'Dual-Reaction Traps & Counting Optically Active Carbonyls',
    lead: 'Sometimes the exam intentionally feeds a base-sensitive or acid-sensitive substrate into the "wrong" reagent and asks you to predict BOTH transformations that happen simultaneously.',
    beats: [
      {
        id: 't43-b1',
        kicker: 'Idea 1 · When BOTH Deoxygenation and Side Reaction Occur',
        heading: 'Track the carbonyl AND the spectator group separately',
        body: 'In 4-hydroxycyclohexanone + hot Zn–Hg/HCl: HCl dehydrates/substitutes —OH (giving cyclohexene or chlorocyclohexane) alongside C=O → CH₂. In an aldehyde-acid-chloride + N₂H₄/NaOH, Δ: C=O reduces to —CH₃ while hot NaOH hydrolyzes —COCl to —COO⁻ (—COOH on workup)!',
        visual: {
          kind: 'compare',
          leftTitle: '4-Hydroxycyclohexanone + Zn–Hg/HCl, Δ',
          leftFormula: 'C=O → CH₂  AND  —OH + HCl, Δ → elimination/Cl',
          leftOutcome: 'Acid attacks —OH while reducing C=O',
          leftTone: 'crimson',
          rightTitle: 'Formyl-COCl + N₂H₄ / NaOH, Δ',
          rightFormula: '—CHO → —CH₃  AND  —COCl + NaOH → —COO⁻',
          rightOutcome: 'Base hydrolyzes —COCl while reducing —CHO',
          rightTone: 'horizon',
        },
        keyPoint:
          'Never ignore the medium! Conc. HCl acts as acid on —OH/—NH₂/amides; hot NaOH/KOH hydrolyzes —COCl/esters/amides and eliminates —Br/—Cl.',
      },
      {
        id: 't43-b2',
        kicker: 'Idea 2 · Keto-Amide Under Acidic vs. Basic Hydrolysis',
        heading: 'Hot strong acid OR hot strong base can hydrolyze —CONH₂ to —COOH',
        body: 'While gentle conditions spare amides, prolonged reflux in conc. HCl (Clemmensen) or hot KOH (Wolff–Kishner) converts —CONH₂ into —COOH (or —COO⁻) alongside reducing the ketone C=O → —CH₂—.',
        visual: {
          kind: 'reaction',
          leftLabel: 'γ-Keto Amide',
          leftFormula: 'CH₃—CO—(CH₂)₂—CONH₂',
          arrowTop: 'C.R. or W.K.R. (vigorous Δ)',
          arrowBottom: 'deoxygenation + hydrolysis',
          rightLabel: 'Pentanoic Acid',
          rightFormula: 'CH₃—(CH₂)₃—COOH',
          rightSub: 'C=O → CH₂ and —CONH₂ → —COOH',
          accentTone: 'sunset',
        },
        keyPoint:
          'Check reaction conditions carefully: amides survive mild base/acid at room temperature, not prolonged hot conc. HCl or molten KOH.',
      },
      {
        id: 't43-b3',
        kicker: 'Idea 3 · Formula-to-Chirality Counting (M = 100 g/mol)',
        heading: 'Find the formula first (CₙH₂ₙO = 100 → C₆H₁₂O), then test chirality loss',
        body: 'For a saturated carbonyl CₙH₂ₙO with M = 100: 14n + 16 = 100 → n = 6 (C₆H₁₂O). To be optically active BEFORE Clemmensen (Zn–Hg/HCl) and optically INACTIVE AFTER: the chiral carbon must gain two identical chains once C=O turns into CH₂ (e.g. 2-methylpentanal → 2-methylpentane, or 3-methylpentan-2-one → 3-methylpentane)!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Chiral C₆H₁₂O Carbonyl',
          leftFormula: 'CH₃—CH(CH₃)—CH₂—CH₂—CHO?',
          leftSub: 'Need 4 different groups BEFORE, 2 identical AFTER',
          arrowTop: 'Zn–Hg / HCl',
          arrowBottom: 'C=O → CH₂',
          rightLabel: 'Achiral C₆H₁₄ Alkane',
          rightFormula: 'e.g. 2-Me-pentanal (d,l) → 2-Me-pentane',
          rightSub: 'Remember: each chiral structure = 2 enantiomers (d + l)!',
          accentTone: 'sage',
        },
        keyPoint:
          'Watch the wording: "optically active carbonyl compounds" counts EACH enantiomer (d and l) separately!',
      },
    ],
    ruleSummary:
      'Track side reactions in hot acid/base alongside C=O → CH₂; for chirality-loss counting, find CₙH₂ₙO first and count d/l enantiomer pairs.',
  },

  'teach-4-4': {
    id: 'teach-4-4',
    eyebrow: 'Concept · Lesson 4.4',
    title: 'Bouveault–Blanc, Mendius, Stephen’s & Multi-Step Synthesis',
    lead: 'Dissolving metals transfer electrons directly from metal atoms (Na or Sn²⁺) into esters and nitriles—giving you pinpoint control over whether a nitrile stops at an aldehyde or goes to a 1° amine.',
    beats: [
      {
        id: 't44-b1',
        kicker: 'Idea 1 · Single-Electron Reductions of Esters & Nitriles',
        heading: 'Sn²⁺ → Sn⁴⁺ delivers 2e⁻ (Aldehyde); Na/EtOH delivers 4e⁻ (Amine / Alcohols)',
        body: 'Bouveault–Blanc (Na / EtOH) reduces esters completely into two alcohols (RCH₂OH + R′OH). Mendius (Na / EtOH or Sn / HCl) drives nitriles all the way to 1° amines (R—CH₂—NH₂). Stephen’s reduction (SnCl₂ / HCl, then H₂O) stops nitriles cleanly at ALDEHYDES (R—CHO) because Sn²⁺ supplies exactly 2 electrons!',
        visual: {
          kind: 'interactive',
          visualId: 'metal-reductions',
        },
        keyPoint:
          'Stephen’s (SnCl₂/HCl, H₂O) = Aldehyde · Mendius (Na/EtOH) = 1° Amine · Bouveault–Blanc (Na/EtOH on ester) = 2 Alcohols.',
      },
      {
        id: 't44-b2',
        kicker: 'Idea 2 · Recognizing Aromatic Sandmeyer → Stephen Chains',
        heading: 'Trace Ar—NO₂ → Ar—NH₂ → Ar—N₂⁺Cl⁻ → Ar—CN → Ar—CHO',
        body: 'Multi-step aromatic chains love linking nitro reduction (Sn/HCl → Ar—NH₂), diazotization (NaNO₂/HCl, 273 K), Sandmeyer cyanation (CuCN/KCN → Ar—CN), and Stephen’s reduction (SnCl₂/HCl, H₂O → Ar—CHO) — sometimes followed by Clemmensen to turn —CHO into —CH₃!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Aromatic Nitro',
          leftFormula: 'Ar—NO₂',
          arrowTop: 'Sn/HCl → NaNO₂/HCl → CuCN',
          midLabel: 'Aryl Nitrile',
          midFormula: 'Ar—C≡N',
          arrowBottom: 'SnCl₂/HCl, H₂O',
          rightLabel: 'Aryl Aldehyde',
          rightFormula: 'Ar—CHO',
          rightSub: 'Add Zn–Hg/HCl → Ar—CH₃',
          accentTone: 'horizon',
        },
        keyPoint:
          'Write down the intermediate formula after EVERY numbered reagent—never try to jump 6 steps in your head.',
      },
      {
        id: 't44-b3',
        kicker: 'Idea 3 · Classic Carbide & Haworth Ring-Closure Shortcuts',
        heading: 'Mg₂C₃ + H₂O makes propyne; succinic anhydride + AlCl₃ makes γ-keto acid',
        body: 'Two favorite multi-step starters appear in Q108 and Q126: (1) Mg₂C₃ + H₂O yields propyne (CH₃—C≡CH), which trimerizes over red-hot Fe into mesitylene (1,3,5-trimethylbenzene); (2) Benzene + succinic anhydride / AlCl₃ gives 4-oxo-4-phenylbutanoic acid, which Clemmensen reduces, H₂SO₄ cyclizes to α-tetralone, and WKR reduces to tetralin!',
        visual: {
          kind: 'compare',
          leftTitle: 'Carbide Route (Q108)',
          leftFormula: 'Mg₂C₃ → CH₃C≡CH → Mesitylene',
          leftOutcome: 'KMnO₄ → trimesic acid → Rosenmund → Red P/HI → Mesitylene!',
          leftTone: 'sunset',
          rightTitle: 'Haworth Synthesis (Q126)',
          rightFormula: 'PhH + Succinic Anhydride → γ-keto acid',
          rightOutcome: 'C.R. → H₂SO₄ (α-tetralone) → W.K.R. → Tetralin',
          rightTone: 'sage',
        },
        keyPoint:
          'Notice how Haworth synthesis uses Clemmensen BEFORE ring closure and Wolff–Kishner AFTER to build fused rings cleanly.',
      },
    ],
    ruleSummary:
      'Stephen’s (SnCl₂/HCl, H₂O) converts R—CN → R—CHO; Mendius (Na/EtOH) gives R—CH₂NH₂; trace multi-step chains one intermediate at a time.',
  },

  'teach-5-1': {
    id: 'teach-5-1',
    eyebrow: 'Concept · Lesson 5.1',
    title: 'Ketone Oxidation & Popoff’s Rule Cleavage',
    lead: 'Mild oxidizers cannot touch ketones because the carbonyl carbon has no C—H bond. Under hot drastic oxidizers (KMnO₄/Δ, K₂Cr₂O₇/H⁺/Δ, H₂CrO₄), ketones enolize and snap a C—C bond!',
    beats: [
      {
        id: 't51-b1',
        kicker: 'Idea 1 · Why Ketones Require Vigorous Conditions & Enolization',
        heading: 'Enolization toward the more substituted α-carbon sets up the cleavage',
        body: 'Ketones resist mild oxidation. Under strong hot acid/oxidizer, the ketone tautomerizes into its more thermodynamically stable (more substituted) enol C=C. Oxidative cleavage of that enol double bond snaps the C—C bond on the MORE substituted side—leaving C=O attached to the SMALLER alkyl group!',
        visual: {
          kind: 'interactive',
          visualId: 'oxidation-patterns',
        },
        keyPoint:
          'Popoff’s Rule in 7 words: "Carbonyl stays with the smaller alkyl group."',
      },
      {
        id: 't51-b2',
        kicker: 'Idea 2 · Carbon Balance & The Single-Carbon CO₂ Rule',
        heading: 'Always count carbons—and turn isolated 1-carbon ends into CO₂',
        body: 'When acetone (CH₃—CO—CH₃) cleaves, it splits into a 2-carbon piece (CH₃COOH) + a 1-carbon piece (HCOOH), which immediately oxidizes completely to CO₂ + H₂O! For pentan-3-one (symmetrical 5C), cleavage gives 3C (propanoic acid) + 2C (acetic acid) = 5C total.',
        visual: {
          kind: 'compare',
          leftTitle: 'Isolated 1-Carbon Fragment',
          leftFormula: 'CH₃—CO—CH₃  →  CH₃CO | CH₃',
          leftOutcome: 'CH₃COOH (2C)  +  CO₂ + H₂O (1C)',
          leftTone: 'crimson',
          rightTitle: 'Unsymmetrical Butan-2-one (Popoff)',
          rightFormula: 'CH₃—CO | CH₂—CH₃',
          rightOutcome: '2 moles of CH₃COOH (2C + 2C = 4C!)',
          rightTone: 'horizon',
        },
        keyPoint:
          'Never write HCOOH as a final product of hot KMnO₄/K₂Cr₂O₇—formic acid always oxidizes further to CO₂ + H₂O.',
      },
      {
        id: 't51-b3',
        kicker: 'Idea 3 · Cyclic Ketones Open into Dicarboxylic Acids (Same Carbon Count!)',
        heading: 'Snapping one C—C bond inside a ring unzips it into a diacid',
        body: 'When cyclopentanone (5-membered ring) cleaves next to C=O, the ring unzips into a single 5-carbon dicarboxylic acid: glutaric acid (HOOC—(CH₂)₃—COOH)! For unsymmetrical 2-methylcyclohexanone, enolization toward the substituted C2 carbon snaps the C1—C2 bond—giving a 6-carbon keto-acid (6-oxoheptanoic acid)!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cyclic Ketone (5C)',
          leftFormula: 'Cyclopentanone',
          arrowTop: 'Hot K₂Cr₂O₇ / H⁺',
          arrowBottom: 'ring cleavage',
          rightLabel: 'Open-Chain Diacid (5C)',
          rightFormula: 'HOOC—(CH₂)₃—COOH',
          rightSub: 'Glutaric acid (zero carbons lost!)',
          accentTone: 'sage',
        },
        keyPoint:
          'Check whether the α-carbon next to C=O is CH₂ (gives —COOH) or CH(R) (gives a ketone C=O in a keto-acid!).',
      },
    ],
    ruleSummary:
      'Popoff’s Rule: C=O stays with the smaller group; isolated 1C fragments become CO₂; cyclic ketones unzip into diacids (or keto-acids if α-substituted).',
  },

  'teach-5-2': {
    id: 'teach-5-2',
    eyebrow: 'Concept · Lesson 5.2',
    title: 'Alcohol Oxidizing Agents (1–10), Cr(VI) Basicity & Hot Copper',
    lead: 'Controlling whether a 1° alcohol stops at an aldehyde or marches all the way to a carboxylic acid comes down to one thing: is water present in the oxidizing medium?',
    beats: [
      {
        id: 't52-b1',
        kicker: 'Idea 1 · Strong Aqueous (1–3) vs. Mild Anhydrous (4–9)',
        heading: 'Water hydrates aldehydes so Cr(VI) oxidizes them again to —COOH',
        body: 'In aqueous strong oxidizers (#1 KMnO₄/Δ, #2 K₂Cr₂O₇/H⁺/Δ, #3 Jones CrO₃/H₂SO₄/H₂O), a 1° alcohol oxidizes to R—CHO, hydrates to gem-diol R—CH(OH)₂, and oxidizes a second time to R—COOH. Remove water (#4 PCC, #5 PDC, #6 Collins, #7 CrO₃/acetone, #8 NBS, #9 Kornblum) and 1° alcohols stop cleanly at R—CHO!',
        visual: {
          kind: 'compare',
          leftTitle: 'Strong Aqueous (Agents 1–3)',
          leftFormula: '1° —OH → R—COOH  ·  CH₃OH → CO₂',
          leftOutcome: '2° —OH → Ketone (cleaves on Δ) · 3° → Alkene → cleavage',
          leftTone: 'crimson',
          rightTitle: 'Mild Anhydrous (Agents 4–9)',
          rightFormula: '1° —OH → R—CHO (STOPS!) · CH₃OH → HCHO',
          rightOutcome: '2° —OH → Ketone · 3° —OH → No Reaction!',
          rightTone: 'sage',
        },
        keyPoint:
          'Chromium basicity order (most basic → most acidic): Collins > PDC > PCC > Jones.',
      },
      {
        id: 't52-b2',
        kicker: 'Idea 2 · Agent #10: Hot Copper at 300 °C (573 K)',
        heading: '1° & 2° alcohols dehydrogenate (−H₂); 3° alcohols DEHYDRATE (−H₂O)!',
        body: 'Passing alcohol vapors over hot Cu at 573 K (300 °C) removes H₂ from 1° alcohols (→ aldehyde) and 2° alcohols (→ ketone). Because a 3° alcohol like tert-butanol has ZERO α-hydrogens, it cannot lose H₂—instead it eliminates H₂O to form an ALKENE (isobutylene)!',
        visual: {
          kind: 'reaction',
          leftLabel: '3° Alcohol (No α-H!)',
          leftFormula: '(CH₃)₃C—OH',
          arrowTop: 'Cu / 300 °C (573 K)',
          arrowBottom: '−H₂O (dehydration!)',
          rightLabel: 'Alkene',
          rightFormula: '(CH₃)₂C=CH₂  +  H₂O',
          rightSub: '1° → RCHO (−H₂) · 2° → Ketone (−H₂) · 3° → Alkene (−H₂O)',
          accentTone: 'sunset',
        },
        keyPoint:
          'Hot Cu (300 °C) is the famous diagnostic test distinguishing 1° (aldehyde), 2° (ketone), and 3° (alkene) alcohols!',
      },
      {
        id: 't52-b3',
        kicker: 'Idea 3 · Interactive Matrix of All 10 Oxidizing Agents',
        heading: 'Filter all 10 reagents by strength before solving Q140–Q147',
        body: 'Also note a subtle stereochemical & phenolic catch: phenolic —OH does NOT oxidize to a ketone with PCC/mild agents, and oxidizing a chiral 2° —OH to sp² C=O erases its stereocenter (leaving other ring stereocenters untouched).',
        visual: {
          kind: 'interactive',
          visualId: 'oxidizing-agents-1-10',
        },
        keyPoint:
          'Check every —OH in a polyfunctional alcohol: classify each one as 1°, 2°, 3°, benzylic, or phenolic before applying the reagent.',
      },
    ],
    ruleSummary:
      'Aqueous 1–3 push 1°—OH → —COOH (MeOH → CO₂); anhydrous 4–9 stop 1°—OH at —CHO and spare 3°—OH; Hot Cu (573 K) turns 3°—OH into an alkene.',
  },

  'teach-5-3': {
    id: 'teach-5-3',
    eyebrow: 'Concept · Lesson 5.3',
    title: 'Tollens’, Fehling’s, Benedict’s & Schiff’s Diagnostic Tests',
    lead: 'Mild diagnostic oxidizers distinguish aldehydes from ketones by selectively oxidizing the aldehyde C—H bond to a carboxylate while reducing Ag⁺ to a silver mirror or Cu²⁺ to brick-red Cu₂O.',
    beats: [
      {
        id: 't53-b1',
        kicker: 'Idea 1 · Why Benzaldehyde Passes Tollens’ but Fails Fehling’s',
        heading: 'Aromatic conjugation weakens the reducing power of Ph—CHO',
        body: 'In Tollens’ reagent ([Ag(NH₃)₂]⁺ / OH⁻), Ag⁺ has a higher reduction potential than Cu²⁺ in alkaline tartrate (Fehling’s) or citrate (Benedict’s). Both aliphatic aldehydes (R—CHO) and benzaldehyde (Ph—CHO) give a bright silver mirror with Tollens’, whereas Ph—CHO is stabilized by ring resonance and fails to reduce Fehling’s or Benedict’s solution.',
        visual: {
          kind: 'compare',
          leftTitle: 'Tollens’ [Ag(NH₃)₂]⁺ / OH⁻',
          leftFormula: 'R—CHO & Ph—CHO  →  Ag↓ (mirror)',
          leftOutcome: 'Oxidizes BOTH aliphatic & aromatic aldehydes to R—COO⁻',
          leftTone: 'horizon',
          rightTitle: 'Fehling’s / Benedict’s (Cu²⁺ / OH⁻)',
          rightFormula: 'R—CHO → Cu₂O↓ (red)  ·  Ph—CHO → ✗',
          rightOutcome: 'Aliphatic aldehydes ONLY — aromatic Ph—CHO stays blue!',
          rightTone: 'crimson',
        },
        keyPoint:
          'Tollens’ is stronger than Fehling’s: Ph—CHO gives a positive silver mirror with Tollens’ and restores pink color with Schiff’s reagent, yet gives NO brick-red precipitate with Fehling’s or Benedict’s.',
      },
      {
        id: 't53-b2',
        kicker: 'Idea 2 · Non-Aldehyde Molecules That Still Pass',
        heading: 'Spot the hidden —CHO or enediol tautomer inside HCOOH, α-hydroxyketones & hemiacetals',
        body: 'Three classic exam favorites also reduce Tollens’ reagent: (1) Formic acid (H—COOH) carries a real aldehydic H—C=O unit and oxidizes cleanly to CO₂; (2) terminal α-hydroxyketones (R—CO—CH₂OH) and fructose tautomerize in base via an enediol to an aldehyde; (3) cyclic hemiacetals (glucose, maltose, lactose) open in base to free —CHO, while locked acetals (sucrose, methyl glycosides) cannot open and fail.',
        visual: {
          kind: 'ladder',
          caption: 'Key Positive & Negative Substrates in Basic Diagnostic Tests',
          rungs: [
            {
              label: 'Aliphatic R—CHO & Formic Acid (H—COOH)',
              detail: 'Positive in Tollens’ (Ag↓) AND Fehling’s/Benedict’s (Cu₂O↓)',
              highlight: true,
            },
            {
              label: 'Benzaldehyde (Ph—CHO) & Aromatic —CHO',
              detail: 'Positive in Tollens’ & Schiff’s; NEGATIVE in Fehling’s & Benedict’s',
            },
            {
              label: 'α-Hydroxyketones & Cyclic Hemiacetals (Glucose / Fructose)',
              detail: 'Positive in Tollens’ & Fehling’s via base-catalyzed ring opening / enediol shift',
              highlight: true,
            },
            {
              label: 'Simple Ketones, Locked Acetals (Sucrose) & Esters',
              detail: 'NEGATIVE in Tollens’, Fehling’s, Benedict’s & Schiff’s tests',
            },
          ],
        },
        keyPoint:
          'Always check for an anomeric —OH (hemiacetal → reducing) vs. —OR (acetal → non-reducing).',
      },
      {
        id: 't53-b3',
        kicker: 'Idea 3 · The Terminal Alkyne White-Precipitate Trap',
        heading: 'R—C≡C—H reacts with Tollens’ by acid–base salt formation, NOT oxidation',
        body: 'Because the sp-hybridized ≡C—H proton is acidic, a terminal alkyne reacts with ammoniacal AgNO₃ to give a white precipitate of silver acetylide (R—C≡C⁻Ag⁺) — NOT a metallic silver mirror (Ag⁰). Similarly, Schiff’s reagent (decolorized pararosaniline) turns magenta rapidly with aldehydes, slowly or not at all with ketones.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Terminal Alkyne',
          leftFormula: 'R—C≡C—H',
          leftSub: 'Acidic sp C—H proton',
          arrowTop: '[Ag(NH₃)₂]⁺ / OH⁻',
          arrowBottom: 'Acid–base (no redox!)',
          rightLabel: 'Silver Acetylide',
          rightFormula: 'R—C≡C—Ag ↓  (White ppt)',
          rightSub: 'Not Ag⁰ mirror — and Fehling’s gives no Cu₂O!',
          accentTone: 'sunset',
        },
        keyPoint:
          'Read wording carefully: "silver mirror (Ag⁰)" requires oxidation, whereas terminal alkynes only precipitate white silver acetylide salt.',
      },
    ],
    ruleSummary:
      'Tollens’ oxidizes R—CHO, Ph—CHO, HCOOH, α-hydroxyketones, and hemiacetals to Ag⁰ mirror; Fehling’s/Benedict’s exclude Ph—CHO; terminal alkynes give white R—C≡C—Ag ppt (not a silver mirror).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 6 · CARBENES, CARBYLAMINE & ALKENE CYCLOPROPANATION
  // ═══════════════════════════════════════════════════════════════════════════
  'teach-6-1': {
    id: 'teach-6-1',
    eyebrow: 'Concept · Lesson 6.1',
    title: 'Carbene Orbital Geometry, Back-Bonding & α-Elimination',
    lead: 'A carbene (:CR₂) is a neutral divalent carbon with only six valence electrons — making it a fierce electrophile whose spin state and halogen lone pairs control both its shape and stability.',
    beats: [
      {
        id: 't61-b1',
        kicker: 'Idea 1 · Singlet vs. Triplet Carbene Geometry',
        heading: 'Paired electrons stay in an sp² lobe; unpaired electrons spread out linearly',
        body: 'In a singlet carbene (like :CCl₂), the two non-bonding electrons are spin-paired inside one sp² orbital while a vacant p orbital sits perpendicular to the plane (bent, ~100–110°, diamagnetic). In a triplet carbene (like ground-state :CH₂), one electron occupies each of two degenerate orbitals with parallel spins (sp-like, nearly linear, paramagnetic diradical).',
        visual: {
          kind: 'compare',
          leftTitle: 'Singlet Carbene (:CCl₂)',
          leftFormula: 'sp² · Bent · Paired ↑↓ + Empty p',
          leftOutcome: 'Diamagnetic · Stereospecific concerted syn-addition',
          leftTone: 'horizon',
          rightTitle: 'Triplet Carbene (:CH₂ ground)',
          rightFormula: 'sp / sp² · Nearly linear · ↑ , ↑',
          rightOutcome: 'Paramagnetic diradical · Stepwise non-stereospecific',
          rightTone: 'sunset',
        },
        keyPoint:
          'Because singlet carbenes have a vacant p orbital AND a filled sp² lone pair, they behave primarily as strong neutral electrophiles.',
      },
      {
        id: 't61-b2',
        kicker: 'Idea 2 · Why :CF₂ Beats :CCl₂ > :CBr₂ > :CI₂',
        heading: '2pπ–2pπ halogen back-bonding fills the empty carbon p orbital',
        body: 'Even though fluorine is the most electronegative halogen (−I), its compact 2p lone pairs overlap almost perfectly with carbon’s vacant 2p orbital (2pπ–2pπ back-bonding). As halogen size grows (2p → 3p → 4p → 5p), π-overlap weakens dramatically, making :CF₂ the most stable dihalocarbene.',
        visual: {
          kind: 'ladder',
          caption: 'Dihalocarbene Stability Order (pπ–pπ Back-Bonding Dominance)',
          rungs: [
            {
              label: ':CF₂  (2p–2p overlap — strongest back-donation)',
              detail: 'Most stable singlet dihalocarbene',
              highlight: true,
            },
            {
              label: ':CCl₂  (3p–2p overlap — good back-donation)',
              detail: 'Workhorse carbene from CHCl₃ + KOH',
            },
            {
              label: ':CBr₂  (4p–2p overlap — weaker)',
              detail: 'Generated cleanly from CHBr₃ + base',
            },
            {
              label: ':CI₂  (5p–2p overlap — poorest)',
              detail: 'Least stable of the four dihalocarbenes',
            },
          ],
        },
        keyPoint:
          'Stability order is :CF₂ > :CCl₂ > :CBr₂ > :CI₂ — controlled by 2pπ–npπ lone-pair overlap, NOT inductive pull.',
      },
      {
        id: 't61-b3',
        kicker: 'Idea 3 · Generating :CCl₂ by Base-Induced α-Elimination',
        heading: 'KOH strips H⁺ first, then the BEST leaving halide departs from the same carbon',
        body: 'When CHCl₃ meets aqueous/alcoholic KOH, OH⁻ reversibly removes the acidic proton to form the trichloromethyl carbanion (:CCl₃⁻). Slow rate-determining loss of Cl⁻ from that SAME carbon (α-elimination) yields neutral singlet :CCl₂. In a mixed haloform like CHFClBr, the weakest C—X bond breaks first (Br⁻ leaves before Cl⁻ before F⁻), leaving :CFCl!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Mixed Haloform',
          leftFormula: 'H—C(F)(Cl)(Br)',
          leftSub: 'OH⁻ removes H⁺ → ⁻CFClBr',
          arrowTop: 'KOH (α-elimination)',
          arrowBottom: '−Br⁻ (best leaving group!)',
          rightLabel: 'Major Carbene',
          rightFormula: ':C(F)(Cl)  +  KBr + H₂O',
          rightSub: 'Leaving order: I⁻ > Br⁻ > Cl⁻ >> F⁻',
          accentTone: 'sage',
        },
        keyPoint:
          'In α-elimination of mixed haloforms, the strongest leaving group (weakest C—X bond) exits first — leaving the remaining two halogens attached to the carbene carbon.',
      },
    ],
    ruleSummary:
      'Singlet carbenes are sp² bent electrophiles; back-bonding sets stability as :CF₂ > :CCl₂ > :CBr₂ > :CI₂; haloform + KOH forms :CX₂ by α-elimination losing the best leaving halide first.',
  },

  'teach-6-2': {
    id: 'teach-6-2',
    eyebrow: 'Concept · Lesson 6.2',
    title: 'Carbylamine Test: Selective Screening of 1° Amines',
    lead: 'Warming a primary amine with chloroform and alcoholic KOH creates a sharp, unmistakable foul odor of an isocyanide (R—N≡C) — and only 1° amines carry enough N—H bonds to complete the elimination.',
    beats: [
      {
        id: 't62-b1',
        kicker: 'Idea 1 · Why ONLY 1° Amines Give Isocyanides',
        heading: 'Two N—H protons must be stripped after nitrogen attacks :CCl₂',
        body: 'First, CHCl₃ + KOH generates electrophilic :CCl₂. The lone pair of an amine attacks :CCl₂, and subsequent base-promoted eliminations remove TWO HCl equivalents using BOTH N—H hydrogens to forge the triple-bonded isocyanide (R—N⁺≡C⁻). Both 1° aliphatic (R—NH₂) and 1° aromatic (Ar—NH₂, aniline) amines pass.',
        visual: {
          kind: 'reaction',
          leftLabel: '1° Aliphatic or Aromatic Amine',
          leftFormula: 'R—NH₂  or  Ph—NH₂',
          leftSub: 'Two N—H bonds available',
          arrowTop: 'CHCl₃ + 3 KOH (alc.), Δ',
          arrowBottom: 'via :CCl₂ intermediate',
          rightLabel: 'Foul-Smelling Isocyanide',
          rightFormula: 'R—N⁺≡C⁻  +  3 KCl + 3 H₂O',
          rightSub: 'Positive carbylamine test!',
          accentTone: 'sage',
        },
        keyPoint:
          'Stoichiometry check: 1 mol R—NH₂ + 1 mol CHCl₃ + 3 mol KOH → 1 mol R—NC + 3 KCl + 3 H₂O.',
      },
      {
        id: 't62-b2',
        kicker: 'Idea 2 · Who Fails the Carbylamine Screen?',
        heading: '2° amines, 3° amines, amides & nitro compounds do NOT give isocyanides',
        body: 'Secondary amines (R₂NH, N-methylaniline, piperidine) have only one N—H proton and cannot complete the second elimination to R—NC. Tertiary amines (R₃N, N,N-dimethylaniline, pyridine) have zero N—H protons. Amides (R—CONH₂) have their nitrogen lone pair delocalized into C=O and do not give the carbylamine test either.',
        visual: {
          kind: 'compare',
          leftTitle: 'PASSES Carbylamine Test',
          leftFormula: 'CH₃NH₂ · t-BuNH₂ · Ph—NH₂ · PhCH₂NH₂',
          leftOutcome: 'Any free —NH₂ attached to C (aliphatic or aryl)',
          leftTone: 'sage',
          rightTitle: 'FAILS Carbylamine Test',
          rightFormula: 'R₂NH · R₃N · PhNHMe · R—CONH₂ · Pyrrole',
          rightOutcome: 'Missing 2 N—H bonds or lone pair tied up in amide/ring',
          rightTone: 'crimson',
        },
        keyPoint:
          'Watch out for tert-butylamine ((CH₃)₃C—NH₂): the carbon is 3°, but the AMINE is 1° (—NH₂), so it gives a POSITIVE carbylamine test!',
      },
      {
        id: 't62-b3',
        kicker: 'Idea 3 · Multi-Step Chains Into & Out of Isocyanides',
        heading: 'Spot hidden 1° amines produced by reduction, then trace R—NC reduction',
        body: 'Exam problems love chaining steps: nitrobenzene (Ph—NO₂) reduced with Sn/HCl or Fe/HCl becomes aniline (Ph—NH₂, positive!), and a nitrile (R—C≡N) reduced with LiAlH₄ becomes R—CH₂NH₂ (positive!). Once formed, reducing an isocyanide (R—N≡C) with LiAlH₄ or H₂/Ni yields an N-methyl secondary amine (R—NH—CH₃), while acidic hydrolysis regenerates R—NH₂ + HCOOH.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Isocyanide Product',
          leftFormula: 'Ph—N⁺≡C⁻',
          leftSub: 'From Ph—NH₂ + CHCl₃ / KOH',
          arrowTop: 'LiAlH₄  or  H₂ / Ni',
          arrowBottom: '(H₃O⁺ gives PhNH₂ + HCOOH)',
          rightLabel: 'N-Methyl 2° Amine',
          rightFormula: 'Ph—NH—CH₃',
          rightSub: 'Carbene carbon becomes —CH₃ on nitrogen',
          accentTone: 'horizon',
        },
        keyPoint:
          'Nitrile reduction (R—C≡N → R—CH₂NH₂) gives a 1° amine, whereas isocyanide reduction (R—N≡C → R—NH—CH₃) always gives an N-methyl 2° amine.',
      },
    ],
    ruleSummary:
      'CHCl₃ + alc. KOH (Δ) detects ONLY 1° aliphatic and 1° aromatic amines (including t-BuNH₂) by forming foul-smelling R—NC; 2°/3° amines and amides fail.',
  },

  'teach-6-3': {
    id: 'teach-6-3',
    eyebrow: 'Concept · Lesson 6.3',
    title: 'Stereospecific Syn-Cyclopropanation of Alkenes',
    lead: 'When singlet dichlorocarbene (:CCl₂) meets an alkene π-bond, both new C—C bonds form simultaneously on the same face — locking cis/trans alkene geometry straight into a cyclopropane ring.',
    beats: [
      {
        id: 't63-b1',
        kicker: 'Idea 1 · Concerted 1-Step Syn-Addition Locks Stereochemistry',
        heading: 'Cis alkene → cis cyclopropane (meso); trans alkene → trans cyclopropane (± pair)',
        body: 'Because singlet :CCl₂ adds in a single concerted step with zero open carbocation or radical intermediate, the alkene substituents never get a chance to rotate. cis-2-Butene yields exclusively cis-1,1-dichloro-2,3-dimethylcyclopropane (a single optically inactive meso compound with an internal plane of symmetry), while trans-2-butene yields exclusively the chiral trans racemic (±) enantiomeric pair.',
        visual: {
          kind: 'compare',
          leftTitle: 'cis-2-Butene + :CCl₂',
          leftFormula: 'cis-1,1-Dichloro-2,3-dimethylcyclopropane',
          leftOutcome: '1 product (MESO — plane of symmetry, optically inactive)',
          leftTone: 'horizon',
          rightTitle: 'trans-2-Butene + :CCl₂',
          rightFormula: '(±)-trans-1,1-Dichloro-2,3-dimethylcyclopropane',
          rightOutcome: '2 products (Chiral d/l enantiomeric pair — racemic mix)',
          rightTone: 'sage',
        },
        keyPoint:
          'Remember Skell’s rule: singlet carbenes (:CCl₂ from CHCl₃/KOH or :CH₂ from Simmons–Smith CH₂I₂/Zn–Cu) add with 100% stereospecific syn retention.',
      },
      {
        id: 't63-b2',
        kicker: 'Idea 2 · Regioselectivity on Polyenes (Electrophilic Carbene!)',
        heading: ':CCl₂ selectively attacks the MORE substituted, electron-rich C=C bond',
        body: 'Because :CCl₂ has an empty p orbital (sextet carbon), it is strongly electrophilic. Given a diene with one monosubstituted alkene and one trisubstituted alkene, 1 equivalent of :CCl₂ adds selectively to the more alkyl-substituted (more electron-rich via +I / hyperconjugation) double bond!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Unsymmetrical Diene',
          leftFormula: 'CH₂=CH—CH₂—CH=C(CH₃)₂',
          leftSub: 'Right C=C is trisubstituted (+I rich)',
          arrowTop: '1 eq CHCl₃ / KOH',
          arrowBottom: 'electrophilic :CCl₂',
          rightLabel: 'Selective Cyclopropane',
          rightFormula: 'CH₂=CH—CH₂—[CCl₂-ring](CH₃)₂',
          rightSub: 'Terminal C=C remains untouched!',
          accentTone: 'horizon',
        },
        keyPoint:
          'More alkyl groups on C=C = higher π-electron density = faster attack by electrophilic :CCl₂.',
      },
      {
        id: 't63-b3',
        kicker: 'Idea 3 · Bicyclic [4.1.0] Ring Formation on Cycloalkenes',
        heading: 'Cyclohexene + CHCl₃/KOH builds a cis-fused 7,7-dichlorobicyclo[4.1.0]heptane',
        body: 'Adding :CCl₂ to cyclohexene stitches a 3-membered dichlorocyclopropane bridge cis across the double bond. Because both new bonds attach on the same face of the symmetric ring, the bicyclic product has a mirror plane bisecting the CCl₂ bridge — making it a single achiral meso structure.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cyclohexene',
          leftFormula: 'C₆H₁₀ (cyclic alkene)',
          leftSub: 'Syn attack on one ring face',
          arrowTop: 'CHCl₃ / KOH',
          arrowBottom: ':CCl₂ syn-addition',
          rightLabel: 'Bicyclo[4.1.0]heptane',
          rightFormula: '7,7-Dichlorobicyclo[4.1.0]heptane',
          rightSub: 'Cis ring junction · Plane of symmetry (achiral)',
          accentTone: 'sage',
        },
        keyPoint:
          'For cyclic alkenes, always fuse the new cyclopropane ring cis (both bridgehead H atoms on the same wedge/dash face).',
      },
    ],
    ruleSummary:
      'Singlet :CCl₂ adds stereospecifically syn (cis → cis meso; trans → trans ± enantiomers) and regioselectively to the most substituted, electron-rich C=C bond.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 7 · PHENOLIC NAMED REACTIONS: REIMER–TIEMANN & KOLBE
  // ═══════════════════════════════════════════════════════════════════════════
  'teach-7-1': {
    id: 'teach-7-1',
    eyebrow: 'Concept · Lesson 7.1',
    title: 'Reimer–Tiemann Formylation, CCl₄ Carboxylation & Blocked Dienones',
    lead: 'Phenoxide is so electron-rich that even neutral singlet dichlorocarbene (:CCl₂) attacks its ortho position — and swapping CHCl₃ for CCl₄ switches the product from salicylaldehyde straight to salicylic acid.',
    beats: [
      {
        id: 't71-b1',
        kicker: 'Idea 1 · Phenoxide + :CCl₂ Gives Ortho-Salicylaldehyde Major',
        heading: 'Why ortho beats para in Reimer–Tiemann formylation',
        body: 'Aqueous NaOH performs two simultaneous jobs: it converts phenol into strongly nucleophilic phenoxide (PhO⁻) AND converts CHCl₃ into neutral electrophilic :CCl₂. Phenoxide attacks :CCl₂ preferentially at the ortho carbon (stabilized by Na⁺ ion-pair chelation and intramolecular O—H···O=C hydrogen bonding in the product), followed by hydrolysis of —CHCl₂ to —CHO and acidification to salicylaldehyde.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Phenol',
          leftFormula: 'Ph—OH',
          leftSub: 'Deprotonated to Ph—O⁻Na⁺',
          arrowTop: '(1) CHCl₃ / aq. NaOH, 340 K',
          arrowBottom: '(2) H₃O⁺ workup (via :CCl₂)',
          rightLabel: 'Salicylaldehyde (Major)',
          rightFormula: 'o-HO—C₆H₄—CHO',
          rightSub: 'Intramolecular H-bond · minor p-isomer',
          accentTone: 'horizon',
        },
        keyPoint:
          'The true electrophile in Reimer–Tiemann formylation is neutral singlet :CCl₂ (6 valence electrons), attacking the phenoxide ion.',
      },
      {
        id: 't71-b2',
        kicker: 'Idea 2 · Reimer–Tiemann Carboxylation with CCl₄ / NaOH',
        heading: 'One extra chlorine turns the —CHCl₂ intermediate into —CCl₃ → —COOH',
        body: 'Replacing chloroform (CHCl₃) with carbon tetrachloride (CCl₄) in hot aqueous NaOH installs a —CCl₃ group at the ortho position instead of —CHCl₂. Hydrolysis of three chlorines produces a triol that dehydrates immediately to carboxylate (—COO⁻), yielding salicylic acid after acidification.',
        visual: {
          kind: 'compare',
          leftTitle: 'With CHCl₃ / NaOH → H₃O⁺',
          leftFormula: 'Phenol  →  Salicylaldehyde (—CHO)',
          leftOutcome: '—CHCl₂ hydrolyzes to aldehyde (o-HO—C₆H₄—CHO)',
          leftTone: 'horizon',
          rightTitle: 'With CCl₄ / NaOH → H₃O⁺',
          rightFormula: 'Phenol  →  Salicylic Acid (—COOH)',
          rightOutcome: '—CCl₃ hydrolyzes to carboxylic acid (o-HO—C₆H₄—COOH)',
          rightTone: 'sage',
        },
        keyPoint:
          'Count the C—Cl bonds installed on the ring: —CHCl₂ (2 Cl) → —CHO, whereas —CCl₃ (3 Cl) → —COOH.',
      },
      {
        id: 't71-b3',
        kicker: 'Idea 3 · Blocked-Phenol Dienones & β-Naphthol Selectivity',
        heading: 'If :CCl₂ attacks a methyl-blocked carbon, the ring CANNOT re-aromatize',
        body: 'When p-cresol (4-methylphenol) reacts with CHCl₃/NaOH, ortho attack gives the normal aldehyde, while para attack at C4 creates a quaternary carbon bearing both —CH₃ and —CHCl₂. With NO hydrogen at C4 to eliminate, rearomatization is impossible — trapping a stable cross-conjugated cyclohexadienone! On β-naphthol, :CCl₂ attacks exclusively at C1 (not C3) so the second benzene ring keeps its full aromatic sextet.',
        visual: {
          kind: 'compare',
          leftTitle: 'p-Cresol + CHCl₃ / NaOH',
          leftFormula: 'Ortho —CHO  +  C4—CHCl₂ Dienone',
          leftOutcome: 'Quaternary C4 has no H → cannot rearomatize!',
          leftTone: 'sunset',
          rightTitle: 'β-Naphthol + CHCl₃ / NaOH',
          rightFormula: '2-Hydroxy-1-naphthaldehyde ONLY',
          rightOutcome: 'C1 attack keeps the fused benzene ring aromatic',
          rightTone: 'sage',
        },
        keyPoint:
          'Never hydrolyze the —CHCl₂ group on a cyclohexadienone trap: without an adjacent phenoxide lone pair pushing Cl⁻ out, —CHCl₂ stays intact!',
      },
    ],
    ruleSummary:
      'Phenol + CHCl₃/NaOH gives o-salicylaldehyde via :CCl₂; CCl₄/NaOH gives salicylic acid; alkyl-blocked positions trap unhydrolyzed —CHCl₂ cyclohexadienones.',
  },

  'teach-7-2': {
    id: 'teach-7-2',
    eyebrow: 'Concept · Lesson 7.2',
    title: 'Abnormal Reimer–Tiemann Ring Expansion of 5-Membered Rings',
    lead: 'When singlet :CCl₂ adds across a double bond of pyrrole, indole, or cyclopentadiene, the strained bicyclic cyclopropane unzips with loss of HCl — expanding the 5-membered ring into a 6-membered aromatic ring!',
    beats: [
      {
        id: 't72-b1',
        kicker: 'Idea 1 · Pyrrole → 3-Chloropyridine (Abnormal Expansion)',
        heading: 'Carbene insertion between C2 and C3 places chlorine strictly at C3',
        body: 'Treating pyrrole with CHCl₃ and strong base (NaOH or KOtBu) gives TWO competing outcomes: normal Reimer–Tiemann formylation at C2 (pyrrole-2-carbaldehyde) AND abnormal ring expansion! In the abnormal path, :CCl₂ cyclopropanates the C2=C3 double bond; the N lone pair (or pyrrolide anion) then pushes open the internal C2—C3 bond while expelling Cl⁻, locking the remaining Cl atom at position 3 to give 3-chloropyridine.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Pyrrole (5-ring)',
          leftFormula: 'C₄H₄NH',
          leftSub: 'C2=C3 adds singlet :CCl₂',
          arrowTop: 'CHCl₃ / NaOH (or KOtBu)',
          arrowBottom: 'bicyclic unzip (−HCl)',
          rightLabel: '3-Chloropyridine (6-ring)',
          rightFormula: '3-Cl—C₅H₄N',
          rightSub: 'Always 3-chloro (meta to N) + pyrrole-2-CHO',
          accentTone: 'horizon',
        },
        keyPoint:
          'Trace the atom map carefully: the carbene carbon inserts BETWEEN C2 and C3 of pyrrole, so the surviving chlorine ALWAYS ends up at C3 (meta to nitrogen).',
      },
      {
        id: 't72-b2',
        kicker: 'Idea 2 · Indole → 3-Chloroquinoline',
        heading: 'The exact same C2=C3 expansion turns the fused pyrrole ring into a quinoline',
        body: 'Indole consists of a benzene ring fused to pyrrole. Singlet :CCl₂ selectively cyclopropanates the non-aromatic C2=C3 π-bond of the pyrrole half (never breaking benzene’s sextet). Ring expansion with HCl loss converts indole cleanly into 3-chloroquinoline alongside minor indole-3-carbaldehyde.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Indole (6,5-fused)',
          leftFormula: 'C₈H₇N',
          leftSub: 'Attack hits pyrrole C2=C3',
          arrowTop: 'CHCl₃ / aq. NaOH, Δ',
          arrowBottom: 'abnormal RT expansion',
          rightLabel: '3-Chloroquinoline (6,6-fused)',
          rightFormula: '3-Cl—C₉H₆N',
          rightSub: 'Benzene ring stays aromatic throughout',
          accentTone: 'sage',
        },
        keyPoint:
          'Memorize the exact pair: Pyrrole → 3-chloropyridine, and Indole → 3-chloroquinoline (both carry Cl strictly at C3!).',
      },
      {
        id: 't72-b3',
        kicker: 'Idea 3 · Cyclopentadiene → Chlorobenzene',
        heading: 'Aromaticity drives all-carbon 5-to-6 ring expansion too',
        body: 'Cyclopentadiene has an unusually acidic CH₂ (pKₐ ≈ 16) that base deprotonates to the aromatic cyclopentadienyl anion (6 π e⁻). Addition of :CCl₂ across a C=C bond forms a bicyclo[3.1.0] intermediate that immediately unzips with loss of Cl⁻ to form neutral, ultra-stable chlorobenzene!',
        visual: {
          kind: 'ladder',
          caption: 'All Three Classic Abnormal Reimer–Tiemann Ring Expansions (5 → 6)',
          rungs: [
            {
              label: 'Pyrrole  +  CHCl₃ / base',
              detail: '→  3-Chloropyridine  (plus normal pyrrole-2-carbaldehyde)',
              highlight: true,
            },
            {
              label: 'Indole  +  CHCl₃ / base',
              detail: '→  3-Chloroquinoline  (plus normal indole-3-carbaldehyde)',
            },
            {
              label: 'Cyclopentadiene  +  CHCl₃ / base',
              detail: '→  Chlorobenzene  (all-carbon aromatic ring expansion)',
              highlight: true,
            },
          ],
        },
        keyPoint:
          'Every abnormal Reimer–Tiemann expansion trades one strained bicyclic dichlorocyclopropane for a 6-membered aromatic ring by losing HCl.',
      },
    ],
    ruleSummary:
      'With CHCl₃/base, :CCl₂ cyclopropanates and expands 5-membered rings into 6-membered aromatics: pyrrole → 3-chloropyridine, indole → 3-chloroquinoline, cyclopentadiene → chlorobenzene.',
  },

  'teach-7-3': {
    id: 'teach-7-3',
    eyebrow: 'Concept · Lesson 7.3',
    title: 'Kolbe–Schmitt Carboxylation, Counterion Switch & Aspirin Synthesis',
    lead: 'Even weak electrophile CO₂ carboxylates phenoxide under heat and pressure — and salicylic acid’s dual —OH and —COOH handles unlock Aspirin, Oil of Wintergreen, and Salol.',
    beats: [
      {
        id: 't73-b1',
        kicker: 'Idea 1 · Kolbe–Schmitt Reaction & the Na⁺ vs. K⁺ Switch',
        heading: 'Small Na⁺ chelates CO₂ to ortho; large K⁺ at 200 °C flips to para!',
        body: 'Sodium phenoxide (PhO⁻Na⁺) heated with CO₂ at 125 °C (400 K) and 4–7 atm forms a tight 6-membered Na⁺ chelate that delivers CO₂ directly to the ortho carbon, giving salicylic acid (2-hydroxybenzoic acid) after acidification. Switch to potassium phenoxide (PhO⁻K⁺) at higher temperature (~200 °C): bulky K⁺ cannot chelate ortho tightly, so thermodynamic control yields para-hydroxybenzoic acid!',
        visual: {
          kind: 'compare',
          leftTitle: 'PhO⁻Na⁺ + CO₂ (125 °C, 4–7 atm)',
          leftFormula: 'o-HO—C₆H₄—COOH  (Salicylic Acid)',
          leftOutcome: 'Tight Na⁺ chelation delivers CO₂ to ORTHO',
          leftTone: 'horizon',
          rightTitle: 'PhO⁻K⁺ + CO₂ (~200 °C)',
          rightFormula: 'p-HO—C₆H₄—COOH  (4-Hydroxybenzoic)',
          rightOutcome: 'Larger K⁺ + higher heat favors steric PARA',
          rightTone: 'sunset',
        },
        keyPoint:
          'Electrophile in Kolbe’s reaction is neutral CO₂ (O=C=O), NOT H₂CO₃ — and the phenoxide counterion controls ortho (Na⁺) vs. para (K⁺, Δ)!',
      },
      {
        id: 't73-b2',
        kicker: 'Idea 2 · Turning Salicylic Acid into Aspirin, Wintergreen & Salol',
        heading: 'Watch WHICH functional group reacts: —OH gives Aspirin; —COOH gives esters',
        body: 'Salicylic acid carries both a phenolic —OH and a carboxylic —COOH. Reacting with acetic anhydride (Ac₂O / H⁺ or AcCl) acetylates ONLY the phenolic —OH to produce Aspirin (2-acetoxybenzoic acid). Reacting with CH₃OH / conc. H₂SO₄ esterifies ONLY the —COOH to give Methyl salicylate (Oil of Wintergreen), while PhOH / POCl₃ gives Phenyl salicylate (Salol).',
        visual: {
          kind: 'ladder',
          caption: 'Three Famous Pharmaceutical Esters Built from Salicylic Acid',
          rungs: [
            {
              label: 'Salicylic acid + Ac₂O / H⁺  (hits phenolic —OH)',
              detail: '→  Aspirin (2-acetoxybenzoic acid; —COOH stays free!)',
              highlight: true,
            },
            {
              label: 'Salicylic acid + CH₃OH / conc. H₂SO₄  (hits —COOH)',
              detail: '→  Oil of Wintergreen (methyl salicylate; —OH stays free!)',
            },
            {
              label: 'Salicylic acid + PhOH / POCl₃  (hits —COOH)',
              detail: '→  Salol (phenyl salicylate; intestinal antiseptic)',
            },
          ],
        },
        keyPoint:
          'Aspirin has a FREE —COOH (passes NaHCO₃) but NO free phenolic —OH (fails neutral FeCl₃); Oil of Wintergreen is the exact opposite!',
      },
      {
        id: 't73-b3',
        kicker: 'Idea 3 · Separating Phenol, Salicylic Acid & Aspirin in the Lab',
        heading: 'Two drops — aq. NaHCO₃ and neutral FeCl₃ — identify all three cleanly',
        body: 'Aq. NaHCO₃ evolves CO₂ gas ONLY with carboxylic acids (pKₐ < 6.3): Salicylic acid and Aspirin effervesce, whereas plain phenol (pKₐ ≈ 10) does not. Neutral FeCl₃ forms a violet complex ONLY with a free phenolic —OH: Phenol and Salicylic acid turn violet, whereas pure Aspirin (whose —OH is masked as —OAc) stays yellow!',
        visual: {
          kind: 'compare',
          leftTitle: 'Aq. NaHCO₃ Test (CO₂↑)',
          leftFormula: 'Salicylic Acid (+) · Aspirin (+)',
          leftOutcome: 'Phenol (−) is too weakly acidic to liberate CO₂',
          leftTone: 'sage',
          rightTitle: 'Neutral FeCl₃ Test (Violet)',
          rightFormula: 'Phenol (+) · Salicylic Acid (+)',
          rightOutcome: 'Pure Aspirin (−) has NO free phenolic —OH!',
          rightTone: 'horizon',
        },
        keyPoint:
          'Diagnostic signature (NaHCO₃ / FeCl₃): Phenol (−/+), Salicylic acid (+/+), Pure Aspirin (+/−).',
      },
    ],
    ruleSummary:
      'Kolbe–Schmitt carboxylates PhONa with CO₂ to salicylic acid (PhOK at 200 °C → para); Ac₂O/H⁺ acetylates —OH to Aspirin (+NaHCO₃, −FeCl₃), while MeOH/H⁺ esterifies —COOH to Oil of Wintergreen.',
  },

  /* ═══════════════════════════════════════════════════════════════════════════
     UNIT 8 · PERACID REARRANGEMENTS: CUMENE & BAEYER–VILLIGER
     ═══════════════════════════════════════════════════════════════════════════ */
  'teach-8-1': {
    id: 'teach-8-1',
    eyebrow: 'Concept · Lesson 8.1',
    title: 'Cumene Process: Auto-Oxidation & Concerted 1,2-Phenyl Shift',
    lead: 'Most phenol in the world is manufactured in two steps from cumene (isopropylbenzene) — using air (O₂) and dilute acid to snap a phenyl ring directly onto oxygen while releasing acetone.',
    beats: [
      {
        id: 't81-b1',
        kicker: 'Idea 1 · Isopropyl Alkylation & 3° Benzylic Auto-Oxidation',
        heading: 'Air (O₂) inserts selectively into the weak 3° benzylic C—H bond',
        body: 'First, benzene + propene with H₃PO₄ forms the more stable 2° isopropyl cation, giving cumene (not n-propylbenzene). Heating cumene in air (O₂) triggers radical auto-oxidation exclusively at the tertiary benzylic C—H bond (stabilized by both the benzene ring and two methyl groups) to yield cumene hydroperoxide.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cumene (Isopropylbenzene)',
          leftFormula: 'Ph—CH(CH₃)₂',
          leftSub: 'Weak 3° benzylic C—H bond',
          arrowTop: 'O₂ (air), Δ',
          arrowBottom: 'Radical insertion',
          rightLabel: 'Cumene Hydroperoxide',
          rightFormula: 'Ph—C(CH₃)₂—O—OH',
          rightSub: 'Hock intermediate ready for acid shift',
          accentTone: 'horizon',
        },
        keyPoint:
          'Even at the alkylation step, propene + H⁺ gives the 2° isopropyl cation — so cumene ALWAYS forms instead of n-propylbenzene.',
      },
      {
        id: 't81-b2',
        kicker: 'Idea 2 · Acid-Catalyzed Concerted 1,2-Phenyl Migration',
        heading: 'Protonating the outer —OH pulls the phenyl ring cleanly onto the inner oxygen',
        body: 'In dilute H₂SO₄ / H₃O⁺, the terminal —OH₂⁺ leaves as H₂O while the electron-rich phenyl ring migrates WITH its σ-bond pair onto the inner oxygen (forming a bridged phenonium-like transition state). Methyl never migrates over phenyl here; external H₂O then traps the C(CH₃)₂⁺ cation as a hemiacetal that splits into Phenol + Acetone!',
        visual: {
          kind: 'compare',
          leftTitle: '1,2-Phenyl Shift (100% Observed)',
          leftFormula: 'Ph shifts onto —O⁺  →  Ph—OH + Me₂C=O',
          leftOutcome: 'Bridged phenonium TS stabilizes δ⁺ → Phenol + Acetone',
          leftTone: 'sage',
          rightTitle: '1,2-Methyl Shift (Does Not Happen)',
          rightFormula: 'Me shifts onto —O⁺  →  Ph—CO—Me + MeOH',
          rightOutcome: '1° methyl cannot bridge or delocalize δ⁺ nearly as well as aryl',
          rightTone: 'crimson',
        },
        keyPoint:
          'Because phenyl carries positive charge in the bridged TS, +M donors (p-OCH₃) dramatically accelerate rearrangement while −M groups (p-NO₂) slow it down!',
      },
      {
        id: 't81-b3',
        kicker: 'Idea 3 · Tracking Every ¹⁸O & ¹⁴C Atom Across Phenol + Acetone',
        heading: '¹⁸O₂ labels phenol —¹⁸OH; H₂¹⁸O labels acetone C=¹⁸O',
        body: 'Following individual atoms prevents every labeling trap: (1) BOTH oxygens from air O₂ sit in the —O—OH bridge, the outer one leaves as H₂O, and phenyl shifts onto the INNER one — so ¹⁸O₂ ends up strictly in phenol —¹⁸OH! (2) External hydrolysis water attacks the C(CH₃)₂⁺ center, so H₂¹⁸O ends up strictly in acetone C=¹⁸O! (3) All 6 ring carbons go to phenol, while propene C2 becomes acetone’s C=O carbon.',
        visual: {
          kind: 'ladder',
          caption: 'Atom-by-Atom Fate in the Hock / Cumene Rearrangement',
          rungs: [
            {
              label: 'Labeled Air (¹⁸O₂) + normal H₂¹⁶O',
              detail: 'Ph—¹⁸OH  +  (CH₃)₂C=¹⁶O  (inner peroxy O stays on Ph)',
              highlight: true,
            },
            {
              label: 'Normal Air (¹⁶O₂) + labeled H₂¹⁸O / H⁺',
              detail: 'Ph—¹⁶OH  +  (CH₃)₂C=¹⁸O  (water attacks C⁺Me₂)',
            },
            {
              label: 'Propene ¹⁴C at C2 (CH₃—*CH=CH₂)',
              detail: 'Ends up strictly as the *C=O carbonyl carbon of acetone',
            },
          ],
        },
        keyPoint:
          'One-sentence isotope rule: ¹⁸O₂ → Phenol; H₂¹⁸O → Acetone; Benzylic *C → Acetone C=O.',
      },
    ],
    ruleSummary:
      'Benzene + propene (H₃PO₄) → Cumene → (+O₂) Cumene hydroperoxide → (+H₃O⁺, 1,2-Ph shift) Phenol + Acetone, with ¹⁸O₂ entering phenol —OH and H₂¹⁸O entering acetone C=O.',
  },

  'teach-8-2': {
    id: 'teach-8-2',
    eyebrow: 'Concept · Lesson 8.2',
    title: 'Baeyer–Villiger Oxidation: Criegee Shift & Migratory Aptitude',
    lead: 'Peroxyacids (m-CPBA, CF₃CO₃H) insert a single oxygen atom right next to C=O, converting ketones into esters, cyclic ketones into expanded lactones, and aldehydes into carboxylic acids.',
    beats: [
      {
        id: 't82-b1',
        kicker: 'Idea 1 · Tetrahedral Criegee Intermediate & 100% Retention',
        heading: 'Concerted 1,2-migration moves the faster group with zero stereochemical inversion',
        body: 'The peroxyacid nucleophilic —OOH adds to the carbonyl C=O to form the tetrahedral Criegee intermediate. In a single concerted step, R′COO⁻ departs as a leaving group while the better migrating group (R_mig) slides onto the electrophilic oxygen atom. Because migration happens on the same face, any chiral migrating carbon keeps 100% RETENTION of configuration — and a carbonyl C=¹⁸O stays strictly as the ester C=¹⁸O!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Unsymmetrical Ketone',
          leftFormula: 'R¹—C(=¹⁸O)—R²',
          leftSub: 'R² has higher migratory aptitude',
          arrowTop: 'm-CPBA / CF₃CO₃H',
          arrowBottom: 'Criegee TS (−RCOO⁻)',
          rightLabel: 'Expanded Ester',
          rightFormula: 'R¹—C(=¹⁸O)—O—R²',
          rightSub: '100% retention of R² & C=¹⁸O intact',
          accentTone: 'horizon',
        },
        keyPoint:
          'Peracid reactivity tracks carboxylate leaving-group stability: CF₃CO₃H >> m-CPBA ≈ PhCO₃H > CH₃CO₃H.',
      },
      {
        id: 't82-b2',
        kicker: 'Idea 2 · Exact Migratory Aptitude Order & Classic Aryl/Alkyl Traps',
        heading: 'H > 3° alkyl > 2° alkyl ≈ cyclohexyl > Ph > 1° alkyl > CH₃',
        body: 'The migrating group carries its bonding electrons onto an electron-poor oxygen, so whichever group better stabilizes partial positive charge (δ⁺) in the transition state shifts fastest! Memorize where PHENYL sits (between 2° and 1°): acetophenone (Ph—CO—Me) migrates Ph to give MeCOOPh, whereas tert-butyl phenyl ketone (Ph—CO—tBu) migrates 3° t-Bu to give PhCOOtBu!',
        visual: {
          kind: 'ladder',
          caption: 'Baeyer–Villiger Migratory Aptitude Hierarchy (Highest → Lowest)',
          rungs: [
            {
              label: '1. Hydride (H)  —  Top of the ladder!',
              detail: 'Aldehydes R—CHO → Carboxylic acids R—COOH (NOT formate esters!)',
              highlight: true,
            },
            {
              label: '2. 3° Alkyl (t-Bu)  >  2° Alkyl / Cyclohexyl',
              detail: 'Outranks Phenyl! Ph—CO—tBu → Ph—CO—OtBu (3° beats Ph)',
            },
            {
              label: '3. Phenyl (Ph)  &  Substituted Aryl (+M > −M)',
              detail: 'p-MeO—C₆H₄ > Ph > p-O₂N—C₆H₄; Ph always beats 1° alkyl & Me!',
            },
            {
              label: '4. 1° Alkyl (Et, n-Pr)  >  Methyl (CH₃)',
              detail: 'Slowest migrators; stay bonded to C=O against H, 3°, 2°, or Ph',
            },
          ],
        },
        keyPoint:
          'Always check where Ph sits: 2° > Ph > 1°! And among para-aryl rings, +M donors (p-OMe) migrate faster than −M withdrawers (p-NO₂).',
      },
      {
        id: 't82-b3',
        kicker: 'Idea 3 · Cyclic Ketones → Expanded Lactones & Bridgehead Shifts',
        heading: 'Ring expansion puts oxygen next to the MORE-substituted carbon',
        body: 'Treating cyclic ketones with m-CPBA or CF₃CO₃H inserts an oxygen atom into the ring, expanding a 5-ring to a 6-membered δ-lactone or a 6-ring to a 7-membered ε-lactone. On 2-methylcyclohexanone, oxygen inserts next to C2 (2° —CHMe— > 1° —CH₂—) to give 7-methyloxepan-2-one; even in bicyclic norcamphor, bridgehead C1 shifts cleanly without violating Bredt’s rule!',
        visual: {
          kind: 'compare',
          leftTitle: '2-Methylcyclohexanone + m-CPBA',
          leftFormula: 'O inserts between C=O and —CH(CH₃)—',
          leftOutcome: '7-Methyloxepan-2-one (2° carbon outranks —CH₂—)',
          leftTone: 'sage',
          rightTitle: 'Norcamphor + CF₃CO₃H',
          rightFormula: 'Bridgehead C1 (more substituted) shifts onto O',
          rightOutcome: 'Lactone forms smoothly — no bridgehead C=C, so Bredt’s rule allows it!',
          rightTone: 'sunset',
        },
        keyPoint:
          'Rule for cyclic ketones: count carbons around C=O — oxygen ALWAYS inserts between C=O and the more-substituted carbon.',
      },
    ],
    ruleSummary:
      'Peroxyacids convert ketones → esters/lactones via the Criegee intermediate with 100% retention following H > 3° > 2° > Ph > 1° > Me (and +M aryl > −M aryl; CF₃CO₃H > m-CPBA).',
  },

  /* ═══════════════════════════════════════════════════════════════════════════
     UNIT 9 · CHAPTER SYNTHESIS & CHECKPOINT PREP LESSONS 9.1–9.3
     ═══════════════════════════════════════════════════════════════════════════ */
  'teach-9-1': {
    id: 'teach-9-1',
    eyebrow: 'Prep Lesson · Checkpoint 1',
    title: 'Williamson Ethers, Conc. HI Cleavage & Acid Dehydration',
    lead: 'Master the three ether & dehydration rules that decide almost every ether synthesis and cleavage puzzle: keep Williamson R—X unhindered, spot when conc. HI switches from Sₙ2 to Sₙ1, and separate 413 K ethers from 443 K alkenes.',
    beats: [
      {
        id: 't91-b1',
        kicker: 'Idea 1 · Williamson Ether Synthesis: Sₙ2 Polarity Rule',
        heading: 'Always put the bulky 3° or aryl group on the alkoxide, NEVER on R—X',
        body: 'Williamson ether synthesis is a pure Sₙ2 displacement (R¹—O⁻Na⁺ + R²—X → R¹—O—R²). Whenever R²—X is tertiary (e.g., t-BuBr) or aryl/vinyl (PhBr), Sₙ2 fails completely: 3° halides undergo E2 elimination to alkenes, while aryl halides cannot invert. So to build t-BuOEt or PhOMe, pair t-BuO⁻ + EtBr or PhO⁻ + MeI!',
        visual: {
          kind: 'compare',
          leftTitle: 't-BuO⁻Na⁺ + CH₃CH₂—Br (Works!)',
          leftFormula: '(CH₃)₃C—O—CH₂CH₃  (high Sₙ2 yield)',
          leftOutcome: 'Unhindered 1° bromide undergoes clean backside attack',
          leftTone: 'sage',
          rightTitle: 'CH₃CH₂O⁻Na⁺ + (CH₃)₃C—Br (Fails!)',
          rightFormula: 'CH₂=C(CH₃)₂ + CH₃CH₂OH  (E2 alkene!)',
          rightOutcome: 'Strong ethoxide acts as base on 3° bromide → isobutene',
          rightTone: 'crimson',
        },
        keyPoint:
          'Never use a 3° alkyl halide, aryl halide, or vinyl halide in Williamson Sₙ2 — place the hindered or sp² partner on the O⁻ nucleophile instead.',
      },
      {
        id: 't91-b2',
        kicker: 'Idea 2 · Anhydrous HI Ether Cleavage: Sₙ2 vs. Sₙ1 Switch',
        heading: 'Primary alkyls cleave by Sₙ2 (I⁻ hits the smaller carbon); 3° & benzylic flip to Sₙ1!',
        body: 'Acidic HI protonates ether oxygen first (R¹—OH⁺—R²). Watch two unbreakable rules: (1) Aryl sp² C—O NEVER breaks — anisole & phenetole ALWAYS yield phenol + R—I. (2) If one partner forms a 3°, benzylic, or allylic cation (e.g., t-Bu or PhCH₂), cleavage switches to Sₙ1 so I⁻ lands on that stabilized carbon!',
        visual: {
          kind: 'ladder',
          caption: 'Quick Decision Tree for R¹—O—R² + 1 eq Anhydrous HI',
          rungs: [
            {
              label: '1. Any 3°, Benzylic, or Allylic group present?',
              detail: 'Sₙ1 wins → I⁻ bonds to the 3° / benzylic / allylic carbon (Ph—O—tBu → PhOH + t-BuI)',
              highlight: true,
            },
            {
              label: '2. Only 1° or 2° alkyls (or Aryl—O—1°)?',
              detail: 'Sₙ2 wins → I⁻ attacks the LESS hindered sp³ carbon (Ph—O—Me → PhOH + MeI)',
            },
            {
              label: '3. Excess Hot HI?',
              detail: 'Converts released aliphatic R—OH → R—I too (phenol PhOH still refuses to become PhI!)',
            },
          ],
        },
        keyPoint:
          'Contrast Ph—O—CH₃ (Sₙ2 → PhOH + CH₃I) against Ph—CH₂—O—CH₃ (benzylic Sₙ1 → PhCH₂I + CH₃OH)!',
      },
      {
        id: 't91-b3',
        kicker: 'Idea 3 · Conc. H₂SO₄ at 413 K vs. 443 K & Dihydric Phenols',
        heading: '413 K couples two ethanols into ether; 443 K eliminates to alkene (and shifts neopentyl)',
        body: 'Ethanol + conc. H₂SO₄ at 413 K (140 °C) yields diethyl ether via Sₙ2, whereas heating to 443 K (170 °C) drives intramolecular dehydration to ethene (with carbocation shifts like neopentyl alcohol → 2-methylbut-2-ene). Also keep the three benzene-diols sharp: 1,2 = Catechol (intramolecular H-bond, steam-volatile), 1,3 = Resorcinol, 1,4 = Quinol.',
        visual: {
          kind: 'compare',
          leftTitle: 'EtOH + Conc. H₂SO₄ at 413 K',
          leftFormula: 'CH₃CH₂—O—CH₂CH₃  (Sₙ2 coupling)',
          leftOutcome: 'Moderate heat keeps bimolecular ether formation ahead',
          leftTone: 'horizon',
          rightTitle: 'EtOH / Neopentyl ROH at 443 K',
          rightFormula: 'Ethene  /  2-Methylbut-2-ene (E1 shift!)',
          rightOutcome: 'High heat favors positive ΔS elimination + 1,2-Me shift',
          rightTone: 'sunset',
        },
        keyPoint:
          '1,2-Benzenediol = Catechol; 1,3 = Resorcinol; 1,4 = Quinol. Ortho phenolic —OH/—NO₂/—CHO chelate internally for high steam volatility.',
      },
    ],
    ruleSummary:
      'Keep Williamson R—X 1°, use Sₙ1 for 3°/benzylic HI ether cleavage (aryl C—O never breaks), and separate 413 K Sₙ2 ethers from 443 K Zaitsev/rearranged alkenes.',
  },

  'teach-9-2': {
    id: 'teach-9-2',
    eyebrow: 'Prep Lesson · Checkpoint 2',
    title: 'Alkene Hydration Triad, MnO₂ & Hot Cu 573 K Selectivity',
    lead: 'Comparing H₃O⁺, OMDM, and HBO side-by-side solves alkene-to-alcohol synthesis in seconds — while activated MnO₂ and hot copper (573 K) give pinpoint oxidation control.',
    beats: [
      {
        id: 't92-b1',
        kicker: 'Idea 1 · The Three Alkene Hydration Routes Compared',
        heading: 'Free cation (rearranges) vs. Mercurinium (Markovnikov, zero shift) vs. Borane (anti-Markovnikov syn)',
        body: 'Given an unsymmetrical alkene like 3-methylbut-1-ene, your reagent determines both regioselectivity and skeleton preservation: (1) dil. H₂SO₄ forms a free 2° carbocation that shifts H⁻ to give the 3° alcohol; (2) OMDM (Hg(OAc)₂/THF–H₂O, then NaBH₄) locks a bridged mercurinium ring — zero rearrangement, Markovnikov alcohol; (3) HBO (B₂H₆/THF, then H₂O₂/OH⁻) delivers anti-Markovnikov syn hydration!',
        visual: {
          kind: 'ladder',
          caption: 'Alkene Hydration Matrix: Regioselectivity, Shifts & Stereochemistry',
          rungs: [
            {
              label: '1. Dil. H₂SO₄ (H₃O⁺)',
              detail: 'Markovnikov + carbocation rearrangement + racemic syn/anti',
            },
            {
              label: '2. OMDM: Hg(OAc)₂ / H₂O, then NaBH₄',
              detail: 'Markovnikov + NO rearrangement (bridged mercurinium)',
              highlight: true,
            },
            {
              label: '3. HBO: B₂H₆ / THF, then H₂O₂ / OH⁻',
              detail: 'Anti-Markovnikov + NO rearrangement + strict SYN addition',
              highlight: true,
            },
          ],
        },
        keyPoint:
          'In HBO on cyclic alkenes (e.g., 1-methylcyclohexene + BD₃, H₂O₂/OH⁻), —H/—D and —OH add on the SAME face (cis to each other, trans to —CH₃).',
      },
      {
        id: 't92-b2',
        kicker: 'Idea 2 · Activated MnO₂ & Vapors Over Cu at 573 K (300 °C)',
        heading: 'MnO₂ targets π-activated alcohols; Cu / 573 K dehydrogenates 1°/2° but dehydrates 3°!',
        body: 'Mild activated MnO₂ oxidizes ONLY allylic, benzylic, and propargylic alcohols to aldehydes/ketones, leaving saturated —CH₂OH untouched. Over heated copper at 573 K, 1° and 2° alcohols lose H₂ (−H₂) to give aldehydes and ketones, whereas 3° alcohols (having zero α-H) dehydrate (−H₂O) to alkenes!',
        visual: {
          kind: 'compare',
          leftTitle: 'Activated MnO₂ (25 °C)',
          leftFormula: 'Allylic / Benzylic —OH  →  C=O',
          leftOutcome: 'Saturated —CH₂CH₂OH stays completely untouched',
          leftTone: 'sage',
          rightTitle: 'Heated Cu at 573 K (300 °C)',
          rightFormula: '1° → Aldehyde · 2° → Ketone · 3° → Alkene!',
          rightOutcome: '3° has no α-H, so Cu dehydrates (−H₂O) instead of −H₂',
          rightTone: 'sunset',
        },
        keyPoint:
          'Do not confuse aqueous Cr(VI) (where 3° alcohols give zero reaction) with Hot Cu / 573 K (where 3° alcohols cleanly dehydrate to alkenes)!',
      },
      {
        id: 't92-b3',
        kicker: 'Idea 3 · Phenetole Cleavage & Chiral Epoxide Grignard Inversion',
        heading: 'Planar carbonyls racemize, while attacking C3 of a chiral epoxide preserves C2 optical activity',
        body: 'Two classic Checkpoint traps tie everything together: (1) Phenetole (PhOEt) + conc. HI ALWAYS yields PhOH + EtI (making phenol ready for Kolbe/Reimer–Tiemann); (2) Adding RMgX to planar PhCHO creates an equal 50:50 racemate, whereas RMgX opening (R)-2-methyloxirane attacks ONLY the achiral CH₂ carbon (C3) — leaving the stereocenter C2 untouched and optically active!',
        visual: {
          kind: 'reaction',
          leftLabel: '(R)-2-Methyloxirane',
          leftFormula: 'Chiral C2 + unhindered CH₂ (C3)',
          leftSub: 'C2—O bond stays unbroken',
          arrowTop: '(1) EtMgBr / CuI',
          arrowBottom: '(2) H₃O⁺ (Sₙ2 at C3)',
          rightLabel: 'Single Active Enantiomer',
          rightFormula: '(R)-Pentan-2-ol',
          rightSub: 'Optically active (vs. racemic ± from PhCHO)',
          accentTone: 'horizon',
        },
        keyPoint:
          'Check whether the reagent actually makes or breaks a bond directly at the chiral carbon before calling a product racemic!',
      },
    ],
    ruleSummary:
      'OMDM avoids carbocation shifts, HBO adds H and OH syn at the less substituted carbon, MnO₂ hits only allylic/benzylic alcohols, and Hot Cu dehydrates 3° alcohols to alkenes.',
  },

  'teach-9-3': {
    id: 'teach-9-3',
    eyebrow: 'Prep Lesson · Checkpoint 3',
    title: 'Epoxide Regioselectivity, Pinacol Shifts, Lucas & Bredt’s Rule',
    lead: 'Trace how acid flips epoxide ring-opening regioselectivity, why carbocation stability outranks migratory aptitude in unsymmetrical pinacols, and how Lucas kinetics & Bredt’s rule catch classic structural traps.',
    beats: [
      {
        id: 't93-b1',
        kicker: 'Idea 1 · Base vs. Acid Epoxide Opening (Always Anti / Inversion)',
        heading: 'Base hits the LESS hindered carbon (Sₙ2); Acid hits the MORE substituted δ⁺ carbon!',
        body: 'In an unsymmetrical epoxide like ¹⁴C-labeled 2,2-dimethyloxirane, both pathways open the ring with 100% backside inversion (anti). Yet regioselectivity flips completely: strong base (MeO⁻/MeOH, RMgX) attacks the sterically exposed CH₂ carbon, whereas acid (H⁺/MeOH) protonates oxygen first — placing a big δ⁺ on the 3° carbon so weak MeOH attacks *C(Me)₂!',
        visual: {
          kind: 'compare',
          leftTitle: 'Basic Sₙ2 (NaOMe / MeOH)',
          leftFormula: '—OMe bonds to less hindered —CH₂',
          leftOutcome: 'Product: (CH₃)₂*C(OH)—CH₂OCH₃',
          leftTone: 'sage',
          rightTitle: 'Acidic Sₙ1-like (H₂SO₄ / MeOH)',
          rightFormula: '—OMe bonds to more substituted *C(Me)₂',
          rightOutcome: 'Product: (CH₃)₂*C(OCH₃)—CH₂OH (greater δ⁺ wins)',
          rightTone: 'horizon',
        },
        keyPoint:
          'Every epoxide ring opening in acid or base gives anti stereochemistry at the attacked carbon — acid flips WHICH carbon gets hit when one side is 3°, allylic, or benzylic.',
      },
      {
        id: 't93-b2',
        kicker: 'Idea 2 · Pinacol–Pinacolone & Spiro-Ring Expansions',
        heading: 'Form the MORE stable carbocation FIRST, then migrate from the adjacent —C(OH) carbon',
        body: 'In Ph₂C(OH)—C(OH)Me₂ + H⁺, do NOT jump straight to "Ph > Me"! Step 1 always removes whichever —OH produces the more stable carbocation: doubly benzylic Ph₂C⁺ >> Me₂C⁺. Step 2 forces the adjacent carbon —C(OH)Me₂ (which only holds methyls) to migrate —CH₃ onto Ph₂C⁺! On cyclic pinacols (like 1,1′-bicyclopentyl-1,1′-diol), ring C—C migration expands a 5-ring into a spiro[4.5]decan-6-one!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Unsymmetrical Pinacol',
          leftFormula: 'Ph₂C(OH)—C(OH)Me₂',
          leftSub: 'Ph₂C⁺ is far more stable than Me₂C⁺',
          arrowTop: 'dil. H₂SO₄, Δ',
          arrowBottom: '−H₂O at Ph₂C(OH) first!',
          rightLabel: 'Pinacolone Ketone',
          rightFormula: 'Ph₂(Me)C—C(=O)Me',
          rightSub: 'Methyl shifts onto Ph₂C⁺ (not Ph onto Me₂C⁺!)',
          accentTone: 'sunset',
        },
        keyPoint:
          'Two-step Pinacol rule: (1) Highest carbocation stability decides which —OH leaves; (2) Migratory aptitude (H > Ar > alkyl) only breaks ties on the remaining carbon.',
      },
      {
        id: 't93-b3',
        kicker: 'Idea 3 · Lucas Kinetics & Bredt’s Rule Dehydration Traps',
        heading: 'Benzylic & allylic alcohols cloud Lucas immediately; small bicyclics ban bridgehead C=C',
        body: 'Lucas reagent (anhydrous ZnCl₂ / conc. HCl) measures Sₙ1 carbocation formation speed: 3°, benzylic, and allylic alcohols turn cloudy IMMEDIATELY; 2° takes 5–10 minutes; 1° stays clear at 25 °C. Meanwhile, dehydrating bicyclic 2-methylnorbornan-2-ol refuses to form a strained C1=C2 bridgehead alkene (Bredt’s rule), forming the exocyclic methylene alkene instead!',
        visual: {
          kind: 'ladder',
          caption: 'Lucas Reagent Turbidity Speed (ZnCl₂ / conc. HCl, 25 °C)',
          rungs: [
            {
              label: 'Immediate Cloudiness (< 5 sec)',
              detail: '3° alcohols + Benzylic (PhCH₂OH) + Allylic (CH₂=CH—CH(OH)Me)',
              highlight: true,
            },
            {
              label: 'Cloudy in 5–10 Minutes',
              detail: 'Saturated 2° alcohols (e.g., propan-2-ol, butan-2-ol)',
            },
            {
              label: 'Clear at Room Temperature',
              detail: 'Saturated 1° alcohols (butan-1-ol reacts only upon strong heating)',
            },
          ],
        },
        keyPoint:
          'Always check for a C=C double bond or benzene ring next to —CH₂OH/—CH(OH)R before guessing Lucas speed — allylic & benzylic 1°/2° alcohols react just as fast as 3°!',
      },
    ],
    ruleSummary:
      'Basic epoxide opening hits less hindered C (acid hits 3°/benzylic C), unsymmetrical Pinacol ionizes to the most stable cation first, Lucas turns cloudy fastest for 3°/allylic/benzylic, and Bredt’s rule blocks bridgehead alkenes.',
  },

  'teach-9-4': {
    id: 'teach-9-4',
    eyebrow: 'Prep Lesson · Checkpoint 4',
    title: 'Malaprade HIO₄ Cleavage, Phenol Substitutions & Acidity Ladder',
    lead: 'Master the exact stoichiometry of vicinal diol cleavage with HIO₄ / Pb(OAc)₄, solvent control in phenol bromination & nitration, and the acidity hierarchy separating carboxylic acids, phenols, water, and alcohols.',
    beats: [
      {
        id: 't94-b1',
        kicker: 'Idea 1 · Malaprade Cleavage (HIO₄ & Pb(OAc)₄) Stoichiometry Rule',
        heading: 'Each cleaved vicinal C—C bond uses 1 HIO₄ and adds one —OH to both carbons',
        body: 'Periodic acid (HIO₄) bridges ONLY adjacent (1,2) —OH, C=O, or —NH₂ carbons through a 5-membered cyclic periodate diester. In a chain of n vicinal carbons, (n − 1) C—C bonds cleave: terminal —CH₂OH breaks once (→ HCHO), internal —CH(OH)— breaks twice (→ HCOOH), and locked trans-1,2-diols or 1,3-diols fail to cleave!',
        visual: {
          kind: 'reaction',
          leftLabel: 'Glycerol (3 Vicinal Carbons)',
          leftFormula: 'HOCH₂—CH(OH)—CH₂OH',
          leftSub: '2 adjacent C—C bonds; requires cis/syn geometry in rings',
          arrowTop: '2 mol HIO₄ (aq)',
          arrowBottom: 'cyclic periodate',
          rightLabel: 'Cleaved Products',
          rightFormula: '2 HCHO  +  1 HCOOH',
          rightSub: 'Middle carbon severed twice → formic acid!',
          accentTone: 'sage',
        },
        keyPoint:
          'Count vicinal C—C junctions directly: terminal —CH₂OH gives formaldehyde (HCHO), secondary —CH(OH)— gives formic acid (HCOOH), and 3° —C(OH)R₂ gives ketone (R₂C=O).',
      },
      {
        id: 't94-b2',
        kicker: 'Idea 2 · Phenol Solvent & Acid Strength Control (Br₂ & HNO₃)',
        heading: 'Polar water ionizes PhOH → PhO⁻ (trisubstitution); CS₂ / dil. HNO₃ keep it mono!',
        body: 'In water (Br₂/H₂O), phenol ionizes slightly into phenoxide (ArO⁻), whose powerful +M donation triggers instant bromination at ALL three ortho/para sites → white 2,4,6-tribromophenol ppt. Switch to nonpolar CS₂ at 273 K and it stops cleanly at p-bromophenol! Similarly, dil. HNO₃ gives steam-volatile o-nitrophenol + p-nitrophenol, whereas H₂SO₄ then conc. HNO₃ builds Picric acid cleanly.',
        visual: {
          kind: 'compare',
          leftTitle: 'Br₂ / H₂O  or  H₂SO₄ → conc. HNO₃',
          leftFormula: '2,4,6-Tribromophenol  ·  Picric Acid',
          leftOutcome: 'All three activated o,o,p sites substituted',
          leftTone: 'crimson',
          rightTitle: 'Br₂ / CS₂ (273 K)  or  dil. HNO₃ (298 K)',
          rightFormula: 'p-Bromophenol  ·  o- + p-Nitrophenol',
          rightOutcome: 'Mono-substitution; o-nitrophenol steam-distills!',
          rightTone: 'horizon',
        },
        keyPoint:
          'Only o-nitrophenol forms a 6-membered intramolecular H-bond (high steam volatility); p-nitrophenol associates intermolecularly and boils higher.',
      },
      {
        id: 't94-b3',
        kicker: 'Idea 3 · Acidity Cutoff (pKa) & Salicylic Acid Synthesis Matrix',
        heading: 'Separate acids by NaHCO₃ (pKa < 6.4) vs. NaOH vs. Na metal, and trace Aspirin',
        body: 'Rank acidity cleanly: —COOH / Picric acid (pKa < 5, NaHCO₃ + CO₂↑) >> p-Nitrophenol (7.2) > Phenol (10.0, NaOH + only) > H₂O (15.7) > 1° EtOH (16) > 3° t-BuOH (18, Na metal H₂↑ only). From Kolbe–Schmitt salicylic acid: Ac₂O/H⁺ masks —OH to Aspirin (+NaHCO₃, −FeCl₃), whereas MeOH/H⁺ masks —COOH to Oil of Wintergreen (−NaHCO₃, +FeCl₃).',
        visual: {
          kind: 'ladder',
          caption: 'Acidity & Diagnostic Solubility Ladder',
          rungs: [
            {
              label: 'R—COOH, Salicylic Acid & Picric Acid (pKa < 6.4)',
              detail: 'Dissolve in aq. NaHCO₃ with brisk CO₂↑ effervescence',
              highlight: true,
            },
            {
              label: 'Phenols (p-NO₂PhOH 7.2 · PhOH 10.0)',
              detail: 'Dissolve in aq. NaOH; fail NaHCO₃; + neutral FeCl₃ (violet)',
            },
            {
              label: 'H₂O (15.7) > Aliphatic Alcohols (EtOH 16 > t-BuOH 18)',
              detail: 'Too weak for aq. NaOH; evolve H₂↑ with active Na metal',
            },
          ],
        },
        keyPoint:
          'Also remember the Liebermann nitroso test (phenol + NaNO₂/H₂SO₄ → blue/green → red on H₂O → blue on NaOH) and phenolphthalein indicator (2 phenol + phthalic anhydride/H₂SO₄).',
      },
    ],
    ruleSummary:
      'HIO₄ cleaves (n−1) syn vicinal bonds (middle CHOH → HCOOH); Br₂/H₂O & conc. HNO₃ trisubstitute phenol while CS₂/dil. HNO₃ stop at mono; pKa sets NaHCO₃ vs. NaOH vs. Na metal.',
  },

  'teach-9-5': {
    id: 'teach-9-5',
    eyebrow: 'Prep Lesson · Checkpoint 5',
    title: 'Victor Meyer Test, Zn-Dust Deoxygenation & Full Chapter Synthesis',
    lead: 'Lock in the final capstone tools for Alcohols, Phenols & Ethers: the Victor Meyer RBC sequence, Zinc-dust removal of phenolic —OH, Meinwald spiro-epoxide shifts, and multi-step stereochemical synthesis.',
    beats: [
      {
        id: 't95-b1',
        kicker: 'Idea 1 · Victor Meyer Test ("1° Red · 2° Blue · 3° Colorless")',
        heading: 'Use P+I₂ → AgNO₂ → HNO₂ → KOH to read α-hydrogen count as color!',
        body: 'Convert the alcohol into its iodide (P/I₂), then react with AgNO₂ (MUST use AgNO₂ so nitrogen attacks cleanly to form R—NO₂!). Next, HNO₂ checks the remaining α-hydrogens on —C—NO₂: 1° (2 α-H) forms nitrolic acid → blood-RED salt in KOH; 2° (1 α-H) forms pseudonitrole → BLUE in KOH; 3° (0 α-H) cannot react → COLORLESS.',
        visual: {
          kind: 'ladder',
          caption: 'Victor Meyer "RBC" Signature Sequence',
          rungs: [
            {
              label: '1° Alcohol: R—CH₂OH → R—C(=NOH)—NO₂',
              detail: 'Nitrolic acid salt in KOH → Blood RED (e.g., Ethanol, Butan-1-ol)',
              highlight: true,
            },
            {
              label: '2° Alcohol: R₂CH—OH → R₂C(NO)—NO₂',
              detail: 'Pseudonitrole in KOH → Deep BLUE (e.g., Propan-2-ol, Butan-2-ol)',
              highlight: true,
            },
            {
              label: '3° Alcohol: R₃C—OH → R₃C—NO₂ + HNO₂ (NR)',
              detail: 'Zero α-H on nitro carbon → COLORLESS solution',
            },
          ],
        },
        keyPoint:
          'Never skip the AgNO₂ reagent check: AgNO₂ forms covalent R—NO₂ (nitroalkane needed for Victor Meyer), whereas KNO₂ forms mostly alkyl nitrite R—O—N=O.',
      },
      {
        id: 't95-b2',
        kicker: 'Idea 2 · Zinc Dust Distillation & Meinwald Spiro-Epoxide Shifts',
        heading: 'Hot Zn dust strips ONLY phenolic —OH; BF₃ opens spiro-epoxides to 3° carbocations',
        body: 'Unlike conc. HI (which leaves Ph—OH untouched), heating phenol, p-cresol, or salicylaldehyde with Zinc dust selectively strips the phenolic —OH → —H + ZnO (giving benzene, toluene, or benzaldehyde without harming —CHO or —CH₃!). Meanwhile, Lewis acids (BF₃·OEt₂) open 1-oxaspiro[2.4]heptane at the 3° spiro C—O bond followed by 1,2-H⁻ shift to cyclopentanecarbaldehyde.',
        visual: {
          kind: 'compare',
          leftTitle: 'Phenols + Zn Dust, Δ (−ZnO)',
          leftFormula: 'Ar—OH → Ar—H  (PhOH → Benzene)',
          leftOutcome: 'p-Cresol → Toluene · Salicylaldehyde → PhCHO!',
          leftTone: 'sage',
          rightTitle: 'Pinacol H⁺ vs. Malaprade HIO₄',
          rightFormula: 'H₂SO₄: Me₃C—COMe (6C) | HIO₄: 2 Acetone (3C)',
          rightOutcome: 'Acid shifts methyl without C—C cleavage; HIO₄ splits C2—C3',
          rightTone: 'sunset',
        },
        keyPoint:
          'Check whether carbons stay connected (Pinacol H₂SO₄ shift) or cleave apart (HIO₄ oxidative C—C split) before drawing the final product.',
      },
      {
        id: 't95-b3',
        kicker: 'Idea 3 · Audit the 5-Part Chapter Master Table & Stereochemistry',
        heading: 'Verify every alcohol/phenol/ether class across Na, NaOH, Hot Cu, HI, and PCC',
        body: 'Before solving Checkpoint 5’s matrix match, Assertion–Reason, and 5-step synthesis problems, recall one invariant rule of stereochemistry: if NO bond to a chiral carbon breaks during oxidation (PCC/Jones), Grignard carbonyl addition, or Wolff–Kishner, that center retains 100% (R)/(S) configuration — and optical activity vanishes ONLY if the two flanking paths become identical!',
        visual: {
          kind: 'reaction',
          leftLabel: '(R)-3-Methylpentan-1-ol',
          leftFormula: 'Et—*CH(Me)—CH₂—CH₂OH',
          leftSub: 'C3 stays untouched through PCC → MeMgBr → Jones → WKR',
          arrowTop: '4-Step Chain',
          arrowBottom: '2C Et vs. 3C n-Pr',
          rightLabel: '(R)-3-Methylhexane',
          rightFormula: 'Et—*CH(Me)—n-Pr (Active ✓)',
          rightSub: '4 distinct groups remain on C3 → Optically ACTIVE!',
          accentTone: 'horizon',
        },
        keyPoint:
          'Always count the carbons on BOTH sides of a chiral center after Wolff–Kishner reduction before deciding whether optical activity survives or vanishes.',
      },
    ],
    ruleSummary:
      'Victor Meyer follows 1° Red / 2° Blue / 3° Colorless (RBC); Zn dust removes only phenolic —OH → H; Pinacol rearranges 6C while HIO₄ splits C—C; track untouched stereocenters carefully.',
  },
  ...C2_U1_TEACH_LESSONS,
  ...C2_U1_PART2_TEACH_LESSONS,
  ...C2_U2_TEACH_LESSONS,
  ...C2_U3_TEACH_LESSONS,
  ...C2_U4_TEACH_LESSONS,
};



