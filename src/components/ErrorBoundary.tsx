import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  compact?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('gooddex ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.compact) {
        return (
          <div className="theme-viewport-well rounded-xl px-3 py-2 text-xs text-[var(--text-muted)]">
            {this.props.fallbackTitle ?? 'Visual preview unavailable.'}
          </div>
        );
      }
      return (
        <div className="gooddex-dot-canvas flex min-h-dvh items-center justify-center p-6">
          <div className="theme-card max-w-md rounded-3xl p-6 text-center">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {this.props.fallbackTitle ?? 'Something went off-track'}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Your local progress and saved notes are safe. Reload to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="theme-btn-primary mt-4 cursor-pointer rounded-2xl px-5 py-2.5 text-xs font-bold"
            >
              Reload gooddex
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
