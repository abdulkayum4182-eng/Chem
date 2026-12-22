import React, { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export interface VisualZoomModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ZOOM_LEVELS = [1, 1.45, 1.9] as const;

/**
 * iOS-friendly fullscreen diagram inspect modal with tactile 44x44px controls,
 * safe-area insets, pinch/scroll panning, and 1x / 1.45x / 1.9x zoom levels.
 */
export const VisualZoomModal: React.FC<VisualZoomModalProps> = ({
  open,
  title,
  onClose,
  children,
}) => {
  const [zoomIdx, setZoomIdx] = useState<number>(0);

  useEffect(() => {
    if (!open) return;
    setZoomIdx(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const zoom = ZOOM_LEVELS[zoomIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect diagram: ${title}`}
      data-testid="visual-zoom-modal"
      className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-canvas)]/95 backdrop-blur-md"
    >
      {/* Safe-area top bar */}
      <div className="pt-safe flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] px-3 py-2 sm:px-5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-[var(--text-primary)]">{title}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoomIdx((i) => Math.max(0, i - 1))}
            disabled={zoomIdx === 0}
            aria-label="Zoom out"
            className="theme-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)] disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomIdx(0)}
            aria-label="Reset zoom"
            className="theme-btn flex h-11 min-w-[52px] cursor-pointer items-center justify-center rounded-xl px-2 font-mono text-xs font-bold text-[var(--text-primary)] tabular-nums"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoomIdx((i) => Math.min(ZOOM_LEVELS.length - 1, i + 1))}
            disabled={zoomIdx === ZOOM_LEVELS.length - 1}
            aria-label="Zoom in"
            className="theme-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--text-primary)] disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {zoomIdx > 0 && (
            <button
              type="button"
              onClick={() => setZoomIdx(0)}
              aria-label="Fit to screen"
              className="theme-btn hidden h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--text-secondary)] sm:flex"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            data-testid="visual-zoom-close"
            onClick={onClose}
            aria-label="Close diagram inspect view"
            className="theme-btn-primary ml-1 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Scrollable & pan-friendly diagram viewport */}
      <div className="pb-safe flex-1 overflow-auto overscroll-contain p-3 sm:p-6">
        <div
          className="mx-auto flex min-h-full items-center justify-center transition-[width] duration-150"
          style={{ width: `${Math.round(zoom * 100)}%`, minWidth: '100%' }}
        >
          <div className="w-full max-w-5xl">{children}</div>
        </div>
      </div>
    </div>
  );
};
