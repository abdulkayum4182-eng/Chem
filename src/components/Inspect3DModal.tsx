import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  RefreshCw,
  Tag,
  X,
} from 'lucide-react';
import {
  STAGES_3D,
  computeWolffKishnerKinematics,
  type KinematicsFrame,
} from '../data/wolffKishner3DKinematics';
import { WolffKishner3DScene } from './WolffKishner3DScene';

interface Inspect3DModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Inspect3DModal: React.FC<Inspect3DModalProps> = ({
  isOpen,
  onClose,
}) => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<WolffKishner3DScene | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [frameInfo, setFrameInfo] = useState<KinematicsFrame>(() =>
    computeWolffKishnerKinematics(0)
  );
  const [sliderXi, setSliderXi] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // Mount Three.js scene once while modal is open
  useEffect(() => {
    if (!isOpen || !canvasMountRef.current) return;

    const controller = new WolffKishner3DScene(
      canvasMountRef.current,
      (frame) => {
        setFrameInfo(frame);
        setSliderXi(Math.round(frame.xi));
      }
    );
    sceneRef.current = controller;

    return () => {
      controller.dispose();
      sceneRef.current = null;
      setIsPlaying(false);
      setAutoRotate(false);
    };
  }, [isOpen]);

  // Keyboard shortcuts while 3D modal is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
      } else if (e.key === ' ' && (e.target as HTMLElement)?.tagName !== 'BUTTON') {
        e.preventDefault();
        setIsPlaying((prev) => {
          const next = !prev;
          sceneRef.current?.setPlaying(next);
          return next;
        });
      } else if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        setIsPlaying(false);
        sceneRef.current?.setPlaying(false);
        setFrameInfo((curr) => {
          const nextIdx = Math.min(STAGES_3D.length - 1, curr.stageIndex + 1);
          const target = STAGES_3D[nextIdx].targetXi;
          sceneRef.current?.setTargetXi(target);
          setSliderXi(target);
          return curr;
        });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        setIsPlaying(false);
        sceneRef.current?.setPlaying(false);
        setFrameInfo((curr) => {
          const prevIdx = Math.max(0, curr.stageIndex - 1);
          const target = STAGES_3D[prevIdx].targetXi;
          sceneRef.current?.setTargetXi(target);
          setSliderXi(target);
          return curr;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTogglePlay = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    sceneRef.current?.setPlaying(next);
  };

  const handleStageSelect = (stageIndex: number) => {
    const targetXi = STAGES_3D[stageIndex].targetXi;
    setIsPlaying(false);
    sceneRef.current?.setPlaying(false);
    setSliderXi(targetXi);
    sceneRef.current?.setTargetXi(targetXi);
  };

  const handleScrub = (val: number) => {
    setIsPlaying(false);
    sceneRef.current?.setPlaying(false);
    setSliderXi(val);
    sceneRef.current?.setTargetXi(val, true);
  };

  const handleToggleLabels = () => {
    const next = !showLabels;
    setShowLabels(next);
    sceneRef.current?.setShowLabels(next);
  };

  const handleToggleAutoRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    sceneRef.current?.setAutoRotate(next);
  };

  const handleResetView = () => {
    sceneRef.current?.resetCamera();
  };

  const activeStage = frameInfo.stage;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Inspect 3D Wolff-Kishner Reduction Mechanism"
      data-testid="inspect-3d-modal"
      data-stage={activeStage.id}
      data-xi={sliderXi}
      className="fixed inset-0 z-50 flex flex-col bg-[#E6ECF4] text-[#1E2D45] select-none"
    >
      {/* Dedicated isolated WebGL canvas mount (100% unobstructed center) */}
      <div
        ref={canvasMountRef}
        data-testid="inspect-3d-canvas-mount"
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top-Left Stage & VSEPR Geometry Spec Badge (No backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 max-w-[min(420px,74vw)]">
        <div className="pointer-events-auto rounded-2xl border border-white/80 bg-[#EFF4FA]/95 px-4 py-3 shadow-[6px_6px_16px_rgba(154,169,192,0.42),-6px_-6px_16px_rgba(255,255,255,0.9)]">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.11em]">
            <span className="text-[#0C8262]">{activeStage.stepTag}</span>
            <span className="text-[#94A3B8]">·</span>
            <span className="text-[#0280C2]">{activeStage.hybridization}</span>
            <span className="text-[#94A3B8]">·</span>
            <span className="text-[#53647D]">
              ∠R–C–R {frameInfo.r1CR2AngleDeg.toFixed(1)}°
            </span>
          </div>
          <h2 className="mt-1 text-base font-bold tracking-tight text-[#1E2D45]">
            {activeStage.title}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-[#3B5170]">
            {activeStage.speciesFormula}
          </p>
        </div>
      </div>

      {/* Top-Right Close Action */}
      <div className="absolute top-4 right-4 z-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close 3D viewer"
          className="neu-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#1E2D45] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
        >
          <X className="h-4 w-4 text-[#53647D]" />
          <span>Back to 2D</span>
        </button>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-10 flex flex-col items-center px-3">
        {/* Collapse / Expand toggle tab */}
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          aria-expanded={!dockCollapsed}
          aria-label={dockCollapsed ? 'Show 3D controls' : 'Hide 3D controls'}
          className="pointer-events-auto mb-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/85 bg-[#EFF4FA]/95 px-3.5 py-1 text-[11px] font-semibold text-[#3E516B] shadow-[4px_4px_10px_rgba(154,169,192,0.42),-4px_-4px_10px_rgba(255,255,255,0.9)] transition-colors hover:text-[#1E2D45] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto w-full max-w-[min(920px,95vw)] rounded-[22px] border border-white/85 bg-[#EDF2F9]/95 px-4 py-3.5 shadow-[10px_10px_24px_rgba(152,168,192,0.46),-10px_-10px_24px_rgba(255,255,255,0.92)]">
            {/* Row 1: Five Mechanism Stage Jump Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {STAGES_3D.map((stage) => {
                const isActive = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleStageSelect(stage.id)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                      isActive
                        ? 'neu-btn-pressed text-[#0C8262]'
                        : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                    }`}
                  >
                    {stage.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Playback, Reaction Progress Scrubber & View Tools */}
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause reaction animation' : 'Play reaction animation'}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  isPlaying
                    ? 'neu-btn-pressed text-[#0280C2]'
                    : 'neu-btn text-[#0C8262]'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <label className="flex min-w-[180px] flex-1 items-center gap-2.5 text-xs font-semibold text-[#53647D]">
                <span className="shrink-0">ξ</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={sliderXi}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  aria-label="Reaction coordinate progress"
                  className="h-2 w-full cursor-pointer accent-[#0C8262]"
                />
                <span className="w-9 shrink-0 text-right tabular-nums text-[#1E2D45]">
                  {sliderXi}%
                </span>
              </label>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleLabels}
                  aria-pressed={showLabels}
                  aria-label="Toggle atom labels"
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                    showLabels ? 'neu-btn-pressed text-[#243B63]' : 'neu-btn text-[#53647D]'
                  }`}
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>Labels</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleAutoRotate}
                  aria-pressed={autoRotate}
                  aria-label="Toggle auto-orbit"
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                    autoRotate ? 'neu-btn-pressed text-[#0280C2]' : 'neu-btn text-[#53647D]'
                  }`}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Orbit</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset 3D camera view"
                  className="neu-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#53647D] whitespace-nowrap hover:text-[#1E2D45] focus-visible:outline-2 focus-visible:outline-[#0280C2]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            </div>

            {/* Row 3: Concise Chemical Mechanism Note */}
            <p className="mt-2.5 border-t border-[#D3DCE9]/80 pt-2 text-xs leading-relaxed text-[#475B75]">
              {activeStage.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
