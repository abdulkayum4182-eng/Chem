/**
 * Unified Need-Based 5-Archetype SVG Chemistry Visual Stage (iOS Mobile + Desktop).
 *
 * Renders the exact visual archetype each chemistry concept or question needs:
 *  1. `transformation` — Annotated single-step site-map / polarity flip / bond disconnection
 *  2. `mechanism`      — Genuine multi-step curved-arrow pathway (focused 1-step swipeable on iOS!)
 *  3. `compare`        — Split-pathway / side-by-side reagent or site comparator
 *  4. `ladder`         — Ranked structural reactivity ladder OR interactive 5-reagent matrix
 *  5. `gallery`        — Structural isomer & stereocenter grid with real skeletal drawings & (*) stars
 */

import React, { useId, useMemo, useRef, useState } from 'react';
import {
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Lightbulb,
  Maximize2,
  MinusCircle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  computeResponsiveStripLayout,
  computeSingleSpeciesCardLayout,
  type ComputedResponsiveStripLayout,
} from './mechanismLayout';
import {
  MechanismCurvedArrowRenderer,
  MechanismSpeciesRenderer,
} from './MechanismFragments';
import {
  MECHANISM_PALETTE as P,
  getMechanismUnitColor,
  normalizeUnitLegend,
  type ChemVisualSpec,
  type CompareVisualSpec,
  type CurvedArrowSpec,
  type DipoleIndicatorSpec,
  type GalleryVisualSpec,
  type LadderVisualSpec,
  type MechanismUnitId,
  type MechanismUnitOverride,
  type MechanismVisualSpec,
  type SpeciesNode,
  type TransformationVisualSpec,
  type ViewportMode,
} from './mechanismTypes';
import { useViewportMode } from './useViewportMode';
import { VisualZoomModal } from './VisualZoomModal';

export interface ChemVisualStageProps {
  spec: ChemVisualSpec;
  /** Controlled active step index for `mechanism` archetype */
  activeStepIndex?: number | null;
  onSelectStep?: (stepIndex: number | null) => void;
  /** Progressive reveal count for Worked Example `mechanism` mode */
  visibleRowCount?: number;
  /** Optional masked header items for unspoiled Worked Example */
  headerOverrideItems?: readonly SpeciesNode[];
  /** Suppresses color encoding if rendered in monochrome exam state */
  monochrome?: boolean;
  /** Hide caption & collapsible detail drawer if parent renders its own */
  hideCaptionBar?: boolean;
  /** Optional 3D inspector trigger (shown only when spec supports 3D) */
  onOpen3D?: () => void;
  /** Override detected viewport mode (useful for fullscreen inspect or tests) */
  forceViewportMode?: ViewportMode;
  testId?: string;
}

/* ============================================================================
   SHARED SUB-COMPONENTS (CERAMIC PLATE, MINI MOLECULE, TRACE BAR, CAPTION)
   ============================================================================ */

