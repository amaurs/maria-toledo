type Props = {
  sampleSize: number;
  overrideText: string;
  sectionLabel: string;
  onSampleSize: (n: number) => void;
  onOverrideText: (t: string) => void;
};

export function ViewToolbar({
  sampleSize,
  overrideText,
  sectionLabel,
  onSampleSize,
  onOverrideText,
}: Props) {
  return (
    <div className="view-toolbar">
      <label className="tb-field">
        <span>Sample text</span>
        <input
          value={overrideText}
          onChange={(e) => onOverrideText(e.target.value)}
          placeholder={sectionLabel}
        />
      </label>
      <label className="tb-field tb-size">
        <span>
          Size <em>{sampleSize}px</em>
        </span>
        <input
          type="range"
          min={32}
          max={140}
          value={sampleSize}
          onChange={(e) => onSampleSize(Number(e.target.value))}
        />
      </label>
    </div>
  );
}
