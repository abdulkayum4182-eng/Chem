import React, { useState } from 'react';
import { HexRing, HDoubleBond, VDoubleBond } from './McqSvgPrimitives';

/**
 * Conserved structural-unit IDs for organic chemistry atom/group mapping.
 * Each unit retains one consistent color from Reactant -> Intermediate -> Product.
 */
export type ConservedUnitId =
  | 'backbone'
  | 'incoming'
  | 'leaving'
  | 'oxygen'
  | 'proton';

export interface ConservedUnitTag {
  id: ConservedUnitId;
  label: string;
}

export const CONSERVED_UNIT_COLORS: Readonly<Record<ConservedUnitId, string>> = {
  backbone: '#0F172A', // Deep Indigo Navy — conserved carbon framework
  incoming: '#1659E8', // Westview Horizon Blue — incoming nucleophile / reagent group
  proton: '#12785C', // Sage Teal — hydride (H⁻/D⁻) or proton (H⁺/D⁺)
  oxygen: '#C83244', // Crimson — carbonyl =O, —OH, or oxidative cleavage
  leaving: '#D96B27', // Sunset Amber — leaving group / cleaved halogen / spectator tag
};

export interface ConservedReactionSvgProps {
  /** Lesson or worked-example key (e.g. '1-1', '2-3', '5-2') */
  topicKey: string;
  /** When true (before student answers a Guided Example pivot), masks the product structure */
  hideProduct?: boolean;
  /** Optional compact sizing */
  compact?: boolean;
}

interface DiagramSpec {
  units: readonly ConservedUnitTag[];
  caption: string;
  render: (
    op: (u: ConservedUnitId | readonly ConservedUnitId[]) => number,
    hideProduct: boolean
  ) => React.ReactNode;
}

const C = CONSERVED_UNIT_COLORS;

const Arrow: React.FC<{
  x1: number;
  x2: number;
  y: number;
  top?: string;
  bottom?: string;
  topColor?: string;
  bottomColor?: string;
  topOp?: number;
  bottomOp?: number;
}> = ({
  x1,
  x2,
  y,
  top,
  bottom,
  topColor = C.incoming,
  bottomColor = C.proton,
  topOp = 1,
  bottomOp = 1,
}) => {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y}
        x2={x2 - 8}
        y2={y}
        stroke="#64748B"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <polygon points={`${x2 - 9},${y - 4.5} ${x2},${y} ${x2 - 9},${y + 4.5}`} fill="#64748B" />
      {top && (
        <text
          x={mid}
          y={y - 10}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={700}
          fill={topColor}
          opacity={topOp}
          className="chem-text"
        >
          {top}
        </text>
      )}
      {bottom && (
        <text
          x={mid}
          y={y + 18}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={600}
          fill={bottomColor}
          opacity={bottomOp}
          className="chem-text"
        >
          {bottom}
        </text>
      )}
    </g>
  );
};

const MaskedProductBox: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={14}
      fill="#FFFFFF"
      stroke="#CBD5E1"
      strokeWidth={1.6}
      strokeDasharray="5 5"
    />
    <text
      x={x + w / 2}
      y={y + h / 2 - 4}
      textAnchor="middle"
      fontSize={22}
      fontWeight={800}
      fill="#1659E8"
    >
      ?
    </text>
    <text
      x={x + w / 2}
      y={y + h / 2 + 16}
      textAnchor="middle"
      fontSize={11}
      fontWeight={600}
      fill="#64748B"
    >
      Decide below to unlock
    </text>
  </g>
);

