import {
  evaluateMcqAttempt,
  type McqEvaluation,
  type McqOption,
  type McqOptionLetter,
  type McqQuestion,
} from './mcqQuestionsData';

export const DISPLAY_LETTERS: readonly McqOptionLetter[] = ['A', 'B', 'C', 'D'];

export interface ShuffledOptionItem {
  /** Letter shown to the learner in the UI (A, B, C, or D in display order) */
  displayLetter: McqOptionLetter;
  /** Original letter in the underlying question bank */
  originalLetter: McqOptionLetter;
  option: McqOption;
}

export interface ShuffledQuestionView {
  items: readonly ShuffledOptionItem[];
  /** Sorted display letters corresponding to the question's true correct answers */
  correctDisplayLetters: readonly McqOptionLetter[];
  displayToOriginal: Readonly<Record<McqOptionLetter, McqOptionLetter>>;
  originalToDisplay: Readonly<Record<McqOptionLetter, McqOptionLetter>>;
}

/** Deterministic FNV-1a 32-bit hash for stable per-question option ordering */
function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministically shuffles options A–D for a question so correct answers are
 * evenly distributed across positions (eliminating the ~89% Option A bias)
 * while staying consistent across re-renders for the same question ID.
 */
export function buildShuffledQuestionView(
  question: McqQuestion
): ShuffledQuestionView {
  if (question.mode === 'numerical' || question.options.length < 4) {
    return {
      items: [],
      correctDisplayLetters: [],
      displayToOriginal: { A: 'A', B: 'B', C: 'C', D: 'D' },
      originalToDisplay: { A: 'A', B: 'B', C: 'C', D: 'D' },
    };
  }
  const indices = [0, 1, 2, 3];
  let seed = hashString(`westview-shuffle-v1:${question.id}`);

  // Fisher–Yates with xorshift32 mixing (avoids low-bit LCG periodicity)
  for (let i = indices.length - 1; i > 0; i--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const j = (seed >>> 0) % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  const displayToOriginal = {} as Record<McqOptionLetter, McqOptionLetter>;
  const originalToDisplay = {} as Record<McqOptionLetter, McqOptionLetter>;

  const items: ShuffledOptionItem[] = indices.map((origIdx, dispIdx) => {
    const opt = question.options[origIdx];
    const displayLetter = DISPLAY_LETTERS[dispIdx];
    displayToOriginal[displayLetter] = opt.letter;
    originalToDisplay[opt.letter] = displayLetter;
    return {
      displayLetter,
      originalLetter: opt.letter,
      option: opt,
    };
  });

  const correctDisplayLetters = question.correctLetters
    .map((orig) => originalToDisplay[orig])
    .sort(
      (a, b) => DISPLAY_LETTERS.indexOf(a) - DISPLAY_LETTERS.indexOf(b)
    );

  return {
    items,
    correctDisplayLetters,
    displayToOriginal,
    originalToDisplay,
  };
}

/**
 * Evaluates a learner's selected display letters (e.g. ['B']) against the
 * question's true answer key, returning option feedback states keyed by
 * DISPLAY letter so the UI highlights the exact shuffled buttons.
 */
export function evaluateShuffledAttempt(
  question: McqQuestion,
  view: ShuffledQuestionView,
  selectedDisplayLetters: readonly McqOptionLetter[]
): McqEvaluation {
  const selectedOriginals = selectedDisplayLetters.map(
    (d) => view.displayToOriginal[d]
  );
  const rawEval = evaluateMcqAttempt(question, selectedOriginals);

  const mappedStates: Record<McqOptionLetter, 'correct' | 'wrong' | 'missed' | 'neutral'> =
    {
      A: 'neutral',
      B: 'neutral',
      C: 'neutral',
      D: 'neutral',
    };

  for (const item of view.items) {
    mappedStates[item.displayLetter] = rawEval.optionStates[item.originalLetter];
  }

  return {
    isCorrect: rawEval.isCorrect,
    optionStates: mappedStates,
  };
}
