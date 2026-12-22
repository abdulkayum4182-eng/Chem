import React from 'react';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  MECHANISM_SECTIONS,
  PALETTE,
  getUnitOpacity,
  type AtomUnitId,
  type SectionId,
} from '../data/wolffKishnerGeometry';
import {
  CH2Group,
  CircledMinus,
  ElectronCurvedArrow,
  FormulaText,
  GasUpArrow,
  HOGroup,
  HeatDelta,
  HorizontalBond,
  HydrazineReagent,
  InvertedVR,
  NHGroup,
  PinkReactionArrow,
  VerticalBond,
} from './ChemistryPrimitives';

interface ReactionDiagramProps {
  activeSection: SectionId | null;
  activeUnit: AtomUnitId | null;
  onSelectSection: (section: SectionId | null) => void;
  onOpen3D: () => void;
}

export const ReactionDiagram: React.FC<ReactionDiagramProps> = ({
  activeSection,
  activeUnit,
  onSelectSection,
  onOpen3D,
}) => {
  const handleToggle = (id: SectionId) => {
    onSelectSection(activeSection === id ? null : id);
  };

  const sectionOpacity = (id: SectionId) =>
    activeSection === null || activeSection === id ? 1 : 0.28;

  const isUnitIsolated = activeUnit !== null;

  return (
    <svg
      viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
      className="block w-full h-full select-none"
      role="img"
      aria-label="Wolff-Kishner Reduction reaction summary and three-step organic chemistry mechanism with conserved structural unit color-coding"
      data-testid="wolff-kishner-svg"
    >
      <defs>
        {/* Soft daylight neumorphic ceramic surface gradient */}
        <linearGradient
          id="neu-bg-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#EFF3F9" />
          <stop offset="52%" stopColor={PALETTE.surfaceBase} />
          <stop offset="100%" stopColor="#E2E8F2" />
        </linearGradient>

        {/* Sculpted warm amber Reaction pill gradient */}
        <linearGradient id="reaction-pill-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.reactionPillTop} />
          <stop offset="100%" stopColor={PALETTE.reactionPillBottom} />
        </linearGradient>

        {/* Sculpted cerulean Mechanism pill gradient */}
        <linearGradient
          id="mechanism-pill-grad"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor={PALETTE.mechanismPillTop} />
          <stop offset="100%" stopColor={PALETTE.mechanismPillBottom} />
        </linearGradient>

        {/* Sculpted soft-ceramic Inspect 3D interactive pill gradient */}
        <linearGradient
          id="inspect3d-pill-grad"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F5F9FF" />
          <stop offset="100%" stopColor="#DFE7F2" />
        </linearGradient>

        {/* Recessed summary box gradient (subtle top-left shade -> bottom-right sheen) */}
        <linearGradient
          id="neu-inset-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#DCE3EE" />
          <stop offset="55%" stopColor="#E3E9F2" />
          <stop offset="100%" stopColor="#EBF0F7" />
        </linearGradient>

        {/* Dual-shadow soft neumorphic raised filter for header pills */}
        <filter
          id="neu-pill-raised"
          x="-20%"
          y="-35%"
          width="145%"
          height="180%"
        >
          <feDropShadow
            dx="-3"
            dy="-3"
            stdDeviation="3"
            floodColor="#FFFFFF"
            floodOpacity="0.95"
            result="light"
          />
          <feDropShadow
            dx="4"
            dy="4"
            stdDeviation="3.8"
            floodColor="#9EACC0"
            floodOpacity="0.58"
            result="dark"
          />
          <feMerge>
            <feMergeNode in="dark" />
            <feMergeNode in="light" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft inner blur for the recessed Reaction summary well */}
        <filter id="neu-inner-blur" x="-8%" y="-15%" width="116%" height="130%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>

        <clipPath id="summary-well-clip">
          <rect x={297} y={20} width={568} height={100} rx={18} ry={18} />
        </clipPath>
      </defs>

      {/* Neumorphic base canvas */}
      <rect
        x={0}
        y={0}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        fill="url(#neu-bg-gradient)"
        onClick={() => activeSection && onSelectSection(null)}
      />

      {/* ==================== TOP-LEFT PILL: REACTION ==================== */}
      <g
        filter="url(#neu-pill-raised)"
        className="cursor-pointer"
        onClick={() => handleToggle('reaction')}
      >
        <rect
          x={43}
          y={29}
          width={149}
          height={32}
          rx={10}
          ry={10}
          fill="url(#reaction-pill-grad)"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth={1}
        />
        <text
          x={117.5}
          y={53}
          fill={PALETTE.pillInkDark}
          fontSize={23}
          textAnchor="middle"
          className="pill-text"
        >
          Reaction
        </text>
      </g>

      {/* ==================== TOP-LEFT INTERACTIVE PILL: INSPECT 3D ==================== */}
      <g
        filter="url(#neu-pill-raised)"
        className="cursor-pointer transition-opacity hover:opacity-95 focus:outline-none"
        role="button"
        tabIndex={0}
        aria-label="Inspect 3D"
        data-testid="inspect-3d-btn"
        onClick={(e) => {
          e.stopPropagation();
          onOpen3D();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            onOpen3D();
          }
        }}
      >
        <rect
          x={42}
          y={73}
          width={149}
          height={32}
          rx={10}
          ry={10}
          fill="url(#inspect3d-pill-grad)"
          stroke="rgba(12, 130, 98, 0.42)"
          strokeWidth={1.25}
        />
        {/* Crisp isometric 3D cube icon */}
        <g
          transform="translate(57, 80.5)"
          fill="none"
          stroke={PALETTE.unitNitrogen}
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon
            points="8.5,1 16,5 16,13 8.5,17 1,13 1,5"
            fill="rgba(12, 130, 98, 0.1)"
          />
          <polyline points="1,5 8.5,9 16,5" />
          <line x1="8.5" y1="9" x2="8.5" y2="17" />
        </g>
        <text
          x={129}
          y={95}
          fill={PALETTE.inkPrimary}
          fontSize={16.5}
          fontWeight={700}
          letterSpacing="0.01em"
          textAnchor="middle"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          Inspect 3D
        </text>
      </g>

      {/* ==================== TOP-LEFT PILL: MECHANISM ==================== */}
      <g
        filter="url(#neu-pill-raised)"
        className="cursor-pointer"
        onClick={() => onSelectSection(null)}
      >
        <rect
          x={41}
          y={117}
          width={148}
          height={32}
          rx={10}
          ry={10}
          fill="url(#mechanism-pill-grad)"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth={1}
        />
        <text
          x={115}
          y={141}
          fill={PALETTE.pillInkLight}
          fontSize={23}
          textAnchor="middle"
          className="pill-text"
        >
          Mechanism
        </text>
      </g>

      {/* ==================== TOP-RIGHT REACTION SUMMARY BOX (NEUMORPHIC INSET WELL) ==================== */}
      <g
        style={{
          opacity: sectionOpacity('reaction'),
          transition: 'opacity 180ms ease',
        }}
        className="cursor-pointer"
        onClick={() => handleToggle('reaction')}
      >
        {/* Recessed ceramic well */}
        <rect
          x={297}
          y={20}
          width={568}
          height={100}
          rx={18}
          ry={18}
          fill="url(#neu-inset-grad)"
        />
        {/* Clipped inner neumorphic top-left dark shadow & bottom-right white highlight */}
        <g clipPath="url(#summary-well-clip)" pointerEvents="none">
          <rect
            x={301}
            y={24}
            width={568}
            height={100}
            rx={18}
            ry={18}
            fill="none"
            stroke="#9BA9BE"
            strokeWidth={7}
            strokeOpacity={0.52}
            filter="url(#neu-inner-blur)"
          />
          <rect
            x={293}
            y={16}
            width={568}
            height={100}
            rx={18}
            ry={18}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={7}
            strokeOpacity={0.94}
            filter="url(#neu-inner-blur)"
          />
        </g>
        {/* Crisp light-catching bevel rim */}
        <rect
          x={297}
          y={20}
          width={568}
          height={100}
          rx={18}
          ry={18}
          fill="none"
          stroke="rgba(255, 255, 255, 0.72)"
          strokeWidth={1.1}
        />

        {/* Ketone R2C=O */}
        <FormulaText
          x={366}
          y={39}
          text="O"
          color={PALETTE.unitOxygen}
          unit="oxygen"
          activeUnit={activeUnit}
          fontSize={22}
          textAnchor="middle"
        />
        <VerticalBond
          x={366}
          y1={43}
          y2={67}
          double
          color={PALETTE.unitOxygen}
          unit={['carbon', 'oxygen']}
          activeUnit={activeUnit}
        />
        <InvertedVR
          cx={366}
          cy={67}
          bondDx={26}
          bondDy={17}
          activeUnit={activeUnit}
        />

        {/* Reagents above and below reaction arrow */}
        <HydrazineReagent
          x={432}
          y={55}
          fontSize={17.5}
          activeUnit={activeUnit}
        />
        <PinkReactionArrow
          x1={421}
          x2={567}
          y={64.5}
          dimmed={isUnitIsolated}
        />
        <g>
          <text
            x={438}
            y={83}
            fill={PALETTE.unitBase}
            fontSize={17.5}
            className="chem-text"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('base', activeUnit),
            }}
          >
            (2) NaOH,
          </text>
          <HeatDelta
            x={520}
            y={81.5}
            size={11.5}
            activeUnit={activeUnit}
          />
        </g>

        {/* Product R — CH2 — R */}
        <FormulaText
          x={578}
          y={71.5}
          text="R"
          color={PALETTE.unitCarbon}
          unit="carbon"
          activeUnit={activeUnit}
          fontSize={22}
        />
        <HorizontalBond
          x1={597}
          x2={619}
          y={64}
          color={PALETTE.unitCarbon}
          unit="carbon"
          activeUnit={activeUnit}
        />
        <CH2Group x={623} y={71.5} fontSize={22} activeUnit={activeUnit} />
        <HorizontalBond
          x1={663}
          x2={685}
          y={64}
          color={PALETTE.unitCarbon}
          unit="carbon"
          activeUnit={activeUnit}
        />
        <FormulaText
          x={690}
          y={71.5}
          text="R"
          color={PALETTE.unitCarbon}
          unit="carbon"
          activeUnit={activeUnit}
          fontSize={22}
        />
      </g>

      {/* ==================== STEP 1: HYDRAZONE FORMATION ==================== */}
      <g
        style={{
          opacity: sectionOpacity('step1'),
          transition: 'opacity 180ms ease',
        }}
        className="cursor-pointer"
        onClick={() => handleToggle('step1')}
      >
        {/* Step number 1. */}
        <text
          x={74}
          y={206}
          fill={PALETTE.stepNumber}
          fontSize={20}
          className="chem-text"
          style={{
            transition: 'opacity 180ms ease',
            opacity: isUnitIsolated ? 0.45 : 1,
          }}
        >
          1.
        </text>

        {/* Ketone R2C=O */}
        <FormulaText
          x={148}
          y={180}
          text="O"
          color={PALETTE.unitOxygen}
          unit="oxygen"
          activeUnit={activeUnit}
          fontSize={22}
          textAnchor="middle"
        />
        <VerticalBond
          x={148}
          y1={184}
          y2={209}
          double
          color={PALETTE.unitOxygen}
          unit={['carbon', 'oxygen']}
          activeUnit={activeUnit}
        />
        <InvertedVR
          cx={148}
          cy={209}
          bondDx={26}
          bondDy={17}
          activeUnit={activeUnit}
        />

        {/* Electron curved arrow 1a: C=O pi-bond breaking onto O */}
        <ElectronCurvedArrow
          d="M 140 196 C 123 192, 121 177, 136 173"
          tipX={137}
          tipY={173}
          tipAngleDeg={-12}
          wingLength={7.5}
          halfSpreadDeg={38}
          activeUnit={activeUnit}
        />

        {/* Reagent (1) NH2—NH2 above arrow 1a */}
        <HydrazineReagent
          x={228}
          y={196}
          fontSize={17.5}
          activeUnit={activeUnit}
        />

        {/* Sweeping electron curved arrow 1b: NH2 attacking carbonyl carbon */}
        <ElectronCurvedArrow
          d="M 264 179 C 242 162, 223 176, 211 206 C 199 233, 194 251, 179 246 C 166 242, 157 227, 151 215"
          tipX={150}
          tipY={214}
          tipAngleDeg={-122}
          wingLength={9.5}
          halfSpreadDeg={35}
          activeUnit={activeUnit}
        />

        {/* Reaction arrow 1a */}
        <PinkReactionArrow
          x1={220}
          x2={366}
          y={206}
          dimmed={isUnitIsolated}
        />

        {/* Tetrahedral Carbinolamine Intermediate */}
        <g>
          {/* C—OH bond (upper-left, crimson) */}
          <line
            x1={409}
            y1={189}
            x2={434}
            y2={206}
            stroke={PALETTE.unitOxygen}
            strokeWidth={2.2}
            strokeLinecap="round"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity(['carbon', 'oxygen'], activeUnit),
            }}
          />
          {/* C—NH bond (upper-right, emerald) */}
          <line
            x1={434}
            y1={206}
            x2={459}
            y2={189}
            stroke={PALETTE.unitNitrogen}
            strokeWidth={2.2}
            strokeLinecap="round"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity(['carbon', 'nitrogen'], activeUnit),
            }}
          />
          {/* Two C—R bonds (lower-left & lower-right, deep indigo) */}
          <path
            d="M 409 223 L 434 206 L 459 223"
            fill="none"
            stroke={PALETTE.unitCarbon}
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('carbon', activeUnit),
            }}
          />
          {/* Central carbon vertex dot */}
          <circle
            cx={434}
            cy={206}
            r={2.5}
            fill={PALETTE.unitCarbon}
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('carbon', activeUnit),
            }}
          />

          {/* Substituents: HO, R, R, NH—NH2 */}
          <HOGroup x={378} y={191} fontSize={22} activeUnit={activeUnit} />
          <FormulaText
            x={400}
            y={238}
            text="R"
            color={PALETTE.unitCarbon}
            unit="carbon"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <FormulaText
            x={468}
            y={238}
            text="R"
            color={PALETTE.unitCarbon}
            unit="carbon"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <NHGroup x={461} y={189} fontSize={22} activeUnit={activeUnit} />
          <HorizontalBond
            x1={494}
            x2={520}
            y={181.5}
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
          />
          <NHGroup
            x={524}
            y={189}
            sub="2"
            fontSize={22}
            activeUnit={activeUnit}
          />

          {/* Electron curved arrow 1c: N lone pair moving down into C—N bond */}
          <ElectronCurvedArrow
            d="M 471 171 C 455 157, 434 157, 435 174 C 435 184, 436 190, 436 197"
            tipX={436}
            tipY={198}
            tipAngleDeg={88}
            wingLength={8.5}
            halfSpreadDeg={36}
            activeUnit={activeUnit}
          />

          {/* Electron curved arrow 1d: C—OH bond breaking down-left */}
          <ElectronCurvedArrow
            d="M 421 182 C 417 195, 407 202, 392 205"
            tipX={391}
            tipY={205}
            tipAngleDeg={170}
            wingLength={8.5}
            halfSpreadDeg={36}
            activeUnit={activeUnit}
          />
        </g>

        {/* Reaction arrow 1b */}
        <PinkReactionArrow
          x1={573}
          x2={645}
          y={203.5}
          dimmed={isUnitIsolated}
        />

        {/* Hydrazone Product R2C=N—NH2 */}
        <g>
          <FormulaText
            x={692}
            y={178}
            text="N"
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <HorizontalBond
            x1={706}
            x2={730}
            y={170.5}
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
          />
          <NHGroup
            x={734}
            y={178}
            sub="2"
            fontSize={22}
            activeUnit={activeUnit}
          />
          <VerticalBond
            x={692}
            y1={182}
            y2={207}
            double
            color={PALETTE.unitNitrogen}
            unit={['carbon', 'nitrogen']}
            activeUnit={activeUnit}
          />
          <InvertedVR
            cx={692}
            cy={207}
            bondDx={26}
            bondDy={17}
            activeUnit={activeUnit}
          />
        </g>
      </g>

      {/* ==================== STEP 2: BASE DEPROTONATION & TAUTOMERIZATION ==================== */}
      <g
        style={{
          opacity: sectionOpacity('step2'),
          transition: 'opacity 180ms ease',
        }}
        className="cursor-pointer"
        onClick={() => handleToggle('step2')}
      >
        {/* Step number 2. */}
        <text
          x={73}
          y={321}
          fill={PALETTE.stepNumber}
          fontSize={20}
          className="chem-text"
          style={{
            transition: 'opacity 180ms ease',
            opacity: isUnitIsolated ? 0.45 : 1,
          }}
        >
          2.
        </text>

        {/* Hydrazone Reactant R2C=N—NH2 */}
        <g>
          <FormulaText
            x={148}
            y={304}
            text="N"
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <HorizontalBond
            x1={162}
            x2={185}
            y={296.5}
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
          />
          <NHGroup
            x={189}
            y={304}
            sub="2"
            fontSize={22}
            activeUnit={activeUnit}
          />
          <VerticalBond
            x={148}
            y1={308}
            y2={333}
            double
            color={PALETTE.unitNitrogen}
            unit={['carbon', 'nitrogen']}
            activeUnit={activeUnit}
          />
          <InvertedVR
            cx={148}
            cy={333}
            bondDx={26}
            bondDy={17}
            activeUnit={activeUnit}
          />
        </g>

        {/* Reagents above and below reaction arrow 2a */}
        <g>
          <text
            x={257}
            y={328}
            fill={PALETTE.unitBase}
            fontSize={17}
            className="chem-text"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('base', activeUnit),
            }}
          >
            B
          </text>
          <CircledMinus
            cx={275}
            cy={316}
            r={5.3}
            color={PALETTE.unitBase}
            unit={['base', 'electrons']}
            activeUnit={activeUnit}
          />
          <text
            x={282}
            y={328}
            fill={PALETTE.unitBase}
            fontSize={17}
            className="chem-text"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('base', activeUnit),
            }}
          >
            ,
          </text>
          <HeatDelta x={294} y={327} size={11.5} activeUnit={activeUnit} />

          <PinkReactionArrow
            x1={237}
            x2={321}
            y={334}
            dimmed={isUnitIsolated}
          />

          {/* Below arrow: -BH (base + abstracted hydrogen) */}
          <HorizontalBond
            x1={263}
            x2={273}
            y={349}
            color={PALETTE.unitBase}
            strokeWidth={1.7}
            unit="base"
            activeUnit={activeUnit}
          />
          <text x={276} y={354} fontSize={17} className="chem-text">
            <tspan
              fill={PALETTE.unitBase}
              style={{
                transition: 'opacity 180ms ease',
                opacity: getUnitOpacity('base', activeUnit),
              }}
            >
              B
            </tspan>
            <tspan
              fill={PALETTE.unitHydrogen}
              style={{
                transition: 'opacity 180ms ease',
                opacity: getUnitOpacity('hydrogen', activeUnit),
              }}
            >
              H
            </tspan>
          </text>
        </g>

        {/* Deprotonated Hydrazone Anion Intermediate */}
        <g>
          <FormulaText
            x={375}
            y={304}
            text="N"
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <HorizontalBond
            x1={389}
            x2={411}
            y={296.5}
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
          />
          <NHGroup x={415} y={304} fontSize={22} activeUnit={activeUnit} />
          <VerticalBond
            x={375}
            y1={308}
            y2={333}
            double
            color={PALETTE.unitNitrogen}
            unit={['carbon', 'nitrogen']}
            activeUnit={activeUnit}
          />
          <InvertedVR
            cx={375}
            cy={333}
            bondDx={26}
            bondDy={17}
            activeUnit={activeUnit}
          />

          {/* Formal negative charge above second N */}
          <CircledMinus
            cx={422}
            cy={279}
            r={5.8}
            color={PALETTE.unitElectrons}
            unit="electrons"
            activeUnit={activeUnit}
          />

          {/* Electron curved arrow 2a: negative charge forming N=N double bond */}
          <ElectronCurvedArrow
            d="M 422 272 C 422 256, 396 256, 395 273 L 395 292"
            tipX={395}
            tipY={293}
            tipAngleDeg={90}
            wingLength={8.5}
            halfSpreadDeg={36}
            activeUnit={activeUnit}
          />

          {/* Electron curved arrow 2b: C=N pi-bond shifting to carbon vertex */}
          <ElectronCurvedArrow
            d="M 381 317 C 399 318, 400 330, 381 333"
            tipX={380}
            tipY={333}
            tipAngleDeg={172}
            wingLength={8}
            halfSpreadDeg={38}
            activeUnit={activeUnit}
          />
        </g>

        {/* Reaction arrow 2b */}
        <PinkReactionArrow
          x1={464}
          x2={536}
          y={331.5}
          dimmed={isUnitIsolated}
        />

        {/* Azo Intermediate R2CH—N=NH */}
        <g>
          <FormulaText
            x={589}
            y={302}
            text="N"
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <HorizontalBond
            x1={603}
            x2={626}
            y={294.5}
            double
            gap={4.8}
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
          />
          <NHGroup x={630} y={302} fontSize={22} activeUnit={activeUnit} />
          <VerticalBond
            x={589}
            y1={306}
            y2={331}
            color={PALETTE.unitNitrogen}
            unit={['carbon', 'nitrogen']}
            activeUnit={activeUnit}
          />
          <InvertedVR
            cx={589}
            cy={331}
            bondDx={26}
            bondDy={17}
            activeUnit={activeUnit}
          />
        </g>
      </g>

      {/* ==================== STEP 3: N2 ELIMINATION & ALKANE ==================== */}
      <g
        style={{
          opacity: sectionOpacity('step3'),
          transition: 'opacity 180ms ease',
        }}
        className="cursor-pointer"
        onClick={() => handleToggle('step3')}
      >
        {/* Step number 3. */}
        <text
          x={74}
          y={444}
          fill={PALETTE.stepNumber}
          fontSize={20}
          className="chem-text"
          style={{
            transition: 'opacity 180ms ease',
            opacity: isUnitIsolated ? 0.45 : 1,
          }}
        >
          3.
        </text>

        {/* Azo Reactant R2CH—N=NH */}
        <g>
          <FormulaText
            x={148}
            y={427}
            text="N"
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
            fontSize={22}
            textAnchor="middle"
          />
          <HorizontalBond
            x1={162}
            x2={185}
            y={419.5}
            double
            gap={4.8}
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
          />
          <NHGroup x={189} y={427} fontSize={22} activeUnit={activeUnit} />
          <VerticalBond
            x={148}
            y1={431}
            y2={456}
            color={PALETTE.unitNitrogen}
            unit={['carbon', 'nitrogen']}
            activeUnit={activeUnit}
          />
          <InvertedVR
            cx={148}
            cy={456}
            bondDx={26}
            bondDy={17}
            activeUnit={activeUnit}
          />

          {/* Partial negative delta- under top arch */}
          <g
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('electrons', activeUnit),
            }}
          >
            <text
              x={193}
              y={408}
              fill={PALETTE.unitElectrons}
              fontSize={15}
              fontStyle="italic"
              fontFamily="Georgia, serif"
            >
              δ
            </text>
            <line
              x1={202}
              y1={398}
              x2={208}
              y2={398}
              stroke={PALETTE.unitElectrons}
              strokeWidth={1.4}
              strokeLinecap="round"
            />
          </g>

          {/* Electron curved arrow 3a: N-H electrons moving into N=N to form N2 */}
          <ElectronCurvedArrow
            d="M 222 409 C 228 388, 215 381, 198 388 C 187 393, 179 401, 172 408"
            tipX={171}
            tipY={409}
            tipAngleDeg={136}
            wingLength={8.5}
            halfSpreadDeg={36}
            activeUnit={activeUnit}
          />

          {/* Electron curved arrow 3b: C—N single bond cleaving onto carbon */}
          <ElectronCurvedArrow
            d="M 150 433 C 166 434, 166 447, 151 452"
            tipX={150}
            tipY={452}
            tipAngleDeg={162}
            wingLength={7.5}
            halfSpreadDeg={38}
            activeUnit={activeUnit}
          />

          {/* Base B⊖ above reaction arrow 3a */}
          <text
            x={275}
            y={454}
            fill={PALETTE.unitBase}
            fontSize={17.5}
            className="chem-text"
            style={{
              transition: 'opacity 180ms ease',
              opacity: getUnitOpacity('base', activeUnit),
            }}
          >
            B
          </text>
          <CircledMinus
            cx={292}
            cy={442}
            r={5.4}
            color={PALETTE.unitBase}
            unit={['base', 'electrons']}
            activeUnit={activeUnit}
          />

          {/* Electron curved arrow 3c: B⊖ abstracting proton H from NH */}
          <ElectronCurvedArrow
            d="M 297 441 C 308 424, 294 411, 268 411 C 249 411, 234 416, 222 419"
            tipX={221}
            tipY={419}
            tipAngleDeg={172}
            wingLength={8.5}
            halfSpreadDeg={36}
            activeUnit={activeUnit}
          />
        </g>

        {/* Reaction arrow 3a */}
        <PinkReactionArrow
          x1={252}
          x2={316}
          y={461}
          dimmed={isUnitIsolated}
        />

        {/* Products: N2 ↑ + R—CH⊖—R */}
        <g>
          <FormulaText
            x={324}
            y={467}
            text="N"
            sub="2"
            color={PALETTE.unitNitrogen}
            unit="nitrogen"
            activeUnit={activeUnit}
            fontSize={22}
            subSize={13.5}
          />
          <GasUpArrow
            x={355}
            yBottom={467}
            yTop={449}
            activeUnit={activeUnit}
          />

          {/* Plus sign */}
          <g
            stroke={PALETTE.inkMuted}
            strokeWidth={1.9}
            strokeLinecap="round"
            style={{
              transition: 'opacity 180ms ease',
              opacity: isUnitIsolated ? 0.3 : 1,
            }}
          >
            <line x1={374} y1={454.5} x2={374} y2={466.5} />
            <line x1={368} y1={460.5} x2={380} y2={460.5} />
          </g>

          {/* Carbanion R—CH⊖—R */}
          <CircledMinus
            cx={428}
            cy={427}
            r={5.7}
            color={PALETTE.unitElectrons}
            unit="electrons"
            activeUnit={activeUnit}
          />
          <InvertedVR
            cx={428}
            cy={436}
            bondDx={26}
            bondDy={17}
            labelOffsetX={9}
            labelOffsetY={14}
            activeUnit={activeUnit}
          />
        </g>

        {/* Reaction arrow 3b */}
        <PinkReactionArrow
          x1={481}
          x2={540}
          y={460}
          dimmed={isUnitIsolated}
        />

        {/* Final Alkane R—CH2—R skeletal inverted V */}
        <InvertedVR
          cx={590}
          cy={436}
          bondDx={26}
          bondDy={17}
          labelOffsetX={9}
          labelOffsetY={14}
          activeUnit={activeUnit}
        />
      </g>

      {/* Accessible hit-target overlays for keyboard/click step inspection */}
      {MECHANISM_SECTIONS.map((section) => (
        <rect
          key={section.id}
          x={section.bounds.x}
          y={section.bounds.y}
          width={section.bounds.width}
          height={section.bounds.height}
          rx={12}
          fill="transparent"
          stroke={
            activeSection === section.id
              ? 'rgba(2, 128, 194, 0.42)'
              : 'transparent'
          }
          strokeWidth={1.4}
          strokeDasharray={activeSection === section.id ? '6 4' : undefined}
          className="cursor-pointer focus:outline-none"
          tabIndex={0}
          role="button"
          aria-pressed={activeSection === section.id}
          aria-label={`Inspect ${section.title}`}
          onClick={() => handleToggle(section.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggle(section.id);
            }
          }}
        />
      ))}
    </svg>
  );
};
