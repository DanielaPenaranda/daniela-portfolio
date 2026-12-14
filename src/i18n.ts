// Languages, routes and interface strings. English is the default; Spanish lives under /es/.
export type Lang = 'en' | 'es';

// Same page in both languages. Case study slugs stay the same.
const pairs: [string, string][] = [
  ['/', '/es/'],
  ['/about/', '/es/sobre-mi/'],
  ['/speaking/', '/es/charlas/'],
  ['/legal/', '/es/aviso-legal/'],
  ['/privacy/', '/es/privacidad/'],
  ['/accessibility-ecodesign/', '/es/accesibilidad-ecodiseno/'],
  ['/work/candidate-matching/', '/es/proyectos/candidate-matching/'],
  ['/work/ai-voice-agent/', '/es/proyectos/ai-voice-agent/'],
  ['/work/accessibility/', '/es/proyectos/accessibility/'],
  ['/work/real-time-tracking/', '/es/proyectos/real-time-tracking/'],
  ['/work/publisher-dashboard/', '/es/proyectos/publisher-dashboard/'],
];
const toEs = new Map(pairs);
const toEn = new Map(pairs.map(([en, es]) => [es, en]));

export const langOf = (path: string): Lang => (path === '/es' || path.startsWith('/es/') ? 'es' : 'en');
/** The same page in the other language, or that language's home if there is none (404). */
export const counterpart = (path: string): string | undefined =>
  langOf(path) === 'es' ? toEn.get(path) : toEs.get(path);
/** Link to an English route, in the given language. Keeps #anchors. */
export const href = (enPath: string, lang: Lang): string => {
  if (lang === 'en') return enPath;
  const [p, hash] = enPath.split('#');
  return (toEs.get(p || '/') ?? p) + (hash ? `#${hash}` : '');
};

export const ui = {
  en: {
    skip: 'Skip to content', mainNav: 'Main navigation', home: 'Daniela Peñaranda, home',
    work: 'Work', about: 'About', speaking: 'Speaking and teaching', resume: 'Résumé (PDF)',
    newTab: ', opens in a new tab', menu: 'Menu', close: 'Close', talk: 'Let’s talk',
    backTo: 'Back to ', other: { code: 'es', short: 'ES', name: 'Español' },
    self: 'English', changeLang: ', change language',
    contact: 'Contact', emailApp: ', opens your email app', copy: 'Copy email', write: 'Write to me', emailLabel: 'Email', copied: 'Copied', copiedMsg: 'Email address copied',
    availability: 'Open to new opportunities · Madrid, Barcelona or remote in Europe',
    footer: 'Designed by me, built with Claude Code. Free of trackers.', footerNav: 'Footer',
    legal: 'Legal', privacy: 'Privacy', a11y: 'Accessibility and ecodesign', top: 'Back to top',
    readCase: 'Read the case', myRole: 'My role.', skills: 'Key skills', in: ', in ',
    languageName: { ES: 'Spanish', FR: 'French', EN: 'English' } as Record<string, string>,
    translated: (l: string) => ` · translated from ${l}`,
    locale: 'en_US', ogAlt: 'Daniela Peñaranda, Staff Product Designer',
  },
  es: {
    skip: 'Saltar al contenido', mainNav: 'Navegación principal', home: 'Daniela Peñaranda, inicio',
    work: 'Proyectos', about: 'Sobre mí', speaking: 'Charlas y docencia', resume: 'CV (PDF)',
    newTab: ', se abre en una pestaña nueva', menu: 'Menú', close: 'Cerrar', talk: 'Hablemos',
    backTo: 'Volver a ', other: { code: 'en', short: 'EN', name: 'English' },
    self: 'Español', changeLang: ', cambiar idioma',
    contact: 'Contacto', emailApp: ', se abre tu aplicación de correo', copy: 'Copiar correo', write: 'Escríbeme', emailLabel: 'Correo', copied: 'Copiado', copiedMsg: 'Dirección de correo copiada',
    availability: 'Abierta a nuevas oportunidades · Madrid, Barcelona o en remoto desde Europa',
    footer: 'Diseñado por mí, construido con Claude Code. Sin rastreadores.', footerNav: 'Pie de página',
    legal: 'Aviso legal', privacy: 'Privacidad', a11y: 'Accesibilidad y ecodiseño', top: 'Volver arriba',
    readCase: 'Leer el caso', myRole: 'Mi rol.', skills: 'Skills clave', in: ', en ',
    languageName: { ES: 'español', FR: 'francés', EN: 'inglés' } as Record<string, string>,
    translated: (l: string) => ` · traducido del ${l}`,
    locale: 'es_ES', ogAlt: 'Daniela Peñaranda, Staff Product Designer',
  },
};
