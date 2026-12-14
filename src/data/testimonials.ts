// Testimonials. Quotes are never edited. `translated` adds "translated from <language>" after the role,
// except where Daniela decided otherwise.
export interface Testimonial { quote: string; name: string; role: string; translated?: string; key?: string } // key: words shown in bold in lab option M, quote unchanged

export const homeTestimonials: Testimonial[] = [
  { quote: 'What I value most is how she challenges the product: with rigour, clarity and a lot of kindness.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist', key: 'how she challenges the product' },
  { quote: 'She also has a rare instinct for asking the question that matters: is this really worth building? She never took the existing features for granted.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms', key: 'asking the question that matters' },
  { quote: 'She backs her ideas with research and working prototypes, and that is how she changes product decisions.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms · my manager', key: 'that is how she changes product decisions' },
  { quote: 'She knows how to challenge proposals with clear, direct and always constructive feedback, while staying very solution-oriented. Her high standards for quality, consistency and accessibility really move topics forward without slowing teams down.', name: 'Rémy Poncelet', role: 'Product Marketing Manager, OpenClassrooms', translated: 'French', key: 'really move topics forward without slowing teams down' },
  { quote: 'Your monthly analyses became our compass. Thanks to you, every month we knew where our candidates were getting stuck, and why.', name: 'Julien Bousquet', role: 'Product Director, OpenClassrooms', translated: 'French', key: 'became our compass' },
  { quote: 'Through many design thinking workshops, she helped us turn complex, scattered things into simple ideas that everyone understood and could act on. The results were always there.', name: 'Maxime Moné', role: 'Co-founder of Poool', translated: 'French', key: 'turn complex, scattered things into simple ideas' },
];

// Spanish home page. Quotes translated into Spanish and labelled with their original language.
// PENDING: Daniela will send the Spanish originals where the quote was written in Spanish.
export const homeTestimonialsEs: Testimonial[] = [
  { quote: 'Lo que más valoro es cómo cuestiona el producto. Con rigor, claridad y mucha amabilidad.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist', translated: 'inglés', key: 'cómo cuestiona el producto' },
  { quote: 'Además, tiene un instinto poco común para hacer la pregunta que importa, ¿de verdad merece la pena construir esto? Nunca daba por sentadas las funcionalidades existentes.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms', translated: 'inglés', key: 'hacer la pregunta que importa' },
  { quote: 'Respalda sus ideas con investigación y prototipos funcionales, y así es como cambia las decisiones de producto.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms · mi manager', translated: 'inglés', key: 'así es como cambia las decisiones de producto' },
  { quote: 'Sabe cuestionar las propuestas con un feedback claro, directo y siempre constructivo, sin dejar de estar muy orientada a soluciones. Su exigencia en calidad, coherencia y accesibilidad hace avanzar de verdad los temas sin frenar a los equipos.', name: 'Rémy Poncelet', role: 'Product Marketing Manager, OpenClassrooms', translated: 'francés', key: 'hace avanzar de verdad los temas sin frenar a los equipos' },
  { quote: 'Tus análisis mensuales se convirtieron en nuestra brújula. Gracias a ti, cada mes sabíamos dónde se atascaban nuestros candidatos, y por qué.', name: 'Julien Bousquet', role: 'Product Director, OpenClassrooms', translated: 'francés', key: 'se convirtieron en nuestra brújula' },
  { quote: 'En muchos talleres de design thinking nos ayudó a convertir cosas complejas y dispersas en ideas sencillas que todos entendían y podían aplicar. Los resultados siempre estaban ahí.', name: 'Maxime Moné', role: 'Cofundador de Poool', translated: 'francés', key: 'convertir cosas complejas y dispersas en ideas sencillas' },
];
