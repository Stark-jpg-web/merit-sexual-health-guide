import { useCallback, useEffect, useSyncExternalStore } from 'react';

// Both the header and mobile drawer control the same root text size.
export const FONT_SCALES = ['sm', 'md', 'lg', 'xl'] as const;
export type FontScale = (typeof FONT_SCALES)[number];

const STORAGE_KEY = 'merit-font-scale';
const DEFAULT_SCALE: FontScale = 'md';

function read(): FontScale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && (FONT_SCALES as readonly string[]).includes(saved)) {
      return saved as FontScale;
    }
  } catch {
    /* ignore restricted localStorage */
  }
  return DEFAULT_SCALE;
}

export function applyFontScale(scale: FontScale) {
  document.documentElement.dataset.fontScale = scale;
}

let currentScale = read();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useFontScale() {
  const scale = useSyncExternalStore(subscribe, () => currentScale);

  useEffect(() => {
    applyFontScale(scale);
  }, [scale]);

  const setScale = useCallback((next: FontScale) => {
    currentScale = next;
    listeners.forEach((listener) => listener());
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore restricted localStorage */
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const i = FONT_SCALES.indexOf(scale);
      const next = FONT_SCALES[Math.min(FONT_SCALES.length - 1, Math.max(0, i + dir))];
      setScale(next);
    },
    [scale, setScale],
  );

  return {
    scale,
    setScale,
    increase: () => step(1),
    decrease: () => step(-1),
    reset: () => setScale(DEFAULT_SCALE),
    canIncrease: scale !== FONT_SCALES[FONT_SCALES.length - 1],
    canDecrease: scale !== FONT_SCALES[0],
  };
}
