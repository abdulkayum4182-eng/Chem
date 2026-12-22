import React from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  PLAYABLE_COURSE_NODES,
  QUESTION_BY_ID,
  getNodeQuestionIds,
} from '../data/courseGraph';

export interface MistakeReviewViewProps {
  mistakeIds: readonly string[];
  onStartReviewAll: () => void;
  onStartSingleQuestion: (questionId: string) => void;
  onReturnToPath: () => void;
}

export const MistakeReviewView: React.FC<MistakeReviewViewProps> = ({
  mistakeIds,
  onStartReviewAll,
  onStartSingleQuestion,
  onReturnToPath,
}) => {
  const items = mistakeIds
    .map((id) => {
      const q = QUESTION_BY_ID[id];
      if (!q) return null;
      const sourceNode = PLAYABLE_COURSE_NODES.find((n) =>
        getNodeQuestionIds(n).includes(id)
      );
      return { question: q, sourceNode };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div
      data-testid="mistake-review-view"
      className="mx-auto w-full max-w-[960px] px-4 pt-8 pb-20 sm:px-8"
    >
      <section className="wv-card rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
              Practice Again
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Review Mistakes
            </h1>
            <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Problems you miss stay right here until you solve them cleanly in a review session.
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={onStartReviewAll}
              data-testid="start-mistake-review-btn"
              className="theme-btn-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Practice All ({items.length})</span>
            </button>
          )}
        </div>
      </section>

      {items.length === 0 ? (
        <div
          data-testid="mistake-empty-state"
          className="wv-card mt-6 rounded-[26px] p-10 text-center"
        >
          <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--accent-teal)]" />
          <h2 className="mt-3 text-lg font-extrabold text-[var(--text-primary)]">
            All caught up
          </h2>
          <p className="mx-auto mt-1.5 max-w-[48ch] text-sm text-[var(--text-secondary)]">
            Whenever you miss a problem in any lesson, it appears here so you can come back and master it.
          </p>
          <button
            type="button"
            onClick={onReturnToPath}
            className="wv-btn mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-[var(--accent-sky)] focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
          >
            <span>Return to Course Path</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <ul className="mt-6 space-y-3" aria-label="Problems to review">
          {items.map(({ question, sourceNode }) => (
            <li key={question.id}>
              <div className="wv-card flex flex-col justify-between gap-4 rounded-[22px] p-5 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                    {sourceNode && (
                      <span className="font-bold text-[var(--accent-teal)]">
                        {sourceNode.code} · {sourceNode.title}
                      </span>
                    )}
                    <span aria-hidden="true" className="text-[var(--border-strong)]">
                      ·
                    </span>
                    <span>
                      {question.mode === 'numerical'
                        ? 'Numerical Value'
                        : question.mode === 'multiple'
                          ? 'Multiple Correct'
                          : 'Single Correct'}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm font-semibold text-[var(--text-primary)]">
                    {question.prompt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartSingleQuestion(question.id)}
                  data-testid={`review-single-${question.id}`}
                  className="wv-btn inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[var(--accent-crimson)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
                >
                  <span>Retry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
