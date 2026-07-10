import { useCallback, useEffect, useState } from 'react';
import type { SectionState } from '../types';

const EMPTY: SectionState = { pinnedFontIds: [], notes: {} };

function storageKey(sectionId: string) {
  return `niebla:section:${sectionId}`;
}

function load(sectionId: string): SectionState {
  try {
    const raw = localStorage.getItem(storageKey(sectionId));
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    return {
      pinnedFontIds: Array.isArray(parsed.pinnedFontIds) ? parsed.pinnedFontIds : [],
      finalPickId: typeof parsed.finalPickId === 'string' ? parsed.finalPickId : undefined,
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    };
  } catch {
    return EMPTY;
  }
}

function save(sectionId: string, state: SectionState) {
  localStorage.setItem(storageKey(sectionId), JSON.stringify(state));
}

export function useSectionState(sectionId: string) {
  const [state, setState] = useState<SectionState>(() => load(sectionId));

  useEffect(() => {
    setState(load(sectionId));
  }, [sectionId]);

  const update = useCallback(
    (mutator: (prev: SectionState) => SectionState) => {
      setState((prev) => {
        const next = mutator(prev);
        save(sectionId, next);
        return next;
      });
    },
    [sectionId],
  );

  const togglePin = useCallback(
    (fontId: string) => {
      update((prev) => {
        const has = prev.pinnedFontIds.includes(fontId);
        return {
          ...prev,
          pinnedFontIds: has
            ? prev.pinnedFontIds.filter((id) => id !== fontId)
            : [...prev.pinnedFontIds, fontId],
          finalPickId: has && prev.finalPickId === fontId ? undefined : prev.finalPickId,
        };
      });
    },
    [update],
  );

  const setFinalPick = useCallback(
    (fontId: string | undefined) => {
      update((prev) => ({ ...prev, finalPickId: fontId }));
    },
    [update],
  );

  const setNote = useCallback(
    (fontId: string, note: string) => {
      update((prev) => ({ ...prev, notes: { ...prev.notes, [fontId]: note } }));
    },
    [update],
  );

  return { state, togglePin, setFinalPick, setNote };
}
