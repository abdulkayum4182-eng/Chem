import React, { useState } from 'react';
import { Eye, EyeOff, Lightbulb } from 'lucide-react';
import { DECK_PALETTE as P } from '../data/reductionDeckData';
import { buildOpenArrowheadPath } from '../data/wolffKishnerGeometry';
import {
  WORKED_EXAMPLES,
  createPracticeModeSet,
  toggleExampleReveal,
  type WorkedExampleId,
} from '../data/workedExamplesData';

const ArrowInline: React.FC<{
  x1: number;
  x2: number;
  y: number;
  top?: string;
  topColor?: string;
  bottom?: string;
  bottomColor?: string;
}> = ({
  x1,
  x2,
  y,
  top,
  topColor = P.nucleophile,
  bottom,
  bottomColor = P.inkMuted,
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
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d={buildOpenArrowheadPath(x2, y, 0, 8, 34)}
        fill="none"
        stroke={P.arrow}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {top && (
        <text
          x={mid}
          y={y - 8}
          textAnchor="middle"
          fill={topColor}
          fontSize={13.5}
          fontWeight={600}
          className="chem-text"
        >
          {top}
        </text>
      )}
      {bottom && (
        <text
          x={mid}
          y={y + 16}
          textAnchor="middle"
          fill={bottomColor}
          fontSize={11.5}
          fontWeight={600}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {bottom}
        </text>
      )}
    </g>
  );
};

const DoubleBond: React.FC<{
  x: number;
  y1: number;
  y2: number;
  color?: string;
}> = ({ x, y1, y2, color = P.oxygen }) => (
  <g stroke={color} strokeWidth={1.9} strokeLinecap="round">
    <line x1={x - 2.4} y1={y1} x2={x - 2.4} y2={y2} />
    <line x1={x + 2.4} y1={y1} x2={x + 2.4} y2={y2} />
  </g>
);

const HiddenProductOverlay: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
}> = ({ x, y, width, height }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={14}
      fill="#DFE7F3"
      stroke="rgba(255,255,255,0.9)"
      strokeWidth={1.4}
      strokeDasharray="6 4"
    />
    <text
      x={x + width / 2}
      y={y + height / 2 - 4}
      textAnchor="middle"
      fill={P.inkPrimary}
      fontSize={14}
      fontWeight={700}
      style={{ fontFamily: 'var(--font-ui)' }}
    >
      Product Hidden (Practice Mode)
    </text>
    <text
      x={x + width / 2}
      y={y + height / 2 + 16}
      textAnchor="middle"
      fill={P.inkMuted}
      fontSize={12}
      style={{ fontFamily: 'var(--font-ui)' }}
    >
      Predict the structure first, then click Reveal Solution below
    </text>
  </g>
);

const SurfaceBg: React.FC<{ width: number; height: number }> = ({
  width,
  height,
}) => (
  <rect width={width} height={height} rx={16} fill="#E7EDF5" />
);

/* ==========================================================================
   INLINE SVG VISUALS FOR ALL 5 WORKED EXAMPLES
   ========================================================================== */
