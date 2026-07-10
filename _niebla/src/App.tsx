import { useMemo, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { BrowseView } from './components/BrowseView';
import { CompareTray } from './components/CompareTray';
import { MobileHeader } from './components/MobileHeader';
import { findSection } from './data/sections';
import { fonts as catalogFonts } from './data/fonts';
import { useSectionState } from './hooks/useSectionState';
import { useCustomFonts } from './hooks/useCustomFonts';
import { useViewPrefs } from './hooks/useViewPrefs';
import type { FontCategory, FontSource } from './types';
import './styles.css';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('es-poesia');
  const [sources, setSources] = useState<FontSource[]>([]);
  const [categories, setCategories] = useState<FontCategory[]>([]);
  const [spanishOnly, setSpanishOnly] = useState(false);
  const [hideStitchWarnings, setHideStitchWarnings] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const section = findSection(activeSectionId);
  const { state, togglePin, setFinalPick, setNote } = useSectionState(activeSectionId);
  const { customFonts, addFont, removeFont } = useCustomFonts();
  const { prefs, setSampleSize, setOverrideText } = useViewPrefs();

  const allFonts = useMemo(() => [...catalogFonts, ...customFonts], [customFonts]);
  const sampleText = prefs.overrideText.trim() || section?.label || '';

  function toggleSource(s: FontSource) {
    setSources((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  }
  function toggleCategory(c: FontCategory) {
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }
  function clearFilters() {
    setSources([]);
    setCategories([]);
    setSpanishOnly(false);
    setHideStitchWarnings(false);
  }
  function selectSection(id: string) {
    setActiveSectionId(id);
    setMobileNavOpen(false);
  }

  return (
    <div className="app">
      <Sidebar
        activeSectionId={activeSectionId}
        onSelect={selectSection}
        isMobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
        allFonts={allFonts}
      />
      <main className="main">
        {section && (
          <MobileHeader
            sectionLabel={section.label}
            onOpenNav={() => setMobileNavOpen(true)}
          />
        )}
        {section ? (
          <>
            <BrowseView
              section={section}
              state={state}
              fonts={allFonts}
              customFonts={customFonts}
              sources={sources}
              categories={categories}
              spanishOnly={spanishOnly}
              hideStitchWarnings={hideStitchWarnings}
              onToggleSource={toggleSource}
              onToggleCategory={toggleCategory}
              onToggleSpanishOnly={() => setSpanishOnly((v) => !v)}
              onToggleHideStitchWarnings={() => setHideStitchWarnings((v) => !v)}
              onClearFilters={clearFilters}
              onTogglePin={togglePin}
              onSetFinalPick={setFinalPick}
              onAddCustomFont={addFont}
              onRemoveCustomFont={removeFont}
              sampleSize={prefs.sampleSize}
              overrideText={prefs.overrideText}
              onSampleSize={setSampleSize}
              onOverrideText={setOverrideText}
            />
            <CompareTray
              section={section}
              state={state}
              fonts={allFonts}
              sampleText={sampleText}
              onTogglePin={togglePin}
              onSetFinalPick={setFinalPick}
              onSetNote={setNote}
            />
          </>
        ) : (
          <div className="empty-state">Pick a section to start comparing fonts.</div>
        )}
      </main>
    </div>
  );
}
