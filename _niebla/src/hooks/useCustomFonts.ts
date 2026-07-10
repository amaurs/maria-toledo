import { useCallback, useEffect, useState } from 'react';
import type { Font } from '../types';

const STORAGE_KEY = 'niebla:customFonts';

function load(): Font[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(fonts: Font[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fonts));
}

export function useCustomFonts() {
  const [customFonts, setCustomFonts] = useState<Font[]>(() => load());

  useEffect(() => {
    save(customFonts);
  }, [customFonts]);

  const addFont = useCallback((font: Omit<Font, 'id' | 'source'> & { source?: 'custom' }) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const next: Font = { ...font, id, source: 'custom' };
    setCustomFonts((prev) => [...prev, next]);
    return next;
  }, []);

  const removeFont = useCallback((id: string) => {
    setCustomFonts((prev) => prev.filter((f) => f.id !== id));
  }, []);

  return { customFonts, addFont, removeFont };
}