const TOPIC_DIAGRAMS: Readonly<Record<string, DiagramSpec>> = {
  '1-1': {
    units: [
      { id: 'backbone', label: '4-Carbon Chain' },
      { id: 'leaving', label: 'Br (weaker) vs. Cl' },
      { id: 'incoming', label: 'Mg Insertion' },
      { id: 'proton', label: 'D from D₂O' },
    ],
    caption: 'Tap any group to trace how C—Br flips polarity while C—Cl stays untouched.',
    render: (op, hideProduct) => (
      <g>
        {/* Reactant: Br-(CH2)4-Cl skeletal zig-zag */}
        <g opacity={op('leaving')}>
          <text x={42} y={88} fontSize={14} fontWeight={700} fill={C.leaving} textAnchor="end">Br</text>
          <line x1={47} y1={83} x2={68} y2={70} stroke={C.leaving} strokeWidth={2.4} strokeLinecap="round" />
        </g>
        <polyline
          points="68,70 96,86 124,70 152,86"
          fill="none"
          stroke={C.backbone}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={op('backbone')}
        />
        <g opacity={op('leaving')}>
          <line x1={152} y1={86} x2={173} y2={74} stroke={C.leaving} strokeWidth={2.4} strokeLinecap="round" />
          <text x={178} y={76} fontSize={14} fontWeight={700} fill={C.leaving}>Cl</text>
        </g>

        <Arrow
          x1={206}
          x2={304}
          y={78}
          top="1 eq Mg / THF"
          bottom="inserts in C—Br"
          topColor={C.incoming}
          bottomColor={C.leaving}
          topOp={op('incoming')}
          bottomOp={op('leaving')}
        />

        {/* Intermediate: BrMg-(CH2)4-Cl */}
        <g opacity={op('incoming')}>
          <text x={358} y={88} fontSize={13.5} fontWeight={700} fill={C.incoming} textAnchor="end">BrMg</text>
          <line x1={362} y1={83} x2={382} y2={70} stroke={C.incoming} strokeWidth={2.5} strokeLinecap="round" />
          <text x={382} y={59} fontSize={11.5} fontWeight={700} fill={C.incoming} textAnchor="middle">δ⁻</text>
        </g>
        <polyline
          points="382,70 408,86 434,70 460,86"
          fill="none"
          stroke={C.backbone}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={op('backbone')}
        />
        <g opacity={op('leaving')}>
          <line x1={460} y1={86} x2={480} y2={74} stroke={C.leaving} strokeWidth={2.4} strokeLinecap="round" />
          <text x={485} y={76} fontSize={14} fontWeight={700} fill={C.leaving}>Cl</text>
        </g>

        <Arrow
          x1={512}
          x2={582}
          y={78}
          top="D₂O"
          topColor={C.proton}
          topOp={op('proton')}
        />

        {/* Product: D-(CH2)4-Cl */}
        {hideProduct ? (
          <MaskedProductBox x={596} y={40} w={148} h={76} />
        ) : (
          <g>
            <g opacity={op('proton')}>
              <text x={614} y={88} fontSize={14.5} fontWeight={800} fill={C.proton} textAnchor="end">D</text>
              <line x1={618} y1={83} x2={638} y2={70} stroke={C.proton} strokeWidth={2.6} strokeLinecap="round" />
            </g>
            <polyline
              points="638,70 664,86 690,70 716,86"
              fill="none"
              stroke={C.backbone}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={op('backbone')}
            />
            <g opacity={op('leaving')}>
              <line x1={716} y1={86} x2={735} y2={74} stroke={C.leaving} strokeWidth={2.4} strokeLinecap="round" />
              <text x={739} y={76} fontSize={14} fontWeight={700} fill={C.leaving}>Cl</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '1-2': {
    units: [
      { id: 'backbone', label: 'Alkane Framework' },
      { id: 'incoming', label: 'Equivalent Me Pair (Set 1)' },
      { id: 'proton', label: 'Unique 3° & 2° Sites (Sets 2–3)' },
      { id: 'leaving', label: 'Terminal 1° Site (Set 4)' },
    ],
    caption: 'Each distinct symmetry set in 2-methylbutane maps 1-to-1 to a unique R—Br precursor.',
    render: (op, hideProduct) => (
      <g>
        {/* 2-methylbutane skeletal structure with symmetry dots */}
        <polyline
          points="95,94 140,68 188,94 236,68"
          fill="none"
          stroke={C.backbone}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={op('backbone')}
        />
        <line x1={140} y1={68} x2={140} y2={30} stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" opacity={op('backbone')} />

        {/* Set 1: two equivalent CH3 groups on C2 */}
        <g opacity={op('incoming')}>
          <circle cx={95} cy={94} r={7} fill={C.incoming} opacity={0.18} />
          <circle cx={95} cy={94} r={3.5} fill={C.incoming} />
          <text x={76} y={108} fontSize={11.5} fontWeight={700} fill={C.incoming}>Set 1</text>
          <circle cx={140} cy={30} r={7} fill={C.incoming} opacity={0.18} />
          <circle cx={140} cy={30} r={3.5} fill={C.incoming} />
          <text x={152} y={33} fontSize={11.5} fontWeight={700} fill={C.incoming}>Set 1 (eq.)</text>
        </g>

        {/* Sets 2 & 3 */}
        <g opacity={op('proton')}>
          <circle cx={140} cy={68} r={4} fill={C.proton} />
          <text x={135} y={88} fontSize={11} fontWeight={700} fill={C.proton} textAnchor="end">Set 2</text>
          <circle cx={188} cy={94} r={4} fill={C.proton} />
          <text x={188} y={114} fontSize={11} fontWeight={700} fill={C.proton} textAnchor="middle">Set 3</text>
        </g>

        {/* Set 4 */}
        <g opacity={op('leaving')}>
          <circle cx={236} cy={68} r={7} fill={C.leaving} opacity={0.18} />
          <circle cx={236} cy={68} r={3.5} fill={C.leaving} />
          <text x={246} y={64} fontSize={11.5} fontWeight={700} fill={C.leaving}>Set 4</text>
        </g>

        <Arrow
          x1={315}
          x2={440}
          y={74}
          top="Retro-Grignard"
          bottom="swap 1 H → Br"
          topColor={C.incoming}
          bottomColor={C.leaving}
          topOp={op('incoming')}
          bottomOp={op('leaving')}
        />

        {hideProduct ? (
          <MaskedProductBox x={470} y={34} w={250} h={80} />
        ) : (
          <g>
            {/* 4 mini skeletal skeletons representing the 4 R-Br isomers */}
            {[
              { ox: 472, oy: 50, bx: 472, by: 62, col: C.incoming, u: 'incoming' as const },
              { ox: 548, oy: 50, bx: 566, by: 48, col: C.proton, u: 'proton' as const },
              { ox: 624, oy: 50, bx: 660, by: 62, col: C.proton, u: 'proton' as const },
              { ox: 700, oy: 50, bx: 754, by: 48, col: C.leaving, u: 'leaving' as const },
            ].map((iso, idx) => (
              <g key={idx} opacity={op(['backbone', iso.u])}>
                <polyline
                  points={`${iso.ox},${iso.oy + 12} ${iso.ox + 18},${iso.oy} ${iso.ox + 36},${iso.oy + 12} ${iso.ox + 54},${iso.oy}`}
                  fill="none"
                  stroke={C.backbone}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1={iso.ox + 18} y1={iso.oy} x2={iso.ox + 18} y2={iso.oy - 16} stroke={C.backbone} strokeWidth={2} />
                <circle cx={iso.bx} cy={iso.by} r={4.2} fill={iso.col} />
                <text x={iso.ox + 26} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={iso.col}>
                  Isomer {idx + 1}
                </text>
              </g>
            ))}
            <text x={614} y={114} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.backbone}>
              4 Distinct Monobromoalkanes (Zero Rearrangement)
            </text>
          </g>
        )}
      </g>
    ),
  },

  '1-3': {
    units: [
      { id: 'backbone', label: 'Carbon Chain' },
      { id: 'proton', label: 'Active H Atoms (2)' },
      { id: 'oxygen', label: '—O⁻ & —COO⁻ Salts' },
      { id: 'incoming', label: 'CH₃⁻ from Grignard' },
    ],
    caption: 'Every active H (—OH, —COOH) protonates CH₃⁻ instantly into CH₄ gas before C=O attack.',
    render: (op, hideProduct) => (
      <g>
        {/* HO-(CH2)3-COOH */}
        <text x={44} y={84} fontSize={14} fontWeight={800} fill={C.proton} opacity={op('proton')}>H</text>
        <text x={56} y={84} fontSize={14} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>O</text>
        <line x1={69} y1={79} x2={90} y2={67} stroke={C.oxygen} strokeWidth={2.3} opacity={op('oxygen')} />
        <polyline
          points="90,67 118,83 146,67 174,83"
          fill="none"
          stroke={C.backbone}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={op('backbone')}
        />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={174} y1={52} y2={81} color={C.oxygen} gap={4.4} />
          <text x={174} y={45} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
          <line x1={174} y1={83} x2={198} y2={71} stroke={C.oxygen} strokeWidth={2.3} />
          <text x={202} y={74} fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
        </g>
        <text x={215} y={74} fontSize={14} fontWeight={800} fill={C.proton} opacity={op('proton')}>H</text>

        <Arrow
          x1={248}
          x2={372}
          y={76}
          top="Excess CH₃MgBr"
          bottom="fast acid–base"
          topColor={C.incoming}
          bottomColor={C.proton}
          topOp={op('incoming')}
          bottomOp={op('proton')}
        />

        {hideProduct ? (
          <MaskedProductBox x={392} y={36} w={330} h={80} />
        ) : (
          <g>
            {/* Dianion salt */}
            <text x={406} y={84} fontSize={13.5} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>⁻O</text>
            <line x1={426} y1={79} x2={446} y2={67} stroke={C.oxygen} strokeWidth={2.3} opacity={op('oxygen')} />
            <polyline
              points="446,67 472,83 498,67 524,83"
              fill="none"
              stroke={C.backbone}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={op('backbone')}
            />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={524} y1={52} y2={81} color={C.oxygen} gap={4.4} />
              <text x={524} y={45} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
              <line x1={524} y1={83} x2={546} y2={71} stroke={C.oxygen} strokeWidth={2.3} />
              <text x={550} y={74} fontSize={13.5} fontWeight={700} fill={C.oxygen}>O⁻</text>
            </g>

            {/* + 2 CH3-H gas */}
            <text x={596} y={81} fontSize={16} fontWeight={700} fill="#64748B">+</text>
            <g>
              <text x={616} y={81} fontSize={15} fontWeight={800} fill={C.backbone}>2</text>
              <text x={630} y={81} fontSize={15} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>CH₃</text>
              <text x={662} y={81} fontSize={15} fontWeight={800} fill={C.proton} opacity={op('proton')}>—H ↑</text>
              <text x={658} y={102} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.proton} opacity={op('proton')}>
                (2 mol CH₄ gas)
              </text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '1-4': {
    units: [
      { id: 'backbone', label: 'Ketone Carbon Skeleton' },
      { id: 'oxygen', label: 'Carbonyl O → —OH' },
      { id: 'incoming', label: 'New C—CH₃ Bond' },
      { id: 'leaving', label: 'Untouched 1° —Cl' },
    ],
    caption: 'RMgX attacks the low-lying C=O π* orbital much faster than a 1° C—Cl σ* bond.',
    render: (op, hideProduct) => (
      <g>
        {/* 5-chloropentan-2-one skeletal */}
        <polyline
          points="56,86 88,68 120,86 152,68 184,86"
          fill="none"
          stroke={C.backbone}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={op('backbone')}
        />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={88} y1={37} y2={66} color={C.oxygen} gap={4.4} />
          <text x={88} y={30} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('leaving')}>
          <line x1={184} y1={86} x2={206} y2={74} stroke={C.leaving} strokeWidth={2.4} strokeLinecap="round" />
          <text x={211} y={76} fontSize={14} fontWeight={700} fill={C.leaving}>Cl</text>
        </g>

        <Arrow
          x1={250}
          x2={398}
          y={74}
          top="(1) CH₃MgBr / Et₂O"
          bottom="(2) H₃O⁺"
          topColor={C.incoming}
          bottomColor={C.oxygen}
          topOp={op('incoming')}
          bottomOp={op('oxygen')}
        />

        {hideProduct ? (
          <MaskedProductBox x={426} y={32} w={260} h={84} />
        ) : (
          <g>
            <polyline
              points="460,90 496,70 532,90 568,70 604,90"
              fill="none"
              stroke={C.backbone}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={op('backbone')}
            />
            <g opacity={op('oxygen')}>
              <line x1={496} y1={70} x2={476} y2={44} stroke={C.oxygen} strokeWidth={2.4} strokeLinecap="round" />
              <text x={472} y={38} textAnchor="end" fontSize={14} fontWeight={700} fill={C.oxygen}>HO</text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={496} y1={70} x2={518} y2={42} stroke={C.incoming} strokeWidth={2.8} strokeLinecap="round" />
              <text x={523} y={39} fontSize={13.5} fontWeight={800} fill={C.incoming}>CH₃</text>
            </g>
            <g opacity={op('leaving')}>
              <line x1={604} y1={90} x2={626} y2={77} stroke={C.leaving} strokeWidth={2.4} strokeLinecap="round" />
              <text x={631} y={80} fontSize={14} fontWeight={700} fill={C.leaving}>Cl</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '1-5': {
    units: [
      { id: 'backbone', label: 'Bulky Ketone (i-Pr)₂C' },
      { id: 'oxygen', label: 'C=O → C—OH' },
      { id: 'proton', label: 'Transferred β-H' },
      { id: 'incoming', label: 't-BuMgBr → Isobutylene' },
    ],
    caption: 'When steric bulk blocks C—C addition, a 6-membered ring delivers β-H to reduce the ketone.',
    render: (op, hideProduct) => (
      <g>
        {/* Bulky (i-Pr)2C=O */}
        <g opacity={op('backbone')}>
          <polyline points="62,96 92,78 122,96" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" />
          <text x={54} y={102} textAnchor="end" fontSize={12.5} fontWeight={700} fill={C.backbone}>i-Pr</text>
          <text x={128} y={102} fontSize={12.5} fontWeight={700} fill={C.backbone}>i-Pr</text>
        </g>
        <g opacity={op('oxygen')}>
          <VDoubleBond x={92} y1={46} y2={76} color={C.oxygen} gap={4.4} />
          <text x={92} y={39} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
        </g>

        <text x={168} y={82} fontSize={16} fontWeight={700} fill="#64748B">+</text>

        {/* t-BuMgBr showing beta-H */}
        <g opacity={op('incoming')}>
          <text x={190} y={82} fontSize={13} fontWeight={700} fill={C.incoming}>BrMg—C(CH₃)₂—CH₂</text>
        </g>
        <text x={321} y={82} fontSize={13.5} fontWeight={800} fill={C.proton} opacity={op('proton')}>—H</text>

        <Arrow
          x1={356}
          x2={456}
          y={76}
          top="6-ring β-H"
          bottom="then H₃O⁺"
          topColor={C.proton}
          bottomColor={C.oxygen}
          topOp={op('proton')}
          bottomOp={op('oxygen')}
        />

        {hideProduct ? (
          <MaskedProductBox x={474} y={32} w={264} h={84} />
        ) : (
          <g>
            {/* 2° alcohol (i-Pr)2CH-OH */}
            <g opacity={op('backbone')}>
              <polyline points="502,96 530,78 558,96" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" />
              <text x={496} y={102} textAnchor="end" fontSize={12} fontWeight={700} fill={C.backbone}>i-Pr</text>
              <text x={562} y={102} fontSize={12} fontWeight={700} fill={C.backbone}>i-Pr</text>
            </g>
            <g opacity={op('oxygen')}>
              <line x1={530} y1={78} x2={514} y2={52} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={512} y={46} textAnchor="end" fontSize={13.5} fontWeight={700} fill={C.oxygen}>HO</text>
            </g>
            <g opacity={op('proton')}>
              <line x1={530} y1={78} x2={546} y2={52} stroke={C.proton} strokeWidth={2.6} />
              <text x={549} y={48} fontSize={14} fontWeight={800} fill={C.proton}>H</text>
            </g>
            <text x={598} y={82} fontSize={16} fontWeight={700} fill="#64748B">+</text>
            {/* Isobutylene */}
            <g opacity={op('incoming')}>
              <polyline points="626,96 656,78 626,60" fill="none" stroke={C.incoming} strokeWidth={2.4} strokeLinecap="round" />
              <HDoubleBond x1={658} x2={694} y={78} color={C.incoming} gap={4.6} />
              <text x={662} y={109} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.incoming}>Isobutylene</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '2-1': {
    units: [
      { id: 'backbone', label: 'Acyl Carbon Skeleton' },
      { id: 'oxygen', label: 'Carbonyl =O → —OH' },
      { id: 'leaving', label: 'Expelled —OEt' },
      { id: 'incoming', label: '2× Incoming CH₃' },
    ],
    caption: 'Expelling —OEt recreates a more reactive ketone, pulling in a 2nd CH₃MgBr immediately.',
    render: (op, hideProduct) => (
      <g>
        {/* Ethyl acetate */}
        <polyline points="54,88 88,68" fill="none" stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={88} y1={37} y2={66} color={C.oxygen} gap={4.4} />
          <text x={88} y={30} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('leaving')}>
          <line x1={88} y1={68} x2={114} y2={84} stroke={C.leaving} strokeWidth={2.4} />
          <text x={118} y={90} fontSize={14} fontWeight={700} fill={C.leaving}>OEt</text>
        </g>

        <Arrow x1={164} x2={252} y={74} top="1st CH₃MgBr" bottom="-EtOMgBr" topColor={C.incoming} bottomColor={C.leaving} topOp={op('incoming')} bottomOp={op('leaving')} />

        {/* Intermediate Ketone */}
        <polyline points="276,88 308,68" fill="none" stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={308} y1={37} y2={66} color={C.oxygen} gap={4.4} />
          <text x={308} y={30} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('incoming')}>
          <line x1={308} y1={68} x2={340} y2={88} stroke={C.incoming} strokeWidth={2.7} strokeLinecap="round" />
          <text x={344} y={94} fontSize={13} fontWeight={800} fill={C.incoming}>CH₃</text>
        </g>

        <Arrow x1={388} x2={486} y={74} top="2nd CH₃MgBr" bottom="then H₃O⁺" topColor={C.incoming} bottomColor={C.oxygen} topOp={op('incoming')} bottomOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={508} y={32} w={218} h={84} />
        ) : (
          <g>
            {/* tert-Butanol */}
            <line x1={556} y1={94} x2={590} y2={74} stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" opacity={op('backbone')} />
            <g opacity={op('oxygen')}>
              <line x1={590} y1={74} x2={590} y2={44} stroke={C.oxygen} strokeWidth={2.5} />
              <text x={590} y={37} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>OH</text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={590} y1={74} x2={624} y2={94} stroke={C.incoming} strokeWidth={2.8} strokeLinecap="round" />
              <line x1={590} y1={74} x2={626} y2={58} stroke={C.incoming} strokeWidth={2.8} strokeLinecap="round" />
              <text x={630} y={98} fontSize={13} fontWeight={800} fill={C.incoming}>CH₃</text>
              <text x={632} y={60} fontSize={13} fontWeight={800} fill={C.incoming}>CH₃</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '2-2': {
    units: [
      { id: 'backbone', label: 'Tethered Ring Chain' },
      { id: 'oxygen', label: 'Carbonyl O & Ring O → Diol' },
      { id: 'incoming', label: '2× Incoming CH₃' },
    ],
    caption: 'Opening a cyclic ester (lactone) keeps the leaving oxygen tethered—forming a single diol.',
    render: (op, hideProduct) => (
      <g>
        {/* Gamma-butyrolactone 5-ring */}
        <polyline
          points="86,62 118,46 144,74 126,104 92,98"
          fill="none"
          stroke={C.backbone}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={op('backbone')}
        />
        <g opacity={op('oxygen')}>
          <text x={82} y={84} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={C.oxygen}>O</text>
          <line x1={84} y1={68} x2={86} y2={62} stroke={C.oxygen} strokeWidth={2.4} />
          <line x1={86} y1={89} x2={92} y2={98} stroke={C.oxygen} strokeWidth={2.4} />
          <VDoubleBond x={118} y1={20} y2={44} color={C.oxygen} gap={4.4} />
          <text x={118} y={16} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>O</text>
        </g>

        <Arrow
          x1={194}
          x2={344}
          y={74}
          top="(1) 2 eq CH₃MgBr"
          bottom="(2) H₃O⁺"
          topColor={C.incoming}
          bottomColor={C.oxygen}
          topOp={op('incoming')}
          bottomOp={op('oxygen')}
        />

        {hideProduct ? (
          <MaskedProductBox x={374} y={32} w={332} h={84} />
        ) : (
          <g>
            {/* Open 1,4-diol */}
            <g opacity={op('oxygen')}>
              <text x={410} y={89} textAnchor="end" fontSize={14} fontWeight={700} fill={C.oxygen}>HO</text>
              <line x1={415} y1={84} x2={440} y2={70} stroke={C.oxygen} strokeWidth={2.4} />
            </g>
            <polyline
              points="440,70 474,88 508,70 542,88"
              fill="none"
              stroke={C.backbone}
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={op('backbone')}
            />
            <g opacity={op('oxygen')}>
              <line x1={542} y1={88} x2={542} y2={56} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={542} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>OH</text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={542} y1={88} x2={576} y2={72} stroke={C.incoming} strokeWidth={2.8} strokeLinecap="round" />
              <line x1={542} y1={88} x2={574} y2={106} stroke={C.incoming} strokeWidth={2.8} strokeLinecap="round" />
              <text x={582} y={74} fontSize={13.5} fontWeight={800} fill={C.incoming}>CH₃</text>
              <text x={580} y={110} fontSize={13.5} fontWeight={800} fill={C.incoming}>CH₃</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '2-3': {
    units: [
      { id: 'backbone', label: 'Epoxide Carbon Chain' },
      { id: 'oxygen', label: 'Strained O → 2° —OH' },
      { id: 'incoming', label: 'Sₙ2 Attack at Less Hindered C' },
    ],
    caption: 'In basic/neutral conditions, Grignard opens propylene oxide cleanly at the less substituted CH₂.',
    render: (op, hideProduct) => (
      <g>
        {/* Propylene oxide */}
        <g opacity={op('backbone')}>
          <line x1={62} y1={88} x2={98} y2={88} stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={98} y1={88} x2={150} y2={88} stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" />
          <text x={150} y={106} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>less hindered</text>
        </g>
        <g opacity={op('oxygen')}>
          <line x1={98} y1={88} x2={124} y2={52} stroke={C.oxygen} strokeWidth={2.5} />
          <line x1={150} y1={88} x2={124} y2={52} stroke={C.oxygen} strokeWidth={2.5} />
          <circle cx={124} cy={48} r={10} fill="#F8FAFD" />
          <text x={124} y={53} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={C.oxygen}>O</text>
        </g>

        <Arrow
          x1={206}
          x2={358}
          y={76}
          top="(1) PhMgBr / Et₂O"
          bottom="(2) H₃O⁺ (Sₙ2)"
          topColor={C.incoming}
          bottomColor={C.oxygen}
          topOp={op('incoming')}
          bottomOp={op('oxygen')}
        />

        {hideProduct ? (
          <MaskedProductBox x={386} y={32} w={320} h={84} />
        ) : (
          <g>
            {/* 1-phenylpropan-2-ol */}
            <polyline
              points="418,92 458,72 498,92"
              fill="none"
              stroke={C.backbone}
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={op('backbone')}
            />
            <g opacity={op('oxygen')}>
              <line x1={458} y1={72} x2={458} y2={42} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={458} y={35} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.oxygen}>OH</text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={498} y1={92} x2={536} y2={76} stroke={C.incoming} strokeWidth={2.8} strokeLinecap="round" />
              <HexRing cx={566} cy={76} r={24} aromatic color={C.incoming} strokeWidth={2.3} />
            </g>
          </g>
        )}
      </g>
    ),
  },

  '2-4': {
    units: [
      { id: 'backbone', label: 'Nitrile R—C Unit' },
      { id: 'leaving', label: '≡N → =N⁻MgBr → NH₃' },
      { id: 'incoming', label: 'Single Ph Addition' },
      { id: 'oxygen', label: 'Water O → Ketone =O' },
    ],
    caption: 'The negatively charged imine salt repels a 2nd Grignard—so H₃O⁺ unveils a clean ketone.',
    render: (op, hideProduct) => (
      <g>
        {/* CH3-C≡N */}
        <polyline points="42,78 78,78" fill="none" stroke={C.backbone} strokeWidth={2.6} opacity={op('backbone')} />
        <g opacity={op('leaving')}>
          <line x1={82} y1={73} x2={116} y2={73} stroke={C.leaving} strokeWidth={2.1} />
          <line x1={82} y1={78} x2={116} y2={78} stroke={C.leaving} strokeWidth={2.1} />
          <line x1={82} y1={83} x2={116} y2={83} stroke={C.leaving} strokeWidth={2.1} />
          <text x={122} y={83} fontSize={14.5} fontWeight={800} fill={C.leaving}>N</text>
        </g>

        <Arrow x1={154} x2={244} y={78} top="PhMgBr" bottom="stops at 1 eq" topColor={C.incoming} bottomColor={C.leaving} topOp={op('incoming')} bottomOp={op('leaving')} />

        {/* Imine salt intermediate */}
        <line x1={270} y1={90} x2={304} y2={72} stroke={C.backbone} strokeWidth={2.6} opacity={op('backbone')} />
        <g opacity={op('leaving')}>
          <VDoubleBond x={304} y1={42} y2={70} color={C.leaving} gap={4.4} />
          <text x={304} y={35} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.leaving}>N⁻MgBr⁺</text>
        </g>
        <g opacity={op('incoming')}>
          <line x1={304} y1={72} x2={336} y2={90} stroke={C.incoming} strokeWidth={2.8} />
          <text x={342} y={96} fontSize={14} fontWeight={800} fill={C.incoming}>Ph</text>
        </g>

        <Arrow x1={386} x2={474} y={78} top="H₃O⁺" bottom="hydrolysis" topColor={C.oxygen} bottomColor={C.leaving} topOp={op('oxygen')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={496} y={32} w={228} h={84} />
        ) : (
          <g>
            {/* Acetophenone */}
            <line x1={526} y1={90} x2={560} y2={72} stroke={C.backbone} strokeWidth={2.6} opacity={op('backbone')} />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={560} y1={42} y2={70} color={C.oxygen} gap={4.4} />
              <text x={560} y={35} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={560} y1={72} x2={596} y2={88} stroke={C.incoming} strokeWidth={2.8} />
              <HexRing cx={626} cy={80} r={24} aromatic color={C.incoming} strokeWidth={2.3} />
            </g>
          </g>
        )}
      </g>
    ),
  },

  '2-5': {
    units: [
      { id: 'backbone', label: 'Cyclohexenone Ring' },
      { id: 'oxygen', label: 'Hard C=O Site (1,2)' },
      { id: 'incoming', label: 'Soft R₂CuLi → β-Carbon (1,4)' },
    ],
    caption: 'Soft Gilman cuprates (R₂CuLi) selectively attack the soft β-carbon (1,4-conjugate), leaving C=O intact.',
    render: (op, hideProduct) => (
      <g>
        {/* 2-cyclohexenone */}
        <g opacity={op('backbone')}>
          <HexRing cx={116} cy={78} r={30} color={C.backbone} strokeWidth={2.4} />
          {/* C=C double bond on right edge */}
          <line x1={136} y1={65} x2={136} y2={91} stroke={C.incoming} strokeWidth={2.3} opacity={op('incoming')} />
          <text x={156} y={96} fontSize={11.5} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>β (1,4)</text>
        </g>
        <g opacity={op('oxygen')}>
          <VDoubleBond x={116} y1={22} y2={48} color={C.oxygen} gap={4.4} />
          <text x={116} y={16} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>

        <Arrow
          x1={224}
          x2={394}
          y={76}
          top="(1) (CH₃)₂CuLi (soft)"
          bottom="(2) H₃O⁺"
          topColor={C.incoming}
          bottomColor={C.backbone}
          topOp={op('incoming')}
          bottomOp={op('backbone')}
        />

        {hideProduct ? (
          <MaskedProductBox x={426} y={30} w={278} h={88} />
        ) : (
          <g>
            {/* 3-methylcyclohexanone */}
            <HexRing cx={530} cy={78} r={30} color={C.backbone} strokeWidth={2.4} />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={530} y1={22} y2={48} color={C.oxygen} gap={4.4} />
              <text x={530} y={16} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={556} y1={93} x2={588} y2={106} stroke={C.incoming} strokeWidth={3} strokeLinecap="round" />
              <text x={594} y={110} fontSize={13.5} fontWeight={800} fill={C.incoming}>CH₃ (at β)</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '3-1': {
    units: [
      { id: 'backbone', label: 'Carbon Chain' },
      { id: 'proton', label: 'D⁻ (from NaBD₄) vs. H⁺ (H₂O)' },
      { id: 'oxygen', label: 'Reduced Ketone =O' },
      { id: 'leaving', label: 'Untouched Ester' },
    ],
    caption: 'NaBD₄ installs D directly onto the carbonyl carbon; the workup solvent supplies the —OH proton.',
    render: (op, hideProduct) => (
      <g>
        {/* Methyl 4-oxopentanoate */}
        <polyline points="42,90 74,72 106,90 138,72 170,90" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={74} y1={42} y2={70} color={C.oxygen} gap={4.4} />
          <text x={74} y={35} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('leaving')}>
          <VDoubleBond x={170} y1={60} y2={88} color={C.leaving} gap={4.4} />
          <text x={170} y={53} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.leaving}>O</text>
          <line x1={170} y1={90} x2={198} y2={76} stroke={C.leaving} strokeWidth={2.3} />
          <text x={202} y={78} fontSize={13.5} fontWeight={700} fill={C.leaving}>OMe</text>
        </g>

        <Arrow
          x1={254}
          x2={394}
          y={76}
          top="(1) NaBD₄ / EtOH"
          bottom="(2) H₂O"
          topColor={C.proton}
          bottomColor={C.oxygen}
          topOp={op('proton')}
          bottomOp={op('oxygen')}
        />

        {hideProduct ? (
          <MaskedProductBox x={418} y={32} w={292} h={84} />
        ) : (
          <g>
            <polyline points="444,90 476,72 508,90 540,72 572,90" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
            <g opacity={op('oxygen')}>
              <line x1={476} y1={72} x2={460} y2={46} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={456} y={40} textAnchor="end" fontSize={14} fontWeight={700} fill={C.oxygen}>HO</text>
            </g>
            <g opacity={op('proton')}>
              <line x1={476} y1={72} x2={492} y2={46} stroke={C.proton} strokeWidth={2.8} />
              <text x={495} y={42} fontSize={14.5} fontWeight={800} fill={C.proton}>D</text>
            </g>
            <g opacity={op('leaving')}>
              <VDoubleBond x={572} y1={60} y2={88} color={C.leaving} gap={4.4} />
              <text x={572} y={53} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.leaving}>O</text>
              <line x1={572} y1={90} x2={600} y2={76} stroke={C.leaving} strokeWidth={2.3} />
              <text x={604} y={78} fontSize={13.5} fontWeight={700} fill={C.leaving}>OMe</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '3-2': {
    units: [
      { id: 'backbone', label: 'Phenyl Ring & Carbon Chain' },
      { id: 'incoming', label: 'Conjugated C=C (Exception!)' },
      { id: 'oxygen', label: '—CHO → —CH₂OH' },
      { id: 'proton', label: 'Hydrides from LiAlH₄' },
    ],
    caption: 'Cinnamaldehyde exception: LiAlH₄ reduces BOTH the aldehyde AND the phenyl-conjugated C=C bond.',
    render: (op, hideProduct) => (
      <g>
        <HexRing cx={76} cy={78} r={26} aromatic color={C.backbone} strokeWidth={2.3} />
        <line x1={99} y1={65} x2={126} y2={82} stroke={C.backbone} strokeWidth={2.4} opacity={op('backbone')} />
        {/* Conjugated C=C */}
        <g opacity={op('incoming')}>
          <line x1={126} y1={82} x2={160} y2={64} stroke={C.incoming} strokeWidth={2.6} />
          <line x1={129} y1={88} x2={163} y2={70} stroke={C.incoming} strokeWidth={2.4} />
        </g>
        <line x1={160} y1={64} x2={192} y2={82} stroke={C.backbone} strokeWidth={2.5} opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={192} y1={52} y2={80} color={C.oxygen} gap={4.4} />
          <text x={192} y={44} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>

        <Arrow x1={232} x2={382} y={76} top="(1) LiAlH₄ / THF" bottom="(2) H₃O⁺" topColor={C.proton} bottomColor={C.oxygen} topOp={op('proton')} bottomOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={410} y={30} w={302} h={88} />
        ) : (
          <g>
            <HexRing cx={456} cy={78} r={26} aromatic color={C.backbone} strokeWidth={2.3} />
            <polyline points="479,65 508,82 540,64 572,82" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
            {/* Highlight reduced single bond */}
            <line x1={508} y1={82} x2={540} y2={64} stroke={C.proton} strokeWidth={3.2} strokeLinecap="round" opacity={op('proton')} />
            <text x={524} y={96} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.proton} opacity={op('proton')}>C—C saturated</text>
            <g opacity={op('oxygen')}>
              <line x1={572} y1={82} x2={598} y2={68} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={603} y={71} fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '3-3': {
    units: [
      { id: 'backbone', label: 'Tethered Carbon Chain' },
      { id: 'incoming', label: 'Ester (Reduced by LiBH₄)' },
      { id: 'proton', label: '—COOH (Reduced by B₂H₆)' },
    ],
    caption: 'Chemoselective reversal: nucleophilic LiBH₄ reduces the ester; electrophilic B₂H₆ reduces —COOH.',
    render: (op, hideProduct) => (
      <g>
        {/* Starting bifunctional Ester + Acid */}
        <g opacity={op('incoming')}>
          <text x={42} y={79} fontSize={13} fontWeight={700} fill={C.incoming} textAnchor="end">MeO</text>
          <line x1={46} y1={75} x2={68} y2={86} stroke={C.incoming} strokeWidth={2.3} />
          <VDoubleBond x={68} y1={56} y2={84} color={C.incoming} gap={4.4} />
          <text x={68} y={49} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.incoming}>O</text>
        </g>
        <polyline points="68,86 98,70 128,86 158,70" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
        <g opacity={op('proton')}>
          <VDoubleBond x={158} y1={40} y2={68} color={C.proton} gap={4.4} />
          <text x={158} y={33} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.proton}>O</text>
          <line x1={158} y1={70} x2={182} y2={84} stroke={C.proton} strokeWidth={2.3} />
          <text x={186} y={88} fontSize={13.5} fontWeight={700} fill={C.proton}>OH</text>
        </g>

        {/* Split arrows: Top B2H6, Bottom LiBH4 */}
        <Arrow x1={236} x2={364} y={52} top="B₂H₆ / THF" topColor={C.proton} topOp={op('proton')} />
        <Arrow x1={236} x2={364} y={102} top="LiBH₄ / THF" topColor={C.incoming} topOp={op('incoming')} />

        {hideProduct ? (
          <MaskedProductBox x={390} y={24} w={326} h={98} />
        ) : (
          <g>
            {/* Top product: Ester intact, COOH -> CH2OH */}
            <text x={410} y={56} fontSize={12.5} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>MeOOC</text>
            <polyline points="462,52 488,42 514,52 540,42" fill="none" stroke={C.backbone} strokeWidth={2.3} opacity={op('backbone')} />
            <text x={546} y={46} fontSize={13} fontWeight={800} fill={C.proton} opacity={op('proton')}>—CH₂OH (acid reduced!)</text>

            {/* Bottom product: Ester -> CH2OH, COOH intact */}
            <text x={410} y={106} fontSize={13} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>HOCH₂—</text>
            <polyline points="472,102 498,92 524,102 550,92" fill="none" stroke={C.backbone} strokeWidth={2.3} opacity={op('backbone')} />
            <text x={556} y={96} fontSize={12.5} fontWeight={700} fill={C.proton} opacity={op('proton')}>—COOH (ester reduced!)</text>
          </g>
        )}
      </g>
    ),
  },

  '3-4': {
    units: [
      { id: 'backbone', label: 'Acyl Carbon Chain' },
      { id: 'proton', label: 'Single H⁻ from DIBAL-H (−78 °C)' },
      { id: 'oxygen', label: 'Retained Aldehyde =O' },
      { id: 'leaving', label: 'Expelled —OEt on Workup' },
    ],
    caption: 'At −78 °C, the bulky Al-hemiacetal stays frozen until H₃O⁺ collapses it cleanly to an aldehyde.',
    render: (op, hideProduct) => (
      <g>
        {/* Ethyl pentanoate */}
        <polyline points="44,88 76,70 108,88 140,70" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={140} y1={40} y2={68} color={C.oxygen} gap={4.4} />
          <text x={140} y={33} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('leaving')}>
          <line x1={140} y1={70} x2={166} y2={86} stroke={C.leaving} strokeWidth={2.4} />
          <text x={171} y={90} fontSize={14} fontWeight={700} fill={C.leaving}>OEt</text>
        </g>

        <Arrow
          x1={222}
          x2={402}
          y={76}
          top="(1) DIBAL-H, −78 °C"
          bottom="(2) H₃O⁺"
          topColor={C.proton}
          bottomColor={C.leaving}
          topOp={op('proton')}
          bottomOp={op('leaving')}
        />

        {hideProduct ? (
          <MaskedProductBox x={426} y={32} w={278} h={84} />
        ) : (
          <g>
            {/* Pentanal */}
            <polyline points="452,88 484,70 516,88 548,70" fill="none" stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={548} y1={40} y2={68} color={C.oxygen} gap={4.4} />
              <text x={548} y={33} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
            </g>
            <g opacity={op('proton')}>
              <line x1={548} y1={70} x2={574} y2={86} stroke={C.proton} strokeWidth={2.8} />
              <text x={579} y={91} fontSize={14.5} fontWeight={800} fill={C.proton}>H</text>
            </g>
            <text x={616} y={84} fontSize={15} fontWeight={700} fill="#64748B">+</text>
            <text x={636} y={84} fontSize={13.5} fontWeight={700} fill={C.leaving} opacity={op('leaving')}>EtOH</text>
          </g>
        )}
      </g>
    ),
  },

  '3-5': {
    units: [
      { id: 'backbone', label: 'Aromatic Core' },
      { id: 'oxygen', label: 'Ketone (NaBH₄ Target)' },
      { id: 'incoming', label: 'Ester (LiBH₄ / DIBAL-H Target)' },
      { id: 'proton', label: 'Nitrile (LiAlH₄ / DIBAL-H Target)' },
    ],
    caption: 'Read every functional group on the ring against your reagent power ladder before picking a product.',
    render: (op, hideProduct) => (
      <g>
        {/* Polyfunctional aromatic substrate */}
        <HexRing cx={130} cy={78} r={28} aromatic color={C.backbone} strokeWidth={2.4} />
        {/* Top: Ketone */}
        <g opacity={op('oxygen')}>
          <line x1={130} y1={50} x2={130} y2={30} stroke={C.oxygen} strokeWidth={2.3} />
          <text x={130} y={24} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.oxygen}>—COCH₃ (Ketone)</text>
        </g>
        {/* Right: Ester */}
        <g opacity={op('incoming')}>
          <line x1={154} y1={92} x2={182} y2={102} stroke={C.incoming} strokeWidth={2.3} />
          <text x={187} y={107} fontSize={12.5} fontWeight={800} fill={C.incoming}>—COOEt</text>
        </g>
        {/* Left: Nitrile */}
        <g opacity={op('proton')}>
          <line x1={106} y1={92} x2={78} y2={102} stroke={C.proton} strokeWidth={2.3} />
          <text x={74} y={107} textAnchor="end" fontSize={12.5} fontWeight={800} fill={C.proton}>NC—</text>
        </g>

        <Arrow x1={264} x2={372} y={76} top="Pick Reagent" bottom="5-Reagent Ladder" topColor={C.incoming} bottomColor={C.backbone} />

        {hideProduct ? (
          <MaskedProductBox x={392} y={24} w={336} h={98} />
        ) : (
          <g>
            <rect x={396} y={24} width={332} height={28} rx={8} fill="#FFF1F2" stroke="#FECDD3" opacity={op('oxygen')} />
            <text x={410} y={42} fontSize={12} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>NaBH₄ → Only Ketone becomes 2° —OH</text>

            <rect x={396} y={60} width={332} height={28} rx={8} fill="#EFF6FF" stroke="#BFDBFE" opacity={op('incoming')} />
            <text x={410} y={78} fontSize={12} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>LiBH₄ → Ketone + Ester reduced; —CN intact</text>

            <rect x={396} y={96} width={332} height={28} rx={8} fill="#ECFDF5" stroke="#A7F3D0" opacity={op('proton')} />
            <text x={410} y={114} fontSize={12} fontWeight={700} fill={C.proton} opacity={op('proton')}>LiAlH₄ → All three reduced (—CN → —CH₂NH₂)</text>
          </g>
        )}
      </g>
    ),
  },

  '4-1': {
    units: [
      { id: 'backbone', label: 'Conserved Carbon Skeleton' },
      { id: 'oxygen', label: 'Stripped Oxygen (→ H₂O)' },
      { id: 'proton', label: 'Exhaustive H Saturation' },
    ],
    caption: 'Red P / HI strips EVERY oxygen (—OH, C=O, —COOH) down to a fully saturated alkane with the same carbon count.',
    render: (op, hideProduct) => (
      <g>
        {/* 2-hydroxypropanoic acid */}
        <polyline points="62,88 100,68 138,88" fill="none" stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <line x1={100} y1={68} x2={100} y2={38} stroke={C.oxygen} strokeWidth={2.4} />
          <text x={100} y={31} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
          <VDoubleBond x={138} y1={58} y2={86} color={C.oxygen} gap={4.4} />
          <text x={138} y={50} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
          <line x1={138} y1={88} x2={166} y2={74} stroke={C.oxygen} strokeWidth={2.4} />
          <text x={170} y={77} fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
        </g>

        <Arrow
          x1={222}
          x2={392}
          y={76}
          top="Red P / HI (excess)"
          bottom="150 °C, Δ"
          topColor={C.proton}
          bottomColor={C.oxygen}
          topOp={op('proton')}
          bottomOp={op('oxygen')}
        />

        {hideProduct ? (
          <MaskedProductBox x={418} y={32} w={278} h={84} />
        ) : (
          <g>
            {/* Propane */}
            <polyline points="452,88 492,66 532,88" fill="none" stroke={C.backbone} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
            <text x={492} y={54} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.proton} opacity={op('proton')}>CH₃—CH₂—CH₃</text>
            <text x={492} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>Propane (same 3 carbons)</text>
            <text x={582} y={81} fontSize={15} fontWeight={700} fill="#64748B">+</text>
            <text x={604} y={81} fontSize={13.5} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>H₂O + I₂</text>
          </g>
        )}
      </g>
    ),
  },

  '4-2': {
    units: [
      { id: 'backbone', label: 'Ring Carbon Framework' },
      { id: 'oxygen', label: 'Ketone C=O → CH₂' },
      { id: 'leaving', label: 'Acid-Sensitive —OH (Use WKR!)' },
      { id: 'proton', label: 'Basic N₂H₄ / KOH' },
    ],
    caption: 'Check spectator groups! Acid-sensitive —OH survives basic Wolff–Kishner but dehydrates/chlorinates in Clemmensen HCl.',
    render: (op, hideProduct) => (
      <g>
        {/* 4-hydroxycyclohexanone */}
        <HexRing cx={116} cy={78} r={28} color={C.backbone} strokeWidth={2.4} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={116} y1={24} y2={50} color={C.oxygen} gap={4.4} />
          <text x={116} y={18} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('leaving')}>
          <line x1={116} y1={106} x2={116} y2={124} stroke={C.leaving} strokeWidth={2.4} />
          <text x={116} y={136} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.leaving}>OH (acid-sensitive)</text>
        </g>

        <Arrow x1={210} x2={382} y={76} top="N₂H₄ / KOH, Δ" bottom="Wolff–Kishner (Basic)" topColor={C.proton} bottomColor={C.proton} topOp={op('proton')} bottomOp={op('proton')} />

        {hideProduct ? (
          <MaskedProductBox x={410} y={30} w={290} h={88} />
        ) : (
          <g>
            {/* Cyclohexanol */}
            <HexRing cx={524} cy={78} r={28} color={C.backbone} strokeWidth={2.4} />
            <circle cx={524} cy={50} r={5} fill={C.proton} opacity={op('proton')} />
            <text x={524} y={38} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.proton} opacity={op('proton')}>CH₂</text>
            <g opacity={op('leaving')}>
              <line x1={524} y1={106} x2={524} y2={124} stroke={C.leaving} strokeWidth={2.4} />
              <text x={524} y={136} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.leaving}>OH (100% intact!)</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '4-3': {
    units: [
      { id: 'backbone', label: 'Ketone Carbon Skeleton' },
      { id: 'oxygen', label: 'C=O Eliminated as H₂O' },
      { id: 'proton', label: 'N₂ Gas Extrusion (Driving Force)' },
      { id: 'leaving', label: 'Base-Sensitive —Br (Use Mozingo!)' },
    ],
    caption: 'Strong hot KOH triggers E2 on alkyl halides—switch to neutral Mozingo (HSCH₂CH₂SH / Raney Ni) when BOTH acid & base are unsafe.',
    render: (op, hideProduct) => (
      <g>
        {/* 3-bromocyclohexanone */}
        <HexRing cx={116} cy={78} r={28} color={C.backbone} strokeWidth={2.4} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={116} y1={24} y2={50} color={C.oxygen} gap={4.4} />
          <text x={116} y={18} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('leaving')}>
          <line x1={140} y1={92} x2={166} y2={106} stroke={C.leaving} strokeWidth={2.5} />
          <text x={172} y={110} fontSize={14} fontWeight={800} fill={C.leaving}>Br</text>
        </g>

        <Arrow
          x1={222}
          x2={402}
          y={76}
          top="(1) HSCH₂CH₂SH / H⁺"
          bottom="(2) Raney Ni / H₂ (Neutral)"
          topColor={C.proton}
          bottomColor={C.incoming}
          topOp={op('proton')}
          bottomOp={op('backbone')}
        />

        {hideProduct ? (
          <MaskedProductBox x={426} y={30} w={278} h={88} />
        ) : (
          <g>
            <HexRing cx={530} cy={78} r={28} color={C.backbone} strokeWidth={2.4} />
            <circle cx={530} cy={50} r={5} fill={C.proton} opacity={op('proton')} />
            <text x={530} y={38} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.proton} opacity={op('proton')}>CH₂</text>
            <g opacity={op('leaving')}>
              <line x1={554} y1={92} x2={580} y2={106} stroke={C.leaving} strokeWidth={2.5} />
              <text x={586} y={110} fontSize={14} fontWeight={800} fill={C.leaving}>Br (no E2!)</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '4-4': {
    units: [
      { id: 'backbone', label: 'Nitrile R—C Framework' },
      { id: 'incoming', label: 'Stephen: 2e⁻ → Aldehyde' },
      { id: 'proton', label: 'Mendius (Na/EtOH): 4e⁻ → 1° Amine' },
    ],
    caption: 'Count the electron transfer: SnCl₂/HCl stops halfway at an imine (→ RCHO), while Na/EtOH drives all the way to RCH₂NH₂.',
    render: (op, hideProduct) => (
      <g>
        {/* Ph-C≡N */}
        <HexRing cx={84} cy={78} r={26} aromatic color={C.backbone} strokeWidth={2.3} />
        <line x1={110} y1={78} x2={138} y2={78} stroke={C.backbone} strokeWidth={2.5} opacity={op('backbone')} />
        <text x={144} y={83} fontSize={14.5} fontWeight={800} fill={C.backbone} opacity={op('backbone')}>C≡N</text>

        <Arrow x1={206} x2={364} y={52} top="SnCl₂ / HCl, then H₃O⁺" topColor={C.incoming} topOp={op('incoming')} />
        <Arrow x1={206} x2={364} y={102} top="Na / EtOH (Mendius)" topColor={C.proton} topOp={op('proton')} />

        {hideProduct ? (
          <MaskedProductBox x={392} y={24} w={318} h={98} />
        ) : (
          <g>
            {/* Top: Benzaldehyde */}
            <HexRing cx={444} cy={50} r={18} aromatic color={C.backbone} strokeWidth={2.1} />
            <line x1={462} y1={50} x2={486} y2={50} stroke={C.backbone} strokeWidth={2.2} opacity={op('backbone')} />
            <text x={492} y={55} fontSize={14} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>CHO (2e⁻ Stephen)</text>

            {/* Bottom: Benzylamine */}
            <HexRing cx={444} cy={104} r={18} aromatic color={C.backbone} strokeWidth={2.1} />
            <line x1={462} y1={104} x2={486} y2={104} stroke={C.backbone} strokeWidth={2.2} opacity={op('backbone')} />
            <text x={492} y={109} fontSize={14} fontWeight={800} fill={C.proton} opacity={op('proton')}>CH₂NH₂ (4e⁻ Mendius)</text>
          </g>
        )}
      </g>
    ),
  },

  '5-1': {
    units: [
      { id: 'backbone', label: 'Smaller Alkyl Chain (Keeps C=O)' },
      { id: 'oxygen', label: 'C=O + Cleaved Carbon → —COOH' },
      { id: 'incoming', label: 'Larger Chain (Breaks at α-CH₂)' },
    ],
    caption: 'Popoff’s rule: vigorous oxidation cleaves on the more substituted side so C=O stays with the smaller alkyl group.',
    render: (op, hideProduct) => (
      <g>
        {/* Butan-2-one: CH3-CO-CH2-CH3 */}
        <polyline points="54,88 90,68" fill="none" stroke={C.backbone} strokeWidth={2.7} strokeLinecap="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <VDoubleBond x={90} y1={36} y2={66} color={C.oxygen} gap={4.4} />
          <text x={90} y={29} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
        </g>
        {/* Cleavage line */}
        <line x1={90} y1={68} x2={126} y2={88} stroke="#94A3B8" strokeWidth={2.3} strokeDasharray="3 3" />
        <line x1={112} y1={62} x2={102} y2={98} stroke={C.oxygen} strokeWidth={2.2} strokeDasharray="4 3" opacity={op('oxygen')} />
        <polyline points="126,88 162,68" fill="none" stroke={C.incoming} strokeWidth={2.7} strokeLinecap="round" opacity={op('incoming')} />
        <text x={72} y={108} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>smaller</text>
        <text x={148} y={108} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>larger</text>

        <Arrow x1={212} x2={366} y={76} top="KMnO₄ / H⁺, Δ" bottom="Popoff cleavage" topColor={C.oxygen} bottomColor={C.oxygen} topOp={op('oxygen')} bottomOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={392} y={32} w={318} h={84} />
        ) : (
          <g>
            {/* Acetic acid (left fragment) */}
            <line x1={418} y1={88} x2={454} y2={68} stroke={C.backbone} strokeWidth={2.7} strokeLinecap="round" opacity={op('backbone')} />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={454} y1={38} y2={66} color={C.oxygen} gap={4.4} />
              <text x={454} y={31} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
              <line x1={454} y1={68} x2={480} y2={84} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={484} y={88} fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
            </g>

            <text x={534} y={82} fontSize={16} fontWeight={700} fill="#64748B">+</text>

            {/* Acetic acid (right fragment) */}
            <line x1={572} y1={88} x2={608} y2={68} stroke={C.incoming} strokeWidth={2.7} strokeLinecap="round" opacity={op('incoming')} />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={608} y1={38} y2={66} color={C.oxygen} gap={4.4} />
              <text x={608} y={31} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>O</text>
              <line x1={608} y1={68} x2={634} y2={84} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={638} y={88} fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '5-2': {
    units: [
      { id: 'backbone', label: '1° Alcohol Chain' },
      { id: 'proton', label: 'Anhydrous PCC → Aldehyde' },
      { id: 'oxygen', label: 'Aqueous Jones/KMnO₄ → Acid' },
    ],
    caption: 'Water is the switch: anhydrous PCC/PDC stops cleanly at the aldehyde; aqueous oxidizers hydrate and over-oxidize to —COOH.',
    render: (op, hideProduct) => (
      <g>
        {/* 1-Propanol */}
        <polyline points="52,88 86,68 120,88" fill="none" stroke={C.backbone} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" opacity={op('backbone')} />
        <g opacity={op('oxygen')}>
          <line x1={120} y1={88} x2={146} y2={74} stroke={C.oxygen} strokeWidth={2.4} />
          <text x={151} y={77} fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
        </g>

        <Arrow x1={206} x2={372} y={52} top="PCC / CH₂Cl₂ (anhydrous)" topColor={C.proton} topOp={op('proton')} />
        <Arrow x1={206} x2={372} y={102} top="Jones (CrO₃ / H₂O, H⁺)" topColor={C.oxygen} topOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={398} y={24} w={312} h={98} />
        ) : (
          <g>
            {/* Top: Propanal */}
            <polyline points="424,58 456,42 488,58" fill="none" stroke={C.backbone} strokeWidth={2.4} opacity={op('backbone')} />
            <g opacity={op('proton')}>
              <VDoubleBond x={488} y1={32} y2={56} color={C.proton} gap={4.2} />
              <text x={488} y={26} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.proton}>O</text>
              <line x1={488} y1={58} x2={514} y2={46} stroke={C.proton} strokeWidth={2.4} />
              <text x={519} y={50} fontSize={13.5} fontWeight={800} fill={C.proton}>H (stops at —CHO)</text>
            </g>

            {/* Bottom: Propanoic acid */}
            <polyline points="424,110 456,94 488,110" fill="none" stroke={C.backbone} strokeWidth={2.4} opacity={op('backbone')} />
            <g opacity={op('oxygen')}>
              <VDoubleBond x={488} y1={84} y2={108} color={C.oxygen} gap={4.2} />
              <text x={488} y={78} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.oxygen}>O</text>
              <line x1={488} y1={110} x2={514} y2={98} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={519} y={103} fontSize={13.5} fontWeight={800} fill={C.oxygen}>OH (over-oxidized)</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '5-3': {
    units: [
      { id: 'backbone', label: 'Phenyl Ring (Ph)' },
      { id: 'oxygen', label: 'Carbonyl / Carboxylate' },
      { id: 'proton', label: 'Aldehydic C—H' },
      { id: 'incoming', label: 'Tollens’ [Ag(NH₃)₂]⁺' },
      { id: 'leaving', label: 'Fehling’s Cu²⁺ (fails)' },
    ],
    caption: 'Benzaldehyde passes Tollens’ (silver mirror Ag↓) but fails milder Fehling’s/Benedict’s Cu²⁺ due to ring conjugation.',
    render: (op, hideProduct) => (
      <g>
        {/* Benzaldehyde skeletal structure */}
        <g opacity={op('backbone')}>
          <HexRing cx={76} cy={76} r={26} color={C.backbone} aromatic />
          <line x1={98.5} y1={63} x2={126} y2={48} stroke={C.backbone} strokeWidth={2.4} />
        </g>
        <g opacity={op('oxygen')}>
          <VDoubleBond x={126} y1={22} y2={47} color={C.oxygen} gap={4.2} />
          <text x={126} y={17} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.oxygen}>O</text>
        </g>
        <g opacity={op('proton')}>
          <line x1={126} y1={48} x2={150} y2={62} stroke={C.proton} strokeWidth={2.4} />
          <text x={155} y={67} fontSize={14} fontWeight={800} fill={C.proton}>H</text>
        </g>
        <text x={76} y={122} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
          Ph—CHO
        </text>

        <Arrow x1={194} x2={376} y={48} top="[Ag(NH₃)₂]⁺ / OH⁻" bottom="Tollens’ (stronger)" topColor={C.incoming} bottomColor={C.incoming} topOp={op('incoming')} bottomOp={op('incoming')} />
        <Arrow x1={194} x2={376} y={104} top="Fehling’s / Benedict’s" bottom="Cu²⁺ / OH⁻ (milder)" topColor={C.leaving} bottomColor={C.leaving} topOp={op('leaving')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={400} y={20} w={322} h={104} />
        ) : (
          <g>
            {/* Top: Benzoate + Ag mirror */}
            <g opacity={op('backbone')}>
              <HexRing cx={444} cy={48} r={20} color={C.backbone} aromatic />
              <line x1={461.3} y1={38} x2={484} y2={38} stroke={C.backbone} strokeWidth={2.2} />
            </g>
            <g opacity={op('oxygen')}>
              <text x={488} y={43} fontSize={14} fontWeight={800} fill={C.oxygen}>COO⁻</text>
            </g>
            <text x={544} y={43} fontSize={13.5} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>
              +  2 Ag↓ (mirror)
            </text>

            {/* Bottom: No reaction with Fehling */}
            <rect x={414} y={84} width={286} height={36} rx={10} fill="#FFF7ED" stroke={C.leaving} strokeWidth={1.6} strokeDasharray="5 3" opacity={op('leaving')} />
            <text x={557} y={106} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.leaving} opacity={op('leaving')}>
              No Cu₂O ppt (PhCHO stays blue)
            </text>
          </g>
        )}
      </g>
    ),
  },

  '6-1': {
    units: [
      { id: 'backbone', label: 'Carbene Carbon' },
      { id: 'incoming', label: 'Conserved F & Cl (back-bonding)' },
      { id: 'proton', label: 'Acidic C—H' },
      { id: 'leaving', label: 'Leaving Br⁻ (weakest C—X)' },
    ],
    caption: 'Base-induced α-elimination removes H⁺ first, then expels the best leaving group (Br⁻ > Cl⁻ > F⁻) to give bent sp² singlet :CFCl.',
    render: (op, hideProduct) => (
      <g>
        {/* CHFClBr tetrahedral center */}
        <g opacity={op('backbone')}>
          <circle cx={108} cy={74} r={3.5} fill={C.backbone} />
          <text x={108} y={79} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.backbone}>C</text>
        </g>
        <g opacity={op('proton')}>
          <line x1={108} y1={58} x2={108} y2={32} stroke={C.proton} strokeWidth={2.4} />
          <text x={108} y={24} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.proton}>H</text>
        </g>
        <g opacity={op('incoming')}>
          <line x1={96} y1={80} x2={66} y2={98} stroke={C.incoming} strokeWidth={2.4} />
          <text x={54} y={108} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={C.incoming}>F</text>
          <line x1={108} y1={88} x2={108} y2={114} stroke={C.incoming} strokeWidth={2.4} />
          <text x={108} y={130} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={C.incoming}>Cl</text>
        </g>
        <g opacity={op('leaving')}>
          <line x1={120} y1={74} x2={154} y2={74} stroke={C.leaving} strokeWidth={2.4} />
          <text x={168} y={79} fontSize={14.5} fontWeight={800} fill={C.leaving}>Br</text>
        </g>

        <Arrow x1={212} x2={382} y={74} top="aq. KOH (α-elim.)" bottom="−H₂O, −Br⁻ fastest" topColor={C.proton} bottomColor={C.leaving} topOp={op('proton')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={410} y={26} w={310} h={94} />
        ) : (
          <g>
            {/* Singlet :CFCl with sp2 lone pair + vacant p orbital */}
            <g opacity={op('backbone')}>
              {/* Vacant p-orbital lobes */}
              <ellipse cx={478} cy={46} rx={7} ry={14} fill="none" stroke={C.backbone} strokeWidth={1.6} strokeDasharray="3 2" />
              <text x={508} y={42} fontSize={10.5} fontWeight={700} fill="#64748B">empty p</text>
              <text x={478} y={78} textAnchor="middle" fontSize={16} fontWeight={800} fill={C.backbone}>C</text>
              {/* Paired lone pair dots */}
              <circle cx={474} cy={92} r={2.3} fill={C.incoming} />
              <circle cx={482} cy={92} r={2.3} fill={C.incoming} />
            </g>
            <g opacity={op('incoming')}>
              <line x1={466} y1={78} x2={436} y2={98} stroke={C.incoming} strokeWidth={2.5} />
              <text x={425} y={108} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={C.incoming}>F</text>
              <line x1={490} y1={78} x2={520} y2={98} stroke={C.incoming} strokeWidth={2.5} />
              <text x={534} y={108} textAnchor="middle" fontSize={14.5} fontWeight={800} fill={C.incoming}>Cl</text>
              <text x={478} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.incoming}>
                Singlet sp² (bent)
              </text>
            </g>
            <g opacity={op('leaving')}>
              <text x={592} y={78} fontSize={14.5} fontWeight={800} fill={C.leaving}>+  KBr</text>
            </g>
            <g opacity={op('proton')}>
              <text x={656} y={78} fontSize={14} fontWeight={700} fill={C.proton}>+  H₂O</text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '6-2': {
    units: [
      { id: 'backbone', label: 'Aryl / Alkyl Group' },
      { id: 'incoming', label: '1° Amine Nitrogen' },
      { id: 'proton', label: '2 × N—H Protons' },
      { id: 'oxygen', label: 'Carbene Carbon (from CHCl₃)' },
      { id: 'leaving', label: '3 KCl Eliminated' },
    ],
    caption: 'Only 1° amines (R—NH₂ or Ph—NH₂) carry two N—H bonds needed to eliminate 3 HCl equivalents with :CCl₂ and form foul-smelling R—N⁺≡C⁻.',
    render: (op, hideProduct) => (
      <g>
        {/* Aniline */}
        <g opacity={op('backbone')}>
          <HexRing cx={72} cy={74} r={26} color={C.backbone} aromatic />
          <line x1={98} y1={74} x2={122} y2={74} stroke={C.backbone} strokeWidth={2.4} />
        </g>
        <text x={132} y={79} fontSize={15.5} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>N</text>
        <g opacity={op('proton')}>
          <line x1={144} y1={68} x2={164} y2={52} stroke={C.proton} strokeWidth={2.2} />
          <text x={172} y={52} fontSize={13.5} fontWeight={800} fill={C.proton}>H</text>
          <line x1={144} y1={80} x2={164} y2={96} stroke={C.proton} strokeWidth={2.2} />
          <text x={172} y={102} fontSize={13.5} fontWeight={800} fill={C.proton}>H</text>
        </g>
        <text x={72} y={120} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
          1° Amine
        </text>

        <Arrow x1={206} x2={382} y={74} top="CHCl₃ + 3 KOH (alc.)" bottom="Δ · via :CCl₂" topColor={C.oxygen} bottomColor={C.leaving} topOp={op('oxygen')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={406} y={26} w={316} h={94} />
        ) : (
          <g>
            {/* Phenyl isocyanide Ph-N+≡C- */}
            <g opacity={op('backbone')}>
              <HexRing cx={454} cy={74} r={26} color={C.backbone} aromatic />
              <line x1={480} y1={74} x2={504} y2={74} stroke={C.backbone} strokeWidth={2.4} />
            </g>
            <text x={516} y={79} textAnchor="middle" fontSize={15.5} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>
              N⁺
            </text>
            {/* Triple bond */}
            <g opacity={op(['incoming', 'oxygen'])}>
              <line x1={532} y1={68} x2={560} y2={68} stroke={C.oxygen} strokeWidth={2} />
              <line x1={532} y1={74} x2={560} y2={74} stroke={C.oxygen} strokeWidth={2} />
              <line x1={532} y1={80} x2={560} y2={80} stroke={C.oxygen} strokeWidth={2} />
            </g>
            <text x={576} y={79} textAnchor="middle" fontSize={15.5} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>
              C⁻
            </text>
            <text x={614} y={79} fontSize={12.5} fontWeight={700} fill={C.leaving} opacity={op('leaving')}>
              + 3 KCl
            </text>
            <text x={668} y={79} fontSize={12.5} fontWeight={700} fill={C.proton} opacity={op('proton')}>
              + 3 H₂O
            </text>
            <text x={520} y={120} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>
              Phenyl Isocyanide (foul odor)
            </text>
          </g>
        )}
      </g>
    ),
  },

  '6-3': {
    units: [
      { id: 'backbone', label: 'cis-Alkene Backbone' },
      { id: 'incoming', label: 'Singlet :CCl₂ Wedge' },
      { id: 'proton', label: 'Stereochemistry Retained (cis)' },
    ],
    caption: 'Concerted syn-addition of singlet :CCl₂ converts cis-2-butene stereospecifically into a single achiral meso cis-dichlorocyclopropane.',
    render: (op, hideProduct) => (
      <g>
        {/* cis-2-Butene skeletal */}
        <g opacity={op('backbone')}>
          <HDoubleBond x1={74} x2={132} y={76} color={C.backbone} gap={5} />
          <line x1={74} y1={76} x2={50} y2={48} stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" />
          <line x1={132} y1={76} x2={156} y2={48} stroke={C.backbone} strokeWidth={2.5} strokeLinecap="round" />
        </g>
        <g opacity={op('proton')}>
          <text x={44} y={42} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.proton}>CH₃</text>
          <text x={162} y={42} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.proton}>CH₃</text>
          <text x={103} y={114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.proton}>cis-2-Butene</text>
        </g>

        {/* Incoming :CCl2 above arrow */}
        <Arrow x1={196} x2={384} y={76} top="CHCl₃ / aq. KOH  (:CCl₂)" bottom="1-step concerted syn" topColor={C.incoming} bottomColor={C.proton} topOp={op('incoming')} bottomOp={op('proton')} />

        {hideProduct ? (
          <MaskedProductBox x={410} y={24} w={314} h={98} />
        ) : (
          <g>
            {/* Cyclopropane base C2-C3 in backbone */}
            <line x1={484} y1={90} x2={556} y2={90} stroke={C.backbone} strokeWidth={2.8} strokeLinecap="round" opacity={op('backbone')} />
            {/* New cyclopropane sides from :CCl2 apex in incoming blue */}
            <g opacity={op('incoming')}>
              <line x1={484} y1={90} x2={520} y2={40} stroke={C.incoming} strokeWidth={2.6} strokeLinecap="round" />
              <line x1={556} y1={90} x2={520} y2={40} stroke={C.incoming} strokeWidth={2.6} strokeLinecap="round" />
              <line x1={520} y1={40} x2={498} y2={22} stroke={C.incoming} strokeWidth={2.1} />
              <line x1={520} y1={40} x2={542} y2={22} stroke={C.incoming} strokeWidth={2.1} />
              <text x={486} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.incoming}>Cl</text>
              <text x={554} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.incoming}>Cl</text>
            </g>
            {/* Cis wedge methyls in proton teal */}
            <g opacity={op('proton')}>
              <polygon points="484,90 452,102 456,110" fill={C.proton} />
              <polygon points="556,90 588,102 584,110" fill={C.proton} />
              <text x={436} y={114} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.proton}>CH₃</text>
              <text x={604} y={114} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.proton}>CH₃</text>
              <text x={520} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.proton}>
                cis-Product (1 meso, optically inactive)
              </text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '7-1': {
    units: [
      { id: 'backbone', label: 'Phenoxide Ring' },
      { id: 'oxygen', label: 'Phenolic —OH' },
      { id: 'incoming', label: 'CHCl₃ → Ortho —CHO' },
      { id: 'leaving', label: 'CCl₄ → Ortho —COOH' },
    ],
    caption: 'Phenoxide attacks :CCl₂ ortho (CHCl₃ → Salicylaldehyde), while CCl₄ installs —CCl₃ which hydrolyzes cleanly to Salicylic acid.',
    render: (op, hideProduct) => (
      <g>
        {/* Phenol */}
        <g opacity={op('backbone')}>
          <HexRing cx={76} cy={76} r={26} color={C.backbone} aromatic />
        </g>
        <g opacity={op('oxygen')}>
          <line x1={76} y1={50} x2={76} y2={28} stroke={C.oxygen} strokeWidth={2.4} />
          <text x={76} y={22} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.oxygen}>OH</text>
        </g>
        <text x={76} y={122} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
          Phenol
        </text>

        <Arrow x1={154} x2={346} y={48} top="(1) CHCl₃ / NaOH" bottom="(2) H₃O⁺ (via :CCl₂)" topColor={C.incoming} bottomColor={C.incoming} topOp={op('incoming')} bottomOp={op('incoming')} />
        <Arrow x1={154} x2={346} y={104} top="(1) CCl₄ / NaOH, Δ" bottom="(2) H₃O⁺ (—CCl₃)" topColor={C.leaving} bottomColor={C.leaving} topOp={op('leaving')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={380} y={18} w={342} h={108} />
        ) : (
          <g>
            {/* Top: Salicylaldehyde */}
            <g transform="translate(432, 46)">
              <g opacity={op('backbone')}>
                <HexRing cx={0} cy={0} r={19} color={C.backbone} aromatic />
              </g>
              <g opacity={op('oxygen')}>
                <line x1={0} y1={-19} x2={0} y2={-32} stroke={C.oxygen} strokeWidth={2.1} />
                <text x={14} y={-28} fontSize={12.5} fontWeight={800} fill={C.oxygen}>OH</text>
              </g>
              <g opacity={op('incoming')}>
                <line x1={16.5} y1={-9.5} x2={36} y2={-9.5} stroke={C.incoming} strokeWidth={2.2} />
                <text x={42} y={-5} fontSize={13.5} fontWeight={800} fill={C.incoming}>CHO</text>
                <text x={96} y={-5} fontSize={12} fontWeight={700} fill={C.incoming}>(Salicylaldehyde)</text>
              </g>
            </g>

            {/* Bottom: Salicylic Acid */}
            <g transform="translate(432, 104)">
              <g opacity={op('backbone')}>
                <HexRing cx={0} cy={0} r={19} color={C.backbone} aromatic />
              </g>
              <g opacity={op('oxygen')}>
                <line x1={0} y1={-19} x2={0} y2={-32} stroke={C.oxygen} strokeWidth={2.1} />
                <text x={14} y={-28} fontSize={12.5} fontWeight={800} fill={C.oxygen}>OH</text>
              </g>
              <g opacity={op('leaving')}>
                <line x1={16.5} y1={-9.5} x2={36} y2={-9.5} stroke={C.leaving} strokeWidth={2.2} />
                <text x={42} y={-5} fontSize={13.5} fontWeight={800} fill={C.leaving}>COOH</text>
                <text x={104} y={-5} fontSize={12} fontWeight={700} fill={C.leaving}>(Salicylic Acid)</text>
              </g>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '7-2': {
    units: [
      { id: 'backbone', label: 'Original 4 Ring Carbons' },
      { id: 'proton', label: 'Pyrrole → Pyridine N' },
      { id: 'incoming', label: 'Inserted :CCl₂ → C3—Cl' },
      { id: 'leaving', label: 'HCl Eliminated' },
    ],
    caption: 'Singlet :CCl₂ bridges C2=C3 of pyrrole; bicyclic ring unzipping expels HCl and locks the surviving chlorine strictly at C3.',
    render: (op, hideProduct) => (
      <g>
        {/* Pyrrole 5-membered ring */}
        <g transform="translate(76, 74)">
          <g opacity={op('backbone')}>
            <polyline points="-18,16 -24,-8 0,-24 24,-8 18,16" fill="none" stroke={C.backbone} strokeWidth={2.4} strokeLinejoin="round" />
            <line x1={-17} y1={-6} x2={-13} y2={10} stroke={C.backbone} strokeWidth={1.8} />
            <line x1={17} y1={-6} x2={13} y2={10} stroke={C.backbone} strokeWidth={1.8} />
          </g>
          <g opacity={op('proton')}>
            <line x1={-18} y1={16} x2={-7} y2={20} stroke={C.proton} strokeWidth={2.2} />
            <line x1={18} y1={16} x2={7} y2={20} stroke={C.proton} strokeWidth={2.2} />
            <text x={0} y={26} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.proton}>NH</text>
          </g>
          <text x={0} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            Pyrrole (5-ring)
          </text>
        </g>

        <Arrow x1={128} x2={252} y={74} top="CHCl₃ / base" bottom=":CCl₂ on C2=C3" topColor={C.incoming} bottomColor={C.incoming} topOp={op('incoming')} bottomOp={op('incoming')} />

        {/* Bicyclic intermediate */}
        <g transform="translate(314, 74)">
          <g opacity={op('backbone')}>
            <polyline points="-16,16 -22,-8 0,-22 22,-8 16,16" fill="none" stroke={C.backbone} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={-15} y1={-5} x2={-11} y2={10} stroke={C.backbone} strokeWidth={1.7} />
          </g>
          <g opacity={op('proton')}>
            <text x={0} y={25} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.proton}>N⁻</text>
          </g>
          {/* Fused CCl2 triangle on right edge (22,-8) to (16,16) */}
          <g opacity={op('incoming')}>
            <line x1={22} y1={-8} x2={44} y2={4} stroke={C.incoming} strokeWidth={2.4} />
            <line x1={16} y1={16} x2={44} y2={4} stroke={C.incoming} strokeWidth={2.4} />
            <text x={58} y={-2} fontSize={12} fontWeight={800} fill={C.incoming}>CCl₂</text>
          </g>
          <text x={8} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>
            [3.1.0] adduct
          </text>
        </g>

        <Arrow x1={396} x2={514} y={74} top="Unzip C2—C3" bottom="−Cl⁻ (−HCl)" topColor={C.leaving} bottomColor={C.leaving} topOp={op('leaving')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={534} y={24} w={196} h={96} />
        ) : (
          <g transform="translate(612, 74)">
            {/* 3-Chloropyridine (6-membered aromatic ring, N at bottom) */}
            <g opacity={op('backbone')}>
              <polyline points="-10,22 -22,12 -22,-12 0,-24 22,-12 22,12 10,22" fill="none" stroke={C.backbone} strokeWidth={2.4} strokeLinejoin="round" />
              <circle cx={0} cy={0} r={12.5} fill="none" stroke={C.backbone} strokeWidth={1.7} />
            </g>
            <text x={0} y={27} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.proton} opacity={op('proton')}>N</text>
            {/* Highlight C3 (upper-right) with Cl */}
            <g opacity={op('incoming')}>
              <circle cx={22} cy={-12} r={4} fill={C.incoming} />
              <line x1={22} y1={-12} x2={44} y2={-24} stroke={C.incoming} strokeWidth={2.5} />
              <text x={56} y={-22} fontSize={14} fontWeight={800} fill={C.incoming}>Cl</text>
              <text x={14} y={48} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={C.incoming}>
                3-Chloropyridine
              </text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '7-3': {
    units: [
      { id: 'backbone', label: 'Aromatic Ring' },
      { id: 'oxygen', label: 'Phenolic Oxygen' },
      { id: 'incoming', label: 'Kolbe CO₂ → Ortho —COOH' },
      { id: 'leaving', label: 'Acetyl (—Ac) → Aspirin' },
    ],
    caption: 'Kolbe–Schmitt (PhONa + CO₂) installs ortho —COOH to make salicylic acid; Ac₂O/H⁺ acetylates the phenolic —OH to give Aspirin.',
    render: (op, hideProduct) => (
      <g>
        {/* Phenol */}
        <g transform="translate(66, 78)">
          <HexRing cx={0} cy={0} r={24} color={C.backbone} aromatic strokeWidth={2.3} />
          <g opacity={op('oxygen')}>
            <line x1={0} y1={-24} x2={0} y2={-44} stroke={C.oxygen} strokeWidth={2.4} />
            <text x={0} y={-49} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.oxygen}>OH</text>
          </g>
          <text x={0} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            Phenol
          </text>
        </g>

        <Arrow x1={116} x2={256} y={74} top="(1) NaOH, CO₂, 125 °C" bottom="(2) H₃O⁺ (Kolbe)" topColor={C.incoming} bottomColor={C.incoming} topOp={op('incoming')} bottomOp={op('incoming')} />

        {/* Salicylic Acid */}
        <g transform="translate(314, 78)">
          <g opacity={op('backbone')}>
            <HexRing cx={0} cy={0} r={24} color={C.backbone} aromatic strokeWidth={2.3} />
          </g>
          <g opacity={op('oxygen')}>
            <line x1={0} y1={-24} x2={0} y2={-44} stroke={C.oxygen} strokeWidth={2.4} />
            <text x={0} y={-49} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.oxygen}>OH</text>
          </g>
          <g opacity={op('incoming')}>
            <line x1={20.8} y1={-12} x2={42} y2={-12} stroke={C.incoming} strokeWidth={2.4} />
            <text x={46} y={-7} fontSize={13.5} fontWeight={800} fill={C.incoming}>COOH</text>
          </g>
          <text x={12} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>
            Salicylic Acid
          </text>
        </g>

        <Arrow x1={414} x2={528} y={74} top="Ac₂O / H⁺" bottom="hits —OH only" topColor={C.leaving} bottomColor={C.leaving} topOp={op('leaving')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={548} y={22} w={184} h={100} />
        ) : (
          <g transform="translate(604, 78)">
            <g opacity={op('backbone')}>
              <HexRing cx={0} cy={0} r={24} color={C.backbone} aromatic strokeWidth={2.3} />
            </g>
            <g opacity={op(['oxygen', 'leaving'])}>
              <line x1={0} y1={-24} x2={0} y2={-44} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={0} y={-49} textAnchor="middle" fontSize={13.5} fontWeight={800}>
                <tspan fill={C.oxygen}>O</tspan>
                <tspan fill={C.leaving}>COCH₃</tspan>
              </text>
            </g>
            <g opacity={op('incoming')}>
              <line x1={20.8} y1={-12} x2={42} y2={-12} stroke={C.incoming} strokeWidth={2.4} />
              <text x={46} y={-7} fontSize={13.5} fontWeight={800} fill={C.incoming}>COOH</text>
            </g>
            <text x={18} y={44} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={C.leaving} opacity={op('leaving')}>
              Aspirin (+NaHCO₃, −FeCl₃)
            </text>
          </g>
        )}
      </g>
    ),
  },

  '8-1': {
    units: [
      { id: 'backbone', label: 'Phenyl Ring (1,2-Shift)' },
      { id: 'proton', label: 'Benzylic C(Me)₂' },
      { id: 'oxygen', label: 'Air ¹⁸O₂ (Inner O → PhOH)' },
      { id: 'incoming', label: 'Hydrolysis H₂¹⁶O (→ Acetone)' },
    ],
    caption: 'Air ¹⁸O₂ inserts at the 3° benzylic C—H; acid triggers a 1,2-phenyl shift onto the inner ¹⁸O while H₂¹⁶O forms acetone C=¹⁶O.',
    render: (op, hideProduct) => (
      <g>
        {/* Cumene */}
        <g transform="translate(56, 76)">
          <g opacity={op('backbone')}>
            <HexRing cx={0} cy={0} r={22} color={C.backbone} aromatic strokeWidth={2.3} />
          </g>
          <g opacity={op('proton')}>
            <line x1={22} y1={0} x2={44} y2={0} stroke={C.proton} strokeWidth={2.4} />
            <text x={48} y={4} fontSize={12.5} fontWeight={800} fill={C.proton}>CHMe₂</text>
          </g>
          <text x={18} y={42} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            Cumene
          </text>
        </g>

        <Arrow x1={154} x2={244} y={72} top="¹⁸O₂, Δ" bottom="3° C—H" topColor={C.oxygen} bottomColor={C.proton} topOp={op('oxygen')} bottomOp={op('proton')} />

        {/* Cumene Hydroperoxide */}
        <g transform="translate(262, 76)">
          <g opacity={op('backbone')}>
            <HexRing cx={0} cy={0} r={19} color={C.backbone} aromatic strokeWidth={2.2} />
          </g>
          <g opacity={op('proton')}>
            <line x1={19} y1={0} x2={34} y2={0} stroke={C.proton} strokeWidth={2.3} />
            <text x={37} y={4} fontSize={12} fontWeight={800} fill={C.proton}>CMe₂—</text>
          </g>
          <text x={82} y={4} fontSize={12} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>
            ¹⁸O—¹⁸OH
          </text>
          <text x={52} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>
            Hydroperoxide
          </text>
        </g>

        <Arrow x1={402} x2={520} y={72} top="H₃O⁺ (1,2-Ph shift)" bottom="+ H₂¹⁶O" topColor={C.backbone} bottomColor={C.incoming} topOp={op('backbone')} bottomOp={op('incoming')} />

        {hideProduct ? (
          <MaskedProductBox x={538} y={22} w={202} h={100} />
        ) : (
          <g transform="translate(576, 78)">
            <g opacity={op('backbone')}>
              <HexRing cx={0} cy={0} r={19} color={C.backbone} aromatic strokeWidth={2.2} />
            </g>
            <g opacity={op('oxygen')}>
              <line x1={0} y1={-19} x2={0} y2={-34} stroke={C.oxygen} strokeWidth={2.4} />
              <text x={0} y={-39} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.oxygen}>¹⁸OH</text>
            </g>
            <text x={30} y={4} fontSize={14} fontWeight={800} fill={C.backbone}>+</text>
            <g opacity={op(['proton', 'incoming'])}>
              <text x={96} y={4} textAnchor="middle" fontSize={12.5} fontWeight={800}>
                <tspan fill={C.proton}>Me₂C</tspan>
                <tspan fill={C.incoming}>=¹⁶O</tspan>
              </text>
              <text x={50} y={40} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.oxygen}>
                Phenol + Acetone
              </text>
            </g>
          </g>
        )}
      </g>
    ),
  },

  '8-2': {
    units: [
      { id: 'backbone', label: 'Carbonyl (C=O)' },
      { id: 'incoming', label: 'Faster Migrator (3° / 2° / H / Ph)' },
      { id: 'oxygen', label: 'Peracid Inserted —O—' },
      { id: 'leaving', label: 'Departing RCOO⁻' },
    ],
    caption: 'm-CPBA forms the tetrahedral Criegee adduct and inserts —O— strictly next to the higher-migratory-aptitude group with 100% retention.',
    render: (op, hideProduct) => (
      <g>
        {/* Ketone */}
        <g transform="translate(18, 76)">
          <text x={0} y={4} fontSize={13} fontWeight={800}>
            <tspan fill={C.backbone} opacity={op('backbone')}>Ph—C(=O)</tspan>
            <tspan fill={C.incoming} opacity={op('incoming')}>—C(CH₃)₃</tspan>
          </text>
          <text x={68} y={36} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>
            3° t-Bu &gt; Ph
          </text>
        </g>

        <Arrow x1={170} x2={292} y={72} top="m-CPBA / CF₃CO₃H" bottom="Criegee adduct" topColor={C.oxygen} bottomColor={C.oxygen} topOp={op('oxygen')} bottomOp={op('oxygen')} />

        {/* Criegee TS */}
        <g transform="translate(392, 76)">
          <rect x={-90} y={-29} width={180} height={58} rx={12} fill="none" stroke={C.oxygen} strokeWidth={1.8} opacity={op('oxygen')} />
          <text x={0} y={-4} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={C.backbone} opacity={op('backbone')}>
            Ph—C(OH)(<tspan fill={C.oxygen}>O</tspan>—<tspan fill={C.leaving}>OAr</tspan>)—<tspan fill={C.incoming}>t-Bu</tspan>
          </text>
          <text x={0} y={16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.leaving} opacity={op('leaving')}>
            t-Bu shifts · ArCOO⁻ leaves
          </text>
        </g>

        <Arrow x1={490} x2={566} y={72} top="1,2-Shift" bottom="100% ret." topColor={C.incoming} bottomColor={C.incoming} topOp={op('incoming')} bottomOp={op('incoming')} />

        {hideProduct ? (
          <MaskedProductBox x={574} y={24} w={172} h={96} />
        ) : (
          <g transform="translate(660, 76)">
            <text x={0} y={2} textAnchor="middle" fontSize={13} fontWeight={800}>
              <tspan fill={C.backbone} opacity={op('backbone')}>Ph—C(=O)—</tspan>
              <tspan fill={C.oxygen} opacity={op('oxygen')}>O</tspan>
              <tspan fill={C.incoming} opacity={op('incoming')}>—t-Bu</tspan>
            </text>
            <text x={0} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>
              tert-Butyl benzoate ✓
            </text>
          </g>
        )}
      </g>
    ),
  },

  '9-1': {
    units: [
      { id: 'backbone', label: 'Aryl Ring (Ph—O Unbreakable)' },
      { id: 'oxygen', label: 'Ether Oxygen (→ PhOH)' },
      { id: 'incoming', label: '3° tert-Butyl (Sₙ1 Cation)' },
      { id: 'leaving', label: 'Halide Trap (I⁻ → t-BuI)' },
    ],
    caption: 'Aryl C(sp²)—O resists cleavage; protonating Ph—O—tBu triggers Sₙ1 heterolysis to phenol + tert-butyl iodide.',
    render: (op, hideProduct) => (
      <g>
        {/* Ph-O-tBu */}
        <g transform="translate(46, 74)">
          <g opacity={op('backbone')}>
            <HexRing cx={0} cy={0} r={19} color={C.backbone} aromatic strokeWidth={2.2} />
          </g>
          <line x1={19} y1={0} x2={36} y2={0} stroke={C.oxygen} strokeWidth={2.2} opacity={op('oxygen')} />
          <text x={45} y={4} textAnchor="middle" fontSize={13} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>O</text>
          <line x1={54} y1={0} x2={70} y2={0} stroke={C.incoming} strokeWidth={2.2} opacity={op('incoming')} />
          <text x={74} y={4} fontSize={12.5} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>C(CH₃)₃</text>
          <text x={54} y={38} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.incoming} opacity={op('incoming')}>
            3° C(sp³)—O cleaves
          </text>
        </g>

        <Arrow x1={196} x2={316} y={70} top="conc. HI (1 eq)" bottom="Protonation → Sₙ1" topColor={C.leaving} bottomColor={C.incoming} topOp={op('leaving')} bottomOp={op('incoming')} />

        {/* Oxonium -> Carbocation TS */}
        <g transform="translate(402, 74)">
          <rect x={-76} y={-28} width={152} height={56} rx={12} fill="none" stroke={C.incoming} strokeWidth={1.8} opacity={op('incoming')} />
          <text x={0} y={-4} textAnchor="middle" fontSize={11.5} fontWeight={800}>
            <tspan fill={C.backbone} opacity={op('backbone')}>Ph—</tspan>
            <tspan fill={C.oxygen} opacity={op('oxygen')}>OH</tspan>
            <tspan fill={C.backbone}>  +  </tspan>
            <tspan fill={C.incoming} opacity={op('incoming')}>(CH₃)₃C⁺</tspan>
          </text>
          <text x={0} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            Ar—O sp² bond stays intact
          </text>
        </g>

        <Arrow x1={486} x2={560} y={70} top="+ I⁻" bottom="Fast capture" topColor={C.leaving} bottomColor={C.leaving} topOp={op('leaving')} bottomOp={op('leaving')} />

        {hideProduct ? (
          <MaskedProductBox x={570} y={24} w={174} h={96} />
        ) : (
          <g transform="translate(604, 78)">
            <g opacity={op('backbone')}>
              <HexRing cx={0} cy={0} r={17} color={C.backbone} aromatic strokeWidth={2.2} />
            </g>
            <g opacity={op('oxygen')}>
              <line x1={0} y1={-17} x2={0} y2={-31} stroke={C.oxygen} strokeWidth={2.2} />
              <text x={0} y={-35} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.oxygen}>OH</text>
            </g>
            <text x={28} y={4} fontSize={13.5} fontWeight={800} fill={C.backbone}>+</text>
            <text x={82} y={4} textAnchor="middle" fontSize={12.5} fontWeight={800}>
              <tspan fill={C.incoming} opacity={op('incoming')}>(CH₃)₃C—</tspan>
              <tspan fill={C.leaving} opacity={op('leaving')}>I</tspan>
            </text>
            <text x={52} y={36} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={C.incoming} opacity={op('incoming')}>
              Phenol + t-BuI ✓
            </text>
          </g>
        )}
      </g>
    ),
  },

  '9-2': {
    units: [
      { id: 'backbone', label: 'Cyclohexene Ring & C1—CH₃' },
      { id: 'proton', label: 'BD₃ Deuterium (Syn on C1)' },
      { id: 'oxygen', label: 'H₂O₂ —OH (Anti-Markovnikov C2)' },
    ],
    caption: 'Hydroboration adds D and B syn onto the same face (putting OH at less hindered C2), and H₂O₂ oxidizes C—B with retention.',
    render: (op, hideProduct) => (
      <g>
        {/* 1-Methylcyclohexene */}
        <g transform="translate(56, 76)">
          <g opacity={op('backbone')}>
            <HexRing cx={0} cy={0} r={22} color={C.backbone} strokeWidth={2.3} />
            {/* C1=C2 double bond inner line */}
            <line x1={15} y1={-8} x2={15} y2={8} stroke={C.backbone} strokeWidth={2.1} />
            <line x1={19} y1={-11} x2={36} y2={-22} stroke={C.backbone} strokeWidth={2.2} />
            <text x={40} y={-20} fontSize={11.5} fontWeight={800} fill={C.backbone}>CH₃</text>
          </g>
          <text x={14} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            1-Methylcyclohexene
          </text>
        </g>

        <Arrow x1={144} x2={266} y={70} top="(1) BD₃ / THF" bottom="Syn 4-center" topColor={C.proton} bottomColor={C.proton} topOp={op('proton')} bottomOp={op('proton')} />

        {/* Organoborane */}
        <g transform="translate(332, 76)">
          <g opacity={op('backbone')}>
            <HexRing cx={0} cy={0} r={20} color={C.backbone} strokeWidth={2.2} />
            <line x1={17} y1={-10} x2={35} y2={-22} stroke={C.backbone} strokeWidth={2.2} />
            <text x={39} y={-20} fontSize={11} fontWeight={800} fill={C.backbone}>CH₃ (up)</text>
          </g>
          <g opacity={op('proton')}>
            <line x1={17} y1={-10} x2={40} y2={-3} stroke={C.proton} strokeWidth={2.2} strokeDasharray="3 2" />
            <text x={44} y={0} fontSize={11} fontWeight={800} fill={C.proton}>D (down)</text>
          </g>
          <g opacity={op('oxygen')}>
            <line x1={17} y1={10} x2={40} y2={20} stroke={C.oxygen} strokeWidth={2.2} strokeDasharray="3 2" />
            <text x={44} y={24} fontSize={11} fontWeight={800} fill={C.oxygen}>BD₂ (down)</text>
          </g>
          <text x={22} y={42} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.proton} opacity={op('proton')}>
            D &amp; BD₂ on same face
          </text>
        </g>

        <Arrow x1={444} x2={560} y={70} top="(2) H₂O₂ / OH⁻" bottom="100% retention" topColor={C.oxygen} bottomColor={C.oxygen} topOp={op('oxygen')} bottomOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={570} y={24} w={174} h={96} />
        ) : (
          <g transform="translate(612, 76)">
            <g opacity={op('backbone')}>
              <HexRing cx={0} cy={0} r={20} color={C.backbone} strokeWidth={2.2} />
              <line x1={17} y1={-10} x2={35} y2={-22} stroke={C.backbone} strokeWidth={2.2} />
              <text x={39} y={-20} fontSize={11} fontWeight={800} fill={C.backbone}>CH₃ (up)</text>
            </g>
            <g opacity={op('proton')}>
              <line x1={17} y1={-10} x2={40} y2={-3} stroke={C.proton} strokeWidth={2.2} strokeDasharray="3 2" />
              <text x={44} y={0} fontSize={11} fontWeight={800} fill={C.proton}>D (down)</text>
            </g>
            <g opacity={op('oxygen')}>
              <line x1={17} y1={10} x2={40} y2={20} stroke={C.oxygen} strokeWidth={2.2} strokeDasharray="3 2" />
              <text x={44} y={24} fontSize={11.5} fontWeight={800} fill={C.oxygen}>OH (down)</text>
            </g>
            <text x={42} y={42} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>
              trans Me / OH ✓
            </text>
          </g>
        )}
      </g>
    ),
  },

  '9-3': {
    units: [
      { id: 'backbone', label: '¹⁴C-Labeled Tertiary *C(Me)₂' },
      { id: 'proton', label: 'Unhindered —CH₂ Carbon' },
      { id: 'incoming', label: 'Basic MeO⁻ (Sₙ2 at CH₂)' },
      { id: 'oxygen', label: 'Acidic MeOH (δ⁺ at *C)' },
    ],
    caption: 'Base opens the epoxide at less hindered CH₂ via Sₙ2; acid builds δ⁺ at 3° *C(Me)₂, flipping methanol attack to *C.',
    render: (op, hideProduct) => (
      <g>
        {/* 2,2-Dimethyloxirane labeled *C */}
        <g transform="translate(88, 76)">
          <polygon points="-24,10 24,10 0,-22" fill="none" stroke={C.oxygen} strokeWidth={2.2} opacity={op('oxygen')} />
          <line x1={-24} y1={10} x2={24} y2={10} stroke={C.backbone} strokeWidth={2.3} opacity={op('backbone')} />
          <text x={0} y={-27} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>O</text>
          <text x={-30} y={14} textAnchor="end" fontSize={11.5} fontWeight={800} fill={C.backbone} opacity={op('backbone')}>Me₂*C</text>
          <text x={30} y={14} textAnchor="start" fontSize={11.5} fontWeight={800} fill={C.proton} opacity={op('proton')}>CH₂</text>
          <text x={0} y={38} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            ¹⁴C-Oxirane
          </text>
        </g>

        {/* Split arrows: Top Base, Bottom Acid */}
        <Arrow x1={174} x2={342} y={46} top="NaOMe / MeOH" bottom="Base · Steric Sₙ2" topColor={C.incoming} bottomColor={C.proton} topOp={op('incoming')} bottomOp={op('proton')} />
        <Arrow x1={174} x2={342} y={102} top="H₂SO₄ / MeOH" bottom="Acid · 3° δ⁺ wins" topColor={C.oxygen} bottomColor={C.backbone} topOp={op('oxygen')} bottomOp={op('backbone')} />

        {hideProduct ? (
          <MaskedProductBox x={364} y={20} w={374} h={104} />
        ) : (
          <g>
            {/* Top product: OMe on CH2 */}
            <rect x={368} y={22} width={370} height={42} rx={10} fill="#EFF6FF" stroke="#BFDBFE" />
            <text x={553} y={47} textAnchor="middle" fontSize={12.5} fontWeight={800}>
              <tspan fill={C.backbone} opacity={op('backbone')}>Me₂*C(OH)—</tspan>
              <tspan fill={C.proton} opacity={op('proton')}>CH₂</tspan>
              <tspan fill={C.incoming} opacity={op('incoming')}>—OMe  (Base hits CH₂ ✓)</tspan>
            </text>

            {/* Bottom product: OMe on *C */}
            <rect x={368} y={78} width={370} height={42} rx={10} fill="#FFF1F2" stroke="#FECDD3" />
            <text x={553} y={103} textAnchor="middle" fontSize={12.5} fontWeight={800}>
              <tspan fill={C.backbone} opacity={op('backbone')}>Me₂*C(</tspan>
              <tspan fill={C.oxygen} opacity={op('oxygen')}>OMe</tspan>
              <tspan fill={C.backbone} opacity={op('backbone')}>)—</tspan>
              <tspan fill={C.proton} opacity={op('proton')}>CH₂OH  (Acid hits *C ✓)</tspan>
            </text>
          </g>
        )}
      </g>
    ),
  },

  '9-4': {
    units: [
      { id: 'backbone', label: 'Terminal —CH₂OH Carbons (×2)' },
      { id: 'proton', label: 'Middle —CH(OH)— Carbon' },
      { id: 'oxygen', label: 'HIO₄ Cleavage Oxygens (2 eq)' },
    ],
    caption: 'Glycerol has two vicinal C—C bonds: consuming 2 eq HIO₄ converts both terminal —CH₂OH ends into 2 HCHO and the twice-cleaved middle —CH(OH)— into HCOOH.',
    render: (op, hideProduct) => (
      <g>
        <g transform="translate(54, 72)">
          <text x={0} y={4} fontSize={13.5} fontWeight={800}>
            <tspan fill={C.backbone} opacity={op('backbone')}>HOCH₂</tspan>
            <tspan fill={C.oxygen} opacity={op('oxygen')}> — </tspan>
            <tspan fill={C.proton} opacity={op('proton')}>CH(OH)</tspan>
            <tspan fill={C.oxygen} opacity={op('oxygen')}> — </tspan>
            <tspan fill={C.backbone} opacity={op('backbone')}>CH₂OH</tspan>
          </text>
          <text x={96} y={32} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.backbone} opacity={op('backbone')}>
            Glycerol (2 cleavable C—C bonds)
          </text>
        </g>

        <Arrow x1={276} x2={414} y={70} top="2 mol HIO₄ (aq)" bottom="Cyclic periodate" topColor={C.oxygen} bottomColor={C.oxygen} topOp={op('oxygen')} bottomOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={432} y={24} w={296} h={94} />
        ) : (
          <g transform="translate(442, 72)">
            <rect x={0} y={-34} width={286} height={68} rx={12} fill="#F0FDF4" stroke="#BBF7D0" />
            <text x={143} y={-4} textAnchor="middle" fontSize={13.5} fontWeight={800}>
              <tspan fill={C.backbone} opacity={op('backbone')}>2 HCHO</tspan>
              <tspan fill="#475569">  +  </tspan>
              <tspan fill={C.proton} opacity={op('proton')}>1 HCOOH ✓</tspan>
            </text>
            <text x={143} y={20} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.oxygen} opacity={op('oxygen')}>
              Ends broken once (HCHO) · Middle broken twice (HCOOH)
            </text>
          </g>
        )}
      </g>
    ),
  },

  '9-5': {
    units: [
      { id: 'backbone', label: '1° / 2° / 3° Alkyl Skeleton' },
      { id: 'proton', label: 'α-Hydrogens on —C—NO₂' },
      { id: 'oxygen', label: 'Phenolic —OH (Zn Dust Target)' },
    ],
    caption: 'Victor Meyer reads α-H count on R—NO₂ via color (1° Red, 2° Blue, 3° Colorless); Zn dust strips only phenolic —OH → Ar—H.',
    render: (op, hideProduct) => (
      <g>
        <g transform="translate(46, 50)">
          <text x={0} y={0} fontSize={12.5} fontWeight={800}>
            <tspan fill={C.backbone} opacity={op('backbone')}>1° R—</tspan>
            <tspan fill={C.proton} opacity={op('proton')}>CH₂</tspan>
            <tspan fill={C.backbone} opacity={op('backbone')}>NO₂ (2 H)</tspan>
          </text>
          <text x={0} y={28} fontSize={12.5} fontWeight={800}>
            <tspan fill={C.backbone} opacity={op('backbone')}>2° R₂—</tspan>
            <tspan fill={C.proton} opacity={op('proton')}>CH</tspan>
            <tspan fill={C.backbone} opacity={op('backbone')}>NO₂ (1 H)</tspan>
          </text>
          <text x={0} y={56} fontSize={12.5} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>
            Ph—OH + Zn dust, Δ
          </text>
        </g>

        <Arrow x1={232} x2={364} y={70} top="HNO₂ → KOH" bottom="or −ZnO (Δ)" topColor={C.proton} bottomColor={C.oxygen} topOp={op('proton')} bottomOp={op('oxygen')} />

        {hideProduct ? (
          <MaskedProductBox x={386} y={22} w={340} h={100} />
        ) : (
          <g transform="translate(394, 48)">
            <text x={0} y={0} fontSize={12.5} fontWeight={800} fill="#DC2626" opacity={op('proton')}>
              1° → Blood-RED Nitrolic Acid Salt ✓
            </text>
            <text x={0} y={28} fontSize={12.5} fontWeight={800} fill="#2563EB" opacity={op('proton')}>
              2° → Deep BLUE Pseudonitrole (3° Colorless) ✓
            </text>
            <text x={0} y={56} fontSize={12.5} fontWeight={800} fill={C.oxygen} opacity={op('oxygen')}>
              PhOH + Zn → Benzene (Ph—H) + ZnO ✓
            </text>
          </g>
        )}
      </g>
    ),
  },
};

