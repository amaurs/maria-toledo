export type Language = 'en' | 'es' | 'other';

export type Section = {
  id: string;
  language: Language;
  label: string;
  parentId?: string;
};

export type FontCategory =
  | 'serif'
  | 'sans'
  | 'display'
  | 'handwriting'
  | 'mono'
  | 'experimental';

export type FontSource = 'google' | 'velvetyne' | 'custom';

export type Font = {
  id: string;
  family: string;
  displayName: string;
  category: FontCategory;
  source: FontSource;
  weights?: number[];
  googleFamily?: string;
  fileUrl?: string;
  supportsSpanish?: boolean;
  stitchNote?: string;
};

export type SectionState = {
  pinnedFontIds: string[];
  finalPickId?: string;
  notes: Record<string, string>;
};
