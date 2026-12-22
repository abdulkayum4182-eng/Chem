import React from 'react';
import {
  PALETTE,
  buildInvertedVCoords,
  buildOpenArrowheadPath,
  getUnitOpacity,
  type AtomUnitId,
} from '../data/wolffKishnerGeometry';

const FADE_STYLE: React.CSSProperties = {
  transition: 'opacity 180ms ease',
};

interface ReactionArrowProps {
  x1: number;
  x2: number;
  y: number;
  dimmed?: boolean;
}

export const PinkReactionArrow: React.FC<ReactionArrowProps> = ({
  x1,
  x2,
  y,
  dimmed = false,
}) => {
  const headPath = buildOpenArrowheadPath(x2, y, 0, 10.5, 38);
  return (
    <g
      stroke={PALETTE.reactionArrow}
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ ...FADE_STYLE, opacity: dimmed ? 0.35 : 1 }}
    >
      <line x1={x1} y1={y} x2={x2 - 1} y2={y} />
      <path d={headPath} />
    </g>
  );
};

interface CurvedArrowProps {
  d: string;
  tipX: number;
  tipY: number;
  tipAngleDeg: number;
  wingLength?: number;
  halfSpreadDeg?: number;
  strokeWidth?: number;
  activeUnit?: AtomUnitId | null;
}

export const ElectronCurvedArrow: React.FC<CurvedArrowProps> = ({
  d,
  tipX,
  tipY,
  tipAngleDeg,
  wingLength = 9.5,
  halfSpreadDeg = 36,
  strokeWidth = 2.1,
  activeUnit = null,
}) => {
  const headPath = buildOpenArrowheadPath(
    tipX,
    tipY,
    tipAngleDeg,
    wingLength,
    halfSpreadDeg
  );
  return (
    <g
      stroke={PALETTE.unitElectrons}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('electrons', activeUnit) }}
    >
      <path d={d} />
      <path d={headPath} />
    </g>
  );
};

interface CircledMinusProps {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
  unit?: AtomUnitId | readonly AtomUnitId[];
  activeUnit?: AtomUnitId | null;
}

export const CircledMinus: React.FC<CircledMinusProps> = ({
  cx,
  cy,
  r = 5.6,
  color = PALETTE.unitElectrons,
  unit = 'electrons',
  activeUnit = null,
}) => (
  <g
    stroke={color}
    strokeWidth={1.5}
    strokeLinecap="round"
    fill="none"
    style={{ ...FADE_STYLE, opacity: getUnitOpacity(unit, activeUnit) }}
  >
    <circle cx={cx} cy={cy} r={r} />
    <line x1={cx - r * 0.56} y1={cy} x2={cx + r * 0.56} y2={cy} />
  </g>
);

interface HeatDeltaProps {
  x: number;
  y: number;
  size?: number;
  color?: string;
  activeUnit?: AtomUnitId | null;
}

export const HeatDelta: React.FC<HeatDeltaProps> = ({
  x,
  y,
  size = 11.5,
  color = PALETTE.unitBase,
  activeUnit = null,
}) => {
  const topX = x + size * 0.56;
  const topY = y - size;
  const leftX = x;
  const leftY = y;
  const rightX = x + size * 0.96;
  const rightY = y;
  return (
    <polygon
      points={`${topX},${topY} ${leftX},${leftY} ${rightX},${rightY}`}
      fill="none"
      stroke={color}
      strokeWidth={1.7}
      strokeLinejoin="round"
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('base', activeUnit) }}
    />
  );
};

interface GasUpArrowProps {
  x: number;
  yBottom: number;
  yTop: number;
  activeUnit?: AtomUnitId | null;
}

export const GasUpArrow: React.FC<GasUpArrowProps> = ({
  x,
  yBottom,
  yTop,
  activeUnit = null,
}) => {
  const headPath = buildOpenArrowheadPath(x, yTop, -90, 7, 38);
  return (
    <g
      stroke={PALETTE.unitNitrogen}
      strokeWidth={1.95}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('nitrogen', activeUnit) }}
    >
      <line x1={x} y1={yBottom} x2={x} y2={yTop + 1} />
      <path d={headPath} />
    </g>
  );
};

interface InvertedVRProps {
  cx: number;
  cy: number;
  bondDx?: number;
  bondDy?: number;
  labelOffsetX?: number;
  labelOffsetY?: number;
  fontSize?: number;
  activeUnit?: AtomUnitId | null;
}

