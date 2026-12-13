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
    summary: 'Candidates were sending more applications than ever and hearing back less. With the team, I fixed the base of the journey, then showed why automation was hurting matches. Leadership changed the product direction.',
    stat: { value: '77% → 83.5%', label: 'satisfaction across the matching experience in 2025, a team result' },
    role: 'Staff Product Designer. Led discovery and the design of the new experience.',
    visual: 'Screenshot · Candidate matching',
  },
  {
    kind: 'card',
    title: 'Knowing when an AI voice agent should stop',
    href: '/work/ai-voice-agent/',
    meta: 'OpenClassrooms · EdTech',
    summary: 'Candidates waited almost a day for a first call. The AI agent called in minutes, but booked fewer meetings. Faster was not better.',
    role: 'Staff Product Designer. Set the conversation design and the ethical guardrails, and ran the AI and user tests.',
    visual: 'Screenshot · AI voice agent',
  },
  {
    kind: 'card',
    title: 'Making accessibility everyone’s job',
    href: '/work/accessibility/',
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
    href: 'https://medium.com/poool-stories/designing-the-new-poool-dashboard-be3093b36c76',
    rowMeta: 'Head of Design · Poool · Media SaaS',
    linkLabel: 'Read on Medium',
    external: true,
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
