import React from 'react';
import {
  DECK_PALETTE as P,
  type AcylSubstrateId,
  type CarbonylSubstrateId,
  type EquivalenceMode,
  type NitrogenAcidSubstrateId,
} from '../data/reductionDeckData';
import { buildOpenArrowheadPath } from '../data/wolffKishnerGeometry';

/* Shared lightweight SVG primitives matching the Wolff-Kishner ceramic style */
const SvgArrow: React.FC<{
  x1: number;
  x2: number;
  y: number;
  labelTop?: string;
  labelTopColor?: string;
  labelBottom?: string;
  labelBottomColor?: string;
}> = ({
  x1,
  x2,
  y,
  labelTop,
  labelTopColor = P.nucleophile,
  labelBottom,
  labelBottomColor = P.electrons,
}) => {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke={P.arrow}
        strokeWidth={2.1}
        strokeLinecap="round"
      />
      <path
        d={buildOpenArrowheadPath(x2, y, 0, 8.5, 34)}
        fill="none"
        stroke={P.arrow}
        strokeWidth={2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {labelTop && (
        <text
          x={mid}
          y={y - 9}
          textAnchor="middle"
          fill={labelTopColor}
          fontSize={14.5}
          fontWeight={600}
          className="chem-text"
        >
          {labelTop}
        </text>
      )}
      {labelBottom && (
        <text
          x={mid}
          y={y + 18}
          textAnchor="middle"
          fill={labelBottomColor}
          fontSize={13.5}
          fontWeight={600}
          className="chem-text"
        >
          {labelBottom}
        </text>
      )}
    </g>
  );
};

const CurvedElectronArrow: React.FC<{
  d: string;
  tipX: number;
  tipY: number;
  angleDeg: number;
}> = ({ d, tipX, tipY, angleDeg }) => (
  <g fill="none" stroke={P.electrons} strokeWidth={1.75} strokeLinecap="round">
    <path d={d} />
    <path
      d={buildOpenArrowheadPath(tipX, tipY, angleDeg, 7, 36)}
      strokeLinejoin="round"
    />
  </g>
);

const ChargeCircle: React.FC<{ cx: number; cy: number; text?: string }> = ({
  cx,
  cy,
  text = '−',
}) => (
  <g>
    <circle
      cx={cx}
      cy={cy}
      r={6}
      fill="none"
      stroke={P.electrons}
      strokeWidth={1.35}
    />
    <text
      x={cx}
      y={cy + 3.8}
      textAnchor="middle"
      fill={P.electrons}
      fontSize={11}
      fontWeight={700}
      style={{ fontFamily: 'var(--font-ui)' }}
    >
      {text}
    </text>
  </g>
);

const DoubleBondV: React.FC<{
  x: number;
  y1: number;
  y2: number;
  color?: string;
}> = ({ x, y1, y2, color = P.oxygen }) => (
  <g stroke={color} strokeWidth={2} strokeLinecap="round">
    <line x1={x - 2.6} y1={y1} x2={x - 2.6} y2={y2} />
    <line x1={x + 2.6} y1={y1} x2={x + 2.6} y2={y2} />
  </g>
);

const SvgCanvasSurface: React.FC<{ width: number; height: number }> = ({
  width,
  height,
}) => (
  <>
    <defs>
      <linearGradient id="deck-neu-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EFF3F9" />
        <stop offset="52%" stopColor="#E8EDF4" />
        <stop offset="100%" stopColor="#E2E8F2" />
      </linearGradient>
    </defs>
    <rect width={width} height={height} rx={16} fill="url(#deck-neu-bg)" />
  </>
);

/* ==========================================================================
   SECTION 1: ALDEHYDES & KETONES (PDF Pages 1, 2, 3, 4)
   ========================================================================== */
