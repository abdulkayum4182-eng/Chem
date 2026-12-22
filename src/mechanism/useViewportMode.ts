import { useEffect, useState } from 'react';
import type { ViewportMode } from './mechanismTypes';

const COMPACT_QUERY = '(max-width: 639px)';

/**
 * Lightweight matchMedia hook returning `'compact'` on mobile/iOS viewports (< 640px)
 * and `'wide'` on tablet/desktop viewports (>= 640px).
 */
export function useViewportMode(): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return 'wide';
    }
    return window.matchMedia(COMPACT_QUERY).matches ? 'compact' : 'wide';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia(COMPACT_QUERY);
    const update = () => setMode(mq.matches ? 'compact' : 'wide');
    update();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  return mode;
}
