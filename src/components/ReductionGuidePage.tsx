import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DECK_PALETTE as P,
  type AcylSubstrateId,
  type CarbonylSubstrateId,
  type EquivalenceMode,
  type NitrogenAcidSubstrateId,
} from '../data/reductionDeckData';
import {
  AcylDerivativesDiagram,
  AldehydeKetoneDiagram,
  NitrogenAcidDiagram,
} from './ReductionSectionDiagrams';
import {
  MetallicHydridesSection,
  OrganometallicsSection,
} from './OrganometallicsAndHydrides';
import { WorkedExamplesSection } from './WorkedExamplesSection';
import { McqPracticeSection } from './McqPracticeSection';
import { MCQ_QUESTIONS } from '../data/mcqQuestionsData';

interface ReductionGuidePageProps {
  onNextPage: () => void;
}

export const ReductionGuidePage: React.FC<ReductionGuidePageProps> = ({
  onNextPage,
}) => {
  const [carbonylSub, setCarbonylSub] = useState<CarbonylSubstrateId>('aldehyde');
  const [acylSub, setAcylSub] = useState<AcylSubstrateId>('acid-chloride');
  const [acylMode, setAcylMode] = useState<EquivalenceMode>('excess');
  const [nitrogenAcidSub, setNitrogenAcidSub] =
    useState<NitrogenAcidSubstrateId>('nitrile');

  return (
    <div className="w-full max-w-[1160px] space-y-12">
      {/* ==================== PAGE 1 HERO HEADER ==================== */}
      <header className="px-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0280C2]">
            Organic Chemistry · Part 1 of 3
          </p>
          <span className="text-xs font-medium text-[#53647D]">
            Reduction Basics · Organometallics · Metallic Hydrides
          </span>
        </div>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#1E2D45] sm:text-4xl">
          Carbonyl Reductions, Grignard &amp; Hydride Reagents
        </h1>
        <p className="mt-2 max-w-[74ch] text-sm leading-relaxed text-[#475B75] sm:text-[15px]">
          Unified, error-corrected visual guide covering nucleophilic addition, acyl substitution (SₙAE), organometallic reactivity, and chemoselective hydride reductions.
        </p>

        {/* Quiet inline Conserved Atom-Mapping reference */}
        <div
          className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475B75]"
          aria-label="Atom mapping color key"
        >
          <span className="font-semibold uppercase tracking-[0.09em] text-[#53647D]">
            Color Key:
          </span>
          <span>
            <span className="chem-text font-semibold" style={{ color: P.carbon }}>
              R—C
            </span>{' '}
            Carbon skeleton
          </span>
          <span aria-hidden="true" className="text-[#94A3B8]">
            ·
          </span>
          <span>
            <span className="chem-text font-semibold" style={{ color: P.oxygen }}>
              =O / —Cl / —OR
            </span>{' '}
            Oxygen &amp; leaving groups
          </span>
          <span aria-hidden="true" className="text-[#94A3B8]">
            ·
          </span>
          <span>
            <span
              className="chem-text font-semibold"
              style={{ color: P.nucleophile }}
            >
              Rᵟ⁻ / H⊖
            </span>{' '}
            Incoming nucleophile
          </span>
          <span aria-hidden="true" className="text-[#94A3B8]">
            ·
          </span>
          <span>
            <span className="chem-text font-semibold" style={{ color: P.nitrogen }}>
              C≡N / —NH₂
            </span>{' '}
            Nitrogen groups
          </span>
          <span aria-hidden="true" className="text-[#94A3B8]">
            ·
          </span>
          <span>
            <span className="chem-text font-semibold" style={{ color: P.hydrogen }}>
              H₂O / H⁺
            </span>{' '}
            Workup protons
          </span>
        </div>

        {/* Clean Section Jump Links */}
        <nav
          aria-label="Jump to section"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          {[
            { href: '#aldehydes-ketones', label: '1. Aldehydes & Ketones' },
            { href: '#acyl-derivatives', label: '2. Acyl Derivatives' },
            { href: '#nitriles-acids-amides', label: '3. Nitriles, Acids & Amides' },
            { href: '#organometallics', label: '4. Organometallics' },
            { href: '#metallic-hydrides', label: '5. Metallic Hydrides' },
            { href: '#worked-examples', label: '6. Worked Examples' },
            { href: '#practice-mcqs', label: `7. Practice MCQs (${MCQ_QUESTIONS.length})` },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="neu-btn rounded-xl px-3 py-1.5 text-xs font-semibold text-[#243B63] hover:text-[#0280C2]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      {/* ==================== SECTION 1: ALDEHYDES & KETONES ==================== */}
      <section id="aldehydes-ketones" className="scroll-mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0280C2]">
              Section 1 · Reduction Basics
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
              Aldehydes &amp; Ketones with Rᵟ⁻ and H⊖
            </h2>
            <p className="mt-1 text-sm text-[#4A5E78]">
              Single nucleophilic addition forms a tetrahedral alkoxide; aqueous workup yields 1°, 2°, or 3° alcohols.
            </p>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Select carbonyl substrate">
            {(
              [
                { id: 'aldehyde', label: 'Aldehyde (R—CHO)' },
                { id: 'ketone', label: 'Ketone (R₂C=O)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCarbonylSub(opt.id)}
                aria-pressed={carbonylSub === opt.id}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  carbonylSub === opt.id
                    ? 'neu-btn-pressed text-[#0280C2]'
                    : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6">
          <div className="overflow-hidden rounded-[20px]">
            <AldehydeKetoneDiagram substrate={carbonylSub} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 px-1 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#243B63]">
              Why 1 eq = Excess
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Neither aldehydes nor ketones carry a leaving group, so reaction stops cleanly at the negatively charged alkoxide until H₂O workup.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0C8262]">
              Formaldehyde Exception
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Formaldehyde (H—CHO) reacts with Grignard Rᵟ⁻ to give a 1° alcohol (R—CH₂—OH), whereas all other aldehydes give 2° alcohols.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6D3FB5]">
              Oxidation-State Drop
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Hydride (H⊖) lowers carbon oxidation state by 2 units (true reduction); Grignard (Rᵟ⁻) lowers it by 1 unit while forging a new C–C bond.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: ACYL DERIVATIVES ==================== */}
      <section id="acyl-derivatives" className="scroll-mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C63646]">
              Section 2 · Nucleophilic Acyl Substitution (SₙAE)
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
              Acid Chlorides, Esters &amp; Acid Anhydrides
            </h2>
            <p className="mt-1 text-sm text-[#4A5E78]">
              A leaving group (—Cl, —OR′, or —OCOR) collapses the tetrahedral intermediate to regenerate C=O—enabling a second addition with excess reagent.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5" role="group" aria-label="Select acyl derivative">
              {(
                [
                  { id: 'acid-chloride', label: 'Acid Chloride' },
                  { id: 'ester', label: 'Ester' },
                  { id: 'anhydride', label: 'Anhydride' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAcylSub(opt.id)}
                  aria-pressed={acylSub === opt.id}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                    acylSub === opt.id
                      ? 'neu-btn-pressed text-[#C63646]'
                      : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Select reagent equivalents">
              {(
                [
                  { id: '1eq', label: '1 eq' },
                  { id: 'excess', label: 'Excess' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setAcylMode(m.id)}
                  aria-pressed={acylMode === m.id}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                    acylMode === m.id
                      ? 'neu-btn-pressed text-[#6D3FB5]'
                      : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6">
          <div className="overflow-hidden rounded-[20px]">
            <AcylDerivativesDiagram substrate={acylSub} mode={acylMode} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 px-1 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C63646]">
              Two-Stage Logic
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Stage 1 is SₙAE (addition–elimination) forming a ketone or aldehyde. Because aldehydes and ketones are more reactive than esters, excess reagent immediately drives Stage 2.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6D3FB5]">
              Anhydride Stoichiometry
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Anhydrides consume 2 mol Rᵟ⁻ (giving 3° alcohol + unreactive RCOO⁻ → RCOOH) but 4 mol H⊖ (excess LiAlH₄ reduces both acyl halves to 2 R—CH₂—OH).
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0C8262]">
              Stopping at 1 Equivalent
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Use soft organocopper (Gilman R₂CuLi) on acid chlorides to stop cleanly at ketones, or DIBAL-H at −78 °C on esters to stop at aldehydes.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: NITRILES, ACIDS & AMIDES ==================== */}
      <section id="nitriles-acids-amides" className="scroll-mt-8">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0C8262]">
              Section 3 · Nitriles, Acids &amp; Amides
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1E2D45]">
              Competing Acid–Base Quench vs. Multiple Addition
            </h2>
            <p className="mt-1 text-sm text-[#4A5E78]">
              Acidic protons in —COOH and —CONH₂ quench Grignard reagents immediately, while nitriles stop at an imine salt until hydrolysis.
            </p>
          </div>
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Select nitrogen or acid substrate"
          >
            {(
              [
                { id: 'nitrile', label: 'Nitrile (R—CN)' },
                { id: 'carboxylic-acid', label: 'Carboxylic Acid' },
                { id: 'amide', label: 'Amide (R—CONH₂)' },
                { id: 'worked-example', label: 'Worked Example' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setNitrogenAcidSub(opt.id)}
                aria-pressed={nitrogenAcidSub === opt.id}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  nitrogenAcidSub === opt.id
                    ? 'neu-btn-pressed text-[#0C8262]'
                    : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="neu-card rounded-[28px] p-4 sm:p-6">
          <div className="overflow-hidden rounded-[20px]">
            <NitrogenAcidDiagram substrate={nitrogenAcidSub} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 px-1 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0C8262]">
              Why Nitriles Stop at Ketones
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              After the first Rᵟ⁻ adds, the resulting imine anion (R₂C=N⊖) repels a second carbanion; hydrolysis converts it cleanly to a ketone.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C63646]">
              Acid–Base Beats Addition
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Both R—COOH and R—CONH₂ deprotonate Rᵟ⁻ rapidly to release alkane R—H, leaving resonance-stabilized anions that resist Grignard attack.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6D3FB5]">
              Amides Give 1° Amines
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
              Unlike esters, excess LiAlH₄ eliminates oxygen from amides via an imine intermediate (R—CH=NH), retaining nitrogen to yield R—CH₂—NH₂.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: ORGANOMETALLICS ==================== */}
      <OrganometallicsSection />

      {/* ==================== SECTION 5: METALLIC HYDRIDES ==================== */}
      <MetallicHydridesSection />

      {/* ==================== SECTION 6: WORKED EXAMPLES ==================== */}
      <WorkedExamplesSection />

      {/* ==================== SECTION 7: PRACTICE MCQS ==================== */}
      <McqPracticeSection />

      {/* ==================== PROPER NEXT PAGE FOOTER ==================== */}
      <footer className="border-t border-[#CBD6E6] pt-8 pb-4">
        <div className="neu-card flex flex-col items-start justify-between gap-4 rounded-[24px] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#53647D]">
              Page 1 of 3 · End of Carbonyl Reductions &amp; Hydrides
            </p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-[#1E2D45]">
              Continue to Metal Reductions &amp; Deoxygenation
            </h2>
            <p className="mt-0.5 text-xs text-[#4A5E78]">
              Bouveault–Blanc, Mendius, Stephen&apos;s, Red P/HI, Clemmensen vs. Wolff–Kishner with 3D inspector &amp; Q106–Q129 practice bank.
            </p>
          </div>

          <button
            type="button"
            onClick={onNextPage}
            data-testid="next-page-btn"
            aria-label="Next Page: Metal Reductions and Wolff-Kishner Deoxygenation"
            className="neu-btn inline-flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl px-5 py-3.5 text-left transition-all hover:text-[#0280C2] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
          >
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#0C8262]">
                Next Page
              </span>
              <span className="block text-sm font-bold text-[#1E2D45]">
                Deoxygenation &amp; Wolff–Kishner
              </span>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0280C2] text-white shadow-sm">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};
