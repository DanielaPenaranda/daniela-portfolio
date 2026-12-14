// My path on the About page, newest first. The first step is the current one (filled dot).
export interface Step { when: string; title: string; text: string }
export const path: Step[] = [
  {
    "when": "2024 to today",
    "title": "Staff Product Designer and Accessibility referent · OpenClassrooms",
    "text": "An online education platform that trains people for new jobs. I design the enrollment journey, from orientation to candidate matching, with teams in France and the US. I also lead accessibility and our AI principles across the product team."
  },
  {
    "when": "2018 to 2024",
    "title": "Co-founder and Lead Product Designer · Team UX",
    "text": "A UX and product design studio in France that worked with startups, international groups and public institutions. I co-founded it and led product design for 20+ clients across 15 sectors. We specialised in ecodesign and accessible design, especially for complex digital products."
  },
  {
    "when": "2017 to 2020",
    "title": "Head of Design · Poool",
    "text": "A SaaS startup that builds dynamic paywalls for news media. I owned the design direction across the product. I rebuilt the structure of the publisher dashboard as we grew from 10 to 80 clients, and built Junipero, an open source design system, with the CTO."
  },
  {
    "when": "From 2014",
    "title": "UX/UI Designer · Moonda",
    "text": "A studio that builds digital products for its clients, among them Orange, John Deere, Bosch, New Balance and BMW. I helped make UX and reusable components part of its service offering."
  },
  {
    "when": "From 2003",
    "title": "Graphic design and art direction",
    "text": "Art director in advertising, then digital art director in Spain. That foundation gave me solid design fundamentals and clear communication."
  }
];

export const pathEs: Step[] = [
  { when: '2024 a hoy', title: 'Staff Product Designer y referente de accesibilidad · OpenClassrooms', text: 'Una plataforma de formación en línea que prepara a las personas para nuevos empleos. Diseño el recorrido de inscripción, de la orientación al matching con empresas, con equipos en Francia y Estados Unidos. También lidero la accesibilidad y nuestros principios de IA en el equipo de producto.' },
  { when: '2018 a 2024', title: 'Cofundadora y Lead Product Designer · Team UX', text: 'Un estudio de diseño UX y de producto en Francia, que trabajó con startups, grupos internacionales e instituciones públicas. Lo cofundé y lideré el diseño de producto para más de 20 clientes de 15 sectores. Nos especializamos en ecodiseño y diseño accesible, sobre todo en productos digitales complejos.' },
  { when: '2017 a 2020', title: 'Head of Design · Poool', text: 'Una startup SaaS que crea muros de pago dinámicos para medios de comunicación. Llevé la dirección de diseño de todo el producto. Rehíce la estructura del panel para editores mientras pasábamos de 10 a 80 clientes, y construí con el CTO Junipero, un design system de código abierto.' },
  { when: 'Desde 2014', title: 'Diseñadora UX/UI · Moonda', text: 'Un estudio que desarrolla productos digitales para sus clientes, entre ellos Orange, John Deere, Bosch, New Balance y BMW. Ayudé a que el UX y los componentes reutilizables formaran parte de su oferta.' },
  { when: 'Desde 2003', title: 'Diseño gráfico y dirección de arte', text: 'Directora de arte en publicidad y después directora de arte digital en España. Esa base me dio unos fundamentos de diseño sólidos y una comunicación clara.' },
];