export const InvertedVR: React.FC<InvertedVRProps> = ({
  cx,
  cy,
  bondDx = 26,
  bondDy = 17,
  labelOffsetX = 9,
  labelOffsetY = 13,
  fontSize = 22,
  activeUnit = null,
}) => {
  const v = buildInvertedVCoords(
    cx,
    cy,
    bondDx,
    bondDy,
    labelOffsetX,
    labelOffsetY
  );
  return (
    <g style={{ ...FADE_STYLE, opacity: getUnitOpacity('carbon', activeUnit) }}>
      <path
        d={`M ${v.leftEnd.x} ${v.leftEnd.y} L ${v.vertex.x} ${v.vertex.y} L ${v.rightEnd.x} ${v.rightEnd.y}`}
        fill="none"
        stroke={PALETTE.unitCarbon}
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={v.leftLabel.x}
        y={v.leftLabel.y}
        fill={PALETTE.unitCarbon}
        fontSize={fontSize}
        textAnchor="middle"
        className="chem-text"
      >
        R
      </text>
      <text
        x={v.rightLabel.x}
        y={v.rightLabel.y}
        fill={PALETTE.unitCarbon}
        fontSize={fontSize}
        textAnchor="middle"
        className="chem-text"
      >
        R
      </text>
    </g>
  );
};

interface VerticalBondProps {
  x: number;
  y1: number;
  y2: number;
  double?: boolean;
  gap?: number;
  color?: string;
  unit?: AtomUnitId | readonly AtomUnitId[];
  activeUnit?: AtomUnitId | null;
}

export const VerticalBond: React.FC<VerticalBondProps> = ({
  x,
  y1,
  y2,
  double = false,
  gap = 5.2,
  color = PALETTE.unitCarbon,
  unit = 'carbon',
  activeUnit = null,
}) => (
  <g
    stroke={color}
    strokeWidth={2.2}
    strokeLinecap="round"
    style={{ ...FADE_STYLE, opacity: getUnitOpacity(unit, activeUnit) }}
  >
    {double ? (
      <>
        <line x1={x - gap / 2} y1={y1} x2={x - gap / 2} y2={y2} />
        <line x1={x + gap / 2} y1={y1} x2={x + gap / 2} y2={y2} />
      </>
    ) : (
      <line x1={x} y1={y1} x2={x} y2={y2} />
    )}
  </g>
);

interface HorizontalBondProps {
  x1: number;
  x2: number;
  y: number;
  double?: boolean;
  gap?: number;
  color?: string;
  strokeWidth?: number;
  unit?: AtomUnitId | readonly AtomUnitId[];
  activeUnit?: AtomUnitId | null;
}

export const HorizontalBond: React.FC<HorizontalBondProps> = ({
  x1,
  x2,
  y,
  double = false,
  gap = 5.0,
  color = PALETTE.unitCarbon,
  strokeWidth = 2.2,
  unit = 'carbon',
  activeUnit = null,
}) => (
  <g
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    style={{ ...FADE_STYLE, opacity: getUnitOpacity(unit, activeUnit) }}
  >
    {double ? (
      <>
        <line x1={x1} y1={y - gap / 2} x2={x2} y2={y - gap / 2} />
        <line x1={x1} y1={y + gap / 2} x2={x2} y2={y + gap / 2} />
      </>
    ) : (
      <line x1={x1} y1={y} x2={x2} y2={y} />
    )}
  </g>
);

interface FormulaTextProps {
  x: number;
  y: number;
  text: string;
  sub?: string;
  color?: string;
  fontSize?: number;
  subSize?: number;
  subDy?: number;
  textAnchor?: 'start' | 'middle' | 'end';
  unit?: AtomUnitId | readonly AtomUnitId[];
  activeUnit?: AtomUnitId | null;
}

export const FormulaText: React.FC<FormulaTextProps> = ({
  x,
  y,
  text,
  sub,
  color = PALETTE.unitCarbon,
  fontSize = 22,
  subSize = 13.5,
  subDy = 5,
  textAnchor = 'start',
  unit = 'carbon',
  activeUnit = null,
}) => (
  <text
    x={x}
    y={y}
    fill={color}
    fontSize={fontSize}
    textAnchor={textAnchor}
    className="chem-text"
    style={{ ...FADE_STYLE, opacity: getUnitOpacity(unit, activeUnit) }}
  >
    {text}
    {sub ? (
      <tspan fontSize={subSize} dy={subDy} dx={-0.5}>
        {sub}
      </tspan>
    ) : null}
  </text>
);

