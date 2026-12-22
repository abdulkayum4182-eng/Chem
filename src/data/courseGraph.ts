import { MCQ_QUESTIONS, type McqQuestion } from './mcqQuestionsData';
import { PAGE2_MCQ_QUESTIONS } from './page2ReductionData';
import { PAGE3_MCQ_QUESTIONS } from './page3OxidationData';
import { UNIT5_L3_QUESTIONS, UNIT6_QUESTIONS } from './unit5And6QuestionsData';
import { UNIT7_QUESTIONS } from './unit7QuestionsData';
import { UNIT8_QUESTIONS } from './unit8QuestionsData';
import { UNIT9_CP1_TO_CP3_QUESTIONS } from './unit9CheckpointsPart1Data';
import { UNIT9_CP4_TO_CP5_QUESTIONS } from './unit9CheckpointsPart2Data';
import { UNIT9_PYQ_Q1_TO_Q30 } from './unit9PyqPart1Data';
import { UNIT9_PYQ_Q31_TO_Q65 } from './unit9PyqPart2Data';
import { UNIT9_PYQ_Q66_TO_Q100 } from './unit9PyqPart3Data';
import { UNIT9_PYQ_Q101_TO_Q135 } from './unit9PyqPart4Data';
import { UNIT9_PYQ_Q136_TO_Q165 } from './unit9PyqPart5Data';
import { UNIT9_PYQ_Q166_TO_Q197 } from './unit9PyqPart6Data';
import { C2_U1_QUESTIONS } from './c2Unit1QuestionsData';
import { C2_U1_PART2_QUESTIONS } from './c2Unit1Part2QuestionsData';
import { C2_U2_QUESTIONS } from './c2Unit2QuestionsData';
import { C2_U2_PART2_QUESTIONS } from './c2Unit2Part2QuestionsData';
import { C2_U3_QUESTIONS } from './c2Unit3QuestionsData';
import { C2_U4_QUESTIONS } from './c2Unit4QuestionsData';
import { TEACH_LESSONS } from './teachLessonsData';
import { LESSON_WORKED_EXAMPLES } from './workedExamplesLessons';

export type NodeKind = 'lesson' | 'practice' | 'checkpoint';
export type NodeAvailability = 'available' | 'upcoming';

export type ConceptVisualId =
  | 'aldehyde-ketone'
  | 'nitrogen-acid'
  | 'acyl-derivatives'
  | 'organometallics'
  | 'metallic-hydrides'
  | 'worked-examples'
  | 'metal-reductions'
  | 'clemmensen-wkr-table'
  | 'wolff-kishner-3d'
  | 'oxidation-patterns'
  | 'oxidizing-agents-1-10';

export interface ConceptStep {
  type: 'concept';
  id: string;
  teachLessonId: string;
}

export interface WorkedExampleStep {
  type: 'worked-example';
  id: string;
  workedExampleId: string;
}

export interface QuestionStep {
  type: 'question';
  id: string;
  questionId: string;
}

export type LessonStep = ConceptStep | WorkedExampleStep | QuestionStep;

export interface CourseNode {
  id: string;
  unitId: string;
  kind: NodeKind;
  availability: NodeAvailability;
  code: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  reagents: readonly string[];
  pdfRange: string;
  steps: readonly LessonStep[];
  /** For upcoming Turn 2–5 nodes: clear scope preview */
  upcomingTurn?: 'Turn 2' | 'Turn 3' | 'Turn 4' | 'Turn 5';
  upcomingTopics?: readonly string[];
}

export interface CourseUnit {
  id: string;
  chapterId?: string;
  index: number;
  title: string;
  subtitle: string;
  accentHex: string;
  pdfScope: string;
  nodes: readonly CourseNode[];
}

export interface CourseChapter {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  accentHex: string;
  defaultUnitId: string;
  unitIds: readonly string[];
  /** Human-readable syllabus preview used before units become playable */
  plannedUnits?: readonly {
    code: string;
    title: string;
    scope: string;
  }[];
}

export const COURSE_CHAPTERS: readonly CourseChapter[] = [
  {
    id: 'chem-ape',
    index: 1,
    title: 'Alcohols, Phenols & Ethers',
    shortTitle: 'Alcohols & Phenols',
    subtitle: 'Grignard reagents, hydride reductions, deoxygenation & oxidations',
    accentHex: '#C81E3A',
    defaultUnitId: 'unit-1',
    unitIds: [
      'unit-1',
      'unit-2',
      'unit-3',
      'unit-4',
      'unit-5',
      'unit-6',
      'unit-7',
      'unit-8',
      'unit-9',
    ],
  },
  {
    id: 'chem-carbonyl',
    index: 2,
    title: 'Aldehydes, Ketones & Carboxylic Acids',
    shortTitle: 'Carbonyls & Acids',
    subtitle:
      'Heating effects, nucleophilic addition, aldol, haloform, Cannizzaro, HVZ & DPPs',
    accentHex: '#0F766E',
    defaultUnitId: 'c2-unit-1',
    unitIds: [
      'c2-unit-1',
      'c2-unit-2',
      'c2-unit-3',
      'c2-unit-4',
      'c2-unit-5',
      'c2-unit-6',
    ],
    plannedUnits: [
      {
        code: 'Unit 1',
        title: 'Heating Effects & Decarboxylation',
        scope: 'Monocarboxylic, dicarboxylic, hydroxy & amino acids (Q1–Q60)',
      },
      {
        code: 'Unit 2',
        title: 'Nucleophilic Addition Foundations',
        scope: 'Rate order, NaHSO₃, HCN, acetals, thioacetals & hydration (Q69–Q118)',
      },
      {
        code: 'Unit 3',
        title: 'Nitrogen Derivatives & Enamines',
        scope: 'NH₂–Z, oximes, Paal–Knorr, Strecker & osazone formation (Q119–Q143)',
      },
      {
        code: 'Unit 4',
        title: 'Aldol, Haloform & Cannizzaro',
        scope: 'Aldol, intramolecular, haloform, Cannizzaro, HVZ & counts (Q144–Q272)',
      },
      {
        code: 'Unit 5',
        title: 'Acid Derivatives & Amines Bridge',
        scope: 'Acyl hydrolysis (Q273–Q289) + Hofmann, Gabriel & Hinsberg (Q21–Q51)',
      },
      {
        code: 'Unit 6',
        title: 'Printed DPPs 1–3 Checkpoints',
        scope: '63 exam-style DPP drills with verified answer keys',
      },
    ],
  },
];

/** Master lookup of every playable question card across Units 1–9. */
export const ALL_QUESTIONS: readonly McqQuestion[] = [
  ...MCQ_QUESTIONS,
  ...PAGE2_MCQ_QUESTIONS,
  ...PAGE3_MCQ_QUESTIONS,
  ...UNIT5_L3_QUESTIONS,
  ...UNIT6_QUESTIONS,
  ...UNIT7_QUESTIONS,
  ...UNIT8_QUESTIONS,
  ...UNIT9_CP1_TO_CP3_QUESTIONS,
  ...UNIT9_CP4_TO_CP5_QUESTIONS,
  ...UNIT9_PYQ_Q1_TO_Q30,
  ...UNIT9_PYQ_Q31_TO_Q65,
  ...UNIT9_PYQ_Q66_TO_Q100,
  ...UNIT9_PYQ_Q101_TO_Q135,
  ...UNIT9_PYQ_Q136_TO_Q165,
  ...UNIT9_PYQ_Q166_TO_Q197,
  ...C2_U1_QUESTIONS,
  ...C2_U1_PART2_QUESTIONS,
  ...C2_U2_QUESTIONS,
  ...C2_U2_PART2_QUESTIONS,
  ...C2_U3_QUESTIONS,
  ...C2_U4_QUESTIONS,
];

export const QUESTION_BY_ID: Readonly<Record<string, McqQuestion>> =
  Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

function teachStep(teachLessonId: string): ConceptStep {
  return {
    type: 'concept',
    id: `step-${teachLessonId}`,
    teachLessonId,
  };
}

function weStep(workedExampleId: string): WorkedExampleStep {
  return {
    type: 'worked-example',
    id: `step-${workedExampleId}`,
    workedExampleId,
  };
}

function qSteps(ids: readonly string[]): QuestionStep[] {
  return ids.map((questionId) => ({
    type: 'question',
    id: `step-${questionId}`,
    questionId,
  }));
}

/**
 * Rearranged Alcohols, Phenols & Ethers curriculum (NO Unit 0!).
 * Every Concept Lesson follows the strict 3-act cycle:
 *   1. Teach Them (Brilliant-style progressive beats)
 *   2. Solve Together (Interactive guided worked example)
 *   3. Let Them Solve (Bite-sized prerequisite-cleared exam problems)
 */
