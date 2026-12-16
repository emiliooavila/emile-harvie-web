/**
 * Datos de ejemplo de la Fase 1.
 * TODO (Fase 2): mover a Astro Content Collections
 * (src/content/books/*.mdx y src/content/lore/*.json).
 */

export const chapters = [
  { id: 'transmision', index: '00', label: 'TRANSMISIÓN' },
  { id: 'manifiesto', index: '01', label: 'MANIFIESTO' },
  { id: 'novela', index: '02', label: 'LA NOVELA' },
  { id: 'universo', index: '03', label: 'EL UNIVERSO' },
  { id: 'autor', index: '04', label: 'EL AUTOR' },
  { id: 'senal', index: '05', label: 'LA SEÑAL' },
] as const;

export const site = {
  author: 'Emile Harvie',
  codename: 'EH-001',
  tagline: 'Una nueva novela se aproxima.',
  nav: [
    { id: 'manifiesto', label: 'Manifiesto' },
    { id: 'novela', label: 'Novela' },
    { id: 'universo', label: 'Universo' },
    { id: 'autor', label: 'Autor' },
    { id: 'senal', label: 'Señal' },
  ],
  manifesto: [
    'Durante años te dijeron que una web era un folleto: una portada, un menú, un muro de texto. Esta no funciona así.',
    'Lo que tienes delante es un expediente incompleto. Un artefacto que aún no ha terminado de materializarse y una historia que se está descifrando mientras la lees.',
    'Aquí vive Emile Harvie: sus obsesiones, su voz y la próxima novela que está a punto de romper la señal.',
  ],
  novel: {
    statusLabel: 'PRÓXIMAMENTE',
    title: '[Título provisional]',
    logline: 'Una historia sobre lo que queda al otro lado de la señal.',
    synopsis:
      'Sinopsis de ejemplo: aquí irá la premisa real de la novela, escrita para atrapar al lector en dos frases y dejarle con la necesidad de saber más. Este texto se sustituirá por el definitivo.',
    meta: [
      { label: 'Género', value: 'Por confirmar' },
      { label: 'Estado', value: 'En descifrado' },
      { label: 'Lanzamiento', value: 'Por anunciar' },
    ],
    excerpt: {
      label: 'Fragmento 00 // Adelanto',
      paragraphs: [
        'El render aún no ha llegado, pero el artefacto ya zumba detrás del cristal. Esto es un fragmento de ejemplo: cuando tengas el texto real, ocupará este lugar y se revelará con el mismo tratamiento tipográfico.',
        '«La señal no pedía permiso. Simplemente empezó a escribir el mundo desde dentro.»',
      ],
      note: '// Texto de ejemplo · pendiente de sustituir por el adelanto real',
    },
  },
  lore: [
    {
      code: 'L-01',
      title: 'Cronología',
      body: 'Los hitos del universo, ordenados como una línea temporal que el lector podrá recorrer nodo a nodo.',
    },
    {
      code: 'L-02',
      title: 'Glosario',
      body: 'Términos, artefactos y nombres propios que cualquiera necesitará cuando la señal se abra del todo.',
    },
    {
      code: 'L-03',
      title: 'Facciones',
      body: 'Quién quiere qué, quién recuerda qué y quién está dispuesto a cruzar el umbral primero.',
    },
  ],
  author: {
    role: 'Autor · Arquitecto de la señal',
    bio: [
      'Biografía de ejemplo: sustituye este texto por tu recorrido real, tus influencias y aquello que te llevó a escribir esta historia.',
      'Dos o tres párrafos breves bastan para que el visitante sepa quién hay detrás del expediente.',
    ],
    facts: [
      { label: 'Expediente', value: 'EH-001' },
      { label: 'Estado', value: 'Operativo' },
      { label: 'Próxima novela', value: 'Próximamente' },
      { label: 'Idioma', value: 'Español' },
    ],
  },
};