export const AldehydeKetoneDiagram: React.FC<{
  substrate: CarbonylSubstrateId;
}> = ({ substrate }) => {
  const isAldehyde = substrate === 'aldehyde';
  const bottomGroup = isAldehyde ? 'H' : 'R';
  const bottomColor = isAldehyde ? P.hydrogen : P.carbon;
  const oxInit = isAldehyde ? '+1' : '+2';
  const oxAfterR = isAldehyde ? '0' : '+1';
  const oxAfterH = isAldehyde ? '−1' : '0';

  return (
    <svg
      viewBox="0 0 900 310"
      className="block w-full h-auto select-none"
      role="img"
      aria-label={`Nucleophilic addition to ${substrate} with Grignard R- and hydride H-`}
    >
      <SvgCanvasSurface width={900} height={310} />

      {/* Left substrate R—C(=O)—H or R—C(=O)—R */}
      <g>
        {/* Oxidation state pill */}
        <rect
          x={26}
          y={72}
          width={86}
          height={24}
          rx={8}
          fill="#E1E8F3"
          stroke="rgba(255,255,255,0.85)"
        />
        <text
          x={69}
          y={88}
          textAnchor="middle"
          fill={P.carbon}
          fontSize={12}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          C ox. state: {oxInit}
        </text>

        <text
          x={44}
          y={162}
          fill={P.carbon}
          fontSize={22}
          className="chem-text"
        >
          R
        </text>
        <line
          x1={63}
          y1={155}
          x2={88}
          y2={155}
          stroke={P.carbon}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <text
          x={95}
          y={162}
          fill={P.carbon}
          fontSize={22}
          className="chem-text"
        >
          C
        </text>

        {/* C=O angled upper-right */}
        <g stroke={P.oxygen} strokeWidth={2.1} strokeLinecap="round">
          <line x1={112} y1={144} x2={132} y2={124} />
          <line x1={116} y1={148} x2={136} y2={128} />
        </g>
        <text
          x={136}
          y={122}
          fill={P.oxygen}
          fontSize={22}
          className="chem-text"
        >
          O
        </text>

        {/* Bottom substituent (H or R) */}
        <line
          x1={112}
          y1={164}
          x2={132}
          y2={182}
          stroke={bottomColor}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={136}
          y={197}
          fill={bottomColor}
          fontSize={22}
          className="chem-text"
        >
          {bottomGroup}
        </text>

        {/* Curved arrow showing Nu- attack and C=O pi break */}
        <CurvedElectronArrow
          d="M 117 132 C 110 116, 121 105, 134 111"
          tipX={135}
          tipY={112}
          angleDeg={25}
        />
      </g>

      {/* Forked Magenta Trunk */}
      <path
        d="M 164 155 L 194 155 M 194 86 L 194 228"
        fill="none"
        stroke={P.arrow}
        strokeWidth={2.2}
        strokeLinecap="round"
      />

      {/* ==================== ROW 1: Grignard Rδ- (1 eq or excess) ==================== */}
      <SvgArrow
        x1={194}
        x2={326}
        y={86}
        labelTop="Rᵟ⁻ (1 eq or excess)"
        labelTopColor={P.nucleophile}
        labelBottom="Nu⁻ addition"
      />

      {/* Alkoxide Intermediate 1 */}
      <g transform="translate(342, 86)">
        <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          R
        </text>
        <line
          x1={18}
          y1={0}
          x2={42}
          y2={0}
          stroke={P.carbon}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={48} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          C
        </text>
        {/* C—O⊖ */}
        <line
          x1={56}
          y1={-12}
          x2={56}
          y2={-34}
          stroke={P.oxygen}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={48} y={-40} fill={P.oxygen} fontSize={21} className="chem-text">
          O
        </text>
        <ChargeCircle cx={71} cy={-49} />
        {/* Added R (violet) */}
        <line
          x1={66}
          y1={0}
          x2={90}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={96}
          y={7}
          fill={P.nucleophile}
          fontSize={21}
          className="chem-text"
        >
          R
        </text>
        {/* Bottom original H or R */}
        <line
          x1={56}
          y1={12}
          x2={56}
          y2={32}
          stroke={bottomColor}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={50}
          y={52}
          fill={bottomColor}
          fontSize={21}
          className="chem-text"
        >
          {bottomGroup}
        </text>
      </g>

      <SvgArrow
        x1={474}
        x2={554}
        y={86}
        labelTop="H₂O"
        labelTopColor={P.hydrogen}
        labelBottom="workup"
        labelBottomColor={P.inkMuted}
      />

      {/* Product 1: 2° Alcohol (Aldehyde) or 3° Alcohol (Ketone) */}
      <g transform="translate(572, 86)">
        <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          R
        </text>
        <line
          x1={18}
          y1={0}
          x2={42}
          y2={0}
          stroke={P.carbon}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={48} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          C
        </text>
        <line
          x1={56}
          y1={-12}
          x2={56}
          y2={-34}
          stroke={P.oxygen}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={47} y={-40} fontSize={21} className="chem-text">
          <tspan fill={P.oxygen}>O</tspan>
          <tspan fill={P.hydrogen}>H</tspan>
        </text>
        <line
          x1={66}
          y1={0}
          x2={90}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={96}
          y={7}
          fill={P.nucleophile}
          fontSize={21}
          className="chem-text"
        >
          R
        </text>
        <line
          x1={56}
          y1={12}
          x2={56}
          y2={32}
          stroke={bottomColor}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={50}
          y={52}
          fill={bottomColor}
          fontSize={21}
          className="chem-text"
        >
          {bottomGroup}
        </text>

        {/* Product classification badge */}
        <rect
          x={136}
          y={-22}
          width={162}
          height={46}
          rx={12}
          fill="#E1E8F3"
          stroke="rgba(255,255,255,0.85)"
        />
        <text
          x={217}
          y={-2}
          textAnchor="middle"
          fill={P.inkPrimary}
          fontSize={14}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {isAldehyde ? '2° Alcohol' : '3° Alcohol'}
        </text>
        <text
          x={217}
          y={16}
          textAnchor="middle"
          fill={P.inkMuted}
          fontSize={11.5}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Ox. state: {oxInit} → {oxAfterR}
        </text>
      </g>

      {/* ==================== ROW 2: Hydride H⊖ (1 eq or excess) ==================== */}
      <SvgArrow
        x1={194}
        x2={326}
        y={228}
        labelTop="H⊖ (1 eq or excess)"
        labelTopColor={P.nucleophile}
        labelBottom="Nu⁻ addition"
      />

      {/* Alkoxide Intermediate 2 */}
      <g transform="translate(342, 228)">
        <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          R
        </text>
        <line
          x1={18}
          y1={0}
          x2={42}
          y2={0}
          stroke={P.carbon}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={48} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          C
        </text>
        <line
          x1={56}
          y1={-12}
          x2={56}
          y2={-34}
          stroke={P.oxygen}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={48} y={-40} fill={P.oxygen} fontSize={21} className="chem-text">
          O
        </text>
        <ChargeCircle cx={71} cy={-49} />
        {/* Added H (violet) */}
        <line
          x1={66}
          y1={0}
          x2={90}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={96}
          y={7}
          fill={P.nucleophile}
          fontSize={21}
          className="chem-text"
        >
          H
        </text>
        <line
          x1={56}
          y1={12}
          x2={56}
          y2={32}
          stroke={bottomColor}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={50}
          y={52}
          fill={bottomColor}
          fontSize={21}
          className="chem-text"
        >
          {bottomGroup}
        </text>
      </g>

      <SvgArrow
        x1={474}
        x2={554}
        y={228}
        labelTop="H₂O"
        labelTopColor={P.hydrogen}
        labelBottom="workup"
        labelBottomColor={P.inkMuted}
      />

      {/* Product 2: 1° Alcohol (Aldehyde) or 2° Alcohol (Ketone) */}
      <g transform="translate(572, 228)">
        {isAldehyde ? (
          <text x={0} y={7} fontSize={21} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.nucleophile}>H</tspan>
            <tspan fill={P.hydrogen} fontSize={14} dy={4}>
              ₂
            </tspan>
            <tspan fill={P.carbon} dy={-4}>
              —
            </tspan>
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
        ) : (
          <g>
            <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
              R
            </text>
            <line
              x1={18}
              y1={0}
              x2={42}
              y2={0}
              stroke={P.carbon}
              strokeWidth={2.1}
              strokeLinecap="round"
            />
            <text x={48} y={7} fill={P.carbon} fontSize={21} className="chem-text">
              C
            </text>
            <line
              x1={56}
              y1={-12}
              x2={56}
              y2={-34}
              stroke={P.oxygen}
              strokeWidth={2.1}
              strokeLinecap="round"
            />
            <text x={47} y={-40} fontSize={21} className="chem-text">
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.hydrogen}>H</tspan>
            </text>
            <line
              x1={66}
              y1={0}
              x2={90}
              y2={0}
              stroke={P.nucleophile}
              strokeWidth={2.1}
              strokeLinecap="round"
            />
            <text
              x={96}
              y={7}
              fill={P.nucleophile}
              fontSize={21}
              className="chem-text"
            >
              H
            </text>
            <line
              x1={56}
              y1={12}
              x2={56}
              y2={32}
              stroke={P.carbon}
              strokeWidth={2.1}
              strokeLinecap="round"
            />
            <text x={50} y={52} fill={P.carbon} fontSize={21} className="chem-text">
              R
            </text>
          </g>
        )}

        <rect
          x={136}
          y={-22}
          width={162}
          height={46}
          rx={12}
          fill="#E1E8F3"
          stroke="rgba(255,255,255,0.85)"
        />
        <text
          x={217}
          y={-2}
          textAnchor="middle"
          fill={P.inkPrimary}
          fontSize={14}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {isAldehyde ? '1° Alcohol' : '2° Alcohol'}
        </text>
        <text
          x={217}
          y={16}
          textAnchor="middle"
          fill={P.inkMuted}
          fontSize={11.5}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Ox. state: {oxInit} → {oxAfterH}
        </text>
      </g>
    </svg>
  );
};

