import type { Section } from '../types';

export const sections: Section[] = [
  { id: 'en', language: 'en', label: 'English' },
  { id: 'en-fiction', language: 'en', label: 'Fiction', parentId: 'en' },
  { id: 'en-fiction-short', language: 'en', label: 'Short Stories', parentId: 'en-fiction' },
  { id: 'en-fiction-novels', language: 'en', label: 'Novels', parentId: 'en-fiction' },
  { id: 'en-nonfiction', language: 'en', label: 'Nonfiction', parentId: 'en' },
  { id: 'en-poetry', language: 'en', label: 'Poetry', parentId: 'en' },

  { id: 'es', language: 'es', label: 'Español' },
  { id: 'es-ficcion', language: 'es', label: 'Ficción', parentId: 'es' },
  { id: 'es-ficcion-relato', language: 'es', label: 'Relato', parentId: 'es-ficcion' },
  { id: 'es-ficcion-novela', language: 'es', label: 'Novela', parentId: 'es-ficcion' },
  { id: 'es-ensayos', language: 'es', label: 'Ensayos y otras reflexiones', parentId: 'es' },
  { id: 'es-clasicos', language: 'es', label: 'Clásicos', parentId: 'es' },
  { id: 'es-grafica', language: 'es', label: 'Gráfica', parentId: 'es' },
  { id: 'es-poesia', language: 'es', label: 'Poesía', parentId: 'es' },
  { id: 'es-hibridos', language: 'es', label: 'Híbridos', parentId: 'es' },
  { id: 'es-traducciones', language: 'es', label: 'Traducciones excepcionales', parentId: 'es' },

  { id: 'zines', language: 'other', label: 'Zines' },
];

export function findSection(id: string): Section | undefined {
  return sections.find((s) => s.id === id);
}

export function childrenOf(parentId: string | undefined): Section[] {
  return sections.filter((s) => s.parentId === parentId);
}

export function isLeaf(sectionId: string): boolean {
  return !sections.some((s) => s.parentId === sectionId);
}