const WorkedExampleVisual: React.FC<{
  id: WorkedExampleId;
  hidden: boolean;
}> = ({ id, hidden }) => {
  /* EXAMPLE 1: Tri-functional Keto–Ester–Carboxylic Acid Chemoselectivity */
  if (id === 'chemoselective-tri-carbonyl') {
    return (
      <svg
        viewBox="0 0 900 286"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Chemoselective reduction of keto-ester-carboxylic acid using NaBH4, B2H6, and LiAlH4"
      >
        <SurfaceBg width={900} height={286} />

        {/* Reactant: HOOC—CH2—C(=O)—CH2—COOCH3 */}
        <g transform="translate(22, 152)">
          <text x={0} y={4} fontSize={17} className="chem-text">
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.oxygen}>OOC</tspan>
          </text>
          <polyline
            points="54,-2 78,-18 106,-2 134,-18 160,-2"
            fill="none"
            stroke={P.carbon}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Central Ketone =O */}
          <DoubleBond x={106} y1={-4} y2={-34} />
          <text x={99} y={-40} fill={P.oxygen} fontSize={18} className="chem-text">
            O
          </text>
          {/* Ester group */}
          <text x={165} y={4} fontSize={17} className="chem-text">
            <tspan fill={P.oxygen}>COO</tspan>
            <tspan fill={P.carbon}>Me</tspan>
          </text>
          {/* Subtle functional tags */}
          <text x={24} y={24} textAnchor="middle" fill={P.oxygen} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            Acid
          </text>
          <text x={106} y={24} textAnchor="middle" fill={P.electrons} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            Ketone
          </text>
          <text x={196} y={24} textAnchor="middle" fill={P.carbon} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            Ester
          </text>
        </g>

        {/* 3-way trunk */}
        <path
          d="M 254 148 L 278 148 M 278 52 L 278 238"
          fill="none"
          stroke={P.arrow}
          strokeWidth={2}
        />

        <ArrowInline
          x1={278}
          x2={426}
          y={52}
          top="NaBH₄ / MeOH"
          topColor={P.nucleophile}
          bottom="(a) Mild nucleophilic"
        />
        <ArrowInline
          x1={278}
          x2={426}
          y={148}
          top="B₂H₆ (BH₃·THF)"
          topColor={P.nitrogen}
          bottom="(b) Electrophilic"
        />
        <ArrowInline
          x1={278}
          x2={426}
          y={238}
          top="LiAlH₄, then H₂O"
          topColor={P.oxygen}
          bottom="(c) Non-selective"
        />

        {hidden ? (
          <HiddenProductOverlay x={442} y={18} width={440} height={250} />
        ) : (
          <g>
            {/* Product (a): Ketone reduced to 2° alcohol only */}
            <g transform="translate(448, 56)">
              <text x={0} y={4} fontSize={17} className="chem-text">
                <tspan fill={P.hydrogen}>H</tspan>
                <tspan fill={P.oxygen}>OOC</tspan>
              </text>
              <polyline
                points="54,-2 78,-16 106,-2 134,-16 160,-2"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1={106} y1={-4} x2={106} y2={-26} stroke={P.oxygen} strokeWidth={2} />
              <text x={96} y={-31} fontSize={16.5} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <text x={165} y={4} fontSize={17} className="chem-text">
                <tspan fill={P.oxygen}>COO</tspan>
                <tspan fill={P.carbon}>Me</tspan>
              </text>
              <rect x={252} y={-19} width={178} height={28} rx={9} fill="#DCE5F2" />
              <text x={341} y={-1} textAnchor="middle" fill={P.nucleophile} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                Only Ketone → 2° OH
              </text>
            </g>

            {/* Product (b): Carboxylic acid reduced selectively */}
            <g transform="translate(448, 152)">
              <text x={0} y={4} fontSize={17} className="chem-text">
                <tspan fill={P.hydrogen}>H</tspan>
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.carbon}>CH₂</tspan>
              </text>
              <polyline
                points="58,-2 82,-16 110,-2 138,-16 164,-2"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <DoubleBond x={110} y1={-4} y2={-28} />
              <text x={103} y={-34} fill={P.oxygen} fontSize={17} className="chem-text">
                O
              </text>
              <text x={168} y={4} fontSize={17} className="chem-text">
                <tspan fill={P.oxygen}>COO</tspan>
                <tspan fill={P.carbon}>Me</tspan>
              </text>
              <rect x={252} y={-19} width={178} height={28} rx={9} fill="#DCE5F2" />
              <text x={341} y={-1} textAnchor="middle" fill={P.nitrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                —COOH Reduced Fastest
              </text>
            </g>

            {/* Product (c): All three reduced to triol */}
            <g transform="translate(448, 242)">
              <text x={0} y={4} fontSize={17} className="chem-text">
                <tspan fill={P.hydrogen}>H</tspan>
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.carbon}>CH₂</tspan>
              </text>
              <polyline
                points="58,-2 82,-16 110,-2 138,-16 164,-2"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1={110} y1={-4} x2={110} y2={-26} stroke={P.oxygen} strokeWidth={2} />
              <text x={100} y={-31} fontSize={16.5} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <text x={168} y={4} fontSize={17} className="chem-text">
                <tspan fill={P.carbon}>CH₂</tspan>
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <rect x={252} y={-19} width={178} height={28} rx={9} fill="#DCE5F2" />
              <text x={341} y={-1} textAnchor="middle" fill={P.oxygen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                All 3 → Triol (+ MeOH)
              </text>
            </g>
          </g>
        )}
      </svg>
    );
  }

  /* EXAMPLE 2: Grignard Equivalents on Hydroxy-Ester (3 eq total) */
  if (id === 'grignard-equivalents-hydroxy-ester') {
    return (
      <svg
        viewBox="0 0 900 225"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Stepwise reaction of methyl 3-hydroxypropanoate with 3 equivalents of CH3MgBr"
      >
        <SurfaceBg width={900} height={225} />

        {/* Reactant */}
        <g transform="translate(20, 120)">
          <rect x={-4} y={-24} width={34} height={28} rx={8} fill="rgba(184,93,8,0.14)" />
          <text x={0} y={-4} fontSize={17} className="chem-text">
            <tspan fill={P.hydrogen}>H</tspan>
            <tspan fill={P.oxygen}>O</tspan>
          </text>
          <polyline
            points="28,-10 52,6 76,-10 102,6"
            fill="none"
            stroke={P.carbon}
            strokeWidth={2.1}
            strokeLinecap="round"
          />
          <DoubleBond x={102} y1={4} y2={-24} />
          <text x={95} y={-30} fill={P.oxygen} fontSize={17} className="chem-text">
            O
          </text>
          <text x={106} y={14} fontSize={16.5} className="chem-text">
            <tspan fill={P.oxygen}>—O</tspan>
            <tspan fill={P.carbon}>Me</tspan>
          </text>
          <text x={14} y={28} textAnchor="middle" fill={P.hydrogen} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            Acidic H
          </text>
          <text x={122} y={38} textAnchor="middle" fill={P.oxygen} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            Ester (2 eq)
          </text>
        </g>

        <ArrowInline
          x1={182}
          x2={278}
          y={112}
          top="1st eq MeMgBr"
          bottom="Acid–Base (−CH₄↑)"
          bottomColor={P.hydrogen}
        />

        {hidden ? (
          <HiddenProductOverlay x={294} y={32} width={588} height={162} />
        ) : (
          <g>
            {/* Stage 2: Alkoxide-ester */}
            <g transform="translate(292, 120)">
              <text x={0} y={-4} fontSize={17} className="chem-text">
                <tspan fill={P.electrons}>⊖</tspan>
                <tspan fill={P.oxygen}>O</tspan>
              </text>
              <polyline
                points="28,-10 50,6 72,-10 96,6"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.1}
              />
              <DoubleBond x={96} y1={4} y2={-24} />
              <text x={89} y={-30} fill={P.oxygen} fontSize={17} className="chem-text">
                O
              </text>
              <text x={100} y={14} fontSize={16} className="chem-text">
                <tspan fill={P.oxygen}>—O</tspan>
                <tspan fill={P.carbon}>Me</tspan>
              </text>
              <text x={72} y={40} textAnchor="middle" fill={P.hydrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                + 1 mol CH₄↑
              </text>
            </g>

            <ArrowInline
              x1={452}
              x2={546}
              y={112}
              top="2nd eq MeMgBr"
              bottom="SₙAE (−MeO⁻)"
              bottomColor={P.oxygen}
            />

            {/* Stage 3: Alkoxide-ketone */}
            <g transform="translate(558, 120)">
              <text x={0} y={-4} fontSize={17} className="chem-text">
                <tspan fill={P.electrons}>⊖</tspan>
                <tspan fill={P.oxygen}>O</tspan>
              </text>
              <polyline
                points="28,-10 48,6 68,-10 90,6"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.1}
              />
              <DoubleBond x={90} y1={4} y2={-24} />
              <text x={83} y={-30} fill={P.oxygen} fontSize={17} className="chem-text">
                O
              </text>
              <text x={94} y={14} fill={P.nucleophile} fontSize={16.5} className="chem-text">
                —Me
              </text>
              <text x={66} y={40} textAnchor="middle" fill={P.inkMuted} fontSize={11} fontWeight={600} style={{ fontFamily: 'var(--font-ui)' }}>
                Ketone intermediate
              </text>
            </g>

            <ArrowInline
              x1={692}
              x2={774}
              y={112}
              top="3rd eq, H₂O"
              bottom="Nu⁻ add."
              bottomColor={P.electrons}
            />

            {/* Stage 4: Final 1,3-diol */}
            <g transform="translate(784, 120)">
              <text x={0} y={-4} fontSize={16.5} className="chem-text">
                <tspan fill={P.hydrogen}>H</tspan>
                <tspan fill={P.oxygen}>O</tspan>
              </text>
              <polyline
                points="26,-10 44,6 62,-10 80,6"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.1}
              />
              <line x1={80} y1={4} x2={80} y2={-20} stroke={P.oxygen} strokeWidth={2} />
              <text x={71} y={-25} fontSize={16} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <line x1={80} y1={6} x2={98} y2={-4} stroke={P.nucleophile} strokeWidth={2} />
              <line x1={80} y1={6} x2={96} y2={22} stroke={P.nucleophile} strokeWidth={2} />
              <text x={100} y={-3} fill={P.nucleophile} fontSize={13.5} className="chem-text">
                Me
              </text>
              <text x={98} y={29} fill={P.nucleophile} fontSize={13.5} className="chem-text">
                Me
              </text>
              <rect x={-2} y={44} width={104} height={24} rx={8} fill="#DCE5F2" />
              <text x={50} y={60} textAnchor="middle" fill={P.nitrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                3 eq Total
              </text>
            </g>
          </g>
        )}
      </svg>
    );
  }

  /* EXAMPLE 3: Cyclic γ-Butyrolactone with LiAlH4 vs DIBAL-H (-78 °C) */
  if (id === 'cyclic-lactone-reduction') {
    return (
      <svg
        viewBox="0 0 900 248"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Reduction of gamma-butyrolactone with LiAlH4 to butane-1,4-diol versus DIBAL-H at -78 C to lactol"
      >
        <SurfaceBg width={900} height={248} />

        {/* γ-Butyrolactone 5-membered ring */}
        <g transform="translate(88, 128)">
          {/* Pentagon vertices: top-O (0,-42), right-C=O (40,-12), bot-right (25,36), bot-left (-25,36), left (-40,-12) */}
          <polyline
            points="12,-34 40,-12 25,36 -25,36 -40,-12 -12,-34"
            fill="none"
            stroke={P.carbon}
            strokeWidth={2.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x={0} y={-30} textAnchor="middle" fill={P.oxygen} fontSize={20} fontWeight={700} className="chem-text">
            O
          </text>
          {/* Carbonyl C=O extending right-up from (40,-12) */}
          <g stroke={P.oxygen} strokeWidth={2.1} strokeLinecap="round">
            <line x1={40} y1={-15} x2={68} y2={-30} />
            <line x1={43} y1={-9} x2={71} y2={-24} />
          </g>
          <text x={74} y={-26} fill={P.oxygen} fontSize={20} className="chem-text">
            O
          </text>
          <text x={4} y={62} textAnchor="middle" fill={P.inkPrimary} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            γ-Butyrolactone
          </text>
        </g>

        <path
          d="M 192 128 L 222 128 M 222 68 L 222 188"
          fill="none"
          stroke={P.arrow}
          strokeWidth={2.1}
        />

        <ArrowInline
          x1={222}
          x2={420}
          y={68}
          top="LiAlH₄ (excess), then H₂O"
          topColor={P.oxygen}
          bottom="Full ring-opening reduction"
        />
        <ArrowInline
          x1={222}
          x2={420}
          y={188}
          top="DIBAL-H (1 eq), −78 °C, H₂O"
          topColor={P.nitrogen}
          bottom="Single H⁻ stop"
        />

        {hidden ? (
          <HiddenProductOverlay x={438} y={24} width={442} height={200} />
        ) : (
          <g>
            {/* Top Product: Butane-1,4-diol */}
            <g transform="translate(462, 74)">
              <text x={0} y={4} fontSize={19} className="chem-text">
                <tspan fill={P.hydrogen}>H</tspan>
                <tspan fill={P.oxygen}>O</tspan>
              </text>
              <polyline
                points="32,-4 60,-20 92,-4 124,-20 156,-4"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x={162} y={4} fontSize={19} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <rect x={218} y={-22} width={196} height={36} rx={10} fill="#DCE5F2" />
              <text x={316} y={-5} textAnchor="middle" fill={P.inkPrimary} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                Butane-1,4-diol
              </text>
              <text x={316} y={9} textAnchor="middle" fill={P.inkMuted} fontSize={10.5} style={{ fontFamily: 'var(--font-ui)' }}>
                Ring oxygen retained on chain
              </text>
            </g>

            {/* Bottom Product: Cyclic Lactol (2-Hydroxytetrahydrofuran) */}
            <g transform="translate(522, 188)">
              <polyline
                points="10,-28 34,-10 21,28 -21,28 -34,-10 -10,-28"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x={0} y={-24} textAnchor="middle" fill={P.oxygen} fontSize={18} fontWeight={700} className="chem-text">
                O
              </text>
              {/* C2 has —OH and added —H */}
              <line x1={34} y1={-10} x2={60} y2={-24} stroke={P.oxygen} strokeWidth={2} />
              <text x={63} y={-22} fontSize={17} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <line x1={34} y1={-10} x2={60} y2={4} stroke={P.nucleophile} strokeWidth={2} />
              <text x={64} y={10} fill={P.nucleophile} fontSize={16.5} className="chem-text">
                H
              </text>

              <rect x={158} y={-18} width={196} height={36} rx={10} fill="#DCE5F2" />
              <text x={256} y={-1} textAnchor="middle" fill={P.nitrogen} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                Cyclic Lactol (Hemiacetal)
              </text>
              <text x={256} y={13} textAnchor="middle" fill={P.inkMuted} fontSize={10.5} style={{ fontFamily: 'var(--font-ui)' }}>
                2-Hydroxytetrahydrofuran
              </text>
            </g>
          </g>
        )}
      </svg>
    );
  }

  /* EXAMPLE 4: Orthogonal NaBH4 vs B2H6 on ClOC-(CH2)3-COOH */
  if (id === 'orthogonal-b2h6-nabh4') {
    return (
      <svg
        viewBox="0 0 900 245"
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Orthogonal chemoselective reduction of acid chloride versus carboxylic acid using NaBH4 and B2H6"
      >
        <SurfaceBg width={900} height={245} />

        {/* Reactant: Cl—C(=O)—(CH2)3—C(=O)—OH */}
        <g transform="translate(24, 128)">
          <text x={0} y={10} fill={P.oxygen} fontSize={18} className="chem-text">
            Cl
          </text>
          <polyline
            points="22,4 44,-10 72,6 100,-10 128,6 156,-10"
            fill="none"
            stroke={P.carbon}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <DoubleBond x={44} y1={-12} y2={-38} />
          <text x={37} y={-44} fill={P.oxygen} fontSize={18} className="chem-text">
            O
          </text>
          <DoubleBond x={156} y1={-12} y2={-38} />
          <text x={149} y={-44} fill={P.oxygen} fontSize={18} className="chem-text">
            O
          </text>
          <line x1={156} y1={-10} x2={178} y2={4} stroke={P.oxygen} strokeWidth={2.1} />
          <text x={182} y={12} fontSize={18} className="chem-text">
            <tspan fill={P.oxygen}>O</tspan>
            <tspan fill={P.hydrogen}>H</tspan>
          </text>
          <text x={36} y={32} textAnchor="middle" fill={P.nucleophile} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            —COCl
          </text>
          <text x={172} y={32} textAnchor="middle" fill={P.nitrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
            —COOH
          </text>
        </g>

        <path
          d="M 244 124 L 270 124 M 270 68 L 270 184"
          fill="none"
          stroke={P.arrow}
          strokeWidth={2.1}
        />

        <ArrowInline
          x1={270}
          x2={430}
          y={68}
          top="NaBH₄ / MeOH"
          topColor={P.nucleophile}
          bottom="Attacks —COCl only"
        />
        <ArrowInline
          x1={270}
          x2={430}
          y={184}
          top="B₂H₆ (BH₃·THF)"
          topColor={P.nitrogen}
          bottom="Attacks —COOH only"
        />

        {hidden ? (
          <HiddenProductOverlay x={448} y={24} width={432} height={198} />
        ) : (
          <g>
            {/* Top Product: HOCH2-(CH2)3-COOH */}
            <g transform="translate(458, 72)">
              <text x={0} y={6} fontSize={18} className="chem-text">
                <tspan fill={P.hydrogen}>H</tspan>
                <tspan fill={P.oxygen}>O</tspan>
              </text>
              <polyline
                points="30,-2 54,-14 82,2 110,-14 138,2 166,-14"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.2}
              />
              <DoubleBond x={166} y1={-16} y2={-38} />
              <text x={159} y={-43} fill={P.oxygen} fontSize={17} className="chem-text">
                O
              </text>
              <line x1={166} y1={-14} x2={186} y2={0} stroke={P.oxygen} strokeWidth={2} />
              <text x={189} y={8} fontSize={17} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <rect x={232} y={-20} width={186} height={32} rx={10} fill="#DCE5F2" />
              <text x={325} y={0} textAnchor="middle" fill={P.nucleophile} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                —COCl → CH₂OH (Acid intact)
              </text>
            </g>

            {/* Bottom Product: ClOC-(CH2)3-CH2OH */}
            <g transform="translate(458, 188)">
              <text x={0} y={8} fill={P.oxygen} fontSize={18} className="chem-text">
                Cl
              </text>
              <polyline
                points="22,2 44,-12 72,4 100,-12 128,4 156,-12 180,2"
                fill="none"
                stroke={P.carbon}
                strokeWidth={2.2}
              />
              <DoubleBond x={44} y1={-14} y2={-36} />
              <text x={37} y={-41} fill={P.oxygen} fontSize={17} className="chem-text">
                O
              </text>
              <text x={184} y={8} fontSize={17.5} className="chem-text">
                <tspan fill={P.oxygen}>O</tspan>
                <tspan fill={P.hydrogen}>H</tspan>
              </text>
              <rect x={232} y={-20} width={186} height={32} rx={10} fill="#DCE5F2" />
              <text x={325} y={0} textAnchor="middle" fill={P.nitrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
                —COOH → CH₂OH (Cl intact)
              </text>
            </g>
          </g>
        )}
      </svg>
    );
  }

  /* EXAMPLE 5: Nitrile–Ester Bifunctional Substrate with PhMgBr vs DIBAL-H */
  return (
    <svg
      viewBox="0 0 900 252"
      className="block w-full h-auto select-none"
      role="img"
      aria-label="Bifunctional nitrile-ester treated with excess PhMgBr versus 2 equivalents DIBAL-H at -78 C"
    >
      <SurfaceBg width={900} height={252} />

      {/* Reactant: N≡C—CH2—CH2—C(=O)—OEt */}
      <g transform="translate(24, 132)">
        <text x={0} y={6} fill={P.nitrogen} fontSize={18} className="chem-text">
          NC
        </text>
        <polyline
          points="32,-2 58,-16 86,0 114,-16 142,0"
          fill="none"
          stroke={P.carbon}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <DoubleBond x={142} y1={-2} y2={-30} />
        <text x={135} y={-36} fill={P.oxygen} fontSize={18} className="chem-text">
          O
        </text>
        <text x={148} y={8} fontSize={17.5} className="chem-text">
          <tspan fill={P.oxygen}>—O</tspan>
          <tspan fill={P.carbon}>Et</tspan>
        </text>
        <text x={16} y={28} textAnchor="middle" fill={P.nitrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Nitrile
        </text>
        <text x={156} y={28} textAnchor="middle" fill={P.oxygen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Ester
        </text>
      </g>

      <path
        d="M 226 128 L 252 128 M 252 72 L 252 188"
        fill="none"
        stroke={P.arrow}
        strokeWidth={2.1}
      />

      <ArrowInline
        x1={252}
        x2={438}
        y={72}
        top="PhMgBr (excess), then H₂O"
        topColor={P.nucleophile}
        bottom="(a) Consumes 3 eq total"
      />
      <ArrowInline
        x1={252}
        x2={438}
        y={188}
        top="DIBAL-H (2 eq), −78 °C, H₂O"
        topColor={P.nitrogen}
        bottom="(b) 1 H⁻ at each end"
      />

      {hidden ? (
        <HiddenProductOverlay x={456} y={22} width={426} height={208} />
      ) : (
        <g>
          {/* Product (a): Ph-C(=O)-CH2-CH2-C(OH)Ph2 */}
          <g transform="translate(466, 78)">
            <text x={0} y={4} fill={P.nucleophile} fontSize={17} className="chem-text">
              Ph
            </text>
            <polyline
              points="26,-2 48,-14 76,2 104,-14 132,2"
              fill="none"
              stroke={P.carbon}
              strokeWidth={2.2}
            />
            <DoubleBond x={48} y1={-16} y2={-40} />
            <text x={41} y={-45} fill={P.oxygen} fontSize={17} className="chem-text">
              O
            </text>
            {/* Right 3° diphenyl alcohol */}
            <line x1={132} y1={0} x2={132} y2={-24} stroke={P.oxygen} strokeWidth={2} />
            <text x={123} y={-29} fontSize={16.5} className="chem-text">
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.hydrogen}>H</tspan>
            </text>
            <line x1={132} y1={2} x2={156} y2={-8} stroke={P.nucleophile} strokeWidth={2} />
            <line x1={132} y1={2} x2={156} y2={16} stroke={P.nucleophile} strokeWidth={2} />
            <text x={160} y={-6} fill={P.nucleophile} fontSize={15} className="chem-text">
              Ph
            </text>
            <text x={160} y={22} fill={P.nucleophile} fontSize={15} className="chem-text">
              Ph
            </text>

            <rect x={204} y={-22} width={206} height={36} rx={10} fill="#DCE5F2" />
            <text x={307} y={-6} textAnchor="middle" fill={P.inkPrimary} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
              Ketone (1 eq) + 3° Alcohol (2 eq)
            </text>
            <text x={307} y={9} textAnchor="middle" fill={P.inkMuted} fontSize={10.5} style={{ fontFamily: 'var(--font-ui)' }}>
              3 equivalents PhMgBr consumed
            </text>
          </g>

          {/* Product (b): OHC-CH2-CH2-CHO */}
          <g transform="translate(466, 192)">
            <text x={0} y={4} fontSize={18} className="chem-text">
              <tspan fill={P.oxygen}>O</tspan>
              <tspan fill={P.nucleophile}>H</tspan>
              <tspan fill={P.carbon}>C</tspan>
            </text>
            <polyline
              points="46,-2 74,-16 104,0 134,-16"
              fill="none"
              stroke={P.carbon}
              strokeWidth={2.2}
            />
            <text x={140} y={4} fontSize={18} className="chem-text">
              <tspan fill={P.carbon}>C</tspan>
              <tspan fill={P.nucleophile}>H</tspan>
              <tspan fill={P.oxygen}>O</tspan>
            </text>

            <rect x={204} y={-22} width={206} height={36} rx={10} fill="#DCE5F2" />
            <text x={307} y={-6} textAnchor="middle" fill={P.nitrogen} fontSize={11.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
              1,4-Dialdehyde (Succinaldehyde)
            </text>
            <text x={307} y={9} textAnchor="middle" fill={P.inkMuted} fontSize={10.5} style={{ fontFamily: 'var(--font-ui)' }}>
              Both —CN and —COOEt → —CHO
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};

export const WorkedExamplesSection: React.FC = () => {
  const [hiddenIds, setHiddenIds] = useState<Set<WorkedExampleId>>(
    () => new Set<WorkedExampleId>()
  );

  const isAllHidden = hiddenIds.size === WORKED_EXAMPLES.length;

  const handleTogglePracticeMode = () => {
    setHiddenIds(createPracticeModeSet(!isAllHidden));
  };

  return (
    <section
      id="worked-examples"
      data-testid="worked-examples-section"
      className="scroll-mt-8"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B85D08]">
            Section 6 · Applied Problem Solving
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
            Worked Examples &amp; Selectivity Practice
          </h2>
          <p className="mt-1 text-sm text-[#4A5E78]">
            Multi-functional substrates testing chemoselectivity, reagent equivalents, ring-opening, and orthogonal hydride choice.
          </p>
        </div>

        <button
          type="button"
          onClick={handleTogglePracticeMode}
          aria-pressed={isAllHidden}
          data-testid="practice-mode-toggle"
          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
            isAllHidden
              ? 'neu-btn-pressed text-[#0C8262]'
              : 'neu-btn text-[#243B63] hover:text-[#0280C2]'
          }`}
        >
          {isAllHidden ? (
            <>
              <Eye className="h-3.5 w-3.5" />
              <span>Show All Solutions</span>
            </>
          ) : (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              <span>Practice Mode (Hide Products)</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-6">
        {WORKED_EXAMPLES.map((example) => {
          const isHidden = hiddenIds.has(example.id);
          return (
            <article
              key={example.id}
              data-testid={`worked-example-${example.number}`}
              className="neu-card rounded-[28px] p-5 sm:p-6"
            >
              {/* Example Header & Per-Card Reveal Toggle */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.11em]">
                    <span className="text-[#0280C2]">
                      Example {example.number}
                    </span>
                    <span className="text-[#94A3B8]">·</span>
                    <span className="text-[#0C8262]">{example.category}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-[#1E2D45]">
                    {example.title}
                  </h3>
                  <p className="mt-1 max-w-[78ch] text-xs leading-relaxed text-[#475B75] sm:text-sm">
                    {example.prompt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setHiddenIds((prev) => toggleExampleReveal(prev, example.id))
                  }
                  aria-expanded={!isHidden}
                  className="neu-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#243B63] hover:text-[#0280C2] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
                >
                  {isHidden ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#0C8262]" />
                      <span>Reveal Solution</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[#53647D]" />
                      <span>Hide Solution</span>
                    </>
                  )}
                </button>
              </div>

              {/* Inline Conserved-Unit SVG Visual */}
              <div className="mt-4 overflow-hidden rounded-[20px]">
                <WorkedExampleVisual id={example.id} hidden={isHidden} />
              </div>

              {/* Concise Reasoning & Common Trap (revealed with solution) */}
              {!isHidden && (
                <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#D2DCE9] pt-4 lg:grid-cols-12">
                  <div className="lg:col-span-8 space-y-1.5">
                    <p className="text-xs font-bold text-[#1E2D45]">
                      Solution: {example.answerSummary}
                    </p>
                    <ul className="space-y-1 text-xs leading-relaxed text-[#475B75]">
                      {example.keySteps.map((step, idx) => (
                        <li key={idx}>• {step}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4">
                    <div className="neu-inset-well rounded-2xl p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#B85D08]">
                        <Lightbulb className="h-3.5 w-3.5" />
                        <span>Watch Out</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475B75]">
                        {example.commonTrap}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
