import { useMemo } from 'react';
import { useFontLoader } from '../hooks/useFontLoader';
import type { Font, FontCategory, FontSource, Section, SectionState } from '../types';
import { Filters } from './Filters';
import { RecommendationPanel } from './RecommendationPanel';
import { CustomFontForm } from './CustomFontForm';
import { ViewToolbar } from './ViewToolbar';

type Props = {
  section: Section;
  state: SectionState;
  fonts: Font[];
  customFonts: Font[];
  sources: FontSource[];
  categories: FontCategory[];
  spanishOnly: boolean;
  hideStitchWarnings: boolean;
  onToggleSource: (s: FontSource) => void;
  onToggleCategory: (c: FontCategory) => void;
  onToggleSpanishOnly: () => void;
  onToggleHideStitchWarnings: () => void;
  onClearFilters: () => void;
  onTogglePin: (fontId: string) => void;
  onSetFinalPick: (fontId: string | undefined) => void;
  onAddCustomFont: (font: Omit<Font, 'id' | 'source'>) => void;
  onRemoveCustomFont: (id: string) => void;
  sampleSize: number;
  overrideText: string;
  onSampleSize: (n: number) => void;
  onOverrideText: (t: string) => void;
};

export function BrowseView({
  section,
  state,
  fonts,
  customFonts,
  sources,
  categories,
  spanishOnly,
  hideStitchWarnings,
  onToggleSource,
  onToggleCategory,
  onToggleSpanishOnly,
  onToggleHideStitchWarnings,
  onClearFilters,
  onTogglePin,
  onSetFinalPick,
  onAddCustomFont,
  onRemoveCustomFont,
  sampleSize,
  overrideText,
  onSampleSize,
  onOverrideText,
}: Props) {
  const sampleText = overrideText.trim() || section.label;
  useFontLoader(fonts);

  const filtered = useMemo(() => {
    return fonts.filter((f) => {
      if (sources.length && !sources.includes(f.source)) return false;
      if (categories.length && !categories.includes(f.category)) return false;
      if (spanishOnly && !f.supportsSpanish) return false;
      if (hideStitchWarnings && f.stitchNote) return false;
      return true;
    });
  }, [fonts, sources, categories, spanishOnly, hideStitchWarnings]);

  const pinnedSet = new Set(state.pinnedFontIds);

  return (
    <div className="browse">
      <header className="browse-header">
        <span className="browse-eyebrow">Section</span>
        <h2 className="browse-title">{section.label}</h2>
        <p className="browse-count">
          {filtered.length} of {fonts.length} fonts
        </p>
      </header>

      <RecommendationPanel
        section={section}
        state={state}
        fonts={fonts}
        onTogglePin={onTogglePin}
        onSetFinalPick={onSetFinalPick}
      />

      <ViewToolbar
        sampleSize={sampleSize}
        overrideText={overrideText}
        sectionLabel={section.label}
        onSampleSize={onSampleSize}
        onOverrideText={onOverrideText}
      />

      <Filters
        sources={sources}
        categories={categories}
        spanishOnly={spanishOnly}
        hideStitchWarnings={hideStitchWarnings}
        onToggleSource={onToggleSource}
        onToggleCategory={onToggleCategory}
        onToggleSpanishOnly={onToggleSpanishOnly}
        onToggleHideStitchWarnings={onToggleHideStitchWarnings}
        onClear={onClearFilters}
      />

      <CustomFontForm
        onAdd={onAddCustomFont}
        customFonts={customFonts}
        onRemove={onRemoveCustomFont}
      />

      <ul className="font-list">
        {filtered.map((font) => {
          const pinned = pinnedSet.has(font.id);
          return (
            <li key={font.id} className={`font-row ${pinned ? 'pinned' : ''}`}>
              <div
                className="font-sample"
                style={{ fontFamily: `'${font.family}', serif`, fontSize: `${sampleSize}px` }}
              >
                {sampleText}
              </div>
              <div className="font-meta">
                <div className="font-info">
                  <span className="font-name">{font.displayName}</span>
                  <span className="font-badges">
                    <span className={`badge badge-${font.source}`}>{font.source}</span>
                    <span className="badge badge-cat">{font.category}</span>
                    {!font.supportsSpanish && (
                      <span className="badge badge-warn" title="Limited Spanish diacritics">
                        no diacritics
                      </span>
                    )}
                    {font.stitchNote && (
                      <span className="badge badge-warn" title={font.stitchNote}>
                        stitch: caution
                      </span>
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  className={`btn ${pinned ? 'btn-pinned' : ''}`}
                  onClick={() => onTogglePin(font.id)}
                >
                  {pinned ? '★ Pinned' : '☆ Pin to compare'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
