/**
 * Unified Interactive 2D Mechanism Canvas (`lesson` | `worked-example` | `mcq-solution`).
 *
 * Implements the Wolff–Kishner Reaction + Numbered Curved-Arrow Mechanism blueprint:
 *  - Sculpted ceramic canvas with recessed top `Reaction` well (Lesson & Worked Example modes)
 *  - Numbered 1, 2, 3... clickable & keyboard-accessible mechanism rows with 1.0 / 0.28 spotlighting
 *  - Interactive conserved atom-unit legend (click any unit to isolate atoms across all steps)
 *  - Strict 1–2 line step caption + collapsible "Why this happens" detail disclosure
 */

import React, { useId, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Box, Lightbulb } from 'lucide-react';
import { computeMechanismLayout } from './mechanismLayout';
import {
  MechanismCurvedArrowRenderer,
  MechanismSpeciesRenderer,
} from './MechanismFragments';
import {
  MECHANISM_PALETTE as P,
  normalizeUnitLegend,
  type MechanismCanvasVariant,
  type MechanismSceneSpec,
  type MechanismUnitId,
  type SpeciesNode,
} from './mechanismTypes';

export interface MechanismCanvasProps {
  scene: MechanismSceneSpec;
  variant?: MechanismCanvasVariant;
  /**
   * Controlled active row index (`null` = show all rows at full opacity;
   * `0, 1, 2...` = spotlight that row and dim others to 0.28).
   */
  activeRowIndex?: number | null;
  onSelectRow?: (rowIndex: number | null) => void;
  /** Progressive reveal count for Worked Example mode (undefined = show all rows) */
  visibleRowCount?: number;
  /** Optional masked header items for Worked Example mode before final unlock */
  headerOverrideItems?: readonly SpeciesNode[];
  /** Suppresses colors if used in exam-locked monochrome context */
  monochrome?: boolean;
  /** Optional 3D inspector trigger (shown only when scene.has3DInspector && callback provided) */
  onOpen3D?: () => void;
  /** Hide caption & detail bar if parent renders its own */
  hideCaptionBar?: boolean;
  /** Optional test id for Playwright / verification */
  testId?: string;
}

