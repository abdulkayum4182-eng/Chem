/**
 * Skeletal, Functional-Group & Curved-Arrow SVG Primitives for the 2D Mechanism Engine.
 *
 * Matches the Wolff–Kishner ReactionDiagram visual grammar:
 *  - Rounded 2.15px bond linework, open-V arrowheads, ceramic heteroatom halos
 *  - Full conserved-unit atom-mapping opacity isolation (1.0 vs 0.18)
 *  - Monochrome-until-reveal compatibility for exam-safe previews
 */

import React from 'react';
import { buildOpenArrowheadPath } from '../data/wolffKishnerGeometry';
import {
  estimateTextWidth,
  getRingVertices,
  ringVertexAngleRad,
  type ComputedCurvedArrow,
  type PlacedItem,
} from './mechanismLayout';
import {
  MECHANISM_PALETTE as P,
  getMechanismUnitColor,
  getMechanismUnitOpacity,
  type BondKind,
  type ChargeMark,
  type LonePairSide,
  type MechanismUnitId,
} from './mechanismTypes';

const FADE_STYLE: React.CSSProperties = {
  transition: 'opacity 180ms ease',
};

/* ============================================================================
   SHARED MICRO-PRIMITIVES: CHARGES, LONE PAIRS, BONDS, HEAT, GAS
   ============================================================================ */

const ChargeGlyph: React.FC<{
  cx: number;
  cy: number;
  charge: ChargeMark;
  unit?: MechanismUnitId;
  activeUnit: MechanismUnitId | null;
  monochrome: boolean;
}> = ({ cx, cy, charge, unit = 'electrons', activeUnit, monochrome }) => {
  const color = monochrome ? P.monochrome : P[unit];
  const opacity = getMechanismUnitOpacity([unit, 'electrons'], activeUnit);

  if (charge === 'd+' || charge === 'd-') {
    const sign = charge === 'd+' ? '+' : '−';
    return (
      <g style={{ ...FADE_STYLE, opacity }}>
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fill={color}
          fontSize={12.5}
          fontStyle="italic"
          fontWeight={700}
          fontFamily="Georgia, serif"
        >
          δ{sign}
        </text>
      </g>
    );
  }

  if (charge === 'radical') {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={2.5}
        fill={color}
        style={{ ...FADE_STYLE, opacity }}
      />
    );
  }

  if (charge === '2-') {
    return (
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fill={color}
        fontSize={11.5}
        fontWeight={800}
        className="chem-text"
        style={{ ...FADE_STYLE, opacity }}
      >
        2−
      </text>
    );
  }

  const r = 5.4;
  return (
    <g
      stroke={color}
      strokeWidth={1.45}
      strokeLinecap="round"
      fill="none"
      style={{ ...FADE_STYLE, opacity }}
    >
      <circle cx={cx} cy={cy} r={r} />
      <line x1={cx - r * 0.54} y1={cy} x2={cx + r * 0.54} y2={cy} />
      {charge === '+' && (
        <line x1={cx} y1={cy - r * 0.54} x2={cx} y2={cy + r * 0.54} />
      )}
    </g>
  );
};

const LonePairDots: React.FC<{
  cx: number;
  cy: number;
  side: LonePairSide;
  activeUnit: MechanismUnitId | null;
  monochrome: boolean;
}> = ({ cx, cy, side, activeUnit, monochrome }) => {
  const color = monochrome ? P.monochrome : P.electrons;
  const opacity = getMechanismUnitOpacity('electrons', activeUnit);
  const horizontal = side === 'top' || side === 'bottom';
  const offset = 3.2;
  return (
    <g fill={color} style={{ ...FADE_STYLE, opacity }}>
      <circle cx={horizontal ? cx - offset : cx} cy={horizontal ? cy : cy - offset} r={1.85} />
      <circle cx={horizontal ? cx + offset : cx} cy={horizontal ? cy : cy + offset} r={1.85} />
    </g>
  );
};

