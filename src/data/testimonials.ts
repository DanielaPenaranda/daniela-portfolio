// Testimonials. Quotes are never edited. `translated` adds "translated from <language>" after the role,
// except where Daniela decided otherwise.
export interface Testimonial { quote: string; name: string; role: string; translated?: string }

export const homeTestimonials: Testimonial[] = [
  { quote: 'She has a rare instinct for asking the question that matters: is this really worth building? She never took the existing features for granted.', name: 'Justine Adam', role: 'Senior Engineering Manager, OpenClassrooms' },
  { quote: 'What I value most is how she challenges the product: with rigor, clarity and a lot of kindness.', name: 'Oualid Abderrazek', role: 'CTO, OpenClassrooms, AI Product Strategist' },
  { quote: 'Your monthly analyses became our compass. Every month we knew where our candidates were stuck, and why.', name: 'Julien Bousquet', role: 'Product Director, OpenClassrooms', translated: 'French' },
  { quote: 'She challenges proposals with clear, direct and always constructive feedback, while staying focused on solutions. Her high standards for quality, consistency and accessibility really move topics forward without slowing teams down.', name: 'Rémy Poncelet', role: 'Product Marketing Manager, OpenClassrooms', translated: 'French' },
  { quote: 'She became our Accessibility Champion and helped the other designers grow.', name: 'Mac Oosthuizen', role: 'Lead UX Designer, OpenClassrooms' },
  { quote: 'Through many design thinking workshops, she helped us turn complex, scattered things into simple ideas that everyone understood and could act on. The results were always there.', name: 'Maxime Moné', role: 'Co-founder of Poool', translated: 'French' },
];
