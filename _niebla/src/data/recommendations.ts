export type Suggestion = { fontId: string; rationale: string };

export type Recommendation = {
  primary: Suggestion;
  alternates: Suggestion[];
};

export const recommendations: Record<string, Recommendation> = {
  en: {
    primary: {
      fontId: 'libre-caslon-text',
      rationale:
        'Caslon is the canonical voice of English typography — reads as "the English language" without shouting. A quiet, confident umbrella for the whole side of the store.',
    },
    alternates: [
      {
        fontId: 'eb-garamond',
        rationale: 'Warmer and slightly more continental if the store lean feels less colonial-British.',
      },
    ],
  },
  es: {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'Serifa moderna con acentos elegantes — la "ñ" y la tilde se ven bellas. Suficientemente contemporánea para no leerse como imitación española antigua.',
    },
    alternates: [
      {
        fontId: 'eb-garamond',
        rationale: 'Más templada y de trabajo diario, si prefieres que "Español" no sea el letrero más dramático de la tienda.',
      },
    ],
  },
  'en-fiction': {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'Reads as "literature" without cliché — the umbrella for both novels and short stories. Draws the eye up from either child section.',
    },
    alternates: [
      {
        fontId: 'playfair-display',
        rationale: 'More theatrical if Fiction should feel like the marquee section rather than a category header.',
      },
    ],
  },
  'es-ficcion': {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'Contrasta con "Ficción" con elegancia — la "ó" acentuada se luce. Sirve como paraguas de Relato y Novela sin robarles protagonismo.',
    },
    alternates: [
      {
        fontId: 'playfair-display',
        rationale: 'Más editorial y con presencia, para que "Ficción" funcione como titular grande de la sección.',
      },
    ],
  },
  'en-fiction-short': {
    primary: {
      fontId: 'eb-garamond',
      rationale:
        'Compact, classical, and legible — matches the intimacy and self-contained rhythm of short stories.',
    },
    alternates: [
      {
        fontId: 'libre-caslon-text',
        rationale: 'A little more voice; Caslon has carried English prose for three centuries.',
      },
    ],
  },
  'en-fiction-novels': {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'Elegant and contemporary with just enough drama for spine-and-cover use — feels like a serious novel.',
    },
    alternates: [
      {
        fontId: 'eb-garamond',
        rationale: 'Warmer and more workaday if the section skews literary-quiet rather than showy.',
      },
    ],
  },
  'en-nonfiction': {
    primary: {
      fontId: 'inter',
      rationale:
        'A neutral, humanist sans that signals clarity and reference — reads as ideas, not storytelling.',
    },
    alternates: [
      {
        fontId: 'cardo',
        rationale: 'A more scholarly, academic feel if the nonfiction section leans essayistic.',
      },
    ],
  },
  'en-poetry': {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'High stroke contrast and slender proportions echo how poetry sits on the page — spare, precise, meant to be looked at.',
    },
    alternates: [
      {
        fontId: 'playfair-display',
        rationale:
          'More theatrical; use if "Poetry" should feel like an event rather than a whisper.',
      },
    ],
  },
  'es-ficcion-relato': {
    primary: {
      fontId: 'eb-garamond',
      rationale:
        'Buenas ligaduras y acentos, tono cercano. Para el relato breve funciona mejor lo íntimo y clásico que lo dramático.',
    },
    alternates: [
      {
        fontId: 'cardo',
        rationale:
          'Un toque más académico; útil si el catálogo incluye a Borges, Cortázar o Rulfo.',
      },
    ],
  },
  'es-ficcion-novela': {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'Elegante y de alto contraste — la "ó" de "Novela" se ve espectacular. Equilibrio entre serio y contemporáneo.',
    },
    alternates: [
      { fontId: 'playfair-display', rationale: 'Más dramático, casi editorial.' },
    ],
  },
  'es-ensayos': {
    primary: {
      fontId: 'cardo',
      rationale:
        'Serifa académica clásica, buena lectura de acentos. La palabra es larga y necesita algo que respire.',
    },
    alternates: [
      {
        fontId: 'eb-garamond',
        rationale: 'Un pelo menos formal, más humano — si los ensayos son personales, no académicos.',
      },
    ],
  },
  'es-clasicos': {
    primary: {
      fontId: 'playfair-display',
      rationale:
        'Aires didone / clásico-moderno. Perfecto para invocar la idea de canon sin caer en pastiche.',
    },
    alternates: [
      {
        fontId: 'cardo',
        rationale:
          'Más sobrio, para sugerir erudición y no grandiosidad.',
      },
    ],
  },
  'es-grafica': {
    primary: {
      fontId: 'bebas-neue',
      rationale:
        'Palo seco condensado, mayúsculas rotundas — habla el lenguaje visual del cómic sin recurrir a fuentes de globo de diálogo.',
    },
    alternates: [
      {
        fontId: 'dm-serif-display',
        rationale:
          'Para el lado más ilustrado, editorial-cómic; menos superhéroe, más independiente.',
      },
    ],
  },
  'es-poesia': {
    primary: {
      fontId: 'cormorant-garamond',
      rationale:
        'Delicada, con serifas afinadas — deja aire alrededor de cada letra, como el verso deja aire alrededor de cada palabra.',
    },
    alternates: [
      {
        fontId: 'eb-garamond',
        rationale: 'Menos etérea, más terrenal; buena para poesía política o narrativa.',
      },
    ],
  },
  'es-hibridos': {
    primary: {
      fontId: 'dm-serif-display',
      rationale:
        'Serifa moderna con presencia; sugiere que el género se está reinventando sin abandonar la tradición literaria.',
    },
    alternates: [
      {
        fontId: 'space-mono',
        rationale:
          'Más experimental — el mono cita ensayo digital, notas al pie, formato roto.',
      },
    ],
  },
  'es-traducciones': {
    primary: {
      fontId: 'libre-caslon-text',
      rationale:
        'Caslon ha sido durante siglos la voz tipográfica del texto traducido en inglés; usarlo aquí es un guiño culto y respeta bien los acentos.',
    },
    alternates: [
      {
        fontId: 'eb-garamond',
        rationale: 'Más templada — invita a leer sin llamar la atención sobre sí misma, como una buena traducción.',
      },
    ],
  },
  zines: {
    primary: {
      fontId: 'space-mono',
      rationale:
        'Evoca máquina de escribir y fotocopia; la cultura zine se apoya en tipografía cruda, no en refinamiento.',
    },
    alternates: [
      {
        fontId: 'bebas-neue',
        rationale: 'Para portadas más punk/cartel — funciona bien a gran tamaño.',
      },
    ],
  },
};
