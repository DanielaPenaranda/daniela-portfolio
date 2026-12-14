// Featured work on the home page, in order. One entry per case or article.
// kind: 'lead' (large card), 'card', or 'row' (compact row under the cards).
// external: links that leave the site (Medium...). lang: language of the target page, if not English.
export interface WorkItem {
  kind: 'lead' | 'card' | 'row';
  title: string;
  href: string;
  meta?: string;          // cards: Company · Sector
  summary?: string;       // cards
  stat?: { value: string; label: string }; // lead card only
  role?: string;          // cards: "My role." line, first sentence shown
  skills?: string[];      // cards: skills shown as tags under the role
  visual?: string;        // cards: placeholder label until the real image
  rowMeta?: string;       // rows: Role · Company · Sector
  linkLabel?: string;     // default "Read the case"
  external?: boolean;
  lang?: { code: string; name: string };
}

export const work: WorkItem[] = [
  {
    kind: 'lead',
    title: 'From automated applications to candidates in control',
    href: '/work/candidate-matching/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'Candidates were sending more applications than ever and hearing back less. Research with 31 candidates and 102 survey answers showed why automation was hurting matches. Leadership stopped AutoApply on offers posted by employers.',
    stat: { value: '77% → 92%', label: 'candidate satisfaction with matching, April 2025 to November 2026, a team result' },
    role: 'Staff Product Designer. Led discovery and the design of the new experience.',
    skills: ['Discovery','Service design','AI prototyping'],
    visual: 'Screenshot · Candidate matching',
  },
  {
    kind: 'card',
    title: 'Designing an AI voice agent, and knowing when not to scale it',
    href: '/work/ai-voice-agent/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'The AI agent reached candidates in under 5 minutes instead of 23 hours, but booked fewer meetings, 15% against 23%. Faster was not better, so I advocated for pausing it rather than scaling it.',
    role: 'Staff Product Designer. Designed the conversation and wrote the prompts, ran the tests and the candidate research.',
    skills: ['Conversational AI','Prompt design','AI prototyping'],
    visual: 'Screenshot · AI voice agent',
  },
  {
    kind: 'card',
    title: 'Making accessibility everyone’s job',
    href: '/work/accessibility/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'Accessibility depended on what each person happened to know. I turned it into a shared practice across four product squads and the teams around them.',
    role: 'Staff Product Designer. Started and led the accessibility practice across four squads.',
    skills: ['Accessibility','Design ops','Cross-team leadership'],
    visual: 'Screenshot · Accessibility practice',
  },
  {
    kind: 'row',
    title: 'Redesigning the information system behind 1,000+ daily orders',
    href: '/work/real-time-tracking/',
    rowMeta: 'Lead Product Designer · Team UX for Ekino · Transport and logistics',
  },
  {
    kind: 'row',
    title: 'From 10 to 80 clients, building the design foundations for growth',
    href: '/work/publisher-dashboard/',
    rowMeta: 'Head of Design · Poool · Media SaaS',
  },
  {
    kind: 'row',
    title: 'How we built Junipero, our open source design system',
    href: 'https://medium.com/uxenespanol/c%C3%B3mo-dise%C3%B1ar-un-design-system-as%C3%AD-creamos-nosotros-junipero-f0430548b394',
    rowMeta: 'Head of Design · Poool · Media SaaS',
    linkLabel: 'Read on Medium',
    external: true,
    lang: { code: 'es', name: 'Spanish' },
  },
];

// Spanish home page. Same order and links as above (links to case studies are rewritten to /es/ by the page).
export const workEs: WorkItem[] = [
  {
    kind: 'lead',
    title: 'De las candidaturas automáticas a candidatos con el control',
    href: '/es/proyectos/candidate-matching/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'Los candidatos enviaban más candidaturas que nunca y recibían menos respuestas. La investigación con 31 candidatos y 102 respuestas mostró por qué la automatización perjudicaba los matches. La dirección detuvo AutoApply en las ofertas publicadas por empresas.',
    stat: { value: '77 % → 92 %', label: 'satisfacción de los candidatos con el matching, de abril de 2025 a noviembre de 2026, un resultado de equipo' },
    role: 'Staff Product Designer. Lideré la investigación y el diseño de la nueva experiencia.',
    skills: ['Discovery','Diseño de servicio','Prototipado con IA'],
    visual: 'Captura · Matching de candidatos',
  },
  {
    kind: 'card',
    title: 'Diseñar un agente de voz con IA, y saber cuándo no escalarlo',
    href: '/es/proyectos/ai-voice-agent/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'El agente de IA contactaba a los candidatos en menos de 5 minutos en lugar de 23 horas, pero conseguía menos citas, 15 % frente a 23 %. Más rápido no era mejor, así que defendí pausarlo en lugar de escalarlo.',
    role: 'Staff Product Designer. Diseñé la conversación y escribí los prompts, e hice las pruebas y la investigación con candidatos.',
    skills: ['IA conversacional','Diseño de prompts','Prototipado con IA'],
    visual: 'Captura · Agente de voz con IA',
  },
  {
    kind: 'card',
    title: 'Hacer de la accesibilidad un trabajo de todos',
    href: '/es/proyectos/accessibility/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'La accesibilidad dependía de lo que cada persona supiera. La convertí en una práctica compartida por cuatro squads de producto y los equipos de su alrededor.',
    role: 'Staff Product Designer. Inicié y lideré la práctica de accesibilidad en cuatro squads.',
    skills: ['Accesibilidad','Design ops','Liderazgo transversal'],
    visual: 'Captura · Práctica de accesibilidad',
  },
  {
    kind: 'row',
    title: 'Rediseñar el sistema de información detrás de más de 1.000 pedidos diarios',
    href: '/es/proyectos/real-time-tracking/',
    rowMeta: 'Lead Product Designer · Team UX para Ekino · Transporte y logística',
  },
  {
    kind: 'row',
    title: 'De 10 a 80 clientes, construir las bases de diseño para crecer',
    href: '/es/proyectos/publisher-dashboard/',
    rowMeta: 'Head of Design · Poool · SaaS para medios',
  },
  {
    kind: 'row',
    title: 'Cómo construimos Junipero, nuestro design system de código abierto',
    href: 'https://medium.com/uxenespanol/c%C3%B3mo-dise%C3%B1ar-un-design-system-as%C3%AD-creamos-nosotros-junipero-f0430548b394',
    rowMeta: 'Head of Design · Poool · SaaS para medios',
    linkLabel: 'Leer en Medium',
    external: true,
  },
];