/* ==========================================================================
   SECTION 2: ACYL DERIVATIVES — ACID CHLORIDE, ESTER, ANHYDRIDE (PDF p. 5, 6, 10)
   ========================================================================== */
export const AcylDerivativesDiagram: React.FC<{
  substrate: AcylSubstrateId;
  mode: EquivalenceMode;
}> = ({ substrate, mode }) => {
  const lgLabel =
    substrate === 'acid-chloride'
      ? 'Cl'
      : substrate === 'ester'
        ? "OR'"
        : 'OCOR';
  const isExcess = mode === 'excess';
  const isAnhydride = substrate === 'anhydride';

  return (
    <svg
      viewBox="0 0 900 335"
      className="block w-full h-auto select-none"
      role="img"
      aria-label={`${substrate} nucleophilic acyl substitution with ${mode} Grignard and hydride`}
    >
      <SvgCanvasSurface width={900} height={335} />

      {/* Left substrate R—C(=O)—LG */}
      <g transform="translate(26, 168)">
        <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          R
        </text>
        <line
          x1={18}
          y1={0}
          x2={42}
          y2={0}
          stroke={P.carbon}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text x={48} y={7} fill={P.carbon} fontSize={21} className="chem-text">
          C
        </text>
        <g stroke={P.oxygen} strokeWidth={2} strokeLinecap="round">
          <line x1={63} y1={-10} x2={81} y2={-28} />
          <line x1={67} y1={-6} x2={85} y2={-24} />
        </g>
        <text x={85} y={-30} fill={P.oxygen} fontSize={21} className="chem-text">
          O
        </text>
        <line
          x1={65}
          y1={9}
          x2={83}
          y2={27}
          stroke={P.oxygen}
          strokeWidth={2.1}
          strokeLinecap="round"
        />
        <text
          x={84}
          y={42}
          fill={P.oxygen}
          fontSize={isAnhydride ? 16 : 20}
          className="chem-text"
        >
          {lgLabel}
        </text>
      </g>

      {/* Forked Magenta Trunk */}
      <path
        d="M 152 168 L 176 168 M 176 92 L 176 246"
        fill="none"
        stroke={P.arrow}
        strokeWidth={2.1}
        strokeLinecap="round"
      />

      {/* ==================== ROW 1: Grignard Rδ- ==================== */}
      <SvgArrow
        x1={176}
        x2={252}
        y={92}
        labelTop={
          isAnhydride && isExcess
            ? 'Rᵟ⁻ (2 mol)'
            : isExcess
              ? 'Rᵟ⁻ (excess)'
              : 'Rᵟ⁻ (1 eq)'
        }
      />

      {/* Tetrahedral Intermediate (with leaving group collapse arrows!) */}
      <g transform="translate(264, 92)">
        <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          R
        </text>
        <line x1={17} y1={0} x2={37} y2={0} stroke={P.carbon} strokeWidth={2} />
        <text x={42} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          C
        </text>
        <line x1={50} y1={-11} x2={50} y2={-32} stroke={P.oxygen} strokeWidth={2} />
        <text x={43} y={-38} fill={P.oxygen} fontSize={20} className="chem-text">
          O
        </text>
        <ChargeCircle cx={65} cy={-46} />
        <line
          x1={60}
          y1={0}
          x2={80}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2}
        />
        <text
          x={85}
          y={7}
          fill={P.nucleophile}
          fontSize={20}
          className="chem-text"
        >
          R
        </text>
        {/* Leaving group bond */}
        <line x1={50} y1={11} x2={50} y2={31} stroke={P.oxygen} strokeWidth={2} />
        <text
          x={42}
          y={49}
          fill={P.oxygen}
          fontSize={isAnhydride ? 14 : 18}
          className="chem-text"
        >
          {lgLabel}
        </text>
        {/* O- collapse into C=O and LG departure */}
        <CurvedElectronArrow
          d="M 41 -44 C 24 -44, 24 -22, 43 -18"
          tipX={44}
          tipY={-18}
          angleDeg={5}
        />
        <CurvedElectronArrow
          d="M 45 20 C 31 24, 30 38, 41 43"
          tipX={42}
          tipY={43}
          angleDeg={20}
        />
      </g>

      <SvgArrow
        x1={374}
        x2={450}
        y={92}
        labelTop={`−${lgLabel}⁻`}
        labelTopColor={P.oxygen}
        labelBottom="SₙAE"
      />

      {/* Ketone Intermediate / Product */}
      <g transform="translate(464, 92)">
        <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          R
        </text>
        <line x1={17} y1={0} x2={37} y2={0} stroke={P.carbon} strokeWidth={2} />
        <text x={42} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          C
        </text>
        <DoubleBondV x={50} y1={-11} y2={-32} />
        <text x={43} y={-38} fill={P.oxygen} fontSize={20} className="chem-text">
          O
        </text>
        <line
          x1={60}
          y1={0}
          x2={80}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2}
        />
        <text
          x={85}
          y={7}
          fill={P.nucleophile}
          fontSize={20}
          className="chem-text"
        >
          R
        </text>
        <text
          x={50}
          y={31}
          textAnchor="middle"
          fill={P.inkMuted}
          fontSize={12.5}
          fontWeight={600}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Ketone
        </text>
      </g>

      {isExcess ? (
        <>
          <SvgArrow
            x1={574}
            x2={682}
            y={92}
            labelTop="2) Rᵟ⁻, then H₂O"
            labelBottom="Nu⁻ addition"
          />
          <g transform="translate(698, 92)">
            <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
              R
            </text>
            <line x1={17} y1={0} x2={36} y2={0} stroke={P.carbon} strokeWidth={2} />
            <text x={41} y={7} fill={P.carbon} fontSize={20} className="chem-text">
              C
            </text>
            <line x1={49} y1={-11} x2={49} y2={-32} stroke={P.oxygen} strokeWidth={2} />
            <text x={41} y={-38} fontSize={20} className="chem-text">
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.hydrogen}>H</tspan>
            </text>
            <line
              x1={58}
              y1={0}
              x2={78}
              y2={0}
              stroke={P.nucleophile}
              strokeWidth={2}
            />
            <text
              x={83}
              y={7}
              fill={P.nucleophile}
              fontSize={20}
              className="chem-text"
            >
              R
            </text>
            <line
              x1={49}
              y1={11}
              x2={49}
              y2={30}
              stroke={P.nucleophile}
              strokeWidth={2}
            />
            <text
              x={43}
              y={49}
              fill={P.nucleophile}
              fontSize={20}
              className="chem-text"
            >
              R
            </text>
            <text
              x={136}
              y={4}
              textAnchor="middle"
              fill={P.inkPrimary}
              fontSize={13}
              fontWeight={700}
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              3° Alcohol
            </text>
            {isAnhydride && (
              <text
                x={136}
                y={22}
                textAnchor="middle"
                fill={P.oxygen}
                fontSize={12}
                fontWeight={600}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                + RCOOH
              </text>
            )}
          </g>
        </>
      ) : (
        <g transform="translate(592, 68)">
          <rect
            x={0}
            y={0}
            width={270}
            height={48}
            rx={12}
            fill="#E1E8F3"
            stroke="rgba(255,255,255,0.85)"
          />
          <text
            x={135}
            y={20}
            textAnchor="middle"
            fill={P.inkPrimary}
            fontSize={13}
            fontWeight={700}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            Stops at Ketone (1 equivalent)
          </text>
          <text
            x={135}
            y={37}
            textAnchor="middle"
            fill={P.inkMuted}
            fontSize={11.5}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            Switch to Excess to see 2nd addition → 3° Alcohol
          </text>
        </g>
      )}

      {/* ==================== ROW 2: Hydride H⊖ ==================== */}
      <SvgArrow
        x1={176}
        x2={252}
        y={246}
        labelTop={
          isAnhydride && isExcess
            ? 'H⊖ (4 mol)'
            : isExcess
              ? 'H⊖ (excess)'
              : 'H⊖ (1 eq)'
        }
      />

      {/* Tetrahedral Intermediate 2 */}
      <g transform="translate(264, 246)">
        <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          R
        </text>
        <line x1={17} y1={0} x2={37} y2={0} stroke={P.carbon} strokeWidth={2} />
        <text x={42} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          C
        </text>
        <line x1={50} y1={-11} x2={50} y2={-32} stroke={P.oxygen} strokeWidth={2} />
        <text x={43} y={-38} fill={P.oxygen} fontSize={20} className="chem-text">
          O
        </text>
        <ChargeCircle cx={65} cy={-46} />
        <line
          x1={60}
          y1={0}
          x2={80}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2}
        />
        <text
          x={85}
          y={7}
          fill={P.nucleophile}
          fontSize={20}
          className="chem-text"
        >
          H
        </text>
        <line x1={50} y1={11} x2={50} y2={31} stroke={P.oxygen} strokeWidth={2} />
        <text
          x={42}
          y={49}
          fill={P.oxygen}
          fontSize={isAnhydride ? 14 : 18}
          className="chem-text"
        >
          {lgLabel}
        </text>
        <CurvedElectronArrow
          d="M 41 -44 C 24 -44, 24 -22, 43 -18"
          tipX={44}
          tipY={-18}
          angleDeg={5}
        />
        <CurvedElectronArrow
          d="M 45 20 C 31 24, 30 38, 41 43"
          tipX={42}
          tipY={43}
          angleDeg={20}
        />
      </g>

      <SvgArrow
        x1={374}
        x2={450}
        y={246}
        labelTop={`−${lgLabel}⁻`}
        labelTopColor={P.oxygen}
        labelBottom="SₙAE"
      />

      {/* Aldehyde Intermediate / Product */}
      <g transform="translate(464, 246)">
        <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          R
        </text>
        <line x1={17} y1={0} x2={37} y2={0} stroke={P.carbon} strokeWidth={2} />
        <text x={42} y={7} fill={P.carbon} fontSize={20} className="chem-text">
          C
        </text>
        <DoubleBondV x={50} y1={-11} y2={-32} />
        <text x={43} y={-38} fill={P.oxygen} fontSize={20} className="chem-text">
          O
        </text>
        <line
          x1={60}
          y1={0}
          x2={80}
          y2={0}
          stroke={P.nucleophile}
          strokeWidth={2}
        />
        <text
          x={85}
          y={7}
          fill={P.nucleophile}
          fontSize={20}
          className="chem-text"
        >
          H
        </text>
        <text
          x={50}
          y={31}
          textAnchor="middle"
          fill={P.inkMuted}
          fontSize={12.5}
          fontWeight={600}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Aldehyde
        </text>
      </g>

      {isExcess ? (
        <>
          <SvgArrow
            x1={574}
            x2={682}
            y={246}
            labelTop="2) H⊖, then H₂O"
            labelBottom="Nu⁻ addition"
          />
          <g transform="translate(698, 246)">
            <text x={0} y={7} fontSize={20} className="chem-text">
              {isAnhydride && <tspan fill={P.nucleophile}>2 </tspan>}
              <tspan fill={P.carbon}>R—C</tspan>
              <tspan fill={P.nucleophile}>H₂</tspan>
              <tspan fill={P.carbon}>—</tspan>
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.hydrogen}>H</tspan>
            </text>
            <text
              x={64}
              y={31}
              textAnchor="middle"
              fill={P.inkPrimary}
              fontSize={13}
              fontWeight={700}
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {isAnhydride ? '2 × 1° Alcohol' : '1° Alcohol'}
            </text>
          </g>
        </>
      ) : (
        <g transform="translate(592, 222)">
          <rect
            x={0}
            y={0}
            width={270}
            height={48}
            rx={12}
            fill="#E1E8F3"
            stroke="rgba(255,255,255,0.85)"
          />
          <text
            x={135}
            y={20}
            textAnchor="middle"
            fill={P.inkPrimary}
            fontSize={13}
            fontWeight={700}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            Stops at Aldehyde (1 equivalent)
          </text>
          <text
            x={135}
            y={37}
            textAnchor="middle"
            fill={P.inkMuted}
            fontSize={11.5}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            Practically achieved with DIBAL-H at −78 °C
          </text>
        </g>
      )}
    </svg>
  );
};

