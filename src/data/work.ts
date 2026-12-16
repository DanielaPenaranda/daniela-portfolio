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
  role?: string;
  skills?: string[];      // cards: skills shown as tags, the role goes in the meta line
  visual?: string;
  cover?: string;         // card cover image base name in /media (600 and 1200 webp)        // cards: placeholder label until the real image
  rowMeta?: string;       // rows: Role · Company · Sector
  linkLabel?: string;     // default "Read the case"
  external?: boolean;
  lang?: { code: string; name?: string };
}

export const work: WorkItem[] = [
  {
    kind: 'lead',
    title: 'From sending more applications to giving candidates back control',
    href: '/work/candidate-matching/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'More automatic applications did not give students more opportunities. I led the team to question them.',
    stat: { value: '77% → 92%', label: 'candidate satisfaction with matching' },
    role: 'Staff Product Designer. Led discovery and the design of the new experience.',
    skills: ['Product strategy','Discovery','AI prototyping'],
    visual: 'Screenshot · Candidate matching',
    cover: 'card-matching-v4',
  },
  {
    kind: 'card',
    title: 'Designing an AI voice agent, and knowing when not to scale it',
    href: '/work/ai-voice-agent/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'An AI agent called within minutes but booked fewer meetings. I helped give it a new direction instead of scaling it.',
    role: 'Staff Product Designer. Designed the conversation and wrote the prompts, ran the tests and the candidate research.',
    skills: ['Responsible AI','Conversational design','User research'],
    visual: 'Screenshot · AI voice agent',
    cover: 'card-voice',
  },
  {
    kind: 'card',
    title: 'Making accessibility everyone’s job',
    href: '/work/accessibility/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'A ten-month plan that turned accessibility into a shared practice across four product squads, Marketing and learning designers.',
    role: 'Staff Product Designer. Started and led the accessibility practice across four squads and beyond.',
    skills: ['Accessibility strategy','Design systems','Cross-team leadership'],
    visual: 'Screenshot · Accessibility practice',
    cover: 'card-a11y',
  },
  {
    kind: 'row',
    title: 'Redesigning the information system behind 1,000+ daily orders',
    href: '/work/real-time-tracking/',
    rowMeta: 'Lead Product Designer · Team UX for Ekino · Transport and logistics',
    skills: ['Service design','User research','Design systems'],
  },
  {
    kind: 'row',
    title: 'From 10 to 80 clients, building the design foundations for growth',
    href: '/work/publisher-dashboard/',
    rowMeta: 'Head of Design · Poool · Media\u00A0SaaS',

    skills: ['Design leadership','User research','B2B SaaS'],
  },
  {
    kind: 'row',
    title: 'How we built Junipero, our open source design system',
    href: 'https://medium.com/uxenespanol/c%C3%B3mo-dise%C3%B1ar-un-design-system-as%C3%AD-creamos-nosotros-junipero-f0430548b394',
    rowMeta: 'Head of Design · Poool · Media\u00A0SaaS',
    linkLabel: 'Read on Medium in Spanish',
    external: true,
    lang: { code: 'es' },
    skills: ['Design systems','Design leadership','Design Ops'],
  },
];

// Spanish home page. Same order and links as above (links to case studies are rewritten to /es/ by the page).
export const workEs: WorkItem[] = [
  {
    kind: 'lead',
    title: 'De enviar más candidaturas a devolver el control a las personas',
    href: '/es/proyectos/candidate-matching/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Más candidaturas automáticas no daban más oportunidades a los estudiantes. Llevé al equipo a cuestionarlas.',
    stat: { value: '77 % → 92 %', label: 'satisfacción de los candidatos con el matching' },
    role: 'Staff Product Designer. Lideré la investigación y el diseño de la nueva experiencia.',
    skills: ['Estrategia de producto','Discovery','Prototipado con IA'],
    visual: 'Captura · Matching de candidatos',
    cover: 'card-matching-v4',
  },
  {
    kind: 'card',
    title: 'Diseñar un agente de voz con IA, y saber cuándo no escalarlo',
    href: '/es/proyectos/ai-voice-agent/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Un agente de IA llamaba en minutos, pero conseguía menos citas. Contribuí a darle una nueva dirección en lugar de escalarlo.',
    role: 'Staff Product Designer. Diseñé la conversación y escribí los prompts, e hice las pruebas y la investigación con candidatos.',
    skills: ['IA responsable','Diseño conversacional','Investigación con usuarios'],
    visual: 'Captura · Agente de voz con IA',
    cover: 'card-voice',
  },
  {
    kind: 'card',
    title: 'Hacer de la accesibilidad un trabajo de todos',
    href: '/es/proyectos/accessibility/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Un plan de diez meses para convertir la accesibilidad en una práctica compartida por cuatro squads de producto, Marketing y learning designers.',
    role: 'Staff Product Designer. Inicié y lideré la práctica de accesibilidad en cuatro squads y más allá.',
    skills: ['Estrategia de accesibilidad','Design systems','Liderazgo transversal'],
    visual: 'Captura · Práctica de accesibilidad',
    cover: 'card-a11y',
  },
  {
    kind: 'row',
    title: 'Rediseñar el sistema de información detrás de más de 1.000 pedidos diarios',
    href: '/es/proyectos/real-time-tracking/',
    rowMeta: 'Lead Product Designer · Team UX para Ekino · Transporte y logística',
    skills: ['Diseño de servicios','Investigación con usuarios','Design systems'],
  },
  {
    kind: 'row',
    title: 'De 10 a 80 clientes, construir las bases de diseño para crecer',
    href: '/es/proyectos/publisher-dashboard/',
    rowMeta: 'Head of Design · Poool · SaaS para medios',

    skills: ['Liderazgo de diseño','Investigación con usuarios','SaaS B2B'],
  },
  {
    kind: 'row',
    title: 'Cómo construimos Junipero, nuestro design system de código abierto',
    href: 'https://medium.com/uxenespanol/c%C3%B3mo-dise%C3%B1ar-un-design-system-as%C3%AD-creamos-nosotros-junipero-f0430548b394',
    rowMeta: 'Head of Design · Poool · SaaS para medios',
    linkLabel: 'Leer en Medium',
    external: true,
    skills: ['Design systems','Liderazgo de diseño','Design Ops'],
  },
];
