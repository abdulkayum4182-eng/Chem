import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Highlighter,
  Pin,
  Trash2,
  X,
} from 'lucide-react';
import {
  PAGE2_MCQ_QUESTIONS,
  PAGE2_MCQ_TOPICS,
} from '../data/page2ReductionData';
import {
  PAGE3_MCQ_QUESTIONS,
  PAGE3_MCQ_TOPICS,
} from '../data/page3OxidationData';
import {
  DECK_PALETTE as P,
  type AppPage,
} from '../data/reductionDeckData';
import type { StudyAnnotationsState } from '../data/studyAnnotations';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  getAdjacentSectionId,
  getSectionById,
  type SectionId,
} from '../data/wolffKishnerGeometry';
import { playSoftClick } from '../utils/soundEngine';
import { DiagramFooterNotes, DiagramHeader } from './DiagramSupportSections';
import { Inspect3DModal } from './Inspect3DModal';
import { McqPracticeSection } from './McqPracticeSection';
import { Page2MetalAndDeoxySections } from './Page2MetalAndDeoxySections';
import { Page3OxidationSections } from './Page3OxidationSections';
import { ReactionDiagram } from './ReactionDiagram';
import { ReductionGuidePage } from './ReductionGuidePage';
import { SmilesStructureView } from './SmilesStructureView';

export type NotesTab = AppPage | 'pins';

export interface ReferenceNotesViewProps {
  initialPage?: NotesTab;
  initial3DOpen?: boolean;
  annotationsState: StudyAnnotationsState;
  onJumpToLessonStep: (lessonId: string, stepIndex: number) => void;
  onDeleteAnnotation: (annotationId: string) => void;
  onRemoveBookmark: (lessonId: string, stepIndex: number) => void;
}

