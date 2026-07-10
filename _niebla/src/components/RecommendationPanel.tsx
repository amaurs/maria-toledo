import { recommendations, type Suggestion } from '../data/recommendations';
import type { Font, Section, SectionState } from '../types';

type Props = {
  section: Section;
  state: SectionState;
  fonts: Font[];
  onTogglePin: (fontId: string) => void;
  onSetFinalPick: (fontId: string | undefined) => void;
};

function SuggestionCard({
  suggestion,
  label,
  sectionLabel,
  fonts,
  state,
  onTogglePin,
  onSetFinalPick,
}: {
  suggestion: Suggestion;
  label: 'primary' | 'alt';
  sectionLabel: string;
  fonts: Font[];
  state: SectionState;
  onTogglePin: (fontId: string) => void;
  onSetFinalPick: (fontId: string | undefined) => void;
}) {
  const font = fonts.find((f) => f.id === suggestion.fontId);
  if (!font) return null;
  const pinned = state.pinnedFontIds.includes(font.id);
  const isFinal = state.finalPickId === font.id;

  return (
    <div className={`rec-card ${label === 'primary' ? 'rec-primary' : ''}`}>
      <div className="rec-eyebrow">{label === 'primary' ? 'Recommended' : 'Alternative'}</div>
      <div className="rec-sample" style={{ fontFamily: `'${font.family}', serif` }}>
        {sectionLabel}
      </div>
      <div className="rec-font-name">{font.displayName}</div>
      <p className="rec-rationale">{suggestion.rationale}</p>
      <div className="rec-actions">
        <button
          type="button"
          className={`btn ${pinned ? 'btn-pinned' : ''}`}
          onClick={() => onTogglePin(font.id)}
        >
          {pinned ? '★ Pinned' : '☆ Pin'}
        </button>
        <button
          type="button"
          className={`btn ${isFinal ? 'btn-final-on' : ''}`}
          onClick={() => onSetFinalPick(isFinal ? undefined : font.id)}
        >
          {isFinal ? '★ Final pick' : 'Set as final'}
        </button>
      </div>
    </div>
  );
}

export function RecommendationPanel({
  section,
  state,
  fonts,
  onTogglePin,
  onSetFinalPick,
}: Props) {
  const rec = recommendations[section.id];
  if (!rec) return null;

  return (
    <section className="rec-panel">
      <SuggestionCard
        suggestion={rec.primary}
        label="primary"
        sectionLabel={section.label}
        fonts={fonts}
        state={state}
        onTogglePin={onTogglePin}
        onSetFinalPick={onSetFinalPick}
      />
      {rec.alternates.map((alt) => (
        <SuggestionCard
          key={alt.fontId}
          suggestion={alt}
          label="alt"
          sectionLabel={section.label}
          fonts={fonts}
          state={state}
          onTogglePin={onTogglePin}
          onSetFinalPick={onSetFinalPick}
        />
      ))}
    </section>
  );
}