export function extractTopicKey(id: string): string {
  const m = id.match(/(\d+-\d+)/);
  return m ? m[1] : '1-1';
}

export const ConservedReactionSvg: React.FC<ConservedReactionSvgProps> = ({
  topicKey,
  hideProduct = false,
  compact = false,
}) => {
  const [isolatedUnit, setIsolatedUnit] = useState<ConservedUnitId | null>(null);
  const spec = TOPIC_DIAGRAMS[topicKey] ?? TOPIC_DIAGRAMS['1-1'];

  const op = (u: ConservedUnitId | readonly ConservedUnitId[]): number => {
    if (isolatedUnit === null) return 1;
    if (Array.isArray(u)) {
      return u.includes(isolatedUnit) ? 1 : 0.2;
    }
    return u === isolatedUnit ? 1 : 0.2;
  };

  return (
    <div
      data-testid={`conserved-svg-${topicKey}`}
      className="rounded-[20px] border border-[#E2E8F0] bg-[#F8FAFD] p-3.5 sm:p-4"
    >
      {/* Interactive Conserved-Unit Atom-Mapping Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Trace conserved structural units"
        >
          {spec.units.map((unit) => {
            const active = isolatedUnit === unit.id;
            const color = CONSERVED_UNIT_COLORS[unit.id];
            return (
              <button
                key={unit.id}
                type="button"
                data-testid={`unit-filter-${unit.id}`}
                onClick={() =>
                  setIsolatedUnit((prev) => (prev === unit.id ? null : unit.id))
                }
                aria-pressed={active}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#1659E8] ${
                  active
                    ? 'border-[#0F172A] bg-white text-[#0F172A] shadow-xs'
                    : 'border-[#E2E8F0] bg-white/80 text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span>{unit.label}</span>
              </button>
            );
          })}
        </div>

        {isolatedUnit && (
          <button
            type="button"
            onClick={() => setIsolatedUnit(null)}
            className="cursor-pointer text-[11px] font-bold text-[#1659E8] hover:underline"
          >
            Show all
          </button>
        )}
      </div>

      {/* Crisp Skeletal Bond-Line SVG Stage */}
      <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-white px-2 py-2">
        <svg
          viewBox="0 0 760 144"
          className={`block w-full select-none ${compact ? 'max-h-[135px]' : 'max-h-[168px]'}`}
          role="img"
          aria-label={spec.caption}
        >
          {spec.render(op, hideProduct)}
        </svg>
      </div>

      <p className="mt-2.5 text-[11.5px] font-medium text-[#64748B]">
        {spec.caption}
      </p>
    </div>
  );
};
