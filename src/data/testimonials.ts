// Testimonials. Quotes are never edited. `translated` adds "translated from <language>" after the role,
// except where Daniela decided otherwise.
export interface Testimonial { quote: string; name: string; role: string; translated?: string; key?: string } // key: words shown in bold on the home, quote unchanged

export const homeTestimonials: Testimonial[] = [
  { quote: 'What I value most is how she challenges the product: with rigour, clarity and a lot of kindness.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist', key: 'how she challenges the product' },
  { quote: 'She also has a rare instinct for asking the question that matters: is this really worth building? She never took the existing features for granted.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms', key: 'asking the question that matters' },
  { quote: 'She backs her ideas with research and working prototypes, and that is how she changes product decisions.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms · my manager', key: 'that is how she changes product decisions' },
];

// Spanish home page. Quotes translated into Spanish and labelled with their original language.
// PENDING: Daniela will send the Spanish originals where the quote was written in Spanish.
export const homeTestimonialsEs: Testimonial[] = [
  { quote: 'Lo que más valoro es cómo cuestiona el producto. Con rigor, claridad y mucha amabilidad.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist', translated: 'inglés', key: 'cómo cuestiona el producto' },
  { quote: 'Además, tiene un instinto poco común para hacer la pregunta que importa, ¿de verdad merece la pena construir esto? Nunca daba por sentadas las funcionalidades existentes.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms', translated: 'inglés', key: 'hacer la pregunta que importa' },
  { quote: 'Respalda sus ideas con investigación y prototipos funcionales, y así es como cambia las decisiones de producto.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms · mi manager', translated: 'inglés', key: 'así es como cambia las decisiones de producto' },
];