/* ==========================================================================
   SECTION 3: NITRILES, CARBOXYLIC ACIDS, AMIDES & WORKED EXAMPLE (PDF p. 7–10, 12)
   ========================================================================== */
export const NitrogenAcidDiagram: React.FC<{
  substrate: NitrogenAcidSubstrateId;
}> = ({ substrate }) => {
  if (substrate === 'nitrile') {
    return (
      <svg
        viewBox="0 0 900 320"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Nitrile reactions with Grignard and hydride reagents"
      >
        <SvgCanvasSurface width={900} height={320} />

        {/* R—C≡N */}
        <g transform="translate(28, 162)">
          <text x={0} y={7} fill={P.carbon} fontSize={22} className="chem-text">
            R—C
          </text>
          <g stroke={P.nitrogen} strokeWidth={2} strokeLinecap="round">
            <line x1={53} y1={-5} x2={75} y2={-5} />
            <line x1={53} y1={0} x2={75} y2={0} />
            <line x1={53} y1={5} x2={75} y2={5} />
          </g>
          <text x={80} y={7} fill={P.nitrogen} fontSize={22} className="chem-text">
            N
          </text>
        </g>

        <path
          d="M 134 162 L 158 162 M 158 66 L 158 258"
          fill="none"
          stroke={P.arrow}
          strokeWidth={2.1}
        />

        {/* Row 1: Rδ- (1 eq or excess) -> Imine anion -> H2O -> Ketone (2nd R- = No reaction) */}
        <SvgArrow
          x1={158}
          x2={278}
          y={66}
          labelTop="Rᵟ⁻ (1 eq or excess)"
        />
        <g transform="translate(292, 66)">
          <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
            R—C
          </text>
          <g stroke={P.nitrogen} strokeWidth={1.9}>
            <line x1={48} y1={-7} x2={66} y2={-23} />
            <line x1={52} y1={-3} x2={70} y2={-19} />
          </g>
          <text x={72} y={-22} fill={P.nitrogen} fontSize={20} className="chem-text">
            N
          </text>
          <ChargeCircle cx={94} cy={-31} />
          <line x1={49} y1={9} x2={66} y2={25} stroke={P.nucleophile} strokeWidth={2} />
          <text x={70} y={36} fill={P.nucleophile} fontSize={19} className="chem-text">
            R
          </text>
        </g>
        <SvgArrow x1={398} x2={474} y={50} labelTop="H₂O" labelTopColor={P.hydrogen} />
        <text x={492} y={56} fontSize={20} className="chem-text">
          <tspan fill={P.carbon}>R</tspan>
          <tspan fill={P.nucleophile}>R</tspan>
          <tspan fill={P.carbon}>C</tspan>
          <tspan fill={P.oxygen}>=O</tspan>
          <tspan fill={P.inkMuted} fontSize={14} dx={10}>
            (Ketone)
          </tspan>
        </text>
        <SvgArrow x1={398} x2={474} y={88} labelTop="2nd Rᵟ⁻" />
        <text
          x={492}
          y={94}
          fill={P.oxygen}
          fontSize={14.5}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          No reaction (anionic repulsion)
        </text>

        {/* Row 2: H- (1 eq) -> Aldehyde */}
        <SvgArrow x1={158} x2={278} y={162} labelTop="H⊖ (1 eq / DIBAL-H)" />
        <g transform="translate(292, 162)">
          <text x={0} y={7} fill={P.carbon} fontSize={20} className="chem-text">
            R—C
          </text>
          <g stroke={P.nitrogen} strokeWidth={1.9}>
            <line x1={48} y1={-7} x2={66} y2={-23} />
            <line x1={52} y1={-3} x2={70} y2={-19} />
          </g>
          <text x={72} y={-22} fill={P.nitrogen} fontSize={20} className="chem-text">
            N
          </text>
          <ChargeCircle cx={94} cy={-31} />
          <line x1={49} y1={9} x2={66} y2={25} stroke={P.nucleophile} strokeWidth={2} />
          <text x={70} y={36} fill={P.nucleophile} fontSize={19} className="chem-text">
            H
          </text>
        </g>
        <SvgArrow x1={398} x2={474} y={162} labelTop="H₂O" labelTopColor={P.hydrogen} />
        <text x={492} y={168} fontSize={20} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.nucleophile}>H</tspan>
          <tspan fill={P.oxygen}>O</tspan>
          <tspan fill={P.inkMuted} fontSize={14} dx={10}>
            (Aldehyde)
          </tspan>
        </text>

        {/* Row 3: H- (excess) -> 1° Amine */}
        <SvgArrow x1={158} x2={278} y={258} labelTop="H⊖ (excess, LiAlH₄)" />
        <text x={294} y={264} fontSize={19} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.nucleophile}>H</tspan>
          <tspan fill={P.nitrogen}>=N⊖</tspan>
        </text>
        <SvgArrow x1={398} x2={474} y={258} labelTop="H⊖" />
        <text x={490} y={264} fontSize={19} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.nucleophile}>H₂</tspan>
          <tspan fill={P.nitrogen}>—N²⁻</tspan>
        </text>
        <SvgArrow x1={612} x2={682} y={258} labelTop="H₂O" labelTopColor={P.hydrogen} />
        <text x={694} y={264} fontSize={19} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.nucleophile}>H₂</tspan>
          <tspan fill={P.nitrogen}>—NH₂</tspan>
        </text>
        <text
          x={762}
          y={287}
          textAnchor="middle"
          fill={P.inkPrimary}
          fontSize={12.5}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          1° Amine
        </text>
      </svg>
    );
  }

  if (substrate === 'carboxylic-acid') {
    return (
      <svg
        viewBox="0 0 900 305"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Carboxylic acid reactions with Grignard and hydride reagents"
      >
        <SvgCanvasSurface width={900} height={305} />

        {/* R—C(=O)—OH */}
        <g transform="translate(26, 155)">
          <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
            R—C
          </text>
          <g stroke={P.oxygen} strokeWidth={2}>
            <line x1={48} y1={-8} x2={66} y2={-26} />
            <line x1={52} y1={-4} x2={70} y2={-22} />
          </g>
          <text x={72} y={-26} fill={P.oxygen} fontSize={21} className="chem-text">
            O
          </text>
          <line x1={50} y1={10} x2={68} y2={28} stroke={P.oxygen} strokeWidth={2} />
          <text x={71} y={40} fontSize={21} className="chem-text">
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
        </g>

        <path
          d="M 134 155 L 158 155 M 158 68 L 158 242"
          fill="none"
          stroke={P.arrow}
          strokeWidth={2.1}
        />

        {/* Row 1: Rδ- -> Acid-Base quench -> No further reaction */}
        <SvgArrow
          x1={158}
          x2={278}
          y={68}
          labelTop="Rᵟ⁻ (1 eq or excess)"
          labelBottom="Acid–Base"
          labelBottomColor={P.oxygen}
        />
        <text x={294} y={75} fontSize={20} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.oxygen}>OO⊖</tspan>
          <tspan fill={P.inkMuted}> + </tspan>
          <tspan fill={P.nucleophile}>R</tspan>
          <tspan fill={P.hydrogen}>—H</tspan>
        </text>
        <SvgArrow x1={486} x2={564} y={68} labelTop="2nd Rᵟ⁻" />
        <rect
          x={580}
          y={45}
          width={284}
          height={46}
          rx={12}
          fill="#E1E8F3"
          stroke="rgba(255,255,255,0.85)"
        />
        <text
          x={722}
          y={65}
          textAnchor="middle"
          fill={P.oxygen}
          fontSize={13.5}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          No Further Reaction
        </text>
        <text
          x={722}
          y={82}
          textAnchor="middle"
          fill={P.inkMuted}
          fontSize={11.5}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Resonance-stabilized carboxylate blocks Rᵟ⁻
        </text>

        {/* Row 2: H- (1 eq) -> Carboxylate + H2 gas */}
        <SvgArrow x1={158} x2={278} y={155} labelTop="H⊖ (1 eq)" labelBottom="Acid–Base" />
        <text x={294} y={162} fontSize={20} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.oxygen}>OO⊖</tspan>
          <tspan fill={P.inkMuted}> + </tspan>
          <tspan fill={P.hydrogen}>H₂↑</tspan>
        </text>

        {/* Row 3: H- (excess, LiAlH4) -> R-CH2-OH */}
        <SvgArrow x1={158} x2={278} y={242} labelTop="H⊖ (excess)" />
        <text x={294} y={249} fontSize={19} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.oxygen}>OO⊖</tspan>
          <tspan fill={P.inkMuted}> + </tspan>
          <tspan fill={P.hydrogen}>H₂↑</tspan>
        </text>
        <SvgArrow x1={432} x2={514} y={242} labelTop="H⊖ (LiAlH₄)" />
        <text x={528} y={249} fontSize={19} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.nucleophile}>H</tspan>
          <tspan fill={P.oxygen}>O</tspan>
        </text>
        <SvgArrow
          x1={614}
          x2={704}
          y={242}
          labelTop="H⊖, then H₂O"
          labelTopColor={P.hydrogen}
        />
        <text x={716} y={249} fontSize={19} className="chem-text">
          <tspan fill={P.carbon}>R—C</tspan>
          <tspan fill={P.nucleophile}>H₂</tspan>
          <tspan fill={P.oxygen}>—O</tspan>
          <tspan fill={P.hydrogen}>H</tspan>
        </text>
        <text
          x={786}
          y={273}
          textAnchor="middle"
          fill={P.inkPrimary}
          fontSize={12.5}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          1° Alcohol
        </text>
      </svg>
    );
  }

  if (substrate === 'amide') {
    return (
      <svg
        viewBox="0 0 900 285"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Amide reactions with Grignard and excess hydride reagents"
      >
        <SvgCanvasSurface width={900} height={285} />

        {/* R—C(=O)—NH2 */}
        <g transform="translate(24, 145)">
          <text x={0} y={7} fill={P.carbon} fontSize={21} className="chem-text">
            R—C
          </text>
          <g stroke={P.oxygen} strokeWidth={2}>
            <line x1={48} y1={-8} x2={66} y2={-26} />
            <line x1={52} y1={-4} x2={70} y2={-22} />
          </g>
          <text x={72} y={-26} fill={P.oxygen} fontSize={21} className="chem-text">
            O
          </text>
          <line x1={50} y1={10} x2={68} y2={28} stroke={P.nitrogen} strokeWidth={2} />
          <text x={71} y={40} fontSize={20} className="chem-text">
            <tspan fill={P.nitrogen}>N</tspan>
            <tspan fill={P.hydrogen}>H₂</tspan>
          </text>
        </g>

        <path
          d="M 134 145 L 156 145 M 156 76 L 156 206"
          fill="none"
          stroke={P.arrow}
          strokeWidth={2.1}
        />

        {/* Row 1: Rδ- (excess) -> Acid-Base */}
        <SvgArrow x1={156} x2={266} y={76} labelTop="Rᵟ⁻ (excess)" />
        <text x={282} y={83} fontSize={20} className="chem-text">
          <tspan fill={P.carbon}>R—C(</tspan>
          <tspan fill={P.oxygen}>=O</tspan>
          <tspan fill={P.carbon}>)—</tspan>
          <tspan fill={P.nitrogen}>NH⊖</tspan>
          <tspan fill={P.inkMuted}> + </tspan>
          <tspan fill={P.nucleophile}>R</tspan>
          <tspan fill={P.hydrogen}>—H</tspan>
        </text>
        <rect
          x={584}
          y={54}
          width={276}
          height={44}
          rx={12}
          fill="#E1E8F3"
          stroke="rgba(255,255,255,0.85)"
        />
        <text
          x={722}
          y={80}
          textAnchor="middle"
          fill={P.oxygen}
          fontSize={13}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Acid–Base Only (No C–C Addition)
        </text>

        {/* Row 2: H- (excess) -> Amide anion -> Imine -> 1° Amine */}
        <SvgArrow x1={156} x2={266} y={206} labelTop="H⊖ (excess)" />
        <text x={278} y={212} fontSize={18} className="chem-text">
          <tspan fill={P.carbon}>R—C(</tspan>
          <tspan fill={P.oxygen}>O</tspan>
          <tspan fill={P.carbon}>)</tspan>
          <tspan fill={P.nitrogen}>NH⊖</tspan>
          <tspan fill={P.hydrogen}> + H₂↑</tspan>
        </text>

        <SvgArrow x1={438} x2={504} y={206} labelTop="H⊖" labelBottom="−O²⁻" labelBottomColor={P.oxygen} />

        {/* Imine intermediate */}
        <g transform="translate(514, 206)">
          <text x={0} y={6} fontSize={19} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.nucleophile}>H</tspan>
            <tspan fill={P.nitrogen}>=NH</tspan>
          </text>
          <text
            x={48}
            y={30}
            textAnchor="middle"
            fill={P.nitrogen}
            fontSize={12}
            fontWeight={700}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            Imine intermediate
          </text>
        </g>

        <SvgArrow
          x1={626}
          x2={718}
          y={206}
          labelTop="H⊖, then H₂O"
          labelTopColor={P.hydrogen}
        />

        <g transform="translate(730, 206)">
          <text x={0} y={6} fontSize={19} className="chem-text">
            <tspan fill={P.carbon}>R—C</tspan>
            <tspan fill={P.nucleophile}>H₂</tspan>
            <tspan fill={P.nitrogen}>—NH₂</tspan>
          </text>
          <text
            x={64}
            y={30}
            textAnchor="middle"
            fill={P.inkPrimary}
            fontSize={12.5}
            fontWeight={700}
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            1° Amine
          </text>
        </g>
      </svg>
    );
  }

  /* Worked Example: Keto-Nitrile Chemoselectivity (PDF Page 12) */
  return (
    <svg
      viewBox="0 0 900 280"
      className="block w-full h-auto select-none"
      role="img"
      aria-label="Worked example: keto-nitrile treated with excess Grignard then water yields 3 degree alcohol and ketone"
    >
      <SvgCanvasSurface width={900} height={280} />

      <text
        x={30}
        y={38}
        fill={P.inkPrimary}
        fontSize={14}
        fontWeight={700}
        style={{ fontFamily: 'var(--font-ui)' }}
      >
        Worked Example (Slide 12): Bifunctional Keto-Nitrile with Excess Grignard
      </text>

      {/* Reactant: CH3-C(=O)-(CH2)4-CN */}
      <g transform="translate(36, 155)">
        <polyline
          points="0,14 28,-4 60,14 92,-4 124,14 156,-4 188,14"
          fill="none"
          stroke={P.carbon}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <DoubleBondV x={28} y1={-6} y2={-38} />
        <text x={20} y={-44} fill={P.oxygen} fontSize={20} className="chem-text">
          O
        </text>
        <text x={193} y={20} fill={P.nitrogen} fontSize={19} className="chem-text">
          CN
        </text>
        <text
          x={28}
          y={44}
          textAnchor="middle"
          fill={P.oxygen}
          fontSize={12}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Ketone
        </text>
        <text
          x={204}
          y={44}
          textAnchor="middle"
          fill={P.nitrogen}
          fontSize={12}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Nitrile
        </text>
      </g>

      <SvgArrow
        x1={276}
        x2={372}
        y={155}
        labelTop="Rᵟ⁻ (excess)"
        labelBottom="attacks both"
      />

      {/* Intermediate Dianion */}
      <g transform="translate(390, 155)">
        <polyline
          points="0,14 28,-4 60,14 92,-4 124,14 156,-4 184,12"
          fill="none"
          stroke={P.carbon}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Left O- and added R */}
        <line x1={28} y1={-4} x2={28} y2={-36} stroke={P.oxygen} strokeWidth={2.1} />
        <text x={20} y={-42} fill={P.oxygen} fontSize={19} className="chem-text">
          O
        </text>
        <ChargeCircle cx={42} cy={-51} />
        <line x1={28} y1={-4} x2={28} y2={24} stroke={P.nucleophile} strokeWidth={2.1} />
        <text x={22} y={42} fill={P.nucleophile} fontSize={18} className="chem-text">
          R
        </text>
        {/* Right C(=N-)-R */}
        <g stroke={P.nitrogen} strokeWidth={2}>
          <line x1={182} y1={10} x2={204} y2={-10} />
          <line x1={186} y1={14} x2={208} y2={-6} />
        </g>
        <text x={208} y={-10} fill={P.nitrogen} fontSize={19} className="chem-text">
          N
        </text>
        <ChargeCircle cx={228} cy={-19} />
        <line x1={184} y1={12} x2={184} y2={36} stroke={P.nucleophile} strokeWidth={2.1} />
        <text x={178} y={53} fill={P.nucleophile} fontSize={18} className="chem-text">
          R
        </text>
      </g>

      <SvgArrow
        x1={622}
        x2={690}
        y={155}
        labelTop="H₂O"
        labelTopColor={P.hydrogen}
        labelBottom="hydrolysis"
      />

      {/* Final Product: 3° Alcohol + Ketone */}
      <g transform="translate(706, 155)">
        <polyline
          points="0,14 28,-4 60,14 92,-4 124,14 150,-2"
          fill="none"
          stroke={P.carbon}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1={28} y1={-4} x2={28} y2={-36} stroke={P.oxygen} strokeWidth={2.1} />
        <text x={18} y={-42} fontSize={19} className="chem-text">
          <tspan fill={P.oxygen}>O</tspan>
          <tspan fill={P.hydrogen}>H</tspan>
        </text>
        <line x1={28} y1={-4} x2={28} y2={24} stroke={P.nucleophile} strokeWidth={2.1} />
        <text x={22} y={42} fill={P.nucleophile} fontSize={18} className="chem-text">
          R
        </text>
        <text
          x={28}
          y={64}
          textAnchor="middle"
          fill={P.inkPrimary}
          fontSize={12}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          3° Alcohol
        </text>

        <DoubleBondV x={150} y1={-4} y2={-34} />
        <text x={142} y={-40} fill={P.oxygen} fontSize={19} className="chem-text">
          O
        </text>
        <line x1={150} y1={-2} x2={172} y2={14} stroke={P.nucleophile} strokeWidth={2.1} />
        <text x={174} y={24} fill={P.nucleophile} fontSize={18} className="chem-text">
          R
        </text>
        <text
          x={152}
          y={64}
          textAnchor="middle"
          fill={P.nitrogen}
          fontSize={12}
          fontWeight={700}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Ketone
        </text>
      </g>
    </svg>
  );
};
