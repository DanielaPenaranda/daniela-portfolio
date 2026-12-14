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
  visual?: string;        // cards: placeholder label until the real image
  rowMeta?: string;       // rows: Role · Company · Sector
  linkLabel?: string;     // default "Read the case"
  external?: boolean;
  lang?: { code: string; name: string };
}

export const work: WorkItem[] = [
  {
    kind: 'lead',
    title: 'Rethinking candidate matching, from sending more applications to giving people back control',
    href: '/work/candidate-matching/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Students looking for a company for their training were sending more applications without finding more opportunities. I helped the team question the role of automation in the job search.',
    stat: { value: '77% → 92%', label: 'candidate satisfaction with matching, April 2025 to November 2026' },
    role: 'Staff Product Designer. Led discovery and the design of the new experience.',
    skills: ['Product strategy','Discovery','Service design','AI prototyping'],
    visual: 'Screenshot · Candidate matching',
  },
  {
    kind: 'card',
    title: 'Designing an AI voice agent, and knowing when not to scale it',
    href: '/work/ai-voice-agent/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'An AI agent called candidates within minutes but booked fewer meetings. I helped the team decide to pause it rather than scale it.',
    role: 'Staff Product Designer. Designed the conversation and wrote the prompts, ran the tests and the candidate research.',
    skills: ['Responsible AI','Conversational design','Prompt design','User research'],
    visual: 'Screenshot · AI voice agent',
  },
  {
    kind: 'card',
    title: 'Making accessibility everyone’s job',
    href: '/work/accessibility/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'A ten-month plan that turned accessibility into a shared practice across four product squads.',
    role: 'Staff Product Designer. Started and led the accessibility practice across four squads.',
    skills: ['Accessibility strategy','Design systems','Design ops','Cross-team leadership'],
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
    title: 'Repensar el matching de candidatos, de enviar más candidaturas a devolver el control a las personas',
    href: '/es/proyectos/candidate-matching/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Los estudiantes que buscaban una empresa para su formación enviaban más candidaturas sin encontrar más oportunidades. Ayudé al equipo a cuestionar el papel de la automatización en la búsqueda de empleo.',
    stat: { value: '77 % → 92 %', label: 'satisfacción de los candidatos con el matching, de abril de 2025 a noviembre de 2026' },
    role: 'Staff Product Designer. Lideré la investigación y el diseño de la nueva experiencia.',
    skills: ['Estrategia de producto','Discovery','Diseño de servicio','Prototipado con IA'],
    visual: 'Captura · Matching de candidatos',
  },
  {
    kind: 'card',
    title: 'Diseñar un agente de voz con IA, y saber cuándo no escalarlo',
    href: '/es/proyectos/ai-voice-agent/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Un agente de IA llamaba a los candidatos en minutos, pero conseguía menos citas. Contribuí a la decisión de pausarlo en lugar de escalarlo.',
    role: 'Staff Product Designer. Diseñé la conversación y escribí los prompts, e hice las pruebas y la investigación con candidatos.',
    skills: ['IA responsable','Diseño conversacional','Diseño de prompts','Investigación con usuarios'],
    visual: 'Captura · Agente de voz con IA',
  },
  {
    kind: 'card',
    title: 'Hacer de la accesibilidad un trabajo de todos',
    href: '/es/proyectos/accessibility/',
    meta: 'Staff Product Designer · OpenClassrooms · EdTech',
    summary: 'Un plan de diez meses para convertir la accesibilidad en una práctica compartida por cuatro squads de producto.',
    role: 'Staff Product Designer. Inicié y lideré la práctica de accesibilidad en cuatro squads.',
    skills: ['Estrategia de accesibilidad','Design systems','Design ops','Liderazgo transversal'],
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