export const MechanismCanvas: React.FC<MechanismCanvasProps> = ({
  scene,
  variant = 'lesson',
  activeRowIndex,
  onSelectRow,
  visibleRowCount,
  headerOverrideItems,
  monochrome = false,
  onOpen3D,
  hideCaptionBar = false,
  testId = 'mechanism-canvas',
}) => {
  const uid = useId().replace(/:/g, '');
  const [internalRow, setInternalRow] = useState<number | null>(
    variant === 'lesson' && scene.rows.length > 1 ? 0 : null
  );
  const [activeUnit, setActiveUnit] = useState<MechanismUnitId | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const isControlled = activeRowIndex !== undefined;
  const currentRow = isControlled ? activeRowIndex : internalRow;

  const showHeader = variant !== 'mcq-solution';

  const layout = useMemo(
    () =>
      computeMechanismLayout(scene, {
        showHeader,
        visibleRowCount,
        headerOverrideItems,
      }),
    [scene, showHeader, visibleRowCount, headerOverrideItems]
  );

  const legendUnits = useMemo(() => normalizeUnitLegend(scene.units), [scene.units]);

  const handleRowSelect = (index: number | null) => {
    const next = currentRow === index ? null : index;
    if (!isControlled) setInternalRow(next);
    onSelectRow?.(next);
    setDetailsOpen(false);
  };

  const handleUnitToggle = (unitId: MechanismUnitId) => {
    setActiveUnit((prev) => (prev === unitId ? null : unitId));
  };

  // Determine which row's caption to display below the canvas
  const focusedRow =
    currentRow !== null && layout.rows[currentRow]
      ? layout.rows[currentRow].row
      : layout.rows[layout.rows.length - 1]?.row ?? null;

  const hasDetailContent = Boolean(
    focusedRow?.detailNote || focusedRow?.trapNote || scene.globalNote
  );

  const bgGradId = `mech-bg-${uid}`;
  const wellGradId = `mech-well-${uid}`;
  const reactionGradId = `mech-rxn-${uid}`;
  const mechGradId = `mech-step-${uid}`;
  const wellClipId = `mech-clip-${uid}`;
  const pillShadowId = `mech-pill-${uid}`;

  return (
    <div
      data-testid={testId}
      data-scene-id={scene.id}
      data-variant={variant}
      data-active-row={currentRow === null ? 'all' : String(currentRow)}
      data-active-unit={activeUnit ?? 'none'}
      className="w-full space-y-3"
    >
      {/* ==================== MAIN CERAMIC MECHANISM SVG PLATE ==================== */}
      <div className="chem-svg-plate theme-viewport-well overflow-hidden rounded-[22px] p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="block h-auto w-full select-none"
          role="img"
          aria-label={`${scene.title} — 2D organic chemistry reaction and curved-arrow mechanism`}
        >
          <defs>
            <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={P.surfaceTop} />
              <stop offset="52%" stopColor={P.surfaceBase} />
              <stop offset="100%" stopColor={P.surfaceBottom} />
            </linearGradient>

            <linearGradient id={wellGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={P.wellTop} />
              <stop offset="55%" stopColor={P.wellMid} />
              <stop offset="100%" stopColor={P.wellBottom} />
            </linearGradient>

            <linearGradient id={reactionGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={P.reactionPillTop} />
              <stop offset="100%" stopColor={P.reactionPillBottom} />
            </linearGradient>

            <linearGradient id={mechGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={P.mechanismPillTop} />
              <stop offset="100%" stopColor={P.mechanismPillBottom} />
            </linearGradient>

            <filter id={pillShadowId} x="-15%" y="-25%" width="135%" height="160%">
              <feDropShadow
                dx="2"
                dy="3"
                stdDeviation="2.5"
                floodColor="var(--mech-pill-shadow, #9EACC0)"
                floodOpacity="0.45"
              />
            </filter>

            {layout.summary && (
              <clipPath id={wellClipId}>
                <rect
                  x={layout.summary.wellBounds.x}
                  y={layout.summary.wellBounds.y}
                  width={layout.summary.wellBounds.width}
                  height={layout.summary.wellBounds.height}
                  rx={16}
                  ry={16}
                />
              </clipPath>
            )}
          </defs>

          {/* Ceramic base canvas */}
          <rect
            x={0}
            y={0}
            width={layout.width}
            height={layout.height}
            rx={18}
            fill={`url(#${bgGradId})`}
            onClick={() => currentRow !== null && handleRowSelect(null)}
          />

          {/* ==================== TOP REACTION HEADER WELL ==================== */}
          {layout.hasHeader && layout.summary && (
            <g>
              {/* Sculpted left indicator: Reaction */}
              <g
                filter={`url(#${pillShadowId})`}
                className="cursor-pointer"
                onClick={() => handleRowSelect(null)}
              >
                <rect
                  x={38}
                  y={21}
                  width={154}
                  height={30}
                  rx={10}
                  fill={`url(#${reactionGradId})`}
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth={1}
                />
                <text
                  x={115}
                  y={42}
                  textAnchor="middle"
                  fill={P.pillInkDark}
                  fontSize={17.5}
                  className="pill-text"
                >
                  {variant === 'worked-example' ? 'Problem' : 'Reaction'}
                </text>
              </g>

              {/* Sculpted left indicator: Mechanism */}
              <g
                filter={`url(#${pillShadowId})`}
                className="cursor-pointer"
                onClick={() => handleRowSelect(null)}
              >
                <rect
                  x={38}
                  y={scene.has3DInspector && onOpen3D ? 100 : 72}
                  width={154}
                  height={30}
                  rx={10}
                  fill={`url(#${mechGradId})`}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth={1}
                />
                <text
                  x={115}
                  y={(scene.has3DInspector && onOpen3D ? 100 : 72) + 21}
                  textAnchor="middle"
                  fill={P.pillInkLight}
                  fontSize={17.5}
                  className="pill-text"
                >
                  Mechanism
                </text>
              </g>

              {/* Recessed overall Reaction ceramic well */}
              <g>
                <rect
                  x={layout.summary.wellBounds.x}
                  y={layout.summary.wellBounds.y}
                  width={layout.summary.wellBounds.width}
                  height={layout.summary.wellBounds.height}
                  rx={16}
                  fill={`url(#${wellGradId})`}
                />
                <g clipPath={`url(#${wellClipId})`} pointerEvents="none">
                  <rect
                    x={layout.summary.wellBounds.x + 3}
                    y={layout.summary.wellBounds.y + 3}
                    width={layout.summary.wellBounds.width}
                    height={layout.summary.wellBounds.height}
                    rx={16}
                    fill="none"
                    stroke="#9BA9BE"
                    strokeWidth={5}
                    strokeOpacity={0.38}
                  />
                </g>
                <rect
                  x={layout.summary.wellBounds.x}
                  y={layout.summary.wellBounds.y}
                  width={layout.summary.wellBounds.width}
                  height={layout.summary.wellBounds.height}
                  rx={16}
                  fill="none"
                  stroke="var(--mech-well-highlight, rgba(255,255,255,0.78))"
                  strokeWidth={1.1}
                />

                {layout.summary.items.map((placed) => (
                  <MechanismSpeciesRenderer
                    key={`summary-${placed.index}`}
                    placed={placed}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                ))}
              </g>
            </g>
          )}

          {/* ==================== NUMBERED MECHANISM ROWS ==================== */}
          {layout.rows.map((rowLayout) => {
            const isActive = currentRow === null || currentRow === rowLayout.rowIndex;
            const isSpotlighted = currentRow === rowLayout.rowIndex;

            return (
              <g
                key={rowLayout.row.id}
                style={{
                  opacity: isActive ? 1 : 0.28,
                  transition: 'opacity 180ms ease',
                }}
              >
                {/* Subtle spotlight frame when a single step is focused */}
                <rect
                  x={rowLayout.bounds.x}
                  y={rowLayout.bounds.y}
                  width={rowLayout.bounds.width}
                  height={rowLayout.bounds.height}
                  rx={14}
                  fill={isSpotlighted ? 'var(--mech-spotlight-fill, rgba(255, 255, 255, 0.36))' : 'transparent'}
                  stroke={isSpotlighted ? 'var(--accent-sky)' : 'transparent'}
                  strokeOpacity={isSpotlighted ? 0.55 : 0}
                  strokeWidth={1.35}
                  strokeDasharray={isSpotlighted ? '6 4' : undefined}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSpotlighted}
                  aria-label={`Step ${rowLayout.row.stepNumber}: ${rowLayout.row.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRowSelect(rowLayout.rowIndex);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      handleRowSelect(rowLayout.rowIndex);
                    }
                  }}
                />

                {/* Step number (1., 2., 3.) */}
                <text
                  x={58}
                  y={rowLayout.yCenter + 6}
                  fill={monochrome ? P.monochromeMuted : P.stepNumber}
                  fontSize={19}
                  fontWeight={700}
                  className="chem-text"
                  pointerEvents="none"
                  style={{
                    opacity: activeUnit ? 0.45 : 1,
                    transition: 'opacity 180ms ease',
                  }}
                >
                  {rowLayout.row.stepNumber}.
                </text>

                {/* Species & arrows in this row */}
                <g pointerEvents="none">
                  {rowLayout.items.map((placed) => (
                    <MechanismSpeciesRenderer
                      key={`${rowLayout.row.id}-item-${placed.index}`}
                      placed={placed}
                      activeUnit={activeUnit}
                      monochrome={monochrome}
                    />
                  ))}

                  {/* Curved electron-pushing arrows layered cleanly on top */}
                  {rowLayout.curvedArrows.map((arrow, aIdx) => (
                    <MechanismCurvedArrowRenderer
                      key={`${rowLayout.row.id}-arrow-${aIdx}`}
                      arrow={arrow}
                      activeUnit={activeUnit}
                      monochrome={monochrome}
                    />
                  ))}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* ==================== INTERACTIVE CONSERVED ATOM-UNIT LEGEND ==================== */}
      {!monochrome && legendUnits.length > 0 && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-1"
          role="group"
          aria-label="Trace conserved atom units"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold text-[var(--text-muted)]">
              Trace atoms:
            </span>
            {legendUnits.map((unit) => {
              const pressed = activeUnit === unit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => handleUnitToggle(unit.id)}
                  aria-pressed={pressed}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-[var(--accent-teal)] ${
                    pressed
                      ? 'wv-btn-active text-[var(--text-primary)]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    className="chem-text font-bold"
                    style={{ color: unit.color }}
                  >
                    {unit.formulaTag}
                  </span>
                  <span>{unit.label}</span>
                </button>
              );
            })}
            {activeUnit && (
              <button
                type="button"
                onClick={() => setActiveUnit(null)}
                className="cursor-pointer px-2 py-1 text-xs font-semibold text-[var(--text-muted)] underline-offset-2 hover:text-[var(--text-primary)] hover:underline whitespace-nowrap"
              >
                Show all
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {layout.rows.length > 1 && (
              <div className="flex items-center gap-1" role="group" aria-label="Spotlight mechanism step">
                <button
                  type="button"
                  onClick={() => handleRowSelect(null)}
                  aria-pressed={currentRow === null}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    currentRow === null
                      ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All
                </button>
                {layout.rows.map((r) => (
                  <button
                    key={r.row.id}
                    type="button"
                    onClick={() => handleRowSelect(r.rowIndex)}
                    aria-pressed={currentRow === r.rowIndex}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-bold tabular-nums whitespace-nowrap transition-colors ${
                      currentRow === r.rowIndex
                        ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Step {r.row.stepNumber}
                  </button>
                ))}
              </div>
            )}

            {scene.has3DInspector && onOpen3D && (
              <button
                type="button"
                onClick={onOpen3D}
                className="theme-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold text-[var(--text-primary)] whitespace-nowrap"
              >
                <Box className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
                <span>Inspect 3D</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== 1–2 LINE STEP CAPTION + COLLAPSIBLE DETAIL ==================== */}
      {!hideCaptionBar && focusedRow && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-clean)] px-4 py-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-mono font-bold text-[var(--accent-teal)] tabular-nums">
                  Step {focusedRow.stepNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {focusedRow.title}
                </span>
              </div>
              <p
                data-testid={`${testId}-caption`}
                className="mt-1 text-sm leading-snug text-[var(--text-secondary)]"
              >
                {focusedRow.shortCaption}
              </p>
            </div>

            {hasDetailContent && (
              <button
                type="button"
                onClick={() => setDetailsOpen((prev) => !prev)}
                aria-expanded={detailsOpen}
                data-testid={`${testId}-details-toggle`}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] whitespace-nowrap"
              >
                <span>{detailsOpen ? 'Hide detail' : 'Why this happens'}</span>
                {detailsOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>

          {detailsOpen && hasDetailContent && (
            <div
              data-testid={`${testId}-details-panel`}
              className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]"
            >
              {focusedRow.detailNote && <p>{focusedRow.detailNote}</p>}
              {scene.globalNote && <p>{scene.globalNote}</p>}
              {focusedRow.trapNote && (
                <div className="flex items-start gap-2 rounded-xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-3 py-2 text-[var(--text-primary)]">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-amber)]" />
                  <span>{focusedRow.trapNote}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
