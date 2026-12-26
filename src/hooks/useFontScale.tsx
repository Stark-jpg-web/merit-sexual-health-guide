import { useCallback, useEffect, useState } from 'react';

/**
 * Reading size for the whole page. Three steps around the default, saved in
 * localStorage under `merit-font-scale`. It scales the page with CSS `zoom`
 * (see globals.css), so it works the same in RTL and LTR without touching
 * any layout rule.
 */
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

export function useFontScale() {
  const [scale, setScaleState] = useState<FontScale>(read);

  useEffect(() => {
    applyFontScale(scale);
  }, [scale]);

  const setScale = useCallback((next: FontScale) => {
    setScaleState(next);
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
