import { useState } from 'react';
import type { Font, FontCategory } from '../types';

type Props = {
  onAdd: (font: Omit<Font, 'id' | 'source'>) => void;
  customFonts: Font[];
  onRemove: (id: string) => void;
};

const CATEGORIES: FontCategory[] = [
  'serif',
  'sans',
  'display',
  'handwriting',
  'mono',
  'experimental',
];

export function CustomFontForm({ onAdd, customFonts, onRemove }: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [family, setFamily] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<FontCategory>('display');
  const [supportsSpanish, setSupportsSpanish] = useState(true);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!family || !url) return;
    onAdd({
      family,
      displayName: name || family,
      category,
      fileUrl: url,
      supportsSpanish,
    });
    setName('');
    setFamily('');
    setUrl('');
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    setUrl(dataUrl);
    if (!family) {
      setFamily(file.name.replace(/\.[^.]+$/, ''));
    }
  }

  return (
    <details
      className="custom-fonts"
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary>
        Custom fonts {customFonts.length > 0 && <span className="muted">({customFonts.length})</span>}
      </summary>

      <form className="custom-form" onSubmit={submit}>
        <label>
          <span>Display name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Optional" />
        </label>
        <label>
          <span>Font family (CSS name) *</span>
          <input
            value={family}
            onChange={(e) => setFamily(e.target.value)}
            placeholder="MyFont Regular"
            required
          />
        </label>
        <label>
          <span>URL or upload *</span>
          <input
            value={url.startsWith('data:') ? '(uploaded file)' : url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://…/font.woff2"
            required
          />
          <input type="file" accept=".woff,.woff2,.ttf,.otf" onChange={handleFile} />
        </label>
        <label>
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value as FontCategory)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={supportsSpanish}
            onChange={(e) => setSupportsSpanish(e.target.checked)}
          />
          <span>Supports Spanish diacritics</span>
        </label>
        <button type="submit" className="btn">
          Add font
        </button>
      </form>

      {customFonts.length > 0 && (
        <ul className="custom-list">
          {customFonts.map((f) => (
            <li key={f.id}>
              <span>{f.displayName}</span>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onRemove(f.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