const CeramicStripSvg: React.FC<{
  layout: ComputedResponsiveStripLayout;
  title: string;
  activeUnit: MechanismUnitId | null;
  monochrome: boolean;
  subtle?: boolean;
}> = ({ layout, title, activeUnit, monochrome, subtle = false }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `chem-bg-${uid}`;

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className="block h-auto w-full select-none"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={subtle ? P.wellTop : P.surfaceTop} />
          <stop offset="55%" stopColor={subtle ? P.wellMid : P.surfaceBase} />
          <stop offset="100%" stopColor={subtle ? P.wellBottom : P.surfaceBottom} />
        </linearGradient>
      </defs>

      <rect
        x={0}
        y={0}
        width={layout.width}
        height={layout.height}
        rx={16}
        fill={`url(#${bgId})`}
      />

      {/* Explicit dipole vectors (e.g. Rδ+ → Xδ− polarity flip) */}
      {layout.dipoles.map((dip, idx) => {
        const color = getMechanismUnitColor(dip.spec.tone ?? 'electrons', monochrome);
        const dir = dip.x2 >= dip.x1 ? 1 : -1;
        const crossX = dip.x1 + dir * 7;
        return (
          <g key={`dip-${idx}`} stroke={color} strokeWidth={1.6} strokeLinecap="round" fill="none">
            <line x1={dip.x1} y1={dip.y1} x2={dip.x2} y2={dip.y2} />
            <line x1={crossX} y1={dip.y1 - 4} x2={crossX} y2={dip.y1 + 4} />
            <path
              d={`M ${dip.x2 - dir * 6} ${dip.y2 - 3.5} L ${dip.x2} ${dip.y2} L ${dip.x2 - dir * 6} ${dip.y2 + 3.5}`}
            />
            {dip.spec.label && (
              <text
                x={dip.labelX}
                y={dip.labelY}
                textAnchor="middle"
                fill={color}
                stroke="none"
                fontSize={10.5}
                fontWeight={700}
                className="chem-text"
              >
                {dip.spec.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Species fragments */}
      {layout.placed.map((placed) => (
        <MechanismSpeciesRenderer
          key={placed.index}
          placed={placed}
          activeUnit={activeUnit}
          monochrome={monochrome}
        />
      ))}

      {/* Chemically-honest curved electron-pushing arrows */}
      {layout.curvedArrows.map((arrow, idx) => (
        <MechanismCurvedArrowRenderer
          key={idx}
          arrow={arrow}
          activeUnit={activeUnit}
          monochrome={monochrome}
        />
      ))}
    </svg>
  );
};

const MiniMoleculeSvg: React.FC<{
  node: SpeciesNode;
  maxWidth?: number;
  monochrome?: boolean;
  label: string;
}> = ({ node, monochrome = false, label }) => {
  const layout = useMemo(() => computeSingleSpeciesCardLayout(node, 120), [node]);
  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className="block h-auto max-h-[82px] w-full select-none"
      role="img"
      aria-label={label}
    >
      <MechanismSpeciesRenderer
        placed={layout.placed}
        activeUnit={null}
        monochrome={monochrome}
      />
    </svg>
  );
};

const ConditionalTraceBar: React.FC<{
  units?: readonly (MechanismUnitId | MechanismUnitOverride)[];
  activeUnit: MechanismUnitId | null;
  onToggleUnit: (u: MechanismUnitId) => void;
  monochrome: boolean;
}> = ({ units, activeUnit, onToggleUnit, monochrome }) => {
  const legend = useMemo(() => (units && units.length > 0 ? normalizeUnitLegend(units) : []), [units]);
  if (monochrome || legend.length === 0) return null;

  return (
    <div
      className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5"
      role="group"
      aria-label="Trace atom roles"
    >
      <span className="shrink-0 text-[11px] font-semibold text-[var(--text-muted)]">
        Trace:
      </span>
      {legend.map((u) => {
        const isSelected = activeUnit === u.id;
        return (
          <button
            key={u.id}
            type="button"
            onClick={() => onToggleUnit(u.id)}
            aria-pressed={isSelected}
            className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] ${
              isSelected
                ? 'border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-sm'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <span
              className="chem-text font-bold"
              style={{ color: isSelected ? 'currentColor' : u.color }}
            >
              {u.formulaTag}
            </span>
            <span className={isSelected ? 'opacity-90' : 'text-[var(--text-secondary)]'}>
              {u.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

const CaptionAndDetails: React.FC<{
  testId: string;
  kicker?: string;
  heading?: string;
  shortCaption: string;
  detailNote?: string;
  trapNote?: string;
  globalNote?: string;
}> = ({ testId, kicker, heading, shortCaption, detailNote, trapNote, globalNote }) => {
  const [open, setOpen] = useState(false);
  const hasDetails = Boolean(detailNote || globalNote);

  return (
    <div
      data-testid={`${testId}-caption`}
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-3 sm:px-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0 flex-1">
          {(kicker || heading) && (
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
              {kicker && (
                <span className="font-mono font-bold text-[var(--accent-teal)]">
                  {kicker}
                </span>
              )}
              {kicker && heading && (
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
              )}
              {heading && (
                <span className="font-bold text-[var(--text-primary)]">{heading}</span>
              )}
            </div>
          )}
          <p
            data-block-id={`${testId}-caption-text`}
            className="mt-0.5 text-[13px] leading-snug text-[var(--text-secondary)] sm:text-sm"
          >
            {shortCaption}
          </p>
        </div>

        {hasDetails && (
          <button
            type="button"
            data-testid={`${testId}-details-toggle`}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="theme-btn inline-flex min-h-[40px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[var(--text-primary)] sm:min-h-[36px] sm:w-auto"
          >
            <span>{open ? 'Hide details' : 'Why this happens'}</span>
            {open ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {trapNote && (
        <div
          data-testid={`${testId}-trap-note`}
          className="mt-2.5 flex items-start gap-2 rounded-xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-3 py-2 text-xs leading-snug text-[var(--text-primary)] sm:text-[12.5px]"
        >
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-amber)]" />
          <span>
            <strong className="font-bold">Exam Trap:</strong> {trapNote}
          </span>
        </div>
      )}

      {open && hasDetails && (
        <div
          data-testid={`${testId}-details-panel`}
          data-block-id={`${testId}-details`}
          className="mt-2.5 space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
        >
          {detailNote && <p>{detailNote}</p>}
          {globalNote && <p className="text-[var(--text-muted)]">{globalNote}</p>}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   ARCHETYPE 1: TRANSFORMATION / SITE-MAP
   ============================================================================ */

const TransformationArchetype: React.FC<{
  spec: TransformationVisualSpec;
  mode: ViewportMode;
  monochrome: boolean;
  hideCaptionBar: boolean;
  testId: string;
  onZoom: (node: React.ReactNode) => void;
}> = ({ spec, mode, monochrome, hideCaptionBar, testId, onZoom }) => {
  const [activeUnit, setActiveUnit] = useState<MechanismUnitId | null>(null);
  const layout = useMemo(
    () =>
      computeResponsiveStripLayout(spec.items, spec.curvedArrows, mode, {
        dipoles: spec.dipoles,
      }),
    [spec.items, spec.curvedArrows, spec.dipoles, mode]
  );

  const wideLayout = useMemo(
    () =>
      computeResponsiveStripLayout(spec.items, spec.curvedArrows, 'wide', {
        dipoles: spec.dipoles,
      }),
    [spec.items, spec.curvedArrows, spec.dipoles]
  );

  const toggleUnit = (u: MechanismUnitId) =>
    setActiveUnit((prev) => (prev === u ? null : u));

  return (
    <div
      data-testid={testId}
      data-visual-kind="transformation"
      data-viewport-mode={mode}
      data-active-unit={activeUnit ?? 'none'}
      className="w-full space-y-2.5"
    >
      <div className="chem-svg-plate theme-viewport-well relative overflow-hidden rounded-[20px] p-1.5 sm:p-2.5">
        <CeramicStripSvg
          layout={layout}
          title={spec.title}
          activeUnit={activeUnit}
          monochrome={monochrome}
        />
        <button
          type="button"
          onClick={() =>
            onZoom(
              <div className="chem-svg-plate rounded-[20px] p-3">
                <CeramicStripSvg
                  layout={wideLayout}
                  title={spec.title}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              </div>
            )
          }
          aria-label={`Inspect ${spec.title} fullscreen`}
          className="theme-btn absolute right-2 top-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)]"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      <ConditionalTraceBar
        units={spec.traceLegend}
        activeUnit={activeUnit}
        onToggleUnit={toggleUnit}
        monochrome={monochrome}
      />

      {!hideCaptionBar && (
        <CaptionAndDetails
          testId={testId}
          kicker={spec.kicker}
          shortCaption={spec.shortCaption}
          detailNote={spec.detailNote}
          trapNote={spec.trapNote}
        />
      )}
    </div>
  );
};

/* ============================================================================
   ARCHETYPE 2: GENUINE MULTI-STEP CURVED-ARROW MECHANISM
   ============================================================================ */

const MechanismArchetype: React.FC<{
  spec: MechanismVisualSpec;
  mode: ViewportMode;
  activeStepIndex?: number | null;
  onSelectStep?: (stepIndex: number | null) => void;
  visibleRowCount?: number;
  headerOverrideItems?: readonly SpeciesNode[];
  monochrome: boolean;
  hideCaptionBar: boolean;
  onOpen3D?: () => void;
  testId: string;
  onZoom: (node: React.ReactNode) => void;
}> = ({
  spec,
  mode,
  activeStepIndex,
  onSelectStep,
  visibleRowCount,
  headerOverrideItems,
  monochrome,
  hideCaptionBar,
  onOpen3D,
  testId,
  onZoom,
}) => {
  const rows = useMemo(
    () =>
      visibleRowCount !== undefined
        ? spec.rows.slice(0, Math.max(1, visibleRowCount))
        : spec.rows,
    [spec.rows, visibleRowCount]
  );

  const [internalStep, setInternalStep] = useState<number>(0);
  const [showAllWide, setShowAllWide] = useState<boolean>(false);
  const [overallOpen, setOverallOpen] = useState<boolean>(mode === 'wide');
  const [activeUnit, setActiveUnit] = useState<MechanismUnitId | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isControlled = activeStepIndex !== undefined;
  const resolvedStep = isControlled
    ? activeStepIndex === null
      ? 0
      : Math.min(activeStepIndex, rows.length - 1)
    : Math.min(internalStep, rows.length - 1);

  const wideActiveRow = isControlled
    ? activeStepIndex
    : showAllWide
      ? null
      : resolvedStep;

  const selectStep = (next: number | null) => {
    if (next === null) {
      setShowAllWide(true);
    } else {
      setShowAllWide(false);
      setInternalStep(Math.max(0, Math.min(rows.length - 1, next)));
    }
    onSelectStep?.(next);
  };

  const headerItems = headerOverrideItems ?? spec.overallReaction?.items;
  const headerLayout = useMemo(
    () =>
      headerItems && headerItems.length > 0
        ? computeResponsiveStripLayout(headerItems, undefined, mode, { padY: 8 })
        : null,
    [headerItems, mode]
  );

  // Per-row responsive layouts
  const rowLayouts = useMemo(
    () =>
      rows.map((r) =>
        computeResponsiveStripLayout(r.items, r.curvedArrows, mode, { padY: 12 })
      ),
    [rows, mode]
  );

  const wideRowLayouts = useMemo(
    () =>
      rows.map((r) =>
        computeResponsiveStripLayout(r.items, r.curvedArrows, 'wide', { padY: 12 })
      ),
    [rows]
  );

  const focusedRow = rows[resolvedStep] ?? rows[0];
  const toggleUnit = (u: MechanismUnitId) =>
    setActiveUnit((prev) => (prev === u ? null : u));

  const renderFullOverviewForZoom = () => (
    <div className="space-y-3">
      {headerItems && headerItems.length > 0 && (
        <div className="chem-svg-plate rounded-2xl p-2">
          <CeramicStripSvg
            layout={computeResponsiveStripLayout(headerItems, undefined, 'wide', { padY: 8 })}
            title={`${spec.title} overall reaction`}
            activeUnit={activeUnit}
            monochrome={monochrome}
            subtle
          />
        </div>
      )}
      {rows.map((r, i) => (
        <div key={r.id} className="chem-svg-plate rounded-2xl p-2">
          <div className="mb-1 px-2 font-mono text-xs font-bold text-[var(--accent-sky)]">
            Step {r.stepNumber} · {r.title}
          </div>
          <CeramicStripSvg
            layout={wideRowLayouts[i]}
            title={r.title}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      data-testid={testId}
      data-visual-kind="mechanism"
      data-viewport-mode={mode}
      data-active-step={String(resolvedStep)}
      data-active-unit={activeUnit ?? 'none'}
      className="w-full space-y-2.5"
    >
      {/* Optional Overall Reaction summary (collapsible on mobile to protect viewport space) */}
      {headerLayout && (
        <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2">
          <div className="flex items-center justify-between gap-2 px-1.5">
            <button
              type="button"
              onClick={() => setOverallOpen((v) => !v)}
              aria-expanded={overallOpen}
              className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]"
            >
              <span>Overall Reaction</span>
              {mode === 'compact' &&
                (overallOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                ))}
            </button>
            {spec.has3DInspector && onOpen3D && (
              <button
                type="button"
                onClick={onOpen3D}
                className="theme-btn inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg px-2.5 text-xs font-bold text-[var(--accent-teal)]"
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D View</span>
              </button>
            )}
          </div>
          {(overallOpen || mode === 'wide') && (
            <div className="chem-svg-plate mt-1.5 overflow-hidden rounded-[14px] p-1">
              <CeramicStripSvg
                layout={headerLayout}
                title={`${spec.title} overall reaction`}
                activeUnit={activeUnit}
                monochrome={monochrome}
                subtle
              />
            </div>
          )}
        </div>
      )}

      {/* COMPACT (iOS Mobile): Focused 1-step swipeable stage at ~15px crisp atom scale */}
      {mode === 'compact' ? (
        <div
          className="chem-svg-plate theme-viewport-well relative overflow-hidden rounded-[20px] p-2"
          style={{ touchAction: 'pan-y' }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || rows.length <= 1) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 42) {
              if (delta < 0 && resolvedStep < rows.length - 1) selectStep(resolvedStep + 1);
              if (delta > 0 && resolvedStep > 0) selectStep(resolvedStep - 1);
            }
          }}
        >
          <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
            <span className="font-mono text-xs font-bold text-[var(--accent-sky)] tabular-nums">
              Step {focusedRow.stepNumber} of {rows.length}
            </span>
            <button
              type="button"
              onClick={() => onZoom(renderFullOverviewForZoom())}
              aria-label={`Inspect full ${spec.title} mechanism`}
              className="theme-btn flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)]"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          <CeramicStripSvg
            layout={rowLayouts[resolvedStep]}
            title={focusedRow.title}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />

          {rows.length > 1 && (
            <div className="mt-2 flex items-center justify-between gap-1.5">
              <button
                type="button"
                disabled={resolvedStep === 0}
                onClick={() => selectStep(resolvedStep - 1)}
                aria-label="Previous mechanism step"
                className="theme-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)] disabled:opacity-35"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>

              <div className="flex flex-1 items-center justify-center gap-1.5">
                {rows.map((r, idx) => {
                  const isActive = idx === resolvedStep;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => selectStep(idx)}
                      aria-pressed={isActive}
                      className={`flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-xl px-2.5 font-mono text-xs font-bold transition-all tabular-nums ${
                        isActive
                          ? 'bg-[var(--accent-fill)] text-white shadow-sm'
                          : 'theme-btn text-[var(--text-primary)]'
                      }`}
                    >
                      {r.stepNumber}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={resolvedStep === rows.length - 1}
                onClick={() => selectStep(resolvedStep + 1)}
                aria-label="Next mechanism step"
                className="theme-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)] disabled:opacity-35"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* WIDE (Desktop): Clean stacked interactive rows with 1.0 vs 0.28 spotlighting */
        <div className="chem-svg-plate theme-viewport-well relative space-y-2 overflow-hidden rounded-[20px] p-2.5">
          <button
            type="button"
            onClick={() => onZoom(renderFullOverviewForZoom())}
            aria-label={`Inspect ${spec.title} fullscreen`}
            className="theme-btn absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)]"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          {rows.map((r, idx) => {
            const isSpotlighted = wideActiveRow === null || wideActiveRow === idx;
            const isFocused = wideActiveRow === idx;
            return (
              <div
                key={r.id}
                role="button"
                tabIndex={0}
                onClick={() => selectStep(isFocused ? null : idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectStep(isFocused ? null : idx);
                  }
                }}
                aria-label={`Step ${r.stepNumber}: ${r.title}`}
                className={`relative cursor-pointer rounded-[16px] border transition-opacity duration-150 ${
                  isFocused
                    ? 'border-[var(--accent-sky)] border-dashed bg-[var(--mech-spotlight-fill)]'
                    : 'border-transparent hover:border-[var(--border-strong)]'
                }`}
                style={{ opacity: isSpotlighted ? 1 : 0.28 }}
              >
                <div className="pointer-events-none absolute left-3 top-2.5 z-10 font-mono text-xs font-extrabold text-[var(--accent-sky)] tabular-nums">
                  {r.stepNumber}.
                </div>
                <CeramicStripSvg
                  layout={rowLayouts[idx]}
                  title={r.title}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Desktop step switcher (only when >1 row) */}
      {mode === 'wide' && rows.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => selectStep(null)}
            aria-pressed={wideActiveRow === null}
            className={`min-h-[34px] cursor-pointer rounded-lg px-2.5 text-xs font-bold transition ${
              wideActiveRow === null
                ? 'bg-[var(--accent-fill)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
            }`}
          >
            All Steps
          </button>
          {rows.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => selectStep(idx)}
              aria-pressed={wideActiveRow === idx}
              className={`min-h-[34px] cursor-pointer rounded-lg px-2.5 font-mono text-xs font-bold transition tabular-nums ${
                wideActiveRow === idx
                  ? 'bg-[var(--accent-fill)] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              Step {r.stepNumber}
            </button>
          ))}
        </div>
      )}

      <ConditionalTraceBar
        units={spec.traceLegend}
        activeUnit={activeUnit}
        onToggleUnit={toggleUnit}
        monochrome={monochrome}
      />

      {!hideCaptionBar && focusedRow && (
        <CaptionAndDetails
          testId={testId}
          kicker={`Step ${focusedRow.stepNumber}`}
          heading={focusedRow.title}
          shortCaption={focusedRow.shortCaption}
          detailNote={focusedRow.detailNote}
          trapNote={focusedRow.trapNote}
          globalNote={spec.globalNote}
        />
      )}
    </div>
  );
};

/* ============================================================================
   ARCHETYPE 3: SPLIT-PATHWAY / SIDE-BY-SIDE COMPARATOR
   ============================================================================ */

const VERDICT_META = {
  favored: {
    Icon: CheckCircle2,
    border: 'border-[var(--accent-teal)]/40',
    badgeText: 'text-[var(--accent-teal)]',
    badgeBg: 'bg-[var(--accent-teal-soft)]',
  },
  blocked: {
    Icon: XCircle,
    border: 'border-[var(--accent-crimson)]/40',
    badgeText: 'text-[var(--accent-crimson)]',
    badgeBg: 'bg-[var(--accent-crimson-soft)]',
  },
  alt: {
    Icon: Sparkles,
    border: 'border-[var(--accent-violet-border)]',
    badgeText: 'text-[var(--accent-violet)]',
    badgeBg: 'bg-[var(--accent-violet-soft)]',
  },
} as const;

const CompareArchetype: React.FC<{
  spec: CompareVisualSpec;
  mode: ViewportMode;
  monochrome: boolean;
  hideCaptionBar: boolean;
  testId: string;
  onZoom: (node: React.ReactNode) => void;
}> = ({ spec, mode, monochrome, hideCaptionBar, testId, onZoom }) => {
  const [activeUnit, setActiveUnit] = useState<MechanismUnitId | null>(null);

  const substrateLayout = useMemo(
    () =>
      spec.substrate?.items.length
        ? computeResponsiveStripLayout(spec.substrate.items, undefined, mode, { padY: 8 })
        : null,
    [spec.substrate, mode]
  );

  // Branch cards always use compact 420-440px viewBox so even 2-up desktop cards render crisp, large molecules!
  const branchLayouts = useMemo(
    () =>
      spec.branches.map((b) =>
        computeResponsiveStripLayout(b.items, b.curvedArrows, 'compact', {
          maxWidth: 420,
          padY: 10,
        })
      ),
    [spec.branches]
  );

  const toggleUnit = (u: MechanismUnitId) =>
    setActiveUnit((prev) => (prev === u ? null : u));

  return (
    <div
      data-testid={testId}
      data-visual-kind="compare"
      data-viewport-mode={mode}
      className="w-full space-y-2.5"
    >
      {/* Shared Substrate Header (if comparing 2 paths from one molecule) */}
      {substrateLayout && spec.substrate && (
        <div className="chem-svg-plate theme-viewport-well relative overflow-hidden rounded-[18px] p-2">
          {spec.substrate.label && (
            <div className="mb-1 px-1.5 text-[11px] font-bold text-[var(--text-secondary)]">
              {spec.substrate.label}
            </div>
          )}
          <CeramicStripSvg
            layout={substrateLayout}
            title={spec.substrate.label ?? 'Shared substrate'}
            activeUnit={activeUnit}
            monochrome={monochrome}
            subtle
          />
        </div>
      )}

      {/* Dual Contrasted Pathways: 1-col stack on iOS mobile, 2-col split on desktop */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {spec.branches.map((branch, idx) => {
          const meta = VERDICT_META[branch.verdict];
          const VerdictIcon = meta.Icon;
          return (
            <div
              key={branch.id}
              className={`rounded-[20px] border bg-[var(--bg-elevated)] p-2.5 sm:p-3 ${meta.border}`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-xs font-extrabold text-[var(--text-primary)]">
                    {branch.title}
                  </div>
                  {branch.reagentTag && (
                    <div className="chem-text text-[11px] font-semibold text-[var(--text-muted)]">
                      {branch.reagentTag}
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold ${meta.badgeBg} ${meta.badgeText}`}
                  >
                    <VerdictIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{branch.verdictLabel}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onZoom(
                        <div className="chem-svg-plate rounded-[20px] p-3">
                          <CeramicStripSvg
                            layout={computeResponsiveStripLayout(
                              branch.items,
                              branch.curvedArrows,
                              'wide'
                            )}
                            title={branch.title}
                            activeUnit={activeUnit}
                            monochrome={monochrome}
                          />
                        </div>
                      )
                    }
                    aria-label={`Inspect ${branch.title} fullscreen`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="chem-svg-plate overflow-hidden rounded-[14px] p-1">
                <CeramicStripSvg
                  layout={branchLayouts[idx]}
                  title={branch.title}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              </div>

              <p className="mt-2 text-xs leading-snug text-[var(--text-secondary)]">
                {branch.shortNote}
              </p>
            </div>
          );
        })}
      </div>

      <ConditionalTraceBar
        units={spec.traceLegend}
        activeUnit={activeUnit}
        onToggleUnit={toggleUnit}
        monochrome={monochrome}
      />

      {!hideCaptionBar && (
        <CaptionAndDetails
          testId={testId}
          kicker={spec.kicker}
          shortCaption={spec.shortCaption}
          detailNote={spec.detailNote}
          trapNote={spec.trapNote}
        />
      )}
    </div>
  );
};

/* ============================================================================
   ARCHETYPE 4: RANKED REACTIVITY LADDER & INTERACTIVE 5-REAGENT MATRIX
   ============================================================================ */

const LadderArchetype: React.FC<{
  spec: LadderVisualSpec;
  mode: ViewportMode;
  monochrome: boolean;
  hideCaptionBar: boolean;
  testId: string;
}> = ({ spec, mode, monochrome, hideCaptionBar, testId }) => {
  const [selectedReagentId, setSelectedReagentId] = useState<string>(
    spec.reagents?.[0]?.id ?? ''
  );

  const exampleLayout = useMemo(
    () =>
      spec.exampleStrip?.items.length
        ? computeResponsiveStripLayout(spec.exampleStrip.items, undefined, mode, { padY: 10 })
        : null,
    [spec.exampleStrip, mode]
  );

  return (
    <div
      data-testid={testId}
      data-visual-kind="ladder"
      data-ladder-mode={spec.mode}
      data-viewport-mode={mode}
      className="w-full space-y-2.5"
    >
      {spec.mode === 'ranked' && spec.rungs && (
        <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 sm:p-4">
          {spec.directionLabel && (
            <div className="mb-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>{spec.directionLabel}</span>
            </div>
          )}

          <ol className="space-y-2">
            {spec.rungs.map((rung, idx) => {
              const barColor = getMechanismUnitColor(rung.tone ?? 'reagent', monochrome);
              return (
                <li
                  key={rung.id}
                  className={`flex items-center gap-3 rounded-2xl border px-3 py-2 transition ${
                    rung.highlight
                      ? 'border-[var(--accent-teal)]/45 bg-[var(--accent-teal-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55'
                  }`}
                >
                  <span className="w-5 shrink-0 font-mono text-xs font-extrabold text-[var(--text-muted)] tabular-nums">
                    {idx + 1}.
                  </span>

                  {/* Real mini skeletal SVG for this rung */}
                  <div className="chem-svg-plate flex w-[108px] shrink-0 items-center justify-center rounded-xl px-1.5 py-0.5 sm:w-[132px]">
                    <MiniMoleculeSvg
                      node={rung.molecule}
                      maxWidth={124}
                      monochrome={monochrome}
                      label={rung.label}
                    />
                  </div>

                  {/* Calibrated strength bar + explicit metric */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <span className="text-xs font-extrabold text-[var(--text-primary)] sm:text-[13px]">
                        {rung.label}
                      </span>
                      {rung.metric && (
                        <span
                          className="font-mono text-[11px] font-bold tabular-nums"
                          style={{ color: barColor }}
                        >
                          {rung.metric}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                      <div
                        className="h-full rounded-full transition-[width] duration-200"
                        style={{
                          width: `${Math.max(8, Math.min(100, rung.strength))}%`,
                          backgroundColor: barColor,
                        }}
                      />
                    </div>
                    {rung.note && (
                      <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                        {rung.note}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {spec.mode === 'matrix' && spec.reagents && spec.targets && (
        <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 sm:p-4">
          {/* Interactive Reagent Selector (Mobile: single-row 44px thumb strip; Desktop: highlight selector) */}
          <div
            role="tablist"
            aria-label="Select reagent to inspect selectivity"
            className={
              spec.reagents.length === 2 || spec.reagents.length === 4
                ? 'mb-3 grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center'
                : spec.reagents.length <= 6
                  ? 'mb-3 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center'
                  : 'no-scrollbar -mx-1 mb-3 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5'
            }
          >
            {spec.reagents.map((r) => {
              const isSelected = r.id === selectedReagentId;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedReagentId(r.id)}
                  className={`flex min-h-[44px] min-w-0 shrink-0 cursor-pointer flex-col items-start justify-center rounded-xl border px-2 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] sm:px-3 ${
                    isSelected
                      ? 'border-[var(--accent-fill)] bg-[var(--accent-fill)] text-white shadow-sm'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="chem-text w-full truncate text-[11px] font-extrabold sm:text-xs sm:whitespace-nowrap">
                    {r.label}
                  </span>
                  {r.subLabel && (
                    <span
                      className={`w-full truncate text-[10px] font-medium ${
                        isSelected ? 'text-white/85' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {r.subLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Target Functional Groups with live ✔ / ✖ outcome */}
          <div className="space-y-2">
            {spec.targets.map((target) => {
              const outcome = target.outcomes[selectedReagentId];
              const status = outcome?.status ?? 'inert';
              return (
                <div
                  key={target.id}
                  className={`flex items-center gap-3 rounded-2xl border px-3 py-2 ${
                    status === 'reacts'
                      ? 'border-[var(--accent-teal)]/40 bg-[var(--accent-teal-soft)]'
                      : status === 'partial'
                        ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 opacity-85'
                  }`}
                >
                  <div className="chem-svg-plate flex w-[104px] shrink-0 items-center justify-center rounded-xl px-1.5 py-0.5 sm:w-[126px]">
                    <MiniMoleculeSvg
                      node={target.molecule}
                      maxWidth={118}
                      monochrome={monochrome}
                      label={target.label}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      {target.label}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold">
                      {status === 'reacts' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]" />
                      ) : status === 'partial' ? (
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent-amber)]" />
                      ) : (
                        <MinusCircle className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                      )}
                      <span
                        className={
                          status === 'reacts'
                            ? 'text-[var(--accent-teal)]'
                            : status === 'partial'
                              ? 'text-[var(--accent-amber)]'
                              : 'text-[var(--text-muted)]'
                        }
                      >
                        {outcome?.productLabel ?? 'No reaction'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional applied example strip below the ladder */}
      {exampleLayout && spec.exampleStrip && (
        <div className="chem-svg-plate theme-viewport-well overflow-hidden rounded-[18px] p-2">
          {spec.exampleStrip.label && (
            <div className="mb-1 px-1.5 text-[11px] font-bold text-[var(--text-secondary)]">
              {spec.exampleStrip.label}
            </div>
          )}
          <CeramicStripSvg
            layout={exampleLayout}
            title={spec.exampleStrip.label ?? 'Applied selectivity example'}
            activeUnit={null}
            monochrome={monochrome}
          />
        </div>
      )}

      {!hideCaptionBar && (
        <CaptionAndDetails
          testId={testId}
          kicker={spec.kicker}
          shortCaption={spec.shortCaption}
          detailNote={spec.detailNote}
          trapNote={spec.trapNote}
        />
      )}
    </div>
  );
};

/* ============================================================================
   ARCHETYPE 5: STRUCTURAL ISOMER / STEREOCENTER GALLERY
   ============================================================================ */

const GalleryArchetype: React.FC<{
  spec: GalleryVisualSpec;
  mode: ViewportMode;
  monochrome: boolean;
  hideCaptionBar: boolean;
  testId: string;
}> = ({ spec, mode, monochrome, hideCaptionBar, testId }) => {
  return (
    <div
      data-testid={testId}
      data-visual-kind="gallery"
      data-viewport-mode={mode}
      className="w-full space-y-3"
    >
      {spec.groups.map((group) => (
        <div
          key={group.id}
          className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
        >
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xs font-extrabold tracking-tight text-[var(--text-primary)] sm:text-[13px]">
              {group.heading}
            </h3>
            <span className="font-mono text-xs font-bold text-[var(--accent-teal)] tabular-nums">
              {group.subtotalLabel}
            </span>
          </div>

          {/* 2-up on iOS mobile (375-430px), 3-4 up on desktop */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {group.cards.map((card) => (
              <div
                key={card.id}
                className={`flex flex-col justify-between rounded-2xl border p-2 ${
                  card.highlight
                    ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55'
                }`}
              >
                <div className="chem-svg-plate flex min-h-[70px] items-center justify-center rounded-xl p-1">
                  <MiniMoleculeSvg
                    node={card.molecule}
                    maxWidth={154}
                    monochrome={monochrome}
                    label={card.name}
                  />
                </div>
                <div className="mt-2 space-y-0.5">
                  <div className="text-[11px] leading-tight font-bold text-[var(--text-primary)] sm:text-xs">
                    {card.name}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10.5px] font-bold tabular-nums">
                    <span className="text-[var(--accent-crimson)]">{card.countBadge}</span>
                    {card.chiralStars !== undefined && card.chiralStars > 0 && (
                      <span className="text-[var(--accent-amber)]">
                        {'*'.repeat(card.chiralStars)} {card.chiralStars} chiral
                      </span>
                    )}
                  </div>
                  {card.note && (
                    <p className="text-[10.5px] leading-snug text-[var(--text-muted)]">
                      {card.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Visual Summation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--accent-teal)]/35 bg-[var(--accent-teal-soft)] px-4 py-2.5">
        <span className="text-xs font-extrabold text-[var(--text-primary)]">
          {spec.totalSummary.label}
        </span>
        <div className="flex items-baseline gap-2 font-mono tabular-nums">
          {spec.totalSummary.formula && (
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {spec.totalSummary.formula}
            </span>
          )}
          <span className="text-sm font-extrabold text-[var(--accent-teal)]">
            {spec.totalSummary.value}
          </span>
        </div>
      </div>

      {!hideCaptionBar && (
        <CaptionAndDetails
          testId={testId}
          kicker={spec.kicker}
          shortCaption={spec.shortCaption}
          detailNote={spec.detailNote}
          trapNote={spec.trapNote}
        />
      )}
    </div>
  );
};

/* ============================================================================
   UNIFIED STAGE DISPATCHER
   ============================================================================ */

export const ChemVisualStage: React.FC<ChemVisualStageProps> = ({
  spec,
  activeStepIndex,
  onSelectStep,
  visibleRowCount,
  headerOverrideItems,
  monochrome = false,
  hideCaptionBar = false,
  onOpen3D,
  forceViewportMode,
  testId = 'chem-visual-stage',
}) => {
  const detectedMode = useViewportMode();
  const mode = forceViewportMode ?? detectedMode;
  const [zoomNode, setZoomNode] = useState<React.ReactNode | null>(null);

  return (
    <>
      {spec.kind === 'transformation' && (
        <TransformationArchetype
          key={spec.id}
          spec={spec}
          mode={mode}
          monochrome={monochrome}
          hideCaptionBar={hideCaptionBar}
          testId={testId}
          onZoom={(node) => setZoomNode(node)}
        />
      )}

      {spec.kind === 'mechanism' && (
        <MechanismArchetype
          key={spec.id}
          spec={spec}
          mode={mode}
          activeStepIndex={activeStepIndex}
          onSelectStep={onSelectStep}
          visibleRowCount={visibleRowCount}
          headerOverrideItems={headerOverrideItems}
          monochrome={monochrome}
          hideCaptionBar={hideCaptionBar}
          onOpen3D={onOpen3D}
          testId={testId}
          onZoom={(node) => setZoomNode(node)}
        />
      )}

      {spec.kind === 'compare' && (
        <CompareArchetype
          key={spec.id}
          spec={spec}
          mode={mode}
          monochrome={monochrome}
          hideCaptionBar={hideCaptionBar}
          testId={testId}
          onZoom={(node) => setZoomNode(node)}
        />
      )}

      {spec.kind === 'ladder' && (
        <LadderArchetype
          key={spec.id}
          spec={spec}
          mode={mode}
          monochrome={monochrome}
          hideCaptionBar={hideCaptionBar}
          testId={testId}
        />
      )}

      {spec.kind === 'gallery' && (
        <GalleryArchetype
          key={spec.id}
          spec={spec}
          mode={mode}
          monochrome={monochrome}
          hideCaptionBar={hideCaptionBar}
          testId={testId}
        />
      )}

      <VisualZoomModal
        open={zoomNode !== null}
        title={spec.title}
        onClose={() => setZoomNode(null)}
      >
        {zoomNode}
      </VisualZoomModal>
    </>
  );
};
