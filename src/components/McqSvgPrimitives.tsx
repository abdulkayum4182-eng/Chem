import React from 'react';
import { DECK_PALETTE } from '../data/reductionDeckData';
import { buildOpenArrowheadPath } from '../data/wolffKishnerGeometry';

export interface McqInkPalette {
  carbon: string;
  oxygen: string;
  nucleophile: string;
  nitrogen: string;
  hydrogen: string;
  electrons: string;
  arrow: string;
  muted: string;
  highlightFill: string;
}

const MONO_INK: McqInkPalette = {
  carbon: 'var(--mech-mono, #0F172A)',
  oxygen: 'var(--mech-mono, #0F172A)',
  nucleophile: 'var(--mech-mono, #0F172A)',
  nitrogen: 'var(--mech-mono, #0F172A)',
  hydrogen: 'var(--mech-mono, #0F172A)',
  electrons: 'var(--mech-mono, #0F172A)',
  arrow: 'var(--mech-ink-muted, #334155)',
  muted: 'var(--mech-mono-muted, #475569)',
  highlightFill: 'transparent',
};

const COLOR_INK: McqInkPalette = {
  carbon: 'var(--mech-backbone, #0F172A)',
  oxygen: 'var(--mech-reactive, #C83244)',
  nucleophile: 'var(--mech-electrons, #1659E8)',
  nitrogen: 'var(--mech-reagent, #12785C)',
  hydrogen: 'var(--mech-proton, #D96B27)',
  electrons: 'var(--mech-incoming, #7C3AED)',
  arrow: 'var(--mech-ink-muted, #64748B)',
  muted: 'var(--mech-ink-muted, #64748B)',
  highlightFill: 'var(--mcq-plate-highlight, rgba(22, 89, 232, 0.08))',
};

export function getMcqInk(colored: boolean): McqInkPalette {
  return colored ? COLOR_INK : MONO_INK;
}

export const McqSurfaceBg: React.FC<{ width: number; height: number }> = ({
  width,
  height,
}) => (
  <rect
    x={0.75}
    y={0.75}
    width={width - 1.5}
    height={height - 1.5}
    rx={14}
    fill="var(--mcq-plate-fill, #FBF8F3)"
    stroke="var(--mcq-plate-stroke, #E4D9C8)"
    strokeWidth={1.2}
  />
);

export const McqArrow: React.FC<{
  x1: number;
  x2: number;
  y: number;
  top?: string;
  top2?: string;
  bottom?: string;
  bottom2?: string;
  colored: boolean;
  topRole?: keyof McqInkPalette;
  bottomRole?: keyof McqInkPalette;
  fontSize?: number;
}> = ({
  x1,
  x2,
  y,
  top,
  top2,
  bottom,
  bottom2,
  colored,
  topRole = 'nucleophile',
  bottomRole = 'muted',
  fontSize = 13.5,
}) => {
  const ink = getMcqInk(colored);
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke={ink.arrow}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d={buildOpenArrowheadPath(x2, y, 0, 8, 34)}
        fill="none"
        stroke={ink.arrow}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {top2 && (
        <text
          x={mid}
          y={y - 25}
          textAnchor="middle"
          fill={ink[topRole]}
          fontSize={fontSize}
          fontWeight={600}
          className="chem-text"
        >
          {top2}
        </text>
      )}
      {top && (
        <text
          x={mid}
          y={y - 9}
          textAnchor="middle"
          fill={ink[topRole]}
          fontSize={fontSize}
          fontWeight={600}
          className="chem-text"
        >
          {top}
        </text>
      )}
      {bottom && (
        <text
          x={mid}
          y={y + 17}
          textAnchor="middle"
          fill={ink[bottomRole]}
          fontSize={fontSize - 1}
          fontWeight={600}
          className="chem-text"
        >
          {bottom}
        </text>
      )}
      {bottom2 && (
        <text
          x={mid}
          y={y + 33}
          textAnchor="middle"
          fill={ink[bottomRole]}
          fontSize={fontSize - 1}
          fontWeight={600}
          className="chem-text"
        >
          {bottom2}
        </text>
      )}
    </g>
  );
};

export const VDoubleBond: React.FC<{
  x: number;
  y1: number;
  y2: number;
  color: string;
  gap?: number;
}> = ({ x, y1, y2, color, gap = 4.6 }) => (
  <g stroke={color} strokeWidth={2} strokeLinecap="round">
    <line x1={x - gap / 2} y1={y1} x2={x - gap / 2} y2={y2} />
    <line x1={x + gap / 2} y1={y1} x2={x + gap / 2} y2={y2} />
  </g>
);