/**
 * Conserved-unit color-coded NH or NH2 group:
 * N in emerald (Hydrazine N2 unit), H/H2 in burnt amber (Tracked Hydrogens).
 */
interface NHGroupProps {
  x: number;
  y: number;
  sub?: '2';
  fontSize?: number;
  activeUnit?: AtomUnitId | null;
}

export const NHGroup: React.FC<NHGroupProps> = ({
  x,
  y,
  sub,
  fontSize = 22,
  activeUnit = null,
}) => (
  <text x={x} y={y} fontSize={fontSize} className="chem-text">
    <tspan
      fill={PALETTE.unitNitrogen}
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('nitrogen', activeUnit) }}
    >
      N
    </tspan>
    <tspan
      fill={PALETTE.unitHydrogen}
      dx={0.5}
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('hydrogen', activeUnit) }}
    >
      H
      {sub ? (
        <tspan fontSize={fontSize * 0.62} dy={4.5} dx={-0.5}>
          {sub}
        </tspan>
      ) : null}
    </tspan>
  </text>
);

/**
 * Conserved-unit color-coded HO group on the carbinolamine intermediate:
 * H in burnt amber (transferred from hydrazine), O in crimson (original carbonyl oxygen).
 */
interface HOGroupProps {
  x: number;
  y: number;
  fontSize?: number;
  activeUnit?: AtomUnitId | null;
}

export const HOGroup: React.FC<HOGroupProps> = ({
  x,
  y,
  fontSize = 22,
  activeUnit = null,
}) => (
  <text x={x} y={y} fontSize={fontSize} className="chem-text">
    <tspan
      fill={PALETTE.unitHydrogen}
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('hydrogen', activeUnit) }}
    >
      H
    </tspan>
    <tspan
      fill={PALETTE.unitOxygen}
      dx={0.5}
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('oxygen', activeUnit) }}
    >
      O
    </tspan>
  </text>
);

/**
 * Conserved-unit color-coded CH2 group in final R—CH2—R product:
 * C in deep indigo (original carbonyl carbon), H2 in burnt amber (tracked protons).
 */
interface CH2GroupProps {
  x: number;
  y: number;
  fontSize?: number;
  activeUnit?: AtomUnitId | null;
}

export const CH2Group: React.FC<CH2GroupProps> = ({
  x,
  y,
  fontSize = 22,
  activeUnit = null,
}) => (
  <text x={x} y={y} fontSize={fontSize} className="chem-text">
    <tspan
      fill={PALETTE.unitCarbon}
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('carbon', activeUnit) }}
    >
      C
    </tspan>
    <tspan
      fill={PALETTE.unitHydrogen}
      dx={0.5}
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('hydrogen', activeUnit) }}
    >
      H
      <tspan fontSize={fontSize * 0.62} dy={4.5} dx={-0.5}>
        2
      </tspan>
    </tspan>
  </text>
);

/**
 * Conserved-unit color-coded reagent (1) NH2—NH2:
 * (1) in muted base violet, N—N in emerald, H2 groups in burnt amber.
 */
interface HydrazineReagentProps {
  x: number;
  y: number;
  fontSize?: number;
  activeUnit?: AtomUnitId | null;
}

export const HydrazineReagent: React.FC<HydrazineReagentProps> = ({
  x,
  y,
  fontSize = 17.5,
  activeUnit = null,
}) => (
  <g>
    <text
      x={x}
      y={y}
      fill={PALETTE.unitBase}
      fontSize={fontSize}
      className="chem-text"
      style={{ ...FADE_STYLE, opacity: getUnitOpacity('base', activeUnit) }}
    >
      (1)
    </text>
    <NHGroup
      x={x + 25}
      y={y}
      sub="2"
      fontSize={fontSize}
      activeUnit={activeUnit}
    />
    <HorizontalBond
      x1={x + 59}
      x2={x + 75}
      y={y - 5.5}
      color={PALETTE.unitNitrogen}
      strokeWidth={1.85}
      unit="nitrogen"
      activeUnit={activeUnit}
    />
    <NHGroup
      x={x + 79}
      y={y}
      sub="2"
      fontSize={fontSize}
      activeUnit={activeUnit}
    />
  </g>
);
