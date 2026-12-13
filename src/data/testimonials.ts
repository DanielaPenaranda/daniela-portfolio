// Testimonials. Quotes are never edited. `translated` adds "translated from <language>" after the role,
// except where Daniela decided otherwise.
export interface Testimonial { quote: string; name: string; role: string; translated?: string }

export const homeTestimonials: Testimonial[] = [
  { quote: 'She also has a rare instinct for asking the question that matters: is this really worth building? She never took the existing features for granted.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms' },
  { quote: 'What I value most is how she challenges the product: with rigour, clarity and a lot of kindness.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist' },
  { quote: 'Your monthly analyses became our compass. Thanks to you, every month we knew where our candidates were getting stuck, and why.', name: 'Julien Bousquet', role: 'Product Director, OpenClassrooms', translated: 'French' },
  { quote: 'She knows how to challenge proposals with clear, direct and always constructive feedback, while staying very solution-oriented. Her high standards for quality, consistency and accessibility really move topics forward without slowing teams down.', name: 'Rémy Poncelet', role: 'Product Marketing Manager, OpenClassrooms', translated: 'French' },
  { quote: 'She backs her ideas with research and working prototypes, and that is how she changes product decisions.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms · my manager' },
  { quote: 'Through many design thinking workshops, she helped us turn complex, scattered things into simple ideas that everyone understood and could act on. The results were always there.', name: 'Maxime Moné', role: 'Co-founder of Poool', translated: 'French' },
];

// Spanish home page. Quotes translated into Spanish and labelled with their original language.
// PENDING: Daniela will send the Spanish originals where the quote was written in Spanish.
export const homeTestimonialsEs: Testimonial[] = [
  { quote: 'Además, tiene un instinto poco común para hacer la pregunta que importa, ¿de verdad merece la pena construir esto? Nunca daba por sentadas las funcionalidades existentes.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms', translated: 'inglés' },
  { quote: 'Lo que más valoro es cómo cuestiona el producto. Con rigor, claridad y mucha amabilidad.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist', translated: 'inglés' },
  { quote: 'Tus análisis mensuales se convirtieron en nuestra brújula. Gracias a ti, cada mes sabíamos dónde se atascaban nuestros candidatos, y por qué.', name: 'Julien Bousquet', role: 'Product Director, OpenClassrooms', translated: 'francés' },
  { quote: 'Sabe cuestionar las propuestas con un feedback claro, directo y siempre constructivo, sin dejar de estar muy orientada a soluciones. Su exigencia en calidad, coherencia y accesibilidad hace avanzar de verdad los temas sin frenar a los equipos.', name: 'Rémy Poncelet', role: 'Product Marketing Manager, OpenClassrooms', translated: 'francés' },
  { quote: 'Respalda sus ideas con investigación y prototipos funcionales, y así es como cambia las decisiones de producto.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms · mi manager', translated: 'inglés' },
  { quote: 'En muchos talleres de design thinking nos ayudó a convertir cosas complejas y dispersas en ideas sencillas que todos entendían y podían aplicar. Los resultados siempre estaban ahí.', name: 'Maxime Moné', role: 'Cofundador de Poool', translated: 'francés' },
];
