import type { FontCategory, FontSource } from '../types';

const SOURCES: FontSource[] = ['google', 'velvetyne', 'custom'];
const CATEGORIES: FontCategory[] = [
  'serif',
  'sans',
  'display',
  'handwriting',
  'mono',
  'experimental',
];

type Props = {
  sources: FontSource[];
  categories: FontCategory[];
  spanishOnly: boolean;
  hideStitchWarnings: boolean;
  onToggleSource: (s: FontSource) => void;
  onToggleCategory: (c: FontCategory) => void;
  onToggleSpanishOnly: () => void;
  onToggleHideStitchWarnings: () => void;
  onClear: () => void;
};

export function Filters({
  sources,
  categories,
  spanishOnly,
  hideStitchWarnings,
  onToggleSource,
  onToggleCategory,
  onToggleSpanishOnly,
  onToggleHideStitchWarnings,
  onClear,
}: Props) {
  const hasFilters =
    sources.length + categories.length > 0 || spanishOnly || hideStitchWarnings;

  return (
    <div className="filters">
      <div className="filter-row">
        <span className="filter-label">Source</span>
        {SOURCES.map((s) => (
          <button
            key={s}
            type="button"
            className={`chip ${sources.includes(s) ? 'on' : ''}`}
            onClick={() => onToggleSource(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <span className="filter-label">Category</span>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${categories.includes(c) ? 'on' : ''}`}
            onClick={() => onToggleCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <span className="filter-label">Constraints</span>
        <button
          type="button"
          className={`chip ${spanishOnly ? 'on' : ''}`}
          onClick={onToggleSpanishOnly}
        >
          Spanish diacritics
        </button>
        <button
          type="button"
          className={`chip ${hideStitchWarnings ? 'on' : ''}`}
          onClick={onToggleHideStitchWarnings}
        >
          Hide stitch warnings
        </button>
        {hasFilters && (
          <button type="button" className="chip clear" onClick={onClear}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
