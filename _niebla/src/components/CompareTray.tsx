import type { Font, Section, SectionState } from '../types';

type Props = {
  section: Section;
  state: SectionState;
  fonts: Font[];
  sampleText: string;
  onTogglePin: (fontId: string) => void;
  onSetFinalPick: (fontId: string | undefined) => void;
  onSetNote: (fontId: string, note: string) => void;
};

export function CompareTray({
  section,
  state,
  fonts,
  sampleText,
  onTogglePin,
  onSetFinalPick,
  onSetNote,
}: Props) {
  const pinned = state.pinnedFontIds
    .map((id) => fonts.find((f) => f.id === id))
    .filter((f): f is Font => Boolean(f));

  if (pinned.length === 0) return null;

  return (
    <aside className="compare-tray">
      <header className="compare-header">
        <span className="compare-title">Compare · {section.label}</span>
        <span className="compare-count">
          {pinned.length} pinned{state.finalPickId ? ' · final pick set' : ''}
        </span>
      </header>
      <div className="compare-scroll">
        {pinned.map((font) => {
          const isFinal = state.finalPickId === font.id;
          return (
            <div key={font.id} className={`compare-card ${isFinal ? 'final' : ''}`}>
              <div className="compare-sample" style={{ fontFamily: `'${font.family}', serif` }}>
                {sampleText}
              </div>
              <div className="compare-meta">
                <span className="compare-font-name">{font.displayName}</span>
                <div className="compare-actions">
                  <button
                    type="button"
                    className={`btn ${isFinal ? 'btn-final-on' : ''}`}
                    onClick={() => onSetFinalPick(isFinal ? undefined : font.id)}
                  >
                    {isFinal ? '★ Final pick' : '☆ Set as final'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => onTogglePin(font.id)}
                  >
                    Unpin
                  </button>
                </div>
              </div>
              <textarea
                className="compare-notes"
                placeholder="Notes…"
                value={state.notes[font.id] ?? ''}
                onChange={(e) => onSetNote(font.id, e.target.value)}
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
