import { useEffect } from 'react';
import type { Font } from '../types';

const loaded = new Set<string>();

function loadGoogleFont(family: string, weights: number[]) {
  const key = `google:${family}:${weights.join(',')}`;
  if (loaded.has(key)) return;
  loaded.add(key);
  const encoded = family.replace(/ /g, '+');
  const weightPart = weights.length > 1 ? `:wght@${weights.join(';')}` : '';
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${encoded}${weightPart}&display=swap`;
  document.head.appendChild(link);
}

function loadFontFile(family: string, url: string) {
  const key = `file:${family}:${url}`;
  if (loaded.has(key)) return;
  loaded.add(key);
  const style = document.createElement('style');
  style.textContent = `@font-face { font-family: '${family}'; src: url('${url}'); font-display: swap; }`;
  document.head.appendChild(style);
}

export function useFontLoader(fonts: Font[]) {
  useEffect(() => {
    for (const font of fonts) {
      if (font.source === 'google' && font.googleFamily) {
        loadGoogleFont(font.googleFamily, font.weights ?? [400]);
      } else if ((font.source === 'velvetyne' || font.source === 'custom') && font.fileUrl) {
        loadFontFile(font.family, font.fileUrl);
      }
    }
  }, [fonts]);
}
