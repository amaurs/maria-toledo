import { useEffect, useState } from 'react';

const KEY = 'niebla:viewPrefs';

export type ViewPrefs = {
  sampleSize: number;
  overrideText: string;
};

const DEFAULT: ViewPrefs = { sampleSize: 56, overrideText: '' };

function load(): ViewPrefs {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    const parsed = JSON.parse(raw);
    return {
      sampleSize: typeof parsed.sampleSize === 'number' ? parsed.sampleSize : DEFAULT.sampleSize,
      overrideText: typeof parsed.overrideText === 'string' ? parsed.overrideText : '',
    };
  } catch {
    return DEFAULT;
  }
}

export function useViewPrefs() {
  const [prefs, setPrefs] = useState<ViewPrefs>(() => load());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  }, [prefs]);

  return {
    prefs,
    setSampleSize: (n: number) => setPrefs((p) => ({ ...p, sampleSize: n })),
    setOverrideText: (t: string) => setPrefs((p) => ({ ...p, overrideText: t })),
  };
}