const BondSegment: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind?: BondKind;
  color: string;
  opacity: number;
  strokeWidth?: number;
}> = ({ x1, y1, x2, y2, kind = 'single', color, opacity, strokeWidth = 2.15 }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  if (kind === 'double') {
    const gap = 2.45;
    return (
      <g
        stroke={color}
        strokeWidth={strokeWidth * 0.92}
        strokeLinecap="round"
        style={{ ...FADE_STYLE, opacity }}
      >
        <line x1={x1 + nx * gap} y1={y1 + ny * gap} x2={x2 + nx * gap} y2={y2 + ny * gap} />
        <line x1={x1 - nx * gap} y1={y1 - ny * gap} x2={x2 - nx * gap} y2={y2 - ny * gap} />
      </g>
    );
  }

  if (kind === 'triple') {
    const gap = 3.8;
    return (
      <g
        stroke={color}
        strokeWidth={strokeWidth * 0.85}
        strokeLinecap="round"
        style={{ ...FADE_STYLE, opacity }}
      >
        <line x1={x1} y1={y1} x2={x2} y2={y2} />
        <line x1={x1 + nx * gap} y1={y1 + ny * gap} x2={x2 + nx * gap} y2={y2 + ny * gap} />
        <line x1={x1 - nx * gap} y1={y1 - ny * gap} x2={x2 - nx * gap} y2={y2 - ny * gap} />
      </g>
    );
  }

  if (kind === 'dashed') {
    return (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray="3.5 3.5"
        strokeLinecap="round"
        style={{ ...FADE_STYLE, opacity }}
      />
    );
  }

  if (kind === 'cleave') {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return (
      <g style={{ ...FADE_STYLE, opacity }}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <line
          x1={mx - nx * 7}
          y1={my - ny * 7}
          x2={mx + nx * 7}
          y2={my + ny * 7}
          stroke={P.oxygen}
          strokeWidth={1.85}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (kind === 'wedge') {
    const w = 3.6;
    const pts = `${x1},${y1} ${x2 + nx * w},${y2 + ny * w} ${x2 - nx * w},${y2 - ny * w}`;
    return <polygon points={pts} fill={color} style={{ ...FADE_STYLE, opacity }} />;
  }

  if (kind === 'dash') {
    const steps = 4;
    return (
      <g stroke={color} strokeWidth={1.55} strokeLinecap="round" style={{ ...FADE_STYLE, opacity }}>
        {Array.from({ length: steps }, (_, i) => {
          const t = (i + 1) / (steps + 0.5);
          const px = x1 + dx * t;
          const py = y1 + dy * t;
          const half = 1.2 + t * 2.7;
          return (
            <line
              key={i}
              x1={px - nx * half}
              y1={py - ny * half}
              x2={px + nx * half}
              y2={py + ny * half}
            />
          );
        })}
      </g>
    );
  }

  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      style={{ ...FADE_STYLE, opacity }}
    />
  );
};

const HeatTriangle: React.FC<{
  x: number;
  y: number;
  color: string;
  opacity: number;
}> = ({ x, y, color, opacity }) => {
  const s = 10;
  return (
    <polygon
      points={`${x + s * 0.5},${y - s} ${x},${y} ${x + s},${y}`}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinejoin="round"
      style={{ ...FADE_STYLE, opacity }}
    />
  );
};

const GasArrow: React.FC<{
  x: number;
  yBottom: number;
  yTop: number;
  color: string;
  opacity: number;
}> = ({ x, yBottom, yTop, color, opacity }) => (
  <g
    stroke={color}
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
    style={{ ...FADE_STYLE, opacity }}
  >
    <line x1={x} y1={yBottom} x2={x} y2={yTop + 1} />
    <path d={buildOpenArrowheadPath(x, yTop, -90, 6.2, 36)} />
  </g>
);

const SubCaption: React.FC<{
  x: number;
  y: number;
  text?: string;
  unit?: MechanismUnitId;
  activeUnit: MechanismUnitId | null;
  monochrome: boolean;
}> = ({ x, y, text, unit, activeUnit, monochrome }) => {
  if (!text) return null;
  const color = unit
    ? getMechanismUnitColor(unit, monochrome)
    : monochrome
      ? P.monochromeMuted
      : P.inkMuted;
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={color}
      fontSize={11.5}
      fontWeight={650}
      style={{
        fontFamily: 'var(--font-ui)',
        ...FADE_STYLE,
        opacity: unit ? getMechanismUnitOpacity(unit, activeUnit) : activeUnit ? 0.45 : 1,
      }}
    >
      {text}
    </text>
  );
};

/* ============================================================================
   SPECIES NODE RENDERER
   ============================================================================ */