export const ReferenceNotesView: React.FC<ReferenceNotesViewProps> = ({
  initialPage = 1,
  initial3DOpen = false,
  annotationsState,
  onJumpToLessonStep,
  onDeleteAnnotation,
  onRemoveBookmark,
}) => {
  const [currentTab, setCurrentTab] = useState<NotesTab>(initialPage);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [is3DOpen, setIs3DOpen] = useState<boolean>(initial3DOpen);

  const switchTab = (tab: NotesTab) => {
    playSoftClick();
    setCurrentTab(tab);
    setActiveSection(null);
    setIs3DOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (currentTab !== 2 || is3DOpen) return;
      if (event.key === 'Escape') {
        setActiveSection(null);
      } else if (event.key === 'ArrowRight') {
        setActiveSection((prev) => getAdjacentSectionId(prev, 1));
      } else if (event.key === 'ArrowLeft') {
        setActiveSection((prev) => getAdjacentSectionId(prev, -1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTab, is3DOpen]);

  const selectedInfo = getSectionById(activeSection);
  const pinnedItems = annotationsState.annotations.filter(
    (a) => a.kind === 'pin'
  );
  const highlightItems = annotationsState.annotations.filter(
    (a) => a.kind === 'highlight'
  );
  const totalSavedItems =
    annotationsState.annotations.length + annotationsState.bookmarks.length;

  return (
    <div
      data-testid="reference-notes-view"
      className="mx-auto w-full max-w-[1140px] px-4 pt-6 pb-16 sm:px-8"
    >
      {/* Reaction Reference & Study Margin Shelf Switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="font-mono text-xs font-extrabold tracking-wide text-[var(--accent-crimson)] uppercase">
            Alcohols, Phenols &amp; Ethers
          </p>
          <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
            Visual Reaction Sheets, Mechanisms &amp; Saved Study Margin
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Select reaction note section"
        >
          {(
            [
              { tab: 'pins' as NotesTab, label: `Saved Bookmarks (${totalSavedItems})` },
              { tab: 1 as NotesTab, label: '1. Grignards & Hydrides' },
              { tab: 2 as NotesTab, label: '2. Metals & 3D Wolff–Kishner' },
              { tab: 3 as NotesTab, label: '3. Alcohol & Ketone Oxidations' },
            ] as const
          ).map((item) => (
            <button
              key={String(item.tab)}
              type="button"
              onClick={() => switchTab(item.tab)}
              aria-pressed={currentTab === item.tab}
              data-testid={`notes-part-${item.tab}`}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
                currentTab === item.tab
                  ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-xs'
                  : 'theme-btn text-[var(--text-secondary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* SAVED BOOKMARKS & STUDY NOTES SHELF */}
      {currentTab === 'pins' && (
        <div data-testid="notes-pins-panel" className="space-y-8">
          {totalSavedItems === 0 ? (
            <div className="theme-card rounded-[28px] p-8 text-center sm:p-10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
                <BookmarkCheck className="h-6 w-6" />
              </div>
              <h1 className="mt-4 text-xl font-extrabold text-[var(--text-primary)]">
                No Saved Bookmarks Yet
              </h1>
              <p className="mx-auto mt-2 max-w-[56ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                Tap the bookmark icon at the top of any lesson step to save a 1-click return link here.
              </p>
            </div>
          ) : (
            <>
              {/* 1. Bookmarked Steps */}
              {annotationsState.bookmarks.length > 0 && (
                <section aria-label="Bookmarked lesson steps">
                  <div className="mb-3 flex items-center gap-2">
                    <BookmarkCheck className="h-4 w-4 text-[var(--accent-teal)]" />
                    <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                      Bookmarked Steps ({annotationsState.bookmarks.length})
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {annotationsState.bookmarks.map((bm) => (
                      <div
                        key={bm.id}
                        data-testid={`saved-bookmark-${bm.id}`}
                        className="theme-card flex items-center justify-between gap-3 rounded-[20px] p-4"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            onJumpToLessonStep(bm.lessonId, bm.stepIndex)
                          }
                          className="min-w-0 flex-1 cursor-pointer text-left"
                        >
                          <p className="font-mono text-[11px] font-bold text-[var(--accent-teal)]">
                            {bm.stepLabel} · Step {bm.stepIndex + 1}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-crimson)]">
                            {bm.lessonTitle}
                          </p>
                        </button>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onJumpToLessonStep(bm.lessonId, bm.stepIndex)
                            }
                            aria-label={`Jump to ${bm.lessonTitle}`}
                            className="theme-circle-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onRemoveBookmark(bm.lessonId, bm.stepIndex)
                            }
                            aria-label={`Remove bookmark for ${bm.lessonTitle}`}
                            className="theme-circle-btn flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--accent-crimson)]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 2. Pinned Inline Explanations */}
              {pinnedItems.length > 0 && (
                <section aria-label="Pinned inline explanations">
                  <div className="mb-3 flex items-center gap-2">
                    <Pin className="h-4 w-4 text-[var(--accent-teal)]" />
                    <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                      Pinned Inline Explanations ({pinnedItems.length})
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {pinnedItems.map((ann) => (
                      <article
                        key={ann.id}
                        data-testid={`saved-pin-${ann.id}`}
                        className="theme-card flex flex-col justify-between rounded-[24px] p-5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[11px] font-bold text-[var(--accent-teal)]">
                                {ann.lessonTitle} · {ann.stepLabel}
                              </span>
                              <h3 className="mt-0.5 text-base font-extrabold text-[var(--text-primary)]">
                                {ann.lensResult?.headline || ann.quote}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => onDeleteAnnotation(ann.id)}
                              aria-label={`Delete pinned note for ${ann.quote}`}
                              className="theme-circle-btn flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--accent-crimson)]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {(ann.lensResult?.formula || ann.lensResult?.pka) && (
                            <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[11px] font-semibold">
                              {ann.lensResult.formula && (
                                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2 py-0.5 text-[var(--text-primary)]">
                                  {ann.lensResult.formula}
                                </span>
                              )}
                              {ann.lensResult.pka && (
                                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2 py-0.5 text-[var(--accent-teal)]">
                                  {ann.lensResult.pka}
                                </span>
                              )}
                            </div>
                          )}

                          {ann.lensResult?.smiles && (
                            <div className="mt-3">
                              <SmilesStructureView
                                smiles={ann.lensResult.smiles}
                                formula={ann.lensResult.formula}
                                label={ann.lensResult.headline}
                                width={220}
                                height={116}
                              />
                            </div>
                          )}

                          {ann.lensResult?.coreMeaning && (
                            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {ann.lensResult.coreMeaning}
                            </p>
                          )}

                          {ann.note && (
                            <p className="handwriting-note mt-2.5 rounded-xl border border-[var(--accent-teal)]/25 bg-[var(--accent-teal-soft)] px-3 py-2 text-sm text-[var(--text-primary)]">
                              “{ann.note}”
                            </p>
                          )}
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                          <span className="text-[11px] font-medium text-[var(--text-muted)]">
                            Pinned phrase: &ldquo;{ann.quote}&rdquo;
                          </span>
                          <button
                            type="button"
                            data-testid={`jump-pin-${ann.id}`}
                            onClick={() =>
                              onJumpToLessonStep(ann.lessonId, ann.stepIndex)
                            }
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[var(--accent-crimson)] hover:underline"
                          >
                            <span>Jump to Lesson</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* 3. Highlights (Key Rules & Exam Traps) */}
              {highlightItems.length > 0 && (
                <section aria-label="Saved highlights">
                  <div className="mb-3 flex items-center gap-2">
                    <Highlighter className="h-4 w-4 text-[var(--accent-amber)]" />
                    <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                      Highlights ({highlightItems.length})
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {highlightItems.map((ann) => (
                      <div
                        key={ann.id}
                        data-testid={`saved-hl-${ann.id}`}
                        className="theme-card flex items-start justify-between gap-3 rounded-[20px] p-4"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[11px] font-bold text-[var(--text-muted)]">
                            {ann.color === 'rose' ? 'Exam Trap' : 'Key Rule'} ·{' '}
                            {ann.lessonTitle}
                          </span>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                            <mark
                              className={
                                ann.color === 'rose'
                                  ? 'study-hl-rose text-inherit'
                                  : 'study-hl-amber text-inherit'
                              }
                            >
                              {ann.quote}
                            </mark>
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onJumpToLessonStep(ann.lessonId, ann.stepIndex)
                            }
                            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[var(--accent-crimson)] hover:underline"
                          >
                            <span>Open {ann.stepLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteAnnotation(ann.id)}
                          aria-label={`Remove highlight for ${ann.quote}`}
                          className="theme-circle-btn flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--accent-crimson)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {currentTab === 1 && (
        <ReductionGuidePage onNextPage={() => switchTab(2)} />
      )}

      {currentTab === 2 && (
        <div className="space-y-12">
          <header className="px-1">
            <p className="font-mono text-xs font-bold text-[var(--accent-crimson)]">
              Reaction Notes · Section 2 of 3
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Metal Reductions &amp; Carbonyl Deoxygenation
            </h1>
            <p className="mt-2 max-w-[76ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Single-electron reductions of esters and nitriles, exhaustive deoxygenation with Red P/HI, and acid- vs. base-selective carbonyl removal via Clemmensen and Wolff–Kishner reductions.
            </p>
          </header>

          <Page2MetalAndDeoxySections />

          <section id="wolff-kishner-mechanism" className="scroll-mt-8">
            <DiagramHeader />
            <div className="theme-card w-full rounded-[28px] p-4 sm:p-6">
              <div
                className="chem-svg-plate w-full overflow-hidden rounded-[20px]"
                style={{ aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}` }}
              >
                <ReactionDiagram
                  activeSection={activeSection}
                  activeUnit={null}
                  onSelectSection={setActiveSection}
                  onOpen3D={() => {
                    setActiveSection(null);
                    setIs3DOpen(true);
                  }}
                />
              </div>
            </div>
            <DiagramFooterNotes />
          </section>

          <McqPracticeSection
            questions={PAGE2_MCQ_QUESTIONS}
            topics={PAGE2_MCQ_TOPICS}
            storageKey="organic_chem_mcq_state_p2_v1"
            sectionId="practice-mcqs-p2"
            sectionEyebrow="Practice Set"
            sectionTitle={`Metal Reductions & Deoxygenation (${PAGE2_MCQ_QUESTIONS.length} Problems)`}
          />

          <Inspect3DModal isOpen={is3DOpen} onClose={() => setIs3DOpen(false)} />

          {selectedInfo && !is3DOpen && (
            <aside
              role="region"
              aria-label="Step details"
              className="theme-modal fixed right-5 bottom-5 z-20 w-[min(92vw,375px)] rounded-2xl p-4 text-[var(--text-primary)]"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm font-bold tracking-tight text-[var(--accent-crimson)]">
                  {selectedInfo.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveSection(null)}
                  aria-label="Close step details"
                  className="theme-circle-btn cursor-pointer rounded-lg p-1.5"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {selectedInfo.summary}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSection((prev) => getAdjacentSectionId(prev, -1))
                  }
                  className="theme-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSection((prev) => getAdjacentSectionId(prev, 1))
                  }
                  className="theme-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--accent-crimson)]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </aside>
          )}
        </div>
      )}

      {currentTab === 3 && (
        <div className="space-y-12">
          <header className="px-1">
            <p className="font-mono text-xs font-bold text-[var(--accent-crimson)]">
              Reaction Notes · Section 3 of 3
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Oxidation of Alcohols &amp; Ketones
            </h1>
            <p className="mt-2 max-w-[76ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Alcohol oxidation selectivity, unsymmetrical ketone cleavage via Popoff&apos;s rule, chromium reagent basicity, and hot copper dehydrogenation vs. 3° dehydration.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
              <span className="font-bold text-[var(--text-primary)]">
                Color Key:
              </span>
              <span>
                <span className="chem-text font-bold" style={{ color: P.carbon }}>
                  R—C
                </span>{' '}
                Carbon skeleton
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <span className="chem-text font-bold" style={{ color: P.oxygen }}>
                  =O / —OH / Strong [O]
                </span>{' '}
                Oxygen &amp; cleavage
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <span
                  className="chem-text font-bold"
                  style={{ color: P.nitrogen }}
                >
                  PCC / PDC / Mild [O]
                </span>{' '}
                Controlled oxidation
              </span>
            </div>
          </header>

          <Page3OxidationSections />

          <McqPracticeSection
            questions={PAGE3_MCQ_QUESTIONS}
            topics={PAGE3_MCQ_TOPICS}
            storageKey="organic_chem_mcq_state_p3_v1"
            sectionId="practice-mcqs-p3"
            sectionEyebrow="Practice Set"
            sectionTitle={`Ketone & Alcohol Oxidation (${PAGE3_MCQ_QUESTIONS.length} Problems)`}
          />
        </div>
      )}
    </div>
  );
};
