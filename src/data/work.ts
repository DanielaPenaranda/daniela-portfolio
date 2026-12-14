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
  role?: string;          // cards: "My role." line
  visual?: string;        // cards: placeholder label until the real image
  skills?: string[];      // cards: 2 or 3 key skills applied, shown as chips (same chip as the hero)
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
    skills: ['Product discovery', 'User research', 'Product strategy'],
    meta: 'OpenClassrooms · EdTech',
    summary: 'Candidates were sending more applications than ever and hearing back less. With the team, I fixed the base of the journey, then showed why automation was hurting matches. Leadership changed the product direction.',
    stat: { value: '77% → 83.5%', label: 'satisfaction across the matching experience in 2025, a team result' },
    role: 'Staff Product Designer. Led discovery and the design of the new experience.',
    visual: 'Screenshot · Candidate matching',
  },
  {
    kind: 'card',
    title: 'Knowing when an AI voice agent should stop',
    href: '/work/ai-voice-agent/',
    skills: ['AI product design', 'Conversation design', 'AI ethics'],
    meta: 'OpenClassrooms · EdTech',
    summary: 'Candidates waited almost a day for a first call. The AI agent called in minutes, but booked fewer meetings. Faster was not better.',
    role: 'Staff Product Designer. Set the conversation design and the ethical guardrails, and ran the AI and user tests.',
    visual: 'Screenshot · AI voice agent',
  },
  {
    kind: 'card',
    title: 'Making accessibility everyone’s job',
    href: '/work/accessibility/',
    skills: ['Accessibility', 'Design leadership', 'Workshops'],
    meta: 'OpenClassrooms · EdTech',
    summary: 'Accessibility depended on what each person happened to know. I turned it into a shared practice across four product squads and the teams around them.',
    role: 'Staff Product Designer. Started and led the accessibility practice across four squads.',
    visual: 'Screenshot · Accessibility practice',
  },
  {
    kind: 'row',
    title: 'Real-time tracking for 1,000+ daily orders',
    href: '/work/real-time-tracking/',
    rowMeta: 'Lead Product Designer · Team UX for Ekino · Transport and logistics',
  },
  {
    kind: 'row',
    title: 'From 10 to 80 clients with a new dashboard',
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
    skills: ['Product discovery', 'Investigación con usuarios', 'Estrategia de producto'],
    meta: 'OpenClassrooms · EdTech',
    summary: 'Los candidatos enviaban más candidaturas que nunca y recibían menos respuestas. Con el equipo arreglé la base del recorrido, y después demostré por qué la automatización perjudicaba los matches. La dirección cambió el rumbo del producto.',
    stat: { value: '77 % → 83,5 %', label: 'satisfacción con la experiencia de matching en 2025, un resultado de equipo' },
    role: 'Staff Product Designer. Lideré la investigación y el diseño de la nueva experiencia.',
    visual: 'Captura · Matching de candidatos',
  },
  {
    kind: 'card',
    title: 'Saber cuándo debe parar un agente de voz con IA',
    href: '/es/proyectos/ai-voice-agent/',
    skills: ['Diseño de producto con IA', 'Diseño conversacional', 'Ética de la IA'],
    meta: 'OpenClassrooms · EdTech',
    summary: 'Los candidatos esperaban casi un día para recibir una primera llamada. El agente de IA llamaba en minutos, pero conseguía menos citas. Más rápido no era mejor.',
    role: 'Staff Product Designer. Definí el diseño conversacional y los límites éticos, e hice las pruebas con la IA y con usuarios.',
    visual: 'Captura · Agente de voz con IA',
  },
  {
    kind: 'card',
    title: 'Hacer de la accesibilidad un trabajo de todos',
    href: '/es/proyectos/accessibility/',
    skills: ['Accesibilidad', 'Liderazgo de diseño', 'Talleres'],
    meta: 'OpenClassrooms · EdTech',
    summary: 'La accesibilidad dependía de lo que cada persona supiera. La convertí en una práctica compartida por cuatro squads de producto y los equipos de su alrededor.',
    role: 'Staff Product Designer. Inicié y lideré la práctica de accesibilidad en cuatro squads.',
    visual: 'Captura · Práctica de accesibilidad',
  },
  {
    kind: 'row',
    title: 'Seguimiento en tiempo real de más de 1.000 pedidos diarios',
    href: '/es/proyectos/real-time-tracking/',
    rowMeta: 'Lead Product Designer · Team UX para Ekino · Transporte y logística',
  },
  {
    kind: 'row',
    title: 'De 10 a 80 clientes con un nuevo panel',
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