export const HDoubleBond: React.FC<{
  x1: number;
  x2: number;
  y: number;
  color: string;
  gap?: number;
}> = ({ x1, x2, y, color, gap = 4.6 }) => (
  <g stroke={color} strokeWidth={2} strokeLinecap="round">
    <line x1={x1} y1={y - gap / 2} x2={x2} y2={y - gap / 2} />
    <line x1={x1} y1={y + gap / 2} x2={x2} y2={y + gap / 2} />
  </g>
);

/**
 * Pointy-top regular hexagon centered at (cx, cy) with radius r.
 * Vertices: top (0,-r), upper-right (+0.866r,-0.5r), lower-right (+0.866r,+0.5r),
 * bottom (0,+r), lower-left (-0.866r,+0.5r), upper-left (-0.866r,-0.5r).
 * Matches the exact benzene & cyclohexane orientation used throughout the slides.
 */
export const HexRing: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  aromatic?: boolean;
  color: string;
  strokeWidth?: number;
}> = ({ cx, cy, r = 28, aromatic = false, color, strokeWidth = 2.1 }) => {
  const dx = r * 0.866;
  const dy = r * 0.5;
  const pts = [
    `${cx},${cy - r}`,
    `${cx + dx},${cy - dy}`,
    `${cx + dx},${cy + dy}`,
    `${cx},${cy + r}`,
    `${cx - dx},${cy + dy}`,
    `${cx - dx},${cy - dy}`,
  ].join(' ');

  return (
    <g>
      <polygon
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {aromatic && (
        <circle
          cx={cx}
          cy={cy}
          r={r * 0.52}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 0.85}
        />
      )}
    </g>
  );
};

/** Regular pentagon ring centered at (cx, cy); defaults to vertex-0 at 12 o'clock */
export const PentRing: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  rotationDeg?: number;
  aromatic?: boolean;
  color: string;
  strokeWidth?: number;
}> = ({ cx, cy, r = 24, rotationDeg = 0, aromatic = false, color, strokeWidth = 2.1 }) => {
  const rot = (rotationDeg * Math.PI) / 180;
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + rot + (i * 2 * Math.PI) / 5;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

  return (
    <g>
      <polygon
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {aromatic && (
        <circle
          cx={cx}
          cy={cy}
          r={r * 0.48}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 0.85}
        />
      )}
    </g>
  );
};

/** Regular 4-membered cyclobutane ring centered at (cx, cy) */
export const SqRing: React.FC<{
  cx: number;
  cy: number;
  side?: number;
  rotationDeg?: number;
  color: string;
  strokeWidth?: number;
}> = ({ cx, cy, side = 36, rotationDeg = 0, color, strokeWidth = 2.1 }) => {
  const r = (side * Math.SQRT2) / 2;
  const rot = (rotationDeg * Math.PI) / 180;
  const pts = Array.from({ length: 4 }, (_, i) => {
    const a = -Math.PI * 0.75 + rot + (i * Math.PI) / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

  return (
    <polygon
      points={pts}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
};

/** Solid filled wedge from (x1, y1) widening to (x2, y2) */
export const SolidWedge: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  halfWidth?: number;
  color: string;
}> = ({ x1, y1, x2, y2, halfWidth = 4.2, color }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * halfWidth;
  const ny = (dx / len) * halfWidth;
  return (
    <polygon
      points={`${x1},${y1} ${x2 + nx},${y2 + ny} ${x2 - nx},${y2 - ny}`}
      fill={color}
    />
  );
};

/** Dashed hashed wedge from (x1, y1) widening to (x2, y2) */
export const DashedWedge: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  steps?: number;
  halfWidth?: number;
  color: string;
}> = ({ x1, y1, x2, y2, steps = 5, halfWidth = 4.5, color }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  return (
    <g stroke={color} strokeWidth={1.7} strokeLinecap="round">
      {Array.from({ length: steps }, (_, i) => {
        const t = (i + 1) / steps;
        const px = x1 + dx * t;
        const py = y1 + dy * t;
        const w = halfWidth * t;
        return (
          <line
            key={i}
            x1={px + nx * w}
            y1={py + ny * w}
            x2={px - nx * w}
            y2={py - ny * w}
          />
        );
      })}
    </g>
  );
};
