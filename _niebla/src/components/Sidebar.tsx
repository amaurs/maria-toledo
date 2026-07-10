import { useMemo } from 'react';
import { sections } from '../data/sections';
import { recommendations } from '../data/recommendations';
import type { Font } from '../types';

type Props = {
  activeSectionId: string | null;
  onSelect: (id: string) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
  allFonts: Font[];
};

type PickKind = 'final' | 'pinned' | 'recommended' | 'none';
type Pick = { fontId: string; kind: PickKind } | { fontId: undefined; kind: 'none' };

function readPick(sectionId: string): Pick {
  try {
    const raw = localStorage.getItem(`niebla:section:${sectionId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.finalPickId === 'string')
        return { fontId: parsed.finalPickId, kind: 'final' };
      if (Array.isArray(parsed.pinnedFontIds) && parsed.pinnedFontIds.length > 0)
        return { fontId: parsed.pinnedFontIds[0], kind: 'pinned' };
    }
  } catch {
    // fall through
  }
  const rec = recommendations[sectionId];
  if (rec) return { fontId: rec.primary.fontId, kind: 'recommended' };
  return { fontId: undefined, kind: 'none' };
}

function kindLabel(kind: PickKind, fontName?: string): string {
  if (!fontName) return 'no recommendation yet';
  switch (kind) {
    case 'final':
      return `★ ${fontName}`;
    case 'pinned':
      return `☆ ${fontName}`;
    case 'recommended':
      return `${fontName} · suggested`;
    case 'none':
      return fontName;
  }
}

export function Sidebar({
  activeSectionId,
  onSelect,
  isMobileOpen,
  onMobileClose,
  allFonts,
}: Props) {
  const picks = useMemo(() => {
    const m: Record<string, Pick> = {};
    for (const s of sections) m[s.id] = readPick(s.id);
    return m;
  }, [isMobileOpen, activeSectionId]);

  const fontById = useMemo(() => new Map(allFonts.map((f) => [f.id, f])), [allFonts]);

  return (
    <>
      {isMobileOpen && <div className="sidebar-backdrop" onClick={onMobileClose} />}
      <nav className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-head">
          <div>
            <h1 className="sidebar-title">Niebla</h1>
            <p className="sidebar-subtitle">Font picker for bookstore signs</p>
          </div>
          <button
            type="button"
            className="sidebar-close"
            aria-label="Close sections"
            onClick={onMobileClose}
          >
            ×
          </button>
        </div>
        <ul className="sidebar-grid">
          {sections.map((section) => {
            const pick = picks[section.id];
            const font = pick.fontId ? fontById.get(pick.fontId) : undefined;
            const style = font ? { fontFamily: `'${font.family}', serif` } : undefined;
            const isActive = activeSectionId === section.id;
            return (
              <li key={section.id}>
                <button
                  type="button"
                  className={`sidebar-tile ${isActive ? 'active' : ''} kind-${pick.kind}`}
                  onClick={() => onSelect(section.id)}
                >
                  <span className="sidebar-tile-sample" style={style}>
                    {section.label}
                  </span>
                  <span className="sidebar-tile-meta">
                    {kindLabel(pick.kind, font?.displayName)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