export const MechanismSpeciesRenderer: React.FC<{
  placed: PlacedItem;
  activeUnit: MechanismUnitId | null;
  monochrome: boolean;
}> = ({ placed, activeUnit, monochrome }) => {
  const { node, cx, cy } = placed;

  switch (node.kind) {
    case 'linear': {
      const fs = node.fontSize ?? 19;
      let totalW = 0;
      const widths: number[] = [];
      for (const seg of node.segments) {
        const w = estimateTextWidth(seg.text, fs);
        widths.push(w);
        totalW += w + (seg.gasUp ? 16 : 0) + (seg.bondAfter ? 26 : 0);
      }
      let cursor = cx - totalW / 2;

      return (
        <g>
          {node.segments.map((seg, i) => {
            const w = widths[i];
            const segCx = cursor + w / 2;
            const unit = seg.unit ?? 'carbon';
            const color = getMechanismUnitColor(unit, monochrome);
            const opacity = getMechanismUnitOpacity(unit, activeUnit);
            const gasX = cursor + w + 7;
            const bondStartX = cursor + w + (seg.gasUp ? 16 : 0) + 4;
            const bondEndX = bondStartX + 18;
            cursor += w + (seg.gasUp ? 16 : 0) + (seg.bondAfter ? 26 : 0);

            const chargeY =
              seg.chargePos === 'bottom'
                ? cy + 19
                : seg.chargePos === 'top-right'
                  ? cy - 13
                  : cy - 17;
            const chargeX = seg.chargePos === 'top-right' ? segCx + w / 2 + 5 : segCx;

            return (
              <g key={i}>
                <text
                  x={segCx}
                  y={cy + 6.5}
                  textAnchor="middle"
                  fill={color}
                  fontSize={fs}
                  className="chem-text"
                  style={{ ...FADE_STYLE, opacity }}
                >
                  {seg.text}
                </text>
                {seg.charge && (
                  <ChargeGlyph
                    cx={chargeX}
                    cy={chargeY}
                    charge={seg.charge}
                    unit={seg.charge === 'd+' || seg.charge === 'd-' ? unit : 'electrons'}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
                {seg.chiralStar && (
                  <text
                    x={segCx + w / 2 - 1}
                    y={cy - 10}
                    textAnchor="middle"
                    fill={monochrome ? P.monochrome : P.proton}
                    fontSize={16}
                    fontWeight={800}
                    className="chem-text"
                  >
                    *
                  </text>
                )}
                {seg.lonePair && (
                  <LonePairDots
                    cx={
                      seg.lonePair === 'left'
                        ? segCx - w / 2 - 5
                        : seg.lonePair === 'right'
                          ? segCx + w / 2 + 5
                          : segCx
                    }
                    cy={
                      seg.lonePair === 'top'
                        ? cy - 15
                        : seg.lonePair === 'bottom'
                          ? cy + 16
                          : cy
                    }
                    side={seg.lonePair}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
                {seg.gasUp && (
                  <GasArrow
                    x={gasX}
                    yBottom={cy + 6}
                    yTop={cy - 10}
                    color={color}
                    opacity={opacity}
                  />
                )}
                {seg.bondAfter && (
                  <BondSegment
                    x1={bondStartX}
                    y1={cy}
                    x2={bondEndX}
                    y2={cy}
                    kind={seg.bondAfter}
                    color={getMechanismUnitColor(seg.bondUnit ?? unit, monochrome)}
                    opacity={getMechanismUnitOpacity(seg.bondUnit ?? unit, activeUnit)}
                  />
                )}
              </g>
            );
          })}
          <SubCaption
            x={cx}
            y={cy + 27}
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'carbonyl': {
      const cX = cx;
      const cY = cy + 10;
      const topSpec = node.top ?? { text: 'O', unit: 'oxygen', bond: 'double' as BondKind };
      const topUnit = topSpec.unit ?? 'oxygen';
      const leftUnit = node.left.unit ?? 'carbon';
      const rightUnit = node.right.unit ?? 'carbon';
      const cColor = getMechanismUnitColor('carbon', monochrome);
      const cOp = getMechanismUnitOpacity('carbon', activeUnit);

      return (
        <g>
          {/* Central C */}
          <text
            x={cX}
            y={cY + 6.5}
            textAnchor="middle"
            fill={cColor}
            fontSize={19.5}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: cOp }}
          >
            {node.centerText ?? 'C'}
          </text>
          {node.centerCharge && (
            <ChargeGlyph
              cx={cX + 13}
              cy={cY + 14}
              charge={node.centerCharge}
              unit="electrons"
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}

          {/* Top C=O (or C=N) bond & atom */}
          <BondSegment
            x1={cX}
            y1={cY - 10}
            x2={cX}
            y2={cY - 30}
            kind={topSpec.bond ?? 'double'}
            color={getMechanismUnitColor(topSpec.bondUnit ?? topUnit, monochrome)}
            opacity={getMechanismUnitOpacity(['carbon', topUnit], activeUnit)}
          />
          <text
            x={cX}
            y={cY - 35}
            textAnchor="middle"
            fill={getMechanismUnitColor(topUnit, monochrome)}
            fontSize={19.5}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(topUnit, activeUnit) }}
          >
            {topSpec.text}
          </text>
          {topSpec.charge && (
            <ChargeGlyph
              cx={cX + 16}
              cy={cY - 43}
              charge={topSpec.charge}
              unit="electrons"
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}
          {topSpec.lonePair && (
            <LonePairDots
              cx={cX}
              cy={cY - 52}
              side="top"
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}

          {/* Left bond & substituent */}
          <BondSegment
            x1={cX - 12}
            y1={cY}
            x2={cX - 33}
            y2={cY}
            kind={node.left.bond ?? 'single'}
            color={getMechanismUnitColor(node.left.bondUnit ?? leftUnit, monochrome)}
            opacity={getMechanismUnitOpacity(['carbon', leftUnit], activeUnit)}
          />
          <text
            x={cX - 38}
            y={cY + 6.5}
            textAnchor="end"
            fill={getMechanismUnitColor(leftUnit, monochrome)}
            fontSize={19}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(leftUnit, activeUnit) }}
          >
            {node.left.text}
          </text>

          {/* Right bond & substituent (often leaving group) */}
          <BondSegment
            x1={cX + 12}
            y1={cY}
            x2={cX + 33}
            y2={cY}
            kind={node.right.bond ?? 'single'}
            color={getMechanismUnitColor(node.right.bondUnit ?? rightUnit, monochrome)}
            opacity={getMechanismUnitOpacity(['carbon', rightUnit], activeUnit)}
          />
          <text
            x={cX + 38}
            y={cY + 6.5}
            textAnchor="start"
            fill={getMechanismUnitColor(rightUnit, monochrome)}
            fontSize={19}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(rightUnit, activeUnit) }}
          >
            {node.right.text}
          </text>
          {node.right.charge && (
            <ChargeGlyph
              cx={cX + 46 + estimateTextWidth(node.right.text, 19)}
              cy={cY - 9}
              charge={node.right.charge}
              unit="electrons"
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}

          <SubCaption
            x={cx}
            y={cY + 29}
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'tetrahedral': {
      const centerUnit = node.centerUnit ?? 'carbon';
      const cColor = getMechanismUnitColor(centerUnit, monochrome);
      const cOp = getMechanismUnitOpacity(centerUnit, activeUnit);

      return (
        <g>
          <text
            x={cx}
            y={cy + 6.5}
            textAnchor="middle"
            fill={cColor}
            fontSize={19}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: cOp }}
          >
            {node.centerText ?? 'C'}
          </text>
          {node.chiralStar && (
            <text
              x={cx + 12}
              y={cy - 9}
              textAnchor="middle"
              fill={monochrome ? P.monochrome : P.proton}
              fontSize={16.5}
              fontWeight={800}
              className="chem-text"
            >
              *
            </text>
          )}

          {node.top && (
            <g>
              <BondSegment
                x1={cx}
                y1={cy - 11}
                x2={cx}
                y2={cy - 30}
                kind={node.top.bond ?? 'single'}
                color={getMechanismUnitColor(node.top.bondUnit ?? node.top.unit ?? 'oxygen', monochrome)}
                opacity={getMechanismUnitOpacity([centerUnit, node.top.unit ?? 'oxygen'], activeUnit)}
              />
              <text
                x={cx}
                y={cy - 35}
                textAnchor="middle"
                fill={getMechanismUnitColor(node.top.unit ?? 'oxygen', monochrome)}
                fontSize={18.5}
                className="chem-text"
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(node.top.unit ?? 'oxygen', activeUnit) }}
              >
                {node.top.text}
              </text>
              {node.top.charge && (
                <ChargeGlyph
                  cx={cx + 16}
                  cy={cy - 43}
                  charge={node.top.charge}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              )}
              {node.top.lonePair && (
                <LonePairDots cx={cx} cy={cy - 51} side="top" activeUnit={activeUnit} monochrome={monochrome} />
              )}
            </g>
          )}

          {node.bottom && (
            <g>
              <BondSegment
                x1={cx}
                y1={cy + 11}
                x2={cx}
                y2={cy + 30}
                kind={node.bottom.bond ?? 'single'}
                color={getMechanismUnitColor(node.bottom.bondUnit ?? node.bottom.unit ?? 'leaving', monochrome)}
                opacity={getMechanismUnitOpacity([centerUnit, node.bottom.unit ?? 'leaving'], activeUnit)}
              />
              <text
                x={cx}
                y={cy + 46}
                textAnchor="middle"
                fill={getMechanismUnitColor(node.bottom.unit ?? 'leaving', monochrome)}
                fontSize={18.5}
                className="chem-text"
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(node.bottom.unit ?? 'leaving', activeUnit) }}
              >
                {node.bottom.text}
              </text>
              {node.bottom.charge && (
                <ChargeGlyph
                  cx={cx + 18}
                  cy={cy + 41}
                  charge={node.bottom.charge}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              )}
            </g>
          )}

          {node.left && (
            <g>
              <BondSegment
                x1={cx - 12}
                y1={cy}
                x2={cx - 32}
                y2={cy}
                kind={node.left.bond ?? 'single'}
                color={getMechanismUnitColor(node.left.bondUnit ?? node.left.unit ?? 'carbon', monochrome)}
                opacity={getMechanismUnitOpacity([centerUnit, node.left.unit ?? 'carbon'], activeUnit)}
              />
              <text
                x={cx - 37}
                y={cy + 6.5}
                textAnchor="end"
                fill={getMechanismUnitColor(node.left.unit ?? 'carbon', monochrome)}
                fontSize={18.5}
                className="chem-text"
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(node.left.unit ?? 'carbon', activeUnit) }}
              >
                {node.left.text}
              </text>
            </g>
          )}

          {node.right && (
            <g>
              <BondSegment
                x1={cx + 12}
                y1={cy}
                x2={cx + 32}
                y2={cy}
                kind={node.right.bond ?? 'single'}
                color={getMechanismUnitColor(node.right.bondUnit ?? node.right.unit ?? 'nucleophile', monochrome)}
                opacity={getMechanismUnitOpacity([centerUnit, node.right.unit ?? 'nucleophile'], activeUnit)}
              />
              <text
                x={cx + 37}
                y={cy + 6.5}
                textAnchor="start"
                fill={getMechanismUnitColor(node.right.unit ?? 'nucleophile', monochrome)}
                fontSize={18.5}
                className="chem-text"
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(node.right.unit ?? 'nucleophile', activeUnit) }}
              >
                {node.right.text}
              </text>
              {node.right.charge && (
                <ChargeGlyph
                  cx={cx + 46 + estimateTextWidth(node.right.text, 18.5)}
                  cy={cy - 8}
                  charge={node.right.charge}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              )}
            </g>
          )}

          <SubCaption
            x={cx}
            y={cy + (node.bottom ? 62 : 28)}
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'vCenter': {
      const vX = node.extAtom ? cx - 16 : cx;
      const vY = cy + 12;
      const cColor = getMechanismUnitColor('carbon', monochrome);
      const cOp = getMechanismUnitOpacity('carbon', activeUnit);
      const topUnit = node.topUnit ?? 'oxygen';
      const extUnit = node.extUnit ?? topUnit;

      return (
        <g>
          {/* Inverted-V carbon skeleton */}
          <g style={{ ...FADE_STYLE, opacity: cOp }}>
            <path
              d={`M ${vX - 24} ${vY + 16} L ${vX} ${vY} L ${vX + 24} ${vY + 16}`}
              fill="none"
              stroke={cColor}
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x={vX - 31} y={vY + 28} textAnchor="middle" fill={cColor} fontSize={19} className="chem-text">
              {node.leftR ?? 'R'}
            </text>
            <text x={vX + 31} y={vY + 28} textAnchor="middle" fill={cColor} fontSize={19} className="chem-text">
              {node.rightR ?? 'R'}
            </text>
          </g>

          {node.vertexCharge && (
            <ChargeGlyph
              cx={vX}
              cy={vY - 12}
              charge={node.vertexCharge}
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}

          {node.topAtom && (
            <g>
              <BondSegment
                x1={vX}
                y1={vY - 2}
                x2={vX}
                y2={vY - 26}
                kind={node.topBond ?? 'double'}
                color={getMechanismUnitColor(topUnit, monochrome)}
                opacity={getMechanismUnitOpacity(['carbon', topUnit], activeUnit)}
              />
              <text
                x={vX}
                y={vY - 31}
                textAnchor="middle"
                fill={getMechanismUnitColor(topUnit, monochrome)}
                fontSize={19.5}
                className="chem-text"
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(topUnit, activeUnit) }}
              >
                {node.topAtom}
              </text>
              {node.topCharge && (
                <ChargeGlyph
                  cx={vX + 15}
                  cy={vY - 40}
                  charge={node.topCharge}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              )}
            </g>
          )}

          {node.extAtom && (
            <g>
              <BondSegment
                x1={vX + 11}
                y1={vY - 37}
                x2={vX + 33}
                y2={vY - 37}
                kind={node.extBond ?? 'single'}
                color={getMechanismUnitColor(extUnit, monochrome)}
                opacity={getMechanismUnitOpacity(extUnit, activeUnit)}
              />
              <text
                x={vX + 37}
                y={vY - 31}
                textAnchor="start"
                fill={getMechanismUnitColor(extUnit, monochrome)}
                fontSize={19}
                className="chem-text"
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(extUnit, activeUnit) }}
              >
                {node.extAtom}
              </text>
              {node.extCharge && (
                <ChargeGlyph
                  cx={vX + 46 + estimateTextWidth(node.extAtom, 19)}
                  cy={vY - 43}
                  charge={node.extCharge}
                  activeUnit={activeUnit}
                  monochrome={monochrome}
                />
              )}
            </g>
          )}

          <SubCaption
            x={cx}
            y={vY + 42}
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'alkene': {
      const cColor = getMechanismUnitColor('carbon', monochrome);
      const cOp = getMechanismUnitOpacity('carbon', activeUnit);
      const lx = cx - 18;
      const rx = cx + 18;

      const renderWing = (
        spec: typeof node.tl,
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        anchor: 'start' | 'end'
      ) => {
        if (!spec) return null;
        const unit = spec.unit ?? 'carbon';
        return (
          <g>
            <BondSegment
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              kind={spec.bond ?? 'single'}
              color={getMechanismUnitColor(spec.bondUnit ?? unit, monochrome)}
              opacity={getMechanismUnitOpacity(['carbon', unit], activeUnit)}
            />
            <text
              x={anchor === 'end' ? x2 - 4 : x2 + 4}
              y={y2 + 5}
              textAnchor={anchor}
              fill={getMechanismUnitColor(unit, monochrome)}
              fontSize={16.5}
              className="chem-text"
              style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(unit, activeUnit) }}
            >
              {spec.text}
            </text>
          </g>
        );
      };

      return (
        <g>
          <BondSegment
            x1={lx + 8}
            y1={cy}
            x2={rx - 8}
            y2={cy}
            kind={node.triple ? 'triple' : 'double'}
            color={cColor}
            opacity={cOp}
          />
          <text
            x={lx}
            y={cy + 6}
            textAnchor="middle"
            fill={cColor}
            fontSize={18}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: cOp }}
          >
            {node.leftLabel ?? 'C'}
          </text>
          <text
            x={rx}
            y={cy + 6}
            textAnchor="middle"
            fill={cColor}
            fontSize={18}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity: cOp }}
          >
            {node.rightLabel ?? 'C'}
          </text>
          {renderWing(node.tl, lx - 6, cy - 8, lx - 22, cy - 22, 'end')}
          {renderWing(node.bl, lx - 6, cy + 8, lx - 22, cy + 22, 'end')}
          {renderWing(node.tr, rx + 6, cy - 8, rx + 22, cy - 22, 'start')}
          {renderWing(node.br, rx + 6, cy + 8, rx + 22, cy + 22, 'start')}
          <SubCaption
            x={cx}
            y={cy + 40}
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'ring': {
      const radius = node.size === 3 ? 23 : node.size === 4 ? 25 : 27;
      const ringCy = cy - (node.subLabel ? 7 : 0);
      const verts = getRingVertices(cx, ringCy, node.size, radius);
      const cColor = getMechanismUnitColor('carbon', monochrome);
      const cOp = getMechanismUnitOpacity('carbon', activeUnit);
      const doubleSet = new Set(node.doubleEdges ?? []);
      const cleaveSet = new Set(node.cleaveEdges ?? []);

      return (
        <g>
          {/* Ring edges */}
          {verts.map((v1, i) => {
            const v2 = verts[(i + 1) % verts.length];
            const h1 = node.heteroatoms?.[i];
            const h2 = node.heteroatoms?.[(i + 1) % verts.length];
            const edgeUnit = h1?.unit ?? h2?.unit ?? 'carbon';
            const edgeColor = getMechanismUnitColor(edgeUnit, monochrome);
            const edgeOp = getMechanismUnitOpacity(
              h1 || h2 ? ['carbon', edgeUnit] : 'carbon',
              activeUnit
            );
            const isCleave = cleaveSet.has(i);
            const isDouble = doubleSet.has(i);

            // Inner parallel pi-bond for double edges
            const midX = (v1.x + v2.x) / 2;
            const midY = (v1.y + v2.y) / 2;
            const inX = cx - midX;
            const inY = ringCy - midY;
            const inLen = Math.hypot(inX, inY) || 1;
            const offX = (inX / inLen) * 4.5;
            const offY = (inY / inLen) * 4.5;

            return (
              <g key={i}>
                <BondSegment
                  x1={v1.x}
                  y1={v1.y}
                  x2={v2.x}
                  y2={v2.y}
                  kind={isCleave ? 'cleave' : 'single'}
                  color={edgeColor}
                  opacity={edgeOp}
                />
                {isDouble && (
                  <line
                    x1={v1.x + (v2.x - v1.x) * 0.16 + offX}
                    y1={v1.y + (v2.y - v1.y) * 0.16 + offY}
                    x2={v2.x - (v2.x - v1.x) * 0.16 + offX}
                    y2={v2.y - (v2.y - v1.y) * 0.16 + offY}
                    stroke={edgeColor}
                    strokeWidth={1.85}
                    strokeLinecap="round"
                    style={{ ...FADE_STYLE, opacity: edgeOp }}
                  />
                )}
              </g>
            );
          })}

          {/* Aromatic inner circle */}
          {node.aromatic && (
            <circle
              cx={cx}
              cy={ringCy}
              r={radius * 0.62}
              fill="none"
              stroke={cColor}
              strokeWidth={1.65}
              style={{ ...FADE_STYLE, opacity: cOp }}
            />
          )}

          {/* Heteroatoms on ring vertices with ceramic halo */}
          {Object.entries(node.heteroatoms ?? {}).map(([idxStr, h]) => {
            if (!h) return null;
            const idx = Number(idxStr);
            const pt = verts[idx];
            if (!pt) return null;
            const u = h.unit ?? 'oxygen';
            return (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r={9.5} fill={P.surfaceBase} />
                <text
                  x={pt.x}
                  y={pt.y + 5.5}
                  textAnchor="middle"
                  fill={getMechanismUnitColor(u, monochrome)}
                  fontSize={16}
                  fontWeight={700}
                  className="chem-text"
                  style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(u, activeUnit) }}
                >
                  {h.label}
                </text>
                {h.charge && (
                  <ChargeGlyph
                    cx={pt.x + 12}
                    cy={pt.y - 9}
                    charge={h.charge}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
                {h.lonePair && (
                  <LonePairDots
                    cx={pt.x}
                    cy={pt.y - 12}
                    side={h.lonePair}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
              </g>
            );
          })}

          {/* Substituents radiating outward from vertices */}
          {(node.substituents ?? []).map((sub, i) => {
            const v = verts[sub.vertex % verts.length];
            const angle =
              ringVertexAngleRad(node.size, sub.vertex) +
              ((sub.angleOffsetDeg ?? 0) * Math.PI) / 180;
            const dirX = Math.cos(angle);
            const dirY = Math.sin(angle);
            const hasHetero = Boolean(node.heteroatoms?.[sub.vertex]);
            const x1 = v.x + (hasHetero ? dirX * 9 : 0);
            const y1 = v.y + (hasHetero ? dirY * 9 : 0);
            const x2 = v.x + dirX * 20;
            const y2 = v.y + dirY * 20;
            const unit = sub.unit ?? 'carbon';
            const bUnit = sub.bondUnit ?? unit;
            const lblX = v.x + dirX * 26;
            const lblY = v.y + dirY * 26 + (Math.abs(dirY) < 0.35 ? 5 : dirY > 0 ? 11 : -2);
            const anchor: 'start' | 'middle' | 'end' =
              dirX > 0.3 ? 'start' : dirX < -0.3 ? 'end' : 'middle';

            return (
              <g key={i}>
                <BondSegment
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  kind={sub.bond ?? 'single'}
                  color={getMechanismUnitColor(bUnit, monochrome)}
                  opacity={getMechanismUnitOpacity(['carbon', bUnit], activeUnit)}
                />
                <text
                  x={lblX}
                  y={lblY}
                  textAnchor={anchor}
                  fill={getMechanismUnitColor(unit, monochrome)}
                  fontSize={15}
                  fontWeight={700}
                  className="chem-text"
                  style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(unit, activeUnit) }}
                >
                  {sub.label}
                </text>
                {sub.charge && (
                  <ChargeGlyph
                    cx={
                      anchor === 'end'
                        ? lblX - estimateTextWidth(sub.label, 15) - 6
                        : anchor === 'start'
                          ? lblX + estimateTextWidth(sub.label, 15) + 6
                          : lblX + 14
                    }
                    cy={lblY - 9}
                    charge={sub.charge}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
              </g>
            );
          })}

          <SubCaption
            x={cx}
            y={
              ringCy +
              Math.max(
                radius + 26,
                ...(node.substituents ?? []).map((sub) => {
                  const dy = Math.sin(
                    ringVertexAngleRad(node.size, sub.vertex) +
                      ((sub.angleOffsetDeg ?? 0) * Math.PI) / 180
                  );
                  return dy > 0.35 ? dy * (radius + 26) + 34 : radius + 26;
                })
              )
            }
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'skeletal': {
      const skelCy = cy - (node.subLabel ? 7 : 0);
      return (
        <g>
          {node.bonds.map((b, i) => {
            const bUnit = b.unit ?? 'carbon';
            return (
              <BondSegment
                key={`b-${i}`}
                x1={cx + b.x1}
                y1={skelCy + b.y1}
                x2={cx + b.x2}
                y2={skelCy + b.y2}
                kind={b.kind ?? 'single'}
                color={getMechanismUnitColor(bUnit, monochrome)}
                opacity={getMechanismUnitOpacity(bUnit, activeUnit)}
                strokeWidth={b.strokeWidth ?? 2.15}
              />
            );
          })}

          {(node.rings ?? []).map((ring, i) => {
            const rUnit = ring.unit ?? 'carbon';
            return (
              <circle
                key={`r-${i}`}
                cx={cx + ring.cx}
                cy={skelCy + ring.cy}
                r={ring.r}
                fill="none"
                stroke={getMechanismUnitColor(rUnit, monochrome)}
                strokeWidth={1.65}
                style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(rUnit, activeUnit) }}
              />
            );
          })}

          {(node.atoms ?? []).map((a, i) => {
            const unit = a.unit ?? 'carbon';
            const color = getMechanismUnitColor(unit, monochrome);
            const opacity = getMechanismUnitOpacity(unit, activeUnit);
            const fs = a.fontSize ?? 14.5;
            const ax = cx + a.x;
            const ay = skelCy + a.y;
            const align = a.align ?? 'center';
            const textAnchor =
              align === 'left' ? 'start' : align === 'right' ? 'end' : 'middle';
            const lblW = estimateTextWidth(a.text, fs);
            const haloCenterX =
              align === 'left'
                ? ax + lblW / 2
                : align === 'right'
                  ? ax - lblW / 2
                  : ax;

            return (
              <g key={`a-${i}`}>
                {a.halo && (
                  <rect
                    x={haloCenterX - Math.max(8, lblW / 2 + 2.5)}
                    y={ay - fs * 0.56}
                    width={Math.max(16, lblW + 5)}
                    height={fs * 1.12}
                    rx={6}
                    fill={P.surfaceBase}
                  />
                )}
                <text
                  x={ax}
                  y={ay + fs * 0.35}
                  textAnchor={textAnchor}
                  fill={color}
                  fontSize={fs}
                  fontWeight={700}
                  className="chem-text"
                  style={{ ...FADE_STYLE, opacity }}
                >
                  {a.text}
                </text>
                {a.charge && (
                  <ChargeGlyph
                    cx={
                      align === 'right'
                        ? ax - lblW - 6
                        : align === 'left'
                          ? ax + lblW + 6
                          : ax + lblW / 2 + 7
                    }
                    cy={ay - fs * 0.42}
                    charge={a.charge}
                    unit={a.charge === 'd+' || a.charge === 'd-' ? unit : 'electrons'}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
                {a.chiralStar && (
                  <text
                    x={haloCenterX + lblW / 2 + 3}
                    y={ay - fs * 0.35}
                    textAnchor="middle"
                    fill={monochrome ? P.monochrome : P.proton}
                    fontSize={15}
                    fontWeight={800}
                    className="chem-text"
                  >
                    *
                  </text>
                )}
                {a.lonePair && (
                  <LonePairDots
                    cx={
                      a.lonePair === 'left'
                        ? haloCenterX - lblW / 2 - 5
                        : a.lonePair === 'right'
                          ? haloCenterX + lblW / 2 + 5
                          : haloCenterX
                    }
                    cy={
                      a.lonePair === 'top'
                        ? ay - fs * 0.65
                        : a.lonePair === 'bottom'
                          ? ay + fs * 0.65
                          : ay
                    }
                    side={a.lonePair}
                    activeUnit={activeUnit}
                    monochrome={monochrome}
                  />
                )}
              </g>
            );
          })}

          <SubCaption
            x={cx}
            y={skelCy + node.height / 2 + 12}
            text={node.subLabel}
            unit={node.subLabelUnit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'reagent': {
      const unit = node.unit ?? 'nucleophile';
      const color = getMechanismUnitColor(unit, monochrome);
      const opacity = getMechanismUnitOpacity(unit, activeUnit);
      const textW = estimateTextWidth(node.text, 18.5);
      return (
        <g>
          <text
            x={cx - (node.heat || node.gasUp ? 6 : 0)}
            y={cy + 6}
            textAnchor="middle"
            fill={color}
            fontSize={18.5}
            className="chem-text"
            style={{ ...FADE_STYLE, opacity }}
          >
            {node.text}
          </text>
          {node.charge && (
            <ChargeGlyph
              cx={cx + textW / 2 + 6}
              cy={cy - 9}
              charge={node.charge}
              unit={node.charge === 'd+' || node.charge === 'd-' ? unit : 'electrons'}
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}
          {node.lonePair && (
            <LonePairDots
              cx={
                node.lonePair === 'left'
                  ? cx - textW / 2 - 6
                  : node.lonePair === 'right'
                    ? cx + textW / 2 + 6
                    : cx
              }
              cy={
                node.lonePair === 'top'
                  ? cy - 14
                  : node.lonePair === 'bottom'
                    ? cy + 16
                    : cy
              }
              side={node.lonePair}
              activeUnit={activeUnit}
              monochrome={monochrome}
            />
          )}
          {node.gasUp && (
            <GasArrow
              x={cx + textW / 2 + 8}
              yBottom={cy + 6}
              yTop={cy - 10}
              color={color}
              opacity={opacity}
            />
          )}
          {node.heat && (
            <HeatTriangle
              x={cx + textW / 2 + 4}
              y={cy + 5}
              color={color}
              opacity={opacity}
            />
          )}
          <SubCaption
            x={cx}
            y={cy + 26}
            text={node.subLabel}
            unit={unit}
            activeUnit={activeUnit}
            monochrome={monochrome}
          />
        </g>
      );
    }

    case 'plus': {
      const color = monochrome ? P.monochromeMuted : P.inkMuted;
      return (
        <g
          stroke={color}
          strokeWidth={1.9}
          strokeLinecap="round"
          style={{ ...FADE_STYLE, opacity: activeUnit ? 0.32 : 1 }}
        >
          <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} />
          <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} />
        </g>
      );
    }

    case 'arrow': {
      const x1 = placed.x + 6;
      const x2 = placed.x + placed.width - 6;
      const arrowColor = monochrome ? P.monochrome : P.reactionArrow;
      const arrowOp = activeUnit ? 0.38 : 1;
      const topUnit = node.topUnit ?? 'nucleophile';
      const botUnit = node.bottomUnit ?? 'base';
      const topColor = getMechanismUnitColor(topUnit, monochrome);
      const botColor = getMechanismUnitColor(botUnit, monochrome);

      return (
        <g>
          {node.style === 'equilibrium' ? (
            <g
              stroke={arrowColor}
              strokeWidth={1.95}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{ ...FADE_STYLE, opacity: arrowOp }}
            >
              <line x1={x1} y1={cy - 3.2} x2={x2} y2={cy - 3.2} />
              <path d={`M ${x2 - 8} ${cy - 8.2} L ${x2} ${cy - 3.2}`} />
              <line x1={x1} y1={cy + 3.2} x2={x2} y2={cy + 3.2} />
              <path d={`M ${x1 + 8} ${cy + 8.2} L ${x1} ${cy + 3.2}`} />
            </g>
          ) : (
            <g
              stroke={arrowColor}
              strokeWidth={2.15}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{ ...FADE_STYLE, opacity: arrowOp }}
            >
              <line
                x1={x1}
                y1={cy}
                x2={x2 - 1}
                y2={cy}
                strokeDasharray={node.style === 'dashed' ? '4 4' : undefined}
              />
              <path d={buildOpenArrowheadPath(x2, cy, 0, 9.2, 36)} />
              {node.style === 'no-reaction' && (
                <g stroke={P.oxygen} strokeWidth={2.1}>
                  <line x1={cx - 7} y1={cy - 7} x2={cx + 7} y2={cy + 7} />
                  <line x1={cx + 7} y1={cy - 7} x2={cx - 7} y2={cy + 7} />
                </g>
              )}
            </g>
          )}

          {node.top && (
            <g style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(topUnit, activeUnit) }}>
              <text
                x={cx - (node.topHeat ? 6 : 0)}
                y={cy - 10}
                textAnchor="middle"
                fill={topColor}
                fontSize={13.5}
                fontWeight={650}
                className="chem-text"
              >
                {node.top}
              </text>
              {node.topHeat && (
                <HeatTriangle
                  x={cx + estimateTextWidth(node.top, 13.5) / 2}
                  y={cy - 10}
                  color={topColor}
                  opacity={1}
                />
              )}
            </g>
          )}

          {node.bottom && (
            <g style={{ ...FADE_STYLE, opacity: getMechanismUnitOpacity(botUnit, activeUnit) }}>
              <text
                x={cx - (node.bottomHeat ? 6 : 0)}
                y={cy + 19}
                textAnchor="middle"
                fill={botColor}
                fontSize={12.5}
                fontWeight={600}
                className="chem-text"
              >
                {node.bottom}
              </text>
              {node.bottomHeat && (
                <HeatTriangle
                  x={cx + estimateTextWidth(node.bottom, 12.5) / 2}
                  y={cy + 19}
                  color={botColor}
                  opacity={1}
                />
              )}
            </g>
          )}
        </g>
      );
    }

    case 'masked': {
      return (
        <g style={{ ...FADE_STYLE, opacity: activeUnit ? 0.45 : 1 }}>
          <rect
            x={placed.x + 2}
            y={cy - 25}
            width={placed.width - 4}
            height={50}
            rx={13}
            fill={P.wellTop}
            stroke={P.stepNumber}
            strokeWidth={1.5}
            strokeDasharray="5 4"
          />
          <text
            x={cx}
            y={node.subLabel ? cy - 2 : cy + 5}
            textAnchor="middle"
            fill={P.inkPrimary}
            fontSize={14}
            fontWeight={700}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            {node.label ?? '?'}
          </text>
          {node.subLabel && (
            <text
              x={cx}
              y={cy + 14}
              textAnchor="middle"
              fill={P.inkMuted}
              fontSize={10.5}
              fontWeight={600}
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {node.subLabel}
            </text>
          )}
        </g>
      );
    }

    case 'badge': {
      const toneColor =
        node.tone === 'teal'
          ? P.nitrogen
          : node.tone === 'crimson'
            ? P.oxygen
            : node.tone === 'violet'
              ? P.nucleophile
              : node.tone === 'amber'
                ? P.hydrogen
                : P.inkPrimary;
      const h = node.subtitle ? 46 : 34;
      return (
        <g style={{ ...FADE_STYLE, opacity: activeUnit ? 0.5 : 1 }}>
          <rect
            x={placed.x + 2}
            y={cy - h / 2}
            width={placed.width - 4}
            height={h}
            rx={11}
            fill={P.badgeFill}
            stroke={P.badgeStroke}
            strokeWidth={1.1}
          />
          <text
            x={cx}
            y={node.subtitle ? cy - 3 : cy + 4.5}
            textAnchor="middle"
            fill={monochrome ? P.monochrome : toneColor}
            fontSize={12.5}
            fontWeight={700}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            {node.title}
          </text>
          {node.subtitle && (
            <text
              x={cx}
              y={cy + 13}
              textAnchor="middle"
              fill={P.inkMuted}
              fontSize={10.5}
              fontWeight={600}
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {node.subtitle}
            </text>
          )}
        </g>
      );
    }
  }
};

/* ============================================================================
   CURVED ELECTRON-PUSHING ARROW RENDERER
   ============================================================================ */

export const MechanismCurvedArrowRenderer: React.FC<{
  arrow: ComputedCurvedArrow;
  activeUnit: MechanismUnitId | null;
  monochrome: boolean;
}> = ({ arrow, activeUnit, monochrome }) => {
  const unit = arrow.spec.unit ?? 'electrons';
  const color = getMechanismUnitColor(unit, monochrome);
  const opacity = getMechanismUnitOpacity([unit, 'electrons'], activeUnit);

  return (
    <g
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ ...FADE_STYLE, opacity }}
    >
      <path d={arrow.d} />
      <path d={arrow.arrowheadPath} />
      {arrow.spec.label && arrow.labelPos && (
        <text
          x={arrow.labelPos.x}
          y={arrow.labelPos.y}
          textAnchor="middle"
          fill={color}
          stroke="none"
          fontSize={10.5}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {arrow.spec.label}
        </text>
      )}
    </g>
  );
};