export const COURSE_UNITS: readonly CourseUnit[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 1 · GRIGNARD FOUNDATIONS, ACID–BASE & DIRECT CARBONYLS (24 CARDS)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-1',
    index: 1,
    title: 'Grignard Foundations, Acid–Base & Direct Carbonyls',
    subtitle:
      'Making RMgX in dry ether, halide precursor symmetry, active-H quenching, direct C=O additions, and steric traps.',
    accentHex: '#0066CC',
    pdfScope: 'Foundations & Direct Carbonyls',
    nodes: [
      {
        id: 'u1-l1',
        unitId: 'unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.1',
        title: 'Grignard Foundations',
        subtitle:
          'Why dry aprotic ether is mandatory, how Mg flips carbon to δ⁻, and C—I > C—Br > C—Cl reactivity.',
        estimatedMinutes: 6,
        reagents: ['Mg / dry Et₂O', 'THF', 'R—Br', 'D₂O'],
        pdfRange: 'Q36–Q38, Q80–Q82',
        steps: [
          teachStep('teach-1-1'),
          weStep('we-1-1'),
          ...qSteps(['q36-38', 'q80-81', 'q82']),
        ],
      },
      {
        id: 'u1-l2',
        unitId: 'unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.2',
        title: 'Halide Precursors & Isotopes',
        subtitle:
          'Count unique R—X isomers for target alkanes using molecular symmetry and spot acidic D₂O proton relays.',
        estimatedMinutes: 7,
        reagents: ['R—X + Mg', 'H₂O / D₂O', 'Symmetry sets'],
        pdfRange: 'Q42–Q49',
        steps: [
          teachStep('teach-1-2'),
          weStep('we-1-2'),
          ...qSteps(['q42-44', 'q45-46', 'q47', 'q48-49']),
        ],
      },
      {
        id: 'u1-l3',
        unitId: 'unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.3',
        title: 'Active-H Quenching',
        subtitle:
          'Master diffusion-controlled proton transfer with —OH, —COOH, —SH, —NH, and ≡C—H before pushing arrows to C=O.',
        estimatedMinutes: 8,
        reagents: ['CH₃MgBr', 'R—OH', 'R—COOH', 'R—C≡CH'],
        pdfRange: 'Q2, Q5–Q9, Q30, Q85–Q86',
        steps: [
          teachStep('teach-1-3'),
          weStep('we-1-3'),
          ...qSteps(['q2', 'q5-8', 'q9', 'q30', 'q85', 'q86a', 'q86b']),
        ],
      },
      {
        id: 'u1-l4',
        unitId: 'unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.4',
        title: 'Aldehydes & Ketones',
        subtitle:
          'Predict alcohol classes cleanly from HCHO, RCHO, and ketones, and rank competing C=O vs. C—X sites.',
        estimatedMinutes: 7,
        reagents: ['HCHO', 'R—CHO', 'R₂C=O', 'RMgX / H₂O'],
        pdfRange: 'Q1, Q29, Q31, Q39–Q40',
        steps: [
          teachStep('teach-1-4'),
          weStep('we-1-4'),
          ...qSteps(['q1', 'q29', 'q31', 'q39', 'q40']),
        ],
      },
      {
        id: 'u1-l5',
        unitId: 'unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.5',
        title: 'Bulky β-Hydride Reduction',
        subtitle:
          'When bulky ketones meet bulky Grignards, trace cyclic 6-membered β-hydride reduction vs. α-enolization.',
        estimatedMinutes: 7,
        reagents: ['t-BuMgBr', '(i-Pr)₂C=O', '6-ring β-H shift'],
        pdfRange: 'Q84, Q102–Q105',
        steps: [
          teachStep('teach-1-5'),
          weStep('we-1-5'),
          ...qSteps(['q84', 'q102', 'q103', 'q104', 'q105']),
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 2 · ACYL SₙAE, STRAINED RINGS & SPECIAL GRIGNARD ELECTROPHILES (24 CARDS)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-2',
    index: 2,
    title: 'Acyl SₙAE, Strained Rings & Special Grignards',
    subtitle:
      'Two-step ester/acid-chloride cascades, lactones & diesters, epoxides, nitriles/CO₂, and 1,2 vs. 1,4 soft organometallics.',
    accentHex: '#0052A3',
    pdfScope: 'Acyls, Epoxides & Enones',
    nodes: [
      {
        id: 'u2-l1',
        unitId: 'unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.1',
        title: 'Esters & Acid Chlorides',
        subtitle:
          'Why leaving groups trigger a 2-equivalent addition cascade to symmetrical 3° alcohols — and how soft R₂Cd stops at ketone.',
        estimatedMinutes: 7,
        reagents: ['R—COCl', 'R—COOR′', '(RCO)₂O', 'R₂Cd'],
        pdfRange: 'Q25–Q26, Q32, Q83',
        steps: [
          teachStep('teach-2-1'),
          weStep('we-2-1'),
          ...qSteps(['q25', 'q26', 'q32', 'q83']),
        ],
      },
      {
        id: 'u2-l2',
        unitId: 'unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.2',
        title: 'Lactones & Cyclic Anhydrides',
        subtitle:
          'Unzip lactones and cyclic anhydrides into diols and tally exact RMgX consumption across polyfunctional rings.',
        estimatedMinutes: 8,
        reagents: ['Lactones', 'Cyclic Anhydrides', 'Diesters', 'Excess RMgX'],
        pdfRange: 'Q60–Q62, Q68–Q73',
        steps: [
          teachStep('teach-2-2'),
          weStep('we-2-2'),
          ...qSteps(['q60-61', 'q62', 'q68-69', 'q70', 'q71-72', 'q73']),
        ],
      },
      {
        id: 'u2-l3',
        unitId: 'unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.3',
        title: 'Epoxide Ring Opening',
        subtitle:
          'Open strained 3-membered oxiranes at the less hindered carbon and disconnect 3° alcohols into Grignard pairs.',
        estimatedMinutes: 7,
        reagents: ['Oxiranes', 'PhMgBr', 'C—OH disconnection'],
        pdfRange: 'Q3, Q28, Q63–Q67',
        steps: [
          teachStep('teach-2-3'),
          weStep('we-2-3'),
          ...qSteps(['q3', 'q28', 'q63-64-66', 'q65', 'q67']),
        ],
      },
      {
        id: 'u2-l4',
        unitId: 'unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.4',
        title: 'Nitriles, CO₂ & O₂ Traps',
        subtitle:
          'Why R—C≡N stops cleanly at a ketone, CO₂ gives —COOH, and unprotected —OH/C=O ruins intramolecular Grignards.',
        estimatedMinutes: 7,
        reagents: ['R—C≡N', 'Dry Ice (CO₂)', 'O₂', 'Intramolecular R—X'],
        pdfRange: 'Q23–Q24, Q27, Q51–Q55',
        steps: [
          teachStep('teach-2-4'),
          weStep('we-2-4'),
          ...qSteps(['q23-24', 'q27', 'q51-52-55', 'q53-54']),
        ],
      },
      {
        id: 'u2-l5',
        unitId: 'unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.5',
        title: '1,2 vs. 1,4 Enone Addition',
        subtitle:
          'Apply HSAB polarity to pick hard RLi/RMgX (1,2-direct) vs. soft Gilman R₂CuLi (1,4-conjugate) on enones.',
        estimatedMinutes: 7,
        reagents: ['R₂CuLi', 'RMgX + CuI', 'RLi', 'α,β-Enones'],
        pdfRange: 'Q56–Q59, Q74–Q78',
        steps: [
          teachStep('teach-2-5'),
          weStep('we-2-5'),
          ...qSteps(['q56', 'q57', 'q58-59', 'q74-75', 'q76-78']),
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 3 · METALLIC HYDRIDES & 5-REAGENT MASTERY (30 CARDS)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-3',
    index: 3,
    title: 'Metallic Hydrides & 5-Reagent Selectivity',
    subtitle:
      'Surgical chemoselectivity across NaBH₄, LiAlH₄, LiBH₄, electrophilic B₂H₆, and cold DIBAL-H (−78 °C).',
    accentHex: '#12785C',
    pdfScope: '5-Reagent Hydride Selectivity',
    nodes: [
      {
        id: 'u3-l1',
        unitId: 'unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.1',
        title: 'NaBH₄ & Isotope Tracking',
        subtitle:
          'Reduce aldehydes, ketones, acid halides, and imines while leaving esters, acids, and isolated alkenes untouched.',
        estimatedMinutes: 7,
        reagents: ['NaBH₄ / EtOH', 'NaBD₄', 'D₂O'],
        pdfRange: 'Q33, Q88–Q92',
        steps: [
          teachStep('teach-3-1'),
          weStep('we-3-1'),
          ...qSteps(['q33', 'q88-90', 'q91', 'q92']),
        ],
      },
      {
        id: 'u3-l2',
        unitId: 'unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.2',
        title: 'LiAlH₄ & Cinnamyl Rule',
        subtitle:
          'Master LiAlH₄ on esters, acids, amides (→ amines), epoxides, and the famous Ph—CH=CH—CHO exception.',
        estimatedMinutes: 7,
        reagents: ['LiAlH₄ / THF', 'LiAlD₄', 'Cinnamaldehyde'],
        pdfRange: 'Q34–Q35, Q94–Q96',
        steps: [
          teachStep('teach-3-2'),
          weStep('we-3-2'),
          ...qSteps(['q34-35', 'q94', 'q95', 'q96']),
        ],
      },
      {
        id: 'u3-l3',
        unitId: 'unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.3',
        title: 'LiBH₄ vs. Electrophilic B₂H₆',
        subtitle:
          'Flip chemoselectivity on demand: LiBH₄ reduces esters over —COOH, while B₂H₆ reduces —COOH fastest over esters.',
        estimatedMinutes: 7,
        reagents: ['LiBH₄ / THF', 'B₂H₆ / THF', '—COOH vs. Ester'],
        pdfRange: 'Q10–Q14',
        steps: [
          teachStep('teach-3-3'),
          weStep('we-3-3'),
          ...qSteps(['q10', 'q11', 'q12', 'q13', 'q14']),
        ],
      },
      {
        id: 'u3-l4',
        unitId: 'unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.4',
        title: 'Cold DIBAL-H (−78 °C)',
        subtitle:
          'Freeze tetrahedral Al-hemiacetal intermediates at −78 °C to stop esters, lactones, and nitriles cleanly at —CHO.',
        estimatedMinutes: 9,
        reagents: ['DIBAL-H (−78 °C)', 'Esters', 'Lactones', 'Nitriles'],
        pdfRange: 'Q15–Q22',
        steps: [
          teachStep('teach-3-4'),
          weStep('we-3-4'),
          ...qSteps(['q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21', 'q22']),
        ],
      },
      {
        id: 'u3-l5',
        unitId: 'unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.5',
        title: '5-Reagent Selectivity Lab',
        subtitle:
          'Put NaBH₄, LiBH₄, B₂H₆, DIBAL-H, and LiAlH₄ head-to-head on multi-carbonyl substrates.',
        estimatedMinutes: 7,
        reagents: ['NaBH₄', 'LiBH₄', 'B₂H₆', 'DIBAL-H', 'LiAlH₄'],
        pdfRange: 'Q97–Q100',
        steps: [
          teachStep('teach-3-5'),
          weStep('we-3-5'),
          ...qSteps(['q97', 'q98', 'q99', 'q100']),
        ],
      },
      {
        id: 'u3-p1',
        unitId: 'unit-3',
        kind: 'practice',
        availability: 'available',
        code: '3A',
        title: 'Mixed Reduction Practice',
        subtitle:
          'Independent exam drill mixing Grignard traps, isotope labeling, and 5-reagent hydride selection.',
        estimatedMinutes: 7,
        reagents: ['RMgX', 'LiAlH₄', 'NaBH₄', 'B₂H₆', 'DIBAL-H'],
        pdfRange: 'Q50, Q87, Q93, Q101',
        steps: qSteps(['q50', 'q87a', 'q87b', 'q93', 'q101']),
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 4 · DISSOLVING METALS & COMPLETE DEOXYGENATION (21 CARDS)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-4',
    index: 4,
    title: 'Dissolving Metals & Complete Deoxygenation',
    subtitle:
      'Red P/HI exhaustive alkane stripping, Clemmensen vs. Wolff–Kishner medium rules, 3D mechanism lab, and Stephen’s/Mendius.',
    accentHex: '#3B4CCA',
    pdfScope: 'Metals & Carbonyl Deoxygenation',
    nodes: [
      {
        id: 'u4-l1',
        unitId: 'unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.1',
        title: 'Red P / HI Deoxygenation',
        subtitle:
          'Strip —OH, C=O, and —COOH straight down to saturated alkanes while watching ester C—O cleavages.',
        estimatedMinutes: 8,
        reagents: ['Red P / HI, Δ', 'PI₃ cycle'],
        pdfRange: 'Q110–Q118',
        steps: [
          teachStep('teach-4-1'),
          weStep('we-4-1'),
          ...qSteps(['q110-111', 'q112', 'q113-114', 'q115-116', 'q117', 'q118']),
        ],
      },
      {
        id: 'u4-l2',
        unitId: 'unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.2',
        title: 'Clemmensen vs. Wolff–Kishner',
        subtitle:
          'Choose acidic Zn–Hg/HCl vs. basic N₂H₄/KOH by checking whether spectator groups are acid- or base-sensitive.',
        estimatedMinutes: 8,
        reagents: ['Zn–Hg / conc. HCl', 'N₂H₄ / KOH, Δ'],
        pdfRange: 'Q119–Q124',
        steps: [
          teachStep('teach-4-2'),
          weStep('we-4-2'),
          ...qSteps(['q119', 'q120', 'q121', 'q122', 'q123', 'q124']),
        ],
      },
      {
        id: 'u4-l3',
        unitId: 'unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.3',
        title: 'Wolff–Kishner 3D & Mozingo',
        subtitle:
          'Inspect the 3-step N₂-extrusion mechanism in 2D & 3D, spot hot-KOH E2 eliminations, and know neutral Mozingo.',
        estimatedMinutes: 7,
        reagents: ['NH₂—NH₂ / KOH', 'HS(CH₂)₂SH / Raney Ni'],
        pdfRange: 'Q125, Q127–Q129',
        steps: [
          teachStep('teach-4-3'),
          weStep('we-4-3'),
          ...qSteps(['q125', 'q127', 'q128', 'q129']),
        ],
      },
      {
        id: 'u4-l4',
        unitId: 'unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.4',
        title: 'Bouveault–Blanc & Stephen’s',
        subtitle:
          'Compare 2e⁻ SnCl₂/HCl (nitrile → aldehyde) against 4e⁻ dissolving Na/EtOH (nitrile → amine, ester → 2 alcohols).',
        estimatedMinutes: 7,
        reagents: ['SnCl₂ / HCl', 'Na / EtOH', 'Zn / HCl'],
        pdfRange: 'Q106–Q109, Q126',
        steps: [
          teachStep('teach-4-4'),
          weStep('we-4-4'),
          ...qSteps(['q106', 'q107', 'q108', 'q109', 'q126']),
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 5 · OXIDATION OF KETONES, ALCOHOLS & ALDEHYDE TESTS (16 PLAYABLE + 5.3)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-5',
    index: 5,
    title: 'Oxidation of Ketones, Alcohols & Aldehyde Tests',
    subtitle:
      'Popoff’s rule cleavage, cyclic ketone diacids, oxidizing reagents 1–10, Hot Cu 300 °C, and Tollens’/Fehling’s tests.',
    accentHex: '#C83244',
    pdfScope: 'Ketone & Alcohol Oxidations',
    nodes: [
      {
        id: 'u5-l1',
        unitId: 'unit-5',
        kind: 'lesson',
        availability: 'available',
        code: '5.1',
        title: 'Popoff’s Rule Cleavage',
        subtitle:
          'Predict exact carboxylic acid fragments when unsymmetrical ketones undergo vigorous oxidative cleavage.',
        estimatedMinutes: 7,
        reagents: ['KMnO₄ / H⁺, Δ', 'K₂Cr₂O₇ / H⁺, Δ', 'Conc. HNO₃'],
        pdfRange: 'Q130–Q133, Q139',
        steps: [
          teachStep('teach-5-1'),
          weStep('we-5-1'),
          ...qSteps([
            'q130-acetone-oxid',
            'q132-butanone-popoff',
            'q133-pentan3one',
            'q131-phenylacetone-popoff',
            'q139-3-methylpentan-2-one',
          ]),
        ],
      },
      {
        id: 'u5-p1',
        unitId: 'unit-5',
        kind: 'practice',
        availability: 'available',
        code: '5A',
        title: 'Cyclic Ketone Oxidation Drill',
        subtitle:
          'Unzip cyclopentanones and substituted cyclohexanones cleanly into dicarboxylic and keto-carboxylic acids.',
        estimatedMinutes: 6,
        reagents: ['KMnO₄ / H⁺, Δ', 'Conc. HNO₃'],
        pdfRange: 'Q134–Q138',
        steps: qSteps([
          'q134-q137-acetylcyclohexane',
          'q135-cyclopentanone-glutaric',
          'q136-2-methylcyclohexanone',
          'q138-cyclopentylpropanone',
        ]),
      },
      {
        id: 'u5-l2',
        unitId: 'unit-5',
        kind: 'lesson',
        availability: 'available',
        code: '5.2',
        title: 'Alcohol Oxidants & Hot Cu',
        subtitle:
          'Compare anhydrous PCC/PDC/Collins vs. aqueous Jones/KMnO₄, allylic MnO₂, and Hot Cu 3° dehydration.',
        estimatedMinutes: 8,
        reagents: ['PCC', 'PDC', 'Collins', 'Jones', 'MnO₂', 'Cu / 300 °C'],
        pdfRange: 'Q140–Q147',
        steps: [
          teachStep('teach-5-2'),
          weStep('we-5-2'),
          ...qSteps([
            'q140-methanol-1-10',
            'q141-q142-primary-vs-secondary',
            'q143-tert-butanol-1-10',
            'q146-butan2ol-copper',
            'q147-benzyl-alcohol-pcc',
            'q144-aromatic-triol',
            'q145-stereo-cyclohexanol',
          ]),
        ],
      },
      {
        id: 'u5-l3',
        unitId: 'unit-5',
        kind: 'lesson',
        availability: 'available',
        code: '5.3',
        title: 'Aldehyde Diagnostic Tests',
        subtitle:
          'Silver mirror vs. brick-red Cu₂O traps: PhCHO, HCOOH, α-hydroxyketones, hemiacetals, and terminal alkynes.',
        estimatedMinutes: 8,
        reagents: ['[Ag(NH₃)₂]⁺', 'Fehling A+B', 'Benedict’s', 'Schiff’s'],
        pdfRange: 'Q149–Q153',
        steps: [
          teachStep('teach-5-3'),
          weStep('we-5-3'),
          ...qSteps([
            'q149-phcho-tollens-fehling',
            'q150-formic-acid-tests',
            'q151-alpha-hydroxy-ketone',
            'q152-hemiacetal-vs-acetal',
            'q153-terminal-alkyne-trap',
          ]),
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 6 · CARBENES, CARBYLAMINE & ALKENE CYCLOPROPANATION (11 CARDS)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-6',
    index: 6,
    title: 'Carbenes, Cyclopropanation & Carbylamine',
    subtitle:
      'Singlet vs. triplet carbene stability, Carbylamine 1° amine screening, and stereospecific syn-cyclopropanation.',
    accentHex: '#0F766E',
    pdfScope: 'Carbenes & Cyclopropanation',
    nodes: [
      {
        id: 'u6-l1',
        unitId: 'unit-6',
        kind: 'lesson',
        availability: 'available',
        code: '6.1',
        title: 'Carbene Stability & Geometry',
        subtitle:
          'Singlet sp² back-bonding (:CF₂ > :CCl₂ > :CBr₂ > :CI₂), CHFClBr α-elimination, and D₂O kinetic exchange.',
        estimatedMinutes: 7,
        reagents: ['CHCl₃ / KOH', ':CF₂ / :CCl₂', 'CHFClBr', 'NaOD / D₂O'],
        pdfRange: 'Q165',
        steps: [
          teachStep('teach-6-1'),
          weStep('we-6-1'),
          ...qSteps([
            'q165-halocarbene-stability',
            'q165b-chfclbr-elimination',
            'q165c-singlet-vs-triplet',
            'q165d-chcl3-koh-electrophile',
          ]),
        ],
      },
      {
        id: 'u6-l2',
        unitId: 'unit-6',
        kind: 'lesson',
        availability: 'available',
        code: '6.2',
        title: 'Carbylamine Amine Test',
        subtitle:
          'Spot 1° aliphatic & aromatic amines (including t-BuNH₂) and trace isocyanide reduction vs. acid hydrolysis.',
        estimatedMinutes: 6,
        reagents: ['CHCl₃ / alc. KOH', 'R—N⁺≡C⁻', 'LiAlH₄', 'H₃O⁺'],
        pdfRange: 'Q166–Q170',
        steps: [
          teachStep('teach-6-2'),
          weStep('we-6-2'),
          ...qSteps([
            'q166-carbylamine-screen',
            'q168-aniline-carbylamine',
            'q170-carbylamine-chain',
          ]),
        ],
      },
      {
        id: 'u6-l3',
        unitId: 'unit-6',
        kind: 'lesson',
        availability: 'available',
        code: '6.3',
        title: 'Alkene Cyclopropanation',
        subtitle:
          'Stereospecific syn-addition of singlet :CCl₂ to cis/trans-2-butene, electron-rich dienes, and cyclohexene.',
        estimatedMinutes: 8,
        reagents: [':CCl₂ (syn)', 'cis/trans-2-Butene', 'Dienes', 'Cyclohexene'],
        pdfRange: 'Q183–Q187',
        steps: [
          teachStep('teach-6-3'),
          weStep('we-6-3'),
          ...qSteps([
            'q183-cis-butene-ccl2',
            'q184-trans-butene-ccl2',
            'q186-diene-regioselectivity',
            'q187-cyclohexene-ccl2',
          ]),
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 7 · PHENOLIC NAMED REACTIONS: REIMER–TIEMANN & KOLBE (13 CARDS)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'unit-7',
    index: 7,
    title: 'Phenolic Named Reactions: Reimer–Tiemann & Kolbe',
    subtitle:
      'Ortho-chelation in Reimer–Tiemann, blocked-phenol dienones, pyrrole ring expansion, and Kolbe → Aspirin synthesis.',
    accentHex: '#D96B27',
    pdfScope: 'Reimer–Tiemann & Kolbe',
    nodes: [
      {
        id: 'u7-l1',
        unitId: 'unit-7',
        kind: 'lesson',
        availability: 'available',
        code: '7.1',
        title: 'Reimer–Tiemann Formylation',
        subtitle:
          'Ortho-salicylaldehyde via :CCl₂, CCl₄ carboxylation, p-cresol cyclohexadienone traps, and β-naphthol selectivity.',
        estimatedMinutes: 8,
        reagents: ['CHCl₃ / NaOH', 'CCl₄ / NaOH', 'p-Cresol', 'β-Naphthol'],
        pdfRange: 'Q171–Q178',
        steps: [
          teachStep('teach-7-1'),
          weStep('we-7-1'),
          ...qSteps([
            'q171-rt-electrophile',
            'q173-rt-ccl4-carboxylation',
            'q175-pcresol-dienone',
            'q177-rt-blocked-26dimethyl',
            'q178-rt-beta-naphthol',
          ]),
        ],
      },
      {
        id: 'u7-l2',
        unitId: 'unit-7',
        kind: 'lesson',
        availability: 'available',
        code: '7.2',
        title: 'Abnormal Ring Expansion',
        subtitle:
          'Trace 5-to-6 aromatic ring expansions of pyrrole → 3-chloropyridine, indole → 3-chloroquinoline, and cyclopentadiene.',
        estimatedMinutes: 7,
        reagents: ['Pyrrole', 'Indole', 'Cyclopentadiene', 'CHCl₃ / base'],
        pdfRange: 'Q179–Q182',
        steps: [
          teachStep('teach-7-2'),
          weStep('we-7-2'),
          ...qSteps([
            'q179-pyrrole-ring-expansion',
            'q180-indole-ring-expansion',
            'q181-cyclopentadiene-chlorobenzene',
            'q182-pyrrole-normal-vs-abnormal',
          ]),
        ],
      },
      {
        id: 'u7-l3',
        unitId: 'unit-7',
        kind: 'lesson',
        availability: 'available',
        code: '7.3',
        title: 'Kolbe’s Reaction & Aspirin',
        subtitle:
          'Na⁺ ortho vs. K⁺ para carboxylation with CO₂, Aspirin vs. Oil of Wintergreen synthesis, and NaHCO₃ / FeCl₃ tests.',
        estimatedMinutes: 7,
        reagents: ['PhONa / CO₂', 'PhOK / 200 °C', 'Ac₂O / H⁺', 'FeCl₃ / NaHCO₃'],
        pdfRange: 'Q188–Q191',
        steps: [
          teachStep('teach-7-3'),
          weStep('we-7-3'),
          ...qSteps([
            'q188-kolbe-salicylic',
            'q189-kolbe-potassium-para',
            'q190-aspirin-vs-wintergreen',
            'q191-salicylic-bicarbonate-fecl3',
          ]),
        ],
      },
    ],
  },
  {
    id: 'unit-8',
    index: 8,
    title: 'Peracid Rearrangements: Cumene & Baeyer–Villiger',
    subtitle:
      'Industrial cumene hydroperoxide 1,2-phenyl shift and Baeyer–Villiger migratory aptitude across ketones, aldehydes & cyclic rings.',
    accentHex: '#0B2545',
    pdfScope: 'Cumene & Baeyer–Villiger',
    nodes: [
      {
        id: 'u8-l1',
        unitId: 'unit-8',
        kind: 'lesson',
        availability: 'available',
        code: '8.1',
        title: 'Cumene Process & 1,2-Aryl Shift',
        subtitle:
          'Air O₂ 3° benzylic oxidation, concerted 1,2-phenyl migration to phenol + acetone, and ¹⁸O / ¹⁴C isotopic tracing.',
        estimatedMinutes: 7,
        reagents: ['Propene / H₃PO₄', 'O₂ / Δ', 'H₃O⁺', '¹⁸O₂ vs. H₂¹⁸O'],
        pdfRange: 'Q192–Q194',
        steps: [
          teachStep('teach-8-1'),
          weStep('we-8-1'),
          ...qSteps([
            'q192-cumene-industrial-products',
            'q193-cumene-hydroperoxide-18o',
            'q194-cumene-para-substituent',
            'q194b-cumene-14c-label',
          ]),
        ],
      },
      {
        id: 'u8-l2',
        unitId: 'unit-8',
        kind: 'lesson',
        availability: 'available',
        code: '8.2',
        title: 'Baeyer–Villiger Migratory Aptitude',
        subtitle:
          'Criegee stereochemistry (100% retention), H > 3° > 2° > Ph > 1° > Me ladder, cyclic lactones, and peracid reactivity.',
        estimatedMinutes: 9,
        reagents: ['m-CPBA', 'CF₃CO₃H', '2-Methylcyclohexanone', 'Norcamphor'],
        pdfRange: 'Q195–Q206',
        steps: [
          teachStep('teach-8-2'),
          weStep('we-8-2'),
          ...qSteps([
            'q195-bv-criegee-retention',
            'q197-bv-migratory-order',
            'q199-bv-aldehyde-to-acid',
            'q201-bv-2methylcyclohexanone',
            'q203-bv-para-aryl-ketone',
            'q205-bv-bicyclic-lactone',
          ]),
        ],
      },
    ],
  },
  {
    id: 'unit-9',
    index: 9,
    title: 'Chapter Synthesis & Exam Checkpoints 1–5',
    subtitle:
      'Five exam-style mastery checkpoints plus chapter-end extra practice sets (Q1–Q65) covering ethers, phenols, dehydration, and alcohol selectivity.',
    accentHex: '#B45309',
    pdfScope: 'Chapter Mastery Checkpoints & Extra Practice',
    nodes: [
      {
        id: 'u9-cp1',
        unitId: 'unit-9',
        kind: 'checkpoint',
        availability: 'available',
        code: 'CP1',
        title: 'CP1: Ethers, HI & Dehydration',
        subtitle:
          'Prep lesson + 6 checkpoint problems on phenol isomers, HI Sₙ1 vs. Sₙ2 ether cleavage, 413 K vs. 443 K dehydration, and Williamson synthesis.',
        estimatedMinutes: 12,
        reagents: ['conc. HI', 'H₂SO₄ (413K / 443K)', 'Williamson', 'Catechol'],
        pdfRange: 'Checkpoint 1 (CP1-1 to CP1-6)',
        steps: [
          teachStep('teach-9-1'),
          weStep('we-9-1'),
          ...qSteps([
            'cp1-q1-catechol-resorcinol-quinol',
            'cp1-q2-williamson-tertbutyl-ethyl',
            'cp1-q3-hi-cleavage-anisole-tbu',
            'cp1-q4-hi-excess-benzyl-methyl',
            'cp1-q5-ethanol-413k-443k',
            'cp1-q6-neopentyl-dehydration-shift',
          ]),
        ],
      },
      {
        id: 'u9-cp2',
        unitId: 'unit-9',
        kind: 'checkpoint',
        availability: 'available',
        code: 'CP2',
        title: 'CP2: Selective Oxidizers & HBO',
        subtitle:
          'Prep lesson + 6 checkpoint problems on H₃O⁺ vs. OMDM vs. HBO hydration, activated MnO₂, Cu/573 K, phenetole cleavage, and chiral epoxide Grignards.',
        estimatedMinutes: 12,
        reagents: ['OMDM', 'HBO (BD₃)', 'MnO₂', 'Cu / 573 K'],
        pdfRange: 'Checkpoint 2 (CP2-1 to CP2-6)',
        steps: [
          teachStep('teach-9-2'),
          weStep('we-9-2'),
          ...qSteps([
            'cp2-q1-3me-butene-triad',
            'cp2-q2-hbo-stereochem-cyclohexene',
            'cp2-q3-mno2-allylic-benzylic',
            'cp2-q4-hot-cu-300c-classes',
            'cp2-q5-phenetole-excess-hi',
            'cp2-q6-grignard-prochiral-inversion',
          ]),
        ],
      },
      {
        id: 'u9-cp3',
        unitId: 'unit-9',
        kind: 'checkpoint',
        availability: 'available',
        code: 'CP3',
        title: 'CP3: Epoxides, Pinacol & Lucas',
        subtitle:
          'Prep lesson + 6 checkpoint problems featuring ¹⁴C-labeled epoxides, unsymmetrical Pinacol–Pinacolone & spiro shifts, Lucas turbidity, and Bredt’s rule.',
        estimatedMinutes: 12,
        reagents: ['Lucas (ZnCl₂/HCl)', 'H₃PO₄', 'Pinacol–Pinacolone', '¹⁴C-Oxirane'],
        pdfRange: 'Checkpoint 3 (CP3-1 to CP3-6)',
        steps: [
          teachStep('teach-9-3'),
          weStep('we-9-3'),
          ...qSteps([
            'cp3-q1-epoxide-14c-acid-vs-base',
            'cp3-q2-pinacol-unsymmetrical-ph-me',
            'cp3-q3-lucas-turbidity-order',
            'cp3-q4-bredt-bicyclic-dehydration',
            'cp3-q5-pinacol-stereochem-cyclic',
            'cp3-q6-lucas-allyl-vs-sec-butanol',
          ]),
        ],
      },
      {
        id: 'u9-cp4',
        unitId: 'unit-9',
        kind: 'checkpoint',
        availability: 'available',
        code: 'CP4',
        title: 'CP4: Diol Cleavage & Phenols',
        subtitle:
          'Prep lesson + 12 checkpoint problems on Malaprade HIO₄ / Pb(OAc)₄ diol cleavage, phenol bromination/nitration, acidity, Aspirin, and Liebermann nitroso tests.',
        estimatedMinutes: 15,
        reagents: ['HIO₄', 'Br₂ / H₂O vs CS₂', 'conc. HNO₃', 'LiBH₄'],
        pdfRange: 'Checkpoint 4 (CP4-1 to CP4-12)',
        steps: [
          teachStep('teach-9-4'),
          weStep('we-9-4'),
          ...qSteps([
            'cp4-q1-hio4-glycol-moles',
            'cp4-q2-hio4-cis-vs-trans-diol',
            'cp4-q3-hio4-alpha-hydroxy-carbonyl',
            'cp4-q4-phenol-br2-h2o-vs-cs2',
            'cp4-q5-phenol-nitration-dil-vs-conc',
            'cp4-q6-acidity-order-phenols-alcohols',
            'cp4-q7-kolbe-aspirin-wintergreen-salol',
            'cp4-q8-liebermann-nitroso-fecl3-tests',
            'cp4-q9-libh4-vs-nabh4-ester-acid',
            'cp4-q10-phenol-azo-coupling-ph',
            'cp4-q11-phenol-phthalic-anhydride-dye',
            'cp4-q12-10-part-phenol-synthesis-table',
          ]),
        ],
      },
      {
        id: 'u9-cp5',
        unitId: 'unit-9',
        kind: 'checkpoint',
        availability: 'available',
        code: 'CP5',
        title: 'CP5: Complete Chapter Mastery',
        subtitle:
          'Prep lesson + 11 capstone problems covering Victor Meyer RBC test, Zn dust, spiro-epoxides, Matrix Match, Assertion–Reason, and full 5-part synthesis tables.',
        estimatedMinutes: 15,
        reagents: ['Victor Meyer', 'Zn dust, Δ', 'BF₃·OEt₂', 'Grignard'],
        pdfRange: 'Checkpoint 5 (CP5-1 to CP5-11)',
        steps: [
          teachStep('teach-9-5'),
          weStep('we-9-5'),
          ...qSteps([
            'cp5-q1-victor-meyer-rbc-test',
            'cp5-q2-phenol-zn-dust-deoxygenation',
            'cp5-q3-spiro-epoxide-acid-rearrangement',
            'cp5-q4-matrix-match-alcohol-tests',
            'cp5-q5-assertion-reason-ether-phenol',
            'cp5-q6-assertion-reason-rt-pcresol',
            'cp5-q7-multistep-cumene-kolbe-aspirin',
            'cp5-q8-multistep-haloform-lucas-reduction',
            'cp5-q9-diol-pinacol-hio4-comparison',
            'cp5-q10-chapter-5part-synthesis-table',
            'cp5-q11-capstone-stereochem-deoxygenation',
          ]),
        ],
      },
      {
        id: 'u9-ep1',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP1',
        title: 'EP1: Extra Practice Set 1 (Q1–Q15)',
        subtitle:
          'Chapter-end extra practice problems 1–15 covering HI ether cleavage, hot Cu/573 K, phenolphthalein, controlled oxidations, polyol classification, acetylation stoichiometry, and Williamson failure.',
        estimatedMinutes: 20,
        reagents: ['conc. HI', 'Cu / 573 K', 'Ac₂O', 'Williamson E2', 'Reimer–Tiemann'],
        pdfRange: 'Chapter-End Practice Set 1 (PYQ-1 to PYQ-15)',
        steps: qSteps([
          'u9-pyq-01',
          'u9-pyq-02',
          'u9-pyq-03',
          'u9-pyq-04',
          'u9-pyq-05',
          'u9-pyq-06',
          'u9-pyq-07',
          'u9-pyq-08',
          'u9-pyq-09',
          'u9-pyq-10',
          'u9-pyq-11',
          'u9-pyq-12',
          'u9-pyq-13',
          'u9-pyq-14',
          'u9-pyq-15',
        ]),
      },
      {
        id: 'u9-ep2',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP2',
        title: 'EP2: Extra Practice Set 2 (Q16–Q30)',
        subtitle:
          'Chapter-end extra practice problems 16–30 covering aryl vs saturated HBr ether cleavage, Dow’s process, phenol tribromination, pKₐ/NaOH, anisole nitration-bromination, and boiling-point rankings.',
        estimatedMinutes: 20,
        reagents: ['HBr', 'Dow’s (623 K)', 'Br₂ / CS₂', 'conc. HNO₃', 'NaOH/CaO'],
        pdfRange: 'Chapter-End Practice Set 2 (PYQ-16 to PYQ-30)',
        steps: qSteps([
          'u9-pyq-16',
          'u9-pyq-17',
          'u9-pyq-18',
          'u9-pyq-19',
          'u9-pyq-20',
          'u9-pyq-21',
          'u9-pyq-22',
          'u9-pyq-23',
          'u9-pyq-24',
          'u9-pyq-25',
          'u9-pyq-26',
          'u9-pyq-27',
          'u9-pyq-28',
          'u9-pyq-29',
          'u9-pyq-30',
        ]),
      },
      {
        id: 'u9-ep3',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP3',
        title: 'EP3: Extra Practice Set 3 (Q31–Q48)',
        subtitle:
          'Chapter-end extra practice problems 31–48 covering diol nomenclature, boiling points, pKₐ matching, Reimer–Tiemann vs. Kolbe, HBr/HI ether cleavage, and 2-mercaptoethanol 1,4-addition.',
        estimatedMinutes: 22,
        reagents: ['CHCl₃ / NaOH', 'conc. HBr / HI', 'NaNO₂ / HCl', 'NH₄SH', 'BH₃ / H₂O₂'],
        pdfRange: 'Chapter-End Practice Set 3 (PYQ-31 to PYQ-48)',
        steps: qSteps([
          'u9-pyq-31',
          'u9-pyq-32',
          'u9-pyq-33',
          'u9-pyq-34',
          'u9-pyq-35',
          'u9-pyq-36',
          'u9-pyq-37',
          'u9-pyq-38',
          'u9-pyq-39',
          'u9-pyq-40',
          'u9-pyq-41',
          'u9-pyq-42',
          'u9-pyq-43',
          'u9-pyq-44',
          'u9-pyq-45',
          'u9-pyq-46',
          'u9-pyq-47',
          'u9-pyq-48',
        ]),
      },
      {
        id: 'u9-ep4',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP4',
        title: 'EP4: Extra Practice Set 4 (Q49–Q65)',
        subtitle:
          'Chapter-end extra practice problems 49–65 covering fused-ring EAS rates, phenol pKₐ ordering, Williamson synthesis, Sₙ1 kinetics, carbocation ring expansion, cumene hydroperoxide, and Baeyer’s test.',
        estimatedMinutes: 22,
        reagents: ['H₃O⁺ ring expansion', 'Conc. H₂SO₄ / Δ', 'Br₂ / CS₂', 'O₂ / cumene', 'Baeyer’s KMnO₄'],
        pdfRange: 'Chapter-End Practice Set 4 (PYQ-49 to PYQ-65)',
        steps: qSteps([
          'u9-pyq-49',
          'u9-pyq-50',
          'u9-pyq-51',
          'u9-pyq-52',
          'u9-pyq-53',
          'u9-pyq-54',
          'u9-pyq-55',
          'u9-pyq-56',
          'u9-pyq-57',
          'u9-pyq-58',
          'u9-pyq-59',
          'u9-pyq-60',
          'u9-pyq-61',
          'u9-pyq-62',
          'u9-pyq-63',
          'u9-pyq-64',
          'u9-pyq-65',
        ]),
      },
      {
        id: 'u9-ep5',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP5',
        title: 'EP5: Practice Set 5 (Q66–Q85)',
        subtitle:
          'Chapter-end extra practice problems 66–85 covering phenol acidity, HI ether cleavage, Dow’s process, hydroboration–oxidation, pinacol rearrangements, and Reimer–Tiemann intermediates.',
        estimatedMinutes: 24,
        reagents: ['conc. HI', 'BH₃ / H₂O₂', 'NaOH / CHCl₃', 'PCC', 'H₃O⁺ Δ'],
        pdfRange: 'Chapter-End Practice Set 5 (PYQ-66 to PYQ-85)',
        steps: qSteps([
          'u9-pyq-66',
          'u9-pyq-67',
          'u9-pyq-68',
          'u9-pyq-69',
          'u9-pyq-70',
          'u9-pyq-71',
          'u9-pyq-72',
          'u9-pyq-73',
          'u9-pyq-74',
          'u9-pyq-75',
          'u9-pyq-76',
          'u9-pyq-77',
          'u9-pyq-78',
          'u9-pyq-79',
          'u9-pyq-80',
          'u9-pyq-81',
          'u9-pyq-82',
          'u9-pyq-83',
          'u9-pyq-84',
          'u9-pyq-85',
        ]),
      },
      {
        id: 'u9-ep6',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP6',
        title: 'EP6: Practice Set 6 (Q86–Q105)',
        subtitle:
          'Chapter-end extra practice problems 86–105 covering cyclic ether cleavages, Grignard sequences, Kolbe & Fries rearrangements, dehydration stereochemistry, and selective alcohol oxidations.',
        estimatedMinutes: 24,
        reagents: ['RMgX / H₃O⁺', 'anhyd. AlCl₃', 'conc. H₂SO₄', 'NaBH₄', 'CrO₃'],
        pdfRange: 'Chapter-End Practice Set 6 (PYQ-86 to PYQ-105)',
        steps: qSteps([
          'u9-pyq-86',
          'u9-pyq-87',
          'u9-pyq-88',
          'u9-pyq-89',
          'u9-pyq-90',
          'u9-pyq-91',
          'u9-pyq-92',
          'u9-pyq-93',
          'u9-pyq-94',
          'u9-pyq-95',
          'u9-pyq-96',
          'u9-pyq-97',
          'u9-pyq-98',
          'u9-pyq-99',
          'u9-pyq-100',
          'u9-pyq-101',
          'u9-pyq-102',
          'u9-pyq-103',
          'u9-pyq-104',
          'u9-pyq-105',
        ]),
      },
      {
        id: 'u9-ep7',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP7',
        title: 'EP7: Practice Set 7 (Q106–Q125)',
        subtitle:
          'Chapter-end extra practice problems 106–125 covering epoxide openings, phenolic EAS selectivity, Williamson syntheses, hydride reductions, and Lucas/iodoform distinctions.',
        estimatedMinutes: 24,
        reagents: ['Oxiranes', 'Williamson Sₙ2', 'I₂ / NaOH', 'LiAlH₄', 'Br₂ / CS₂'],
        pdfRange: 'Chapter-End Practice Set 7 (PYQ-106 to PYQ-125)',
        steps: qSteps([
          'u9-pyq-106',
          'u9-pyq-107',
          'u9-pyq-108',
          'u9-pyq-109',
          'u9-pyq-110',
          'u9-pyq-111',
          'u9-pyq-112',
          'u9-pyq-113',
          'u9-pyq-114',
          'u9-pyq-115',
          'u9-pyq-116',
          'u9-pyq-117',
          'u9-pyq-118',
          'u9-pyq-119',
          'u9-pyq-120',
          'u9-pyq-121',
          'u9-pyq-122',
          'u9-pyq-123',
          'u9-pyq-124',
          'u9-pyq-125',
        ]),
      },
      {
        id: 'u9-ep8',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP8',
        title: 'EP8: Practice Set 8 (Q126–Q145)',
        subtitle:
          'Chapter-end extra practice problems 126–145 covering stereochemical dehydration, enol-ether HBr additions, intramolecular Friedel–Crafts lactonization, and phenolic O-methylation.',
        estimatedMinutes: 24,
        reagents: ['HBr', 'K₂CO₃ / CH₃I', 'AlCl₃', 'CH₃MgBr', 'PBr₃'],
        pdfRange: 'Chapter-End Practice Set 8 (PYQ-126 to PYQ-145)',
        steps: qSteps([
          'u9-pyq-126',
          'u9-pyq-127',
          'u9-pyq-128',
          'u9-pyq-129',
          'u9-pyq-130',
          'u9-pyq-131',
          'u9-pyq-132',
          'u9-pyq-133',
          'u9-pyq-134',
          'u9-pyq-135',
          'u9-pyq-136',
          'u9-pyq-137',
          'u9-pyq-138',
          'u9-pyq-139',
          'u9-pyq-140',
          'u9-pyq-141',
          'u9-pyq-142',
          'u9-pyq-143',
          'u9-pyq-144',
          'u9-pyq-145',
        ]),
      },
      {
        id: 'u9-ep9',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP9',
        title: 'EP9: Practice Set 9 (Q146–Q165)',
        subtitle:
          'Chapter-end extra practice problems 146–165 covering substituted phenol pKₐ trends, ether HBr/HI regioselectivity, cumene process, and classic functional-group tests.',
        estimatedMinutes: 24,
        reagents: ['conc. HI', 'FeCl₃', 'dil. HNO₃', 'O₂ / H⁺', 'Na / EtOH'],
        pdfRange: 'Chapter-End Practice Set 9 (PYQ-146 to PYQ-165)',
        steps: qSteps([
          'u9-pyq-146',
          'u9-pyq-147',
          'u9-pyq-148',
          'u9-pyq-149',
          'u9-pyq-150',
          'u9-pyq-151',
          'u9-pyq-152',
          'u9-pyq-153',
          'u9-pyq-154',
          'u9-pyq-155',
          'u9-pyq-156',
          'u9-pyq-157',
          'u9-pyq-158',
          'u9-pyq-159',
          'u9-pyq-160',
          'u9-pyq-161',
          'u9-pyq-162',
          'u9-pyq-163',
          'u9-pyq-164',
          'u9-pyq-165',
        ]),
      },
      {
        id: 'u9-ep10',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP10',
        title: 'EP10: Practice Set 10 (Q166–Q182)',
        subtitle:
          'Chapter-end extra practice problems 166–182 covering KBr/KBrO₃ bromination, Lucas kinetics, Kolbe carboxylation, picric acid, Reimer–Tiemann :CCl₂, PCC selectivity, and dehydration mechanisms.',
        estimatedMinutes: 20,
        reagents: ['KBr + KBrO₃', 'ZnCl₂ / HCl', 'NaOH + CO₂', ':CCl₂', 'PCC'],
        pdfRange: 'Chapter-End Practice Set 10 (PYQ-166 to PYQ-182)',
        steps: qSteps([
          'u9-pyq-166',
          'u9-pyq-167',
          'u9-pyq-168',
          'u9-pyq-169',
          'u9-pyq-170',
          'u9-pyq-171',
          'u9-pyq-172',
          'u9-pyq-173',
          'u9-pyq-174',
          'u9-pyq-175',
          'u9-pyq-176',
          'u9-pyq-177',
          'u9-pyq-178',
          'u9-pyq-179',
          'u9-pyq-180',
          'u9-pyq-181',
          'u9-pyq-182',
        ]),
      },
      {
        id: 'u9-ep11',
        unitId: 'unit-9',
        kind: 'practice',
        availability: 'available',
        code: 'EP11',
        title: 'EP11: Numerical & Multi (Q183–Q197)',
        subtitle:
          'Chapter-end numerical-value & multi-correct capstone problems 183–197 covering Zn-dust stoichiometry, acetal-protected syntheses, bicyclic hyperconjugation, Grignard equivalents, and multi-select chemoselectivity.',
        estimatedMinutes: 24,
        reagents: ['Zn / Δ', 'Acetal + CH₃MgI', 'HBr rearrangement', 'Excess RMgX', 'Br₂ / H₂O'],
        pdfRange: 'Chapter-End Practice Set 11 (PYQ-183 to PYQ-197)',
        steps: qSteps([
          'u9-pyq-183',
          'u9-pyq-184',
          'u9-pyq-185',
          'u9-pyq-186',
          'u9-pyq-187',
          'u9-pyq-188',
          'u9-pyq-189',
          'u9-pyq-190',
          'u9-pyq-191',
          'u9-pyq-192',
          'u9-pyq-193',
          'u9-pyq-194',
          'u9-pyq-195',
          'u9-pyq-196',
          'u9-pyq-197',
        ]),
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 2 · ALDEHYDES, KETONES & CARBOXYLIC ACIDS
  // UNIT 1 · HEATING EFFECTS & DECARBOXYLATION (Q1–Q60 + p.45 MCQ LIVE)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c2-unit-1',
    chapterId: 'chem-carbonyl',
    index: 1,
    title: 'Heating Effects & Decarboxylation',
    subtitle:
      '6-MCTS β-keto & malonic decarboxylation, Bredt’s rule, O–M–S–G–A–P dicarboxylic acids & α–β–γ–δ hydroxy/amino acid cyclizations.',
    accentHex: '#0F766E',
    pdfScope: 'Q1–Q60 (All Heating Effects)',
    nodes: [
      {
        id: 'c2-u1-l1',
        unitId: 'c2-unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.1',
        title: 'β-Keto, Malonic & Bredt’s Rule',
        subtitle:
          'Six-membered cyclic decarboxylation, isolated vs β-keto gem-diacids, Bredt-locked bridgeheads & stereoisomer retro-counts.',
        estimatedMinutes: 8,
        reagents: ['Δ (gentle)', 'β-keto —COOH', 'Malonic pair', 'Bredt bridgehead'],
        pdfRange: 'Q1–Q2, Q5–Q6, Q10, Q12, Q27–Q28',
        steps: [
          teachStep('teach-c2-1-1'),
          weStep('we-c2-1-1'),
          ...qSteps([
            'c2-q1-beta-keto-cyclohex',
            'c2-q2-tetra-beta-keto',
            'c2-q5-bredt-norbornanone',
            'c2-q6-malonic-chiral',
            'c2-q10-malonic-acid',
            'c2-q12-c2-c4-tetracarboxy',
            'c2-q27-retro-2me-cyclohex',
            'c2-q28-retro-deuterio-cyclohex',
          ]),
        ],
      },
      {
        id: 'c2-u1-l2',
        unitId: 'c2-unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.2',
        title: 'β,γ-Shifts, α-EWGs & Aromatics',
        subtitle:
          'Double-bond migration cascades, nitro vs nitroso tautomers, salicylic & triaminotrimesic acids, Hammick pyridine loss & alkene retro-counts.',
        estimatedMinutes: 10,
        reagents: ['β,γ C=C', 'O₂N / ON—CH₂—COOH', 'Picolinic', 'H₃O⁺ / Δ'],
        pdfRange: 'Q4, Q7–Q9, Q11, Q13–Q16, Q29–Q30',
        steps: [
          teachStep('teach-c2-1-2'),
          weStep('we-c2-1-2'),
          ...qSteps([
            'c2-q4-imine-decarboxylation',
            'c2-q7-bg-alkene-shift',
            'c2-q8-nitroacetic-acid',
            'c2-q9-nitrosoacetic-acid',
            'c2-q11-cyclohexene-diacid',
            'c2-q13-salicylic-acid',
            'c2-q14-phenylacetic-acid',
            'c2-q15-triaminotrimesic',
            'c2-q16-picolinic-hammick',
            'c2-q29-retro-bg-alkene-7',
            'c2-q30-cascade-6co2',
          ]),
        ],
      },
      {
        id: 'c2-u1-l3',
        unitId: 'c2-unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.3',
        title: 'Tandem H₃O⁺ & O₃ / H₂O₂ Cleavage',
        subtitle:
          'Unmasking esters, nitriles, imines & anhydrides, oxidative ozonolysis decarboxylation, glycidic acid & quinoline → nicotinic acid.',
        estimatedMinutes: 10,
        reagents: ['H₃O⁺ / Δ', 'O₃ / H₂O₂, Δ', 'Na / liq. NH₃', 'KMnO₄ / Δ'],
        pdfRange: 'Q3, Q17–Q26',
        steps: [
          teachStep('teach-c2-1-3'),
          weStep('we-c2-1-3'),
          ...qSteps([
            'c2-q3-bis-anhydride',
            'c2-q17-naphthalene-ozonolysis',
            'c2-q18-triene-ozonolysis',
            'c2-q19-bicyclopentylidene',
            'c2-q20-hepta-triene-co2',
            'c2-q21-anthracene-birch-ozon',
            'c2-q22-ester-imine-nitrile',
            'c2-q23-glycidic-acid',
            'c2-q24-quinoline-kmno4',
            'c2-q25-cyano-ester-propanoate',
            'c2-q26-cyano-keto-ester',
          ]),
        ],
      },
      {
        id: 'c2-u1-l4',
        unitId: 'c2-unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.4',
        title: 'Dicarboxylic Acids (O–M–S–G–A–P)',
        subtitle:
          'Oxalic through pimelic chain-length rules, rigid cis/trans & ortho/meta locks, cyclobutane diacids, and trans-cyclohexane closure.',
        estimatedMinutes: 12,
        reagents: ['Δ (gentle/strong)', 'KCN → H₃O⁺', 'KMnO₄ / Δ', 'cis vs trans'],
        pdfRange: 'Q31–Q45',
        steps: [
          teachStep('teach-c2-1-4'),
          weStep('we-c2-1-4'),
          ...qSteps([
            'c2-q31-oxalic-acid',
            'c2-q32-malonic-acid-dicarb',
            'c2-q33-succinic-acid',
            'c2-q34-adipic-acid',
            'c2-q35-phthalic-acid',
            'c2-q36-cyclobutane-triacid',
            'c2-q37-cis-cyclohexane-diacid',
            'c2-q38-c4h4o4-isomers',
            'c2-q39-cyclobutane-13-diacid',
            'c2-q40-ethane-tetraacid',
            'c2-q41-trans-cyclohexane-diacid',
            'c2-q42-pimelic-acid',
            'c2-q43-dichloropropane-seq',
            'c2-q44-cyclohexane-adipic',
            'c2-q45-isophthalic-acid',
          ]),
        ],
      },
      {
        id: 'c2-u1-l5',
        unitId: 'c2-unit-1',
        kind: 'lesson',
        availability: 'available',
        code: '1.5',
        title: 'Hydroxy & Amino Acids (α–β–γ–δ)',
        subtitle:
          'Lactides & diketopiperazines, β-eliminations, γ/δ lactones & lactams, LiAlH₄ vs LiBH₄ vs BH₃ selectivity, coumarin & fixed stereocenters.',
        estimatedMinutes: 14,
        reagents: ['Δ (−H₂O / −NH₃)', 'LiAlH₄ / LiBH₄', 'BH₃', 'AgCN → H₃O⁺'],
        pdfRange: 'Q46–Q60 & p. 45 MCQ',
        steps: [
          teachStep('teach-c2-1-5'),
          weStep('we-c2-1-5'),
          ...qSteps([
            'c2-q46-lactic-acid-lactide',
            'c2-q47-beta-hydroxy-acid',
            'c2-q48-gamma-hydroxy-acid',
            'c2-q49-delta-hydroxy-acid',
            'c2-q50-melilotic-acid',
            'c2-q51-alanine-diketopiperazine',
            'c2-q52-beta-amino-acid',
            'c2-q53-delta-amino-acid',
            'c2-p45-cyclopentene-lactone',
            'c2-q54-isocyanide-nitrile',
            'c2-q55-lialh4-phthalan',
            'c2-q56-libh4-phthalide',
            'c2-q57-bh3-lactam',
            'c2-q58-coumarinic-coumaric',
            'c2-q59-agcn-lactam-synth',
            'c2-q60-fixed-stereo-lactide',
          ]),
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 2 · UNIT 2 · NUCLEOPHILIC ADDITION FOUNDATIONS (Rate + Q69–Q118)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c2-unit-2',
    chapterId: 'chem-carbonyl',
    index: 2,
    title: 'Nucleophilic Addition Foundations',
    subtitle:
      'Rate order (Bürgi–Dunitz & resonance), NaHSO₃ crystallization, HCN/Kiliani–Fischer, acetals/dithiolanes, sugar cyclization & hydration/Mozingo.',
    accentHex: '#0F766E',
    pdfScope: 'Rate (a)–(g) & Q69–Q118 (57 Problems)',
    nodes: [
      {
        id: 'c2-u2-l1',
        unitId: 'c2-unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.1',
        title: 'Carbonyl NAR Rate Order',
        subtitle:
          'Bürgi–Dunitz 107° trajectory, steric + electronic control, acyl halide-to-amide ladder, para-benzaldehydes & 5-substituted phthalic anhydrides.',
        estimatedMinutes: 8,
        reagents: ['Nu⁻ attack', 'Bürgi–Dunitz 107°', 'σ/resonance', 'Anhydride regio'],
        pdfRange: 'Rate Problems (a)–(g)',
        steps: [
          teachStep('teach-c2-2-1'),
          weStep('we-c2-2-1'),
          ...qSteps([
            'c2-u2-r1-ald-vs-ketone',
            'c2-u2-r2-acyl-ladder',
            'c2-u2-r3-para-benzaldehydes',
            'c2-u2-r4-ald-ketone-cross',
            'c2-u2-r5-phthalic-anhydrides',
            'c2-u2-r6-aliphatic-series',
            'c2-u2-r7-aryl-series',
          ]),
        ],
      },
      {
        id: 'c2-u2-l2',
        unitId: 'c2-unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.2',
        title: 'NaHSO₃ Adducts & Purification',
        subtitle:
          'Proton-transfer S-attack equilibrium, crystalline bisulphite precipitation, aqueous acid/base regeneration, pentan-3-one steric cutoff & D-Glucose.',
        estimatedMinutes: 8,
        reagents: ['NaHSO₃', 'H₃O⁺ or Na₂CO₃', 'Et₂C=O steric cutoff', 'D-Glucose'],
        pdfRange: 'Q69–Q75',
        steps: [
          teachStep('teach-c2-2-2'),
          weStep('we-c2-2-2'),
          ...qSteps([
            'c2-q69-acetaldehyde-nahso3',
            'c2-q70-butanone-nahso3-regen',
            'c2-q71-cyclohexanone-nahso3',
            'c2-q72-mixture-sep-nahso3',
            'c2-q73-d-glucose-nahso3',
            'c2-q74-haworth-glucose-nahso3',
            'c2-q75-acetone-nahso3-hcn',
          ]),
        ],
      },
      {
        id: 'c2-u2-l3',
        unitId: 'c2-unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.3',
        title: 'HCN, Cyanohydrins & Kiliani–Fischer',
        subtitle:
          'Catalytic NaCN/KCN cyanide rate acceleration, Tiffeneau–Demjanov ring expansion, α-hydroxy acid hydrolysis, Kiliani–Fischer epimers & lactide formation.',
        estimatedMinutes: 10,
        reagents: ['HCN / NaCN', 'LiAlH₄ → HNO₂', 'H₃O⁺', 'DIBAL-H'],
        pdfRange: 'Q76–Q83',
        steps: [
          teachStep('teach-c2-2-3'),
          weStep('we-c2-2-3'),
          ...qSteps([
            'c2-q76-ethanal-hcn',
            'c2-q77-butanone-hcn-h3o',
            'c2-q78-cyclohexanone-demjanov',
            'c2-q79-lactic-acid-precursor',
            'c2-q80-d-glucose-hcn',
            'c2-q81-d-fructose-hcn',
            'c2-q82-d-ribose-kiliani-fischer',
            'c2-q83-propanal-hcn-h3o-heat',
          ]),
        ],
      },
      {
        id: 'c2-u2-l4',
        unitId: 'c2-unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.4',
        title: 'Acetals, Ketals, Diols & Thioacetals',
        subtitle:
          'Oxocarbenium-RDS acetalization rates, intramolecular 5/6-membered chelation, dithiolanes, catechol, pentaerythritol spiro[5.5] & glycerol isomer counts.',
        estimatedMinutes: 14,
        reagents: ['ROH / dry HCl', '(CH₂OH)₂ / H⁺', 'HSCH₂CH₂SH / H⁺', 'Glycerol'],
        pdfRange: 'Q84–Q99',
        steps: [
          teachStep('teach-c2-2-4'),
          weStep('we-c2-2-4'),
          ...qSteps([
            'c2-q84-acetaldehyde-acetal',
            'c2-q85-acetone-ketal',
            'c2-q86-rate-84-vs-85',
            'c2-q87-hcho-acetal',
            'c2-q88-pivaldehyde-acetal',
            'c2-q89-rate-87-vs-88',
            'c2-q90-acetaldehyde-isopropanol',
            'c2-q91-acetaldehyde-glycol',
            'c2-q92-rate-90-vs-91',
            'c2-q93-acetone-dithiol',
            'c2-q94-cyclohexanone-mozingo-pq',
            'c2-q95-catechol-acetal',
            'c2-q96-pentaerythritol-spiro',
            'c2-q97-neopentyl-glycol',
            'c2-q98-phenyl-diol-acetal',
            'c2-q99-glycerol-isomers',
          ]),
        ],
      },
      {
        id: 'c2-u2-l5',
        unitId: 'c2-unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.5',
        title: 'Chemoselective Protection & Sugars',
        subtitle:
          'Protecting ketones over less-reactive carbonyls vs esters, Tollens reverse aldehyde oxidation, pyranose vs furanose anomers & multi-step planning.',
        estimatedMinutes: 10,
        reagents: ['(CH₂OH)₂ / H⁺', 'RMgX / LiAlH₄', 'Tollens [Ag(NH₃)₂]⁺', 'Mutameric OH'],
        pdfRange: 'Q100–Q108',
        steps: [
          teachStep('teach-c2-2-5'),
          weStep('we-c2-2-5'),
          ...qSteps([
            'c2-q100-keto-aldehyde-grignard',
            'c2-q101-d-glucose-cyclization',
            'c2-q102-d-fructose-cyclization',
            'c2-q103-d-galactose-cyclization',
            'c2-q104-d-ribose-cyclization',
            'c2-q105-select-reduce-ketone',
            'c2-q106-keto-ester-grignard',
            'c2-q107-keto-aldehyde-reverse-mask',
            'c2-q108-keto-ester-lah',
          ]),
        ],
      },
      {
        id: 'c2-u2-l6',
        unitId: 'c2-unit-2',
        kind: 'lesson',
        availability: 'available',
        code: '2.6',
        title: 'Hydration, Umpolung & Mozingo',
        subtitle:
          'Carbonyl hydration K_eq (HCHO, cyclopropanone strain relief, chloral H-bonding, ninhydrin central site), Corey–Seebach umpolung & neutral Mozingo.',
        estimatedMinutes: 10,
        reagents: ['H₂O (K_eq)', 'HS(CH₂)₃SH / BuLi', 'HgCl₂ / H₂O', 'H₂ / Raney Ni'],
        pdfRange: 'Q109–Q118',
        steps: [
          teachStep('teach-c2-2-6'),
          weStep('we-c2-2-6'),
          ...qSteps([
            'c2-q109-hcho-hydration',
            'c2-q110-acetaldehyde-hydration',
            'c2-q111-cyclopropanone-hydration',
            'c2-q112-chloral-hydrate',
            'c2-q113-ninhydrin-pqr',
            'c2-q114-umpolung-acetaldehyde',
            'c2-q115-umpolung-formaldehyde-double',
            'c2-q116-cyclohexanone-mozingo-simple',
            'c2-q117-acetophenone-mozingo',
            'c2-q118-benzophenone-mozingo',
          ]),
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 2 · UNIT 3 · NITROGEN DERIVATIVES & ENAMINES (Q119–Q143)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c2-unit-3',
    chapterId: 'chem-carbonyl',
    index: 3,
    title: 'Nitrogen Derivatives & Enamines',
    subtitle:
      'NH₂—Z additions & oxime geometry, Paal–Knorr & indole/isoquinoline cyclizations, enamine/Stork & Strecker amino acids, and osazone epimer convergence.',
    accentHex: '#0F766E',
    pdfScope: 'Q119–Q143 (25 Problems)',
    nodes: [
      {
        id: 'c2-u3-l1',
        unitId: 'c2-unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.1',
        title: 'NH₂—Z Additions & Oxime Isomers',
        subtitle:
          'pH 4.5–6.0 window, semicarbazide site selectivity, 2,4-DNP test, ozonolysis–decarboxylation tandem & C=N geometrical isomers.',
        estimatedMinutes: 8,
        reagents: ['NH₂OH / NH₂NH₂', '2,4-DNP', 'Semicarbazide', 'O₃ / H₂O₂, Δ'],
        pdfRange: 'Q119–Q121',
        steps: [
          teachStep('teach-c2-3-1'),
          weStep('we-c2-3-1'),
          ...qSteps([
            'c2-q119-nh2z-reagents',
            'c2-q120-triene-ozonolysis-nh2z',
            'c2-q121-butanone-oxime-isomers',
          ]),
        ],
      },
      {
        id: 'c2-u3-l2',
        unitId: 'c2-unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.2',
        title: 'Paal–Knorr & Aromatic Rings',
        subtitle:
          '1,4-Dicarbonyl condensation to pyrrole/furan/thiophene, 1,3-dicarbonyl pyrazoles, 1,5-dialdehyde isoquinoline, phthalazine & indole.',
        estimatedMinutes: 12,
        reagents: ['NH₃ / RNH₂', 'P₂O₅ / H⁺', 'P₄S₁₀', 'N₂H₄'],
        pdfRange: 'Q122–Q130, Q137',
        steps: [
          teachStep('teach-c2-3-2'),
          weStep('we-c2-3-2'),
          ...qSteps([
            'c2-q122-cyclobutene-paal-knorr',
            'c2-q123-paal-knorr-furan',
            'c2-q124-paal-knorr-thiophene',
            'c2-q125-indene-isoquinoline',
            'c2-q126-tetramethyldiene-pyrazole',
            'c2-q127-phthalaldehyde-phthalazine',
            'c2-q128-n-phenylpyrrole-synth',
            'c2-q129-pyrrole-amine-trap',
            'c2-q130-dimethylpyrrole-retro',
            'c2-q137-aminophenylacetaldehyde-indole',
          ]),
        ],
      },
      {
        id: 'c2-u3-l3',
        unitId: 'c2-unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.3',
        title: 'Enamines, Stork & Strecker',
        subtitle:
          '2° amine + ketone enamine selectivity, methylhydrazine kinetic N-attack, Stork α-alkylation, Strecker α-aminonitrile synthesis & reductive amination.',
        estimatedMinutes: 10,
        reagents: ['R₂NH / H⁺', 'CH₃NHNH₂', 'R—X → H₃O⁺', 'NH₄Cl / KCN → H₃O⁺'],
        pdfRange: 'Q131–Q136, Q138',
        steps: [
          teachStep('teach-c2-3-3'),
          weStep('we-c2-3-3'),
          ...qSteps([
            'c2-q131-butanone-enamine',
            'c2-q132-methylhydrazine-kinetic',
            'c2-q133-stork-enamine-alkylation',
            'c2-q134-butanone-strecker-nitrile',
            'c2-q135-pyruvic-alanine',
            'c2-q136-ketoglutaric-glutamic',
            'c2-q138-ethanal-strecker-alanine',
          ]),
        ],
      },
      {
        id: 'c2-u3-l4',
        unitId: 'c2-unit-3',
        kind: 'lesson',
        availability: 'available',
        code: '3.4',
        title: 'Osazones & Epimer Convergence',
        subtitle:
          '1 eq vs 3 eq PhNHNH₂ stoichiometry, internal C1–C2 redox driving the Amadori–osazone cascade, and why D-glucose, D-fructose & D-mannose converge.',
        estimatedMinutes: 9,
        reagents: ['1 eq PhNHNH₂', '3 eq PhNHNH₂ / Δ', '−PhNH₂, −NH₃'],
        pdfRange: 'Q139–Q143',
        steps: [
          teachStep('teach-c2-3-4'),
          weStep('we-c2-3-4'),
          ...qSteps([
            'c2-q139-glycolaldehyde-1eq',
            'c2-q140-glycolaldehyde-3eq',
            'c2-q141-d-glucose-osazone',
            'c2-q142-d-fructose-osazone',
            'c2-q143-d-mannose-osazone',
          ]),
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 2 · UNIT 4 · ALDOL, HALOFORM & CANNIZZARO (PART 1: Q144–Q212)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c2-unit-4',
    chapterId: 'chem-carbonyl',
    index: 4,
    title: 'Aldol, Haloform & Cannizzaro',
    subtitle:
      'Self aldol & retro-aldol, intramolecular & Claisen–Schmidt cyclizations, haloform/β-diketone cleavage, plus upcoming Cannizzaro, HVZ & stereocenter counts.',
    accentHex: '#0F766E',
    pdfScope: 'Q144–Q272 (Part 1: Q144–Q212)',
    nodes: [
      {
        id: 'c2-u4-l1',
        unitId: 'c2-unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.1',
        title: 'Self Aldol & Retro-Aldol',
        subtitle:
          'Enolate addition RDS, E1cB dehydration, butan-2-one & 2-methylcyclopentanone selectivity, indanones, crotonaldehyde vinylogous extension & retro-aldol disconnections.',
        estimatedMinutes: 14,
        reagents: ['dil. NaOH / Ba(OH)₂', 'Δ (E1cB)', 'Vinylogous γ-H', 'Retro-Aldol'],
        pdfRange: 'Q144–Q159',
        steps: [
          teachStep('teach-c2-4-1'),
          weStep('we-c2-4-1'),
          ...qSteps([
            'c2-q144-acetone-self-aldol',
            'c2-q145-propanal-self-aldol',
            'c2-q146-phch2cho-self-aldol',
            'c2-q147-acetophenone-self-aldol',
            'c2-q148-butanone-self-aldol',
            'c2-q149-butanal-self-aldol',
            'c2-q150-cyclohexanone-self-aldol',
            'c2-q151-indanone2-self-aldol',
            'c2-q152-indanone1-self-aldol',
            'c2-q153-me-cyclopentanone-aldol',
            'c2-q154-crotonaldehyde-polyene',
            'c2-q155-retro-acetone',
            'c2-q156-retro-acetophenone-acetone',
            'c2-q157-retro-cyclohexanone-aldol',
            'c2-q158-retro-crotonaldehyde',
            'c2-q159-retro-phch2cho',
          ]),
        ],
      },
      {
        id: 'c2-u4-l2',
        unitId: 'c2-unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.2',
        title: 'Intra- & Cross-Aldol',
        subtitle:
          '5- and 6-membered ring closures (including ozonolysis tandems, octalones, pentalenones, cyclopropanol & transannular 5,7-closures) and Claisen–Schmidt / Henry priorities.',
        estimatedMinutes: 18,
        reagents: ['NaOH, Δ', 'O₃ / Zn → NaOH', 'PhCHO / HCHO', 'CH₃NO₂ / CH₃CN'],
        pdfRange: 'Q160–Q183',
        steps: [
          teachStep('teach-c2-4-2'),
          weStep('we-c2-4-2'),
          ...qSteps([
            'c2-q160-intra-5ring',
            'c2-q161-intra-6ring-dione',
            'c2-q162-intra-5ring-acyl',
            'c2-q163-me-cyclopentene-ozonolysis',
            'c2-q164-dihydronaphthalene-ozonolysis',
            'c2-q165-bicyclic-decalone',
            'c2-q166-bicyclic-pentalenone',
            'c2-q167-ch3cho-hcho-1to1',
            'c2-q168-ch3cho-hcho-1to2',
            'c2-q169-ch3cho-hcho-1to3',
            'c2-q170-claisen-schmidt-dibenzalacetone',
            'c2-q171-phcho-propanal',
            'c2-q172-acetophenone-hcho',
            'c2-q173-acetophenone-ethanal',
            'c2-q174-ch3no2-hcho-1to1',
            'c2-q175-ch3no2-hcho-1to3',
            'c2-q176-ch3cn-hcho',
            'c2-q177-alkene-ozonolysis-mesityl',
            'c2-q178-cyclopropanol-ring-open',
            'c2-q179-isobutyraldehyde-hcho',
            'c2-q180-three-way-ch3cho-hcho-phcho',
            'c2-q181-three-way-ch3cho-hcho-acetone',
            'c2-q182-cycloheptanolone-transannular',
            'c2-q183-cyclodecanedione-transannular',
          ]),
        ],
      },
      {
        id: 'c2-u4-l3',
        unitId: 'c2-unit-4',
        kind: 'lesson',
        availability: 'available',
        code: '4.3',
        title: 'Haloform & β-Diketone Cleavage',
        subtitle:
          'X₂ / NaOH & bleaching powder scope, active —CH₂— cleavage in β-diketones and dimedone, negative acid/ester traps, 2°/EtOH oxidations & stoichiometry.',
        estimatedMinutes: 20,
        reagents: ['I₂ / NaOH', 'Br₂ / NaOH', 'CaOCl₂', '3 X₂ : 4 NaOH'],
        pdfRange: 'Q184–Q212',
        steps: [
          teachStep('teach-c2-4-3'),
          weStep('we-c2-4-3'),
          ...qSteps([
            'c2-q184-acetone-bromoform',
            'c2-q185-butanone-iodoform',
            'c2-q186-ethanal-iodoform',
            'c2-q187-propanal-no-haloform',
            'c2-q188-acetophenone-iodoform',
            'c2-q189-chloroacetone-chloroform',
            'c2-q190-trichloroacetone-bleaching',
            'c2-q191-pentane24dione-haloform',
            'c2-q192-heptane35dione-haloform',
            'c2-q193-cyclohexane13dione-haloform',
            'c2-q194-dimedone-haloform',
            'c2-q195-33dimethylpentane24dione',
            'c2-q196-beta-ketoester-no-haloform',
            'c2-q197-ethylacetate-no-haloform',
            'c2-q198-acetylchloride-no-haloform',
            'c2-q199-aceticacid-no-haloform',
            'c2-q200-triacetylmethane',
            'c2-q201-ethanolic-nacl-electrolysis',
            'c2-q202-pentan3one-no-haloform',
            'c2-q203-pyruvic-acid-haloform',
            'c2-q204-isopropanol-haloform',
            'c2-q205-ethanol-haloform',
            'c2-q206-2butanol-haloform',
            'c2-q207-1phenylethanol-haloform',
            'c2-q208-pentane24diol-haloform',
            'c2-q209-pinacolyl-alcohol-haloform',
            'c2-q210-cac2-11step-stoich',
            'c2-q211-acetone-br2-stoich',
            'c2-q212-lactic-acid-haloform',
          ]),
        ],
      },
      {
        id: 'c2-u4-l4',
        unitId: 'c2-unit-4',
        kind: 'lesson',
        availability: 'upcoming',
        code: '4.4',
        title: 'Cannizzaro & Cross-Cannizzaro',
        subtitle:
          'Conc. NaOH hydride transfer, isotopic D₂O / OD⁻ / ¹⁸O labeling, intramolecular glyoxal & keto-aldehyde shifts, and 2-methylpropanal exception.',
        estimatedMinutes: 14,
        reagents: ['50% NaOH', 'NaOD / D₂O', 'HCHO (H⁻ donor)', 'ArCHO'],
        pdfRange: 'Q213–Q232',
        steps: [],
        upcomingTopics: ['Hydride transfer RDS', 'Cross-Cannizzaro w/ HCHO', 'Intramolecular glyoxals'],
      },
      {
        id: 'c2-u4-l5',
        unitId: 'c2-unit-4',
        kind: 'lesson',
        availability: 'upcoming',
        code: '4.5',
        title: 'Perkin, Knoevenagel, HVZ & Hunsdiecker',
        subtitle:
          'Aromatic anhydride condensations, active-methylene malonic closures, α-bromination of acids via PBr₃/Br₂, and Ag-carboxylate halogenative decarboxylation.',
        estimatedMinutes: 14,
        reagents: ['Ac₂O / AcONa', 'Base / CH₂(CO₂Et)₂', 'X₂ / Red P', 'Ag⁺ / Br₂'],
        pdfRange: 'Q233–Q254',
        steps: [],
        upcomingTopics: ['Perkin cinnamic acids', 'HVZ α-halo acids', 'Borodin–Hunsdiecker'],
      },
      {
        id: 'c2-u4-l6',
        unitId: 'c2-unit-4',
        kind: 'lesson',
        availability: 'upcoming',
        code: '4.6',
        title: 'Named Reaction Synthesis & Stereocenters',
        subtitle:
          'Benzoin, Reformatsky, Darzens, Wittig & stereochemical counts across aldol and haloform sequences.',
        estimatedMinutes: 14,
        reagents: ['CN⁻', 'Zn / BrCH₂CO₂R', 'PPh₃=CHR', 'Chiral / Meso counts'],
        pdfRange: 'Q255–Q272',
        steps: [],
        upcomingTopics: ['Wittig & Reformatsky', 'Darzens glycidic esters', 'Stereoisomer tallies'],
      },
    ],
  },
];

export const ALL_COURSE_NODES: readonly CourseNode[] = COURSE_UNITS.flatMap(
  (u) => u.nodes
);

export const PLAYABLE_COURSE_NODES: readonly CourseNode[] =
  ALL_COURSE_NODES.filter((n) => n.availability === 'available');

export function getCourseNodeById(nodeId: string): CourseNode | undefined {
  return ALL_COURSE_NODES.find((n) => n.id === nodeId);
}

export function getUnitById(unitId: string): CourseUnit | undefined {
  return COURSE_UNITS.find((u) => u.id === unitId);
}

export function getChapterById(chapterId: string): CourseChapter | undefined {
  return COURSE_CHAPTERS.find((c) => c.id === chapterId);
}

export function getChapterIdForUnit(unitId: string): string {
  const unit = getUnitById(unitId);
  if (unit?.chapterId) return unit.chapterId;
  const chapter = COURSE_CHAPTERS.find((c) => c.unitIds.includes(unitId));
  return chapter?.id ?? 'chem-ape';
}

export function getUnitsForChapter(chapterId: string): CourseUnit[] {
  const chapter = getChapterById(chapterId);
  if (!chapter) return [...COURSE_UNITS];
  const idSet = new Set(chapter.unitIds);
  return COURSE_UNITS.filter(
    (u) => u.chapterId === chapterId || idSet.has(u.id)
  );
}

export function getNodesForChapter(
  chapterId: string,
  playableOnly = false
): CourseNode[] {
  const nodes = getUnitsForChapter(chapterId).flatMap((u) => u.nodes);
  return playableOnly ? nodes.filter((n) => n.availability === 'available') : nodes;
}

export function getNextPlayableNode(currentNodeId: string): CourseNode | null {
  const idx = PLAYABLE_COURSE_NODES.findIndex((n) => n.id === currentNodeId);
  if (idx < 0 || idx >= PLAYABLE_COURSE_NODES.length - 1) return null;
  return PLAYABLE_COURSE_NODES[idx + 1];
}

export function getNodeQuestionIds(node: CourseNode): string[] {
  return node.steps
    .filter((s): s is QuestionStep => s.type === 'question')
    .map((s) => s.questionId);
}

export function getNodeWorkedExampleIds(node: CourseNode): string[] {
  return node.steps
    .filter((s): s is WorkedExampleStep => s.type === 'worked-example')
    .map((s) => s.workedExampleId);
}

export function getNodeTeachLessonIds(node: CourseNode): string[] {
  return node.steps
    .filter((s): s is ConceptStep => s.type === 'concept')
    .map((s) => s.teachLessonId);
}

export function filterNodesByQuery(
  nodes: readonly CourseNode[],
  rawQuery: string
): CourseNode[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [...nodes];
  return nodes.filter((node) => {
    const teachText = getNodeTeachLessonIds(node)
      .map((id) => {
        const t = TEACH_LESSONS[id];
        return t ? `${t.title} ${t.ruleSummary}` : '';
      })
      .join(' ');
    const weTitles = getNodeWorkedExampleIds(node)
      .map((id) => LESSON_WORKED_EXAMPLES[id]?.title ?? '')
      .join(' ');
    const questionText = getNodeQuestionIds(node)
      .map((id) => {
        const item = QUESTION_BY_ID[id];
        return item ? `${item.pdfNumber} ${item.title}` : '';
      })
      .join(' ');
    const haystack = [
      node.code,
      node.title,
      node.subtitle,
      node.pdfRange,
      ...node.reagents,
      ...(node.upcomingTopics ?? []),
      teachText,
      weTitles,
      questionText,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
