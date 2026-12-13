// Talks and podcasts on the Speaking and teaching page, newest first.
// url: add the recording or episode link when there is one. Rows without a url stay as plain text.
// titleLang: language of the original title. language: what the talk or episode was held in (ES, FR, EN).
export interface MediaItem { title: string; titleLang: string; gloss: string; where: string; date: string; language: string; url: string }

export const talks: MediaItem[] = [
  {
    "title": "Taller de ecodiseño digital",
    "titleLang": "es",
    "gloss": "Digital ecodesign workshop, with the new Web Sustainability Guidelines (WSG)",
    "where": "Ethical Shift, Seville",
    "date": "October 2025",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Diseño Ético y Sostenibilidad Digital",
    "titleLang": "es",
    "gloss": "Ethical design and digital sustainability",
    "where": "Universidad CEDIM, The School of Design, Mexico",
    "date": "July 2024",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Masterclass: Ecodiseño digital",
    "titleLang": "es",
    "gloss": "Masterclass on digital ecodesign",
    "where": "Píldoras UX · TribUX community",
    "date": "April 2024",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Más allá de los clichés del ecodiseño",
    "titleLang": "es",
    "gloss": "Beyond ecodesign clichés",
    "where": "BDX / IO, Bordeaux",
    "date": "November 2023",
    "language": "FR",
    "url": ""
  },
  {
    "title": "Comunidades éticas: organizarse para no hacer daño",
    "titleLang": "es",
    "gloss": "Ethical communities, organizing to do no harm",
    "where": "Reboot!",
    "date": "November 2023",
    "language": "FR",
    "url": ""
  },
  {
    "title": "Diseño ético e UX: experiencias responsables y sostenibles",
    "titleLang": "es",
    "gloss": "Ethical design and UX, responsible and sustainable experiences",
    "where": "Sperientia [studio+lab]",
    "date": "May 2023",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Pensar el diseño desde el punto de vista ético",
    "titleLang": "es",
    "gloss": "Thinking about design from an ethical point of view",
    "where": "CLAU · Latin American Congress of Accessibility and Usability",
    "date": "January 2023",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Diseñar experiencias hoy: ética y sostenibilidad",
    "titleLang": "es",
    "gloss": "Designing experiences today, ethics and sustainability",
    "where": "Diseño Ético Comunidad",
    "date": "June 2022",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Ética en el diseño UX",
    "titleLang": "es",
    "gloss": "Ethics in UX design",
    "where": "SocraTech",
    "date": "April 2022",
    "language": "ES",
    "url": ""
  },
  {
    "title": "La importancia del pensamiento crítico",
    "titleLang": "es",
    "gloss": "Why critical thinking matters",
    "where": "Cumbre de Comunidades, Technolatinas",
    "date": "December 2021",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Ética en UX: una perspectiva necesaria en Latinoamérica",
    "titleLang": "es",
    "gloss": "Ethics in UX, a needed perspective in Latin America",
    "where": "UX LATAM",
    "date": "November 2021",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Experiencias docentes: imaginar y construir futuros sociales más equitativos",
    "titleLang": "es",
    "gloss": "Teaching to imagine and build fairer social futures",
    "where": "BID · Bienal Iberoamericana de Diseño",
    "date": "November 2021",
    "language": "ES",
    "url": ""
  },
  {
    "title": "UX designer, le médiateur",
    "titleLang": "fr",
    "gloss": "The UX designer as mediator",
    "where": "BDX / IO, Bordeaux",
    "date": "November 2017",
    "language": "FR",
    "url": ""
  }
];

export const podcasts: MediaItem[] = [
  {
    "title": "Respons-habilidad, respuestas y habilidades",
    "titleLang": "es",
    "gloss": "Response-ability. A live panel on responsibility in design, recorded at Ethical Shift",
    "where": "Diseño y Diáspora",
    "date": "October 2025",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Qué es el ecodiseño digital",
    "titleLang": "es",
    "gloss": "What digital ecodesign is",
    "where": "Píldoras UX",
    "date": "April 2024",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Yo no soy el usuario... aprendamos UX",
    "titleLang": "es",
    "gloss": "I am not the user, let’s learn UX",
    "where": "Technolatinas",
    "date": "July 2023",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Diseño ético",
    "titleLang": "es",
    "gloss": "Ethical design",
    "where": "UX Rebels",
    "date": "September 2022",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Manifiesto ético y diseño digital",
    "titleLang": "es",
    "gloss": "An ethical manifesto for digital design",
    "where": "Píldoras UX",
    "date": "January 2022",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Conscientes y rebeldes",
    "titleLang": "es",
    "gloss": "Aware and rebellious",
    "where": "Diseño y Diáspora",
    "date": "October 2021",
    "language": "ES",
    "url": ""
  },
  {
    "title": "El diseño como herramienta de impacto social",
    "titleLang": "es",
    "gloss": "Design as a tool for social impact",
    "where": "Desnudando el UX",
    "date": "July 2021",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Cómo impacta la ética en el diseño de productos y servicios",
    "titleLang": "es",
    "gloss": "How ethics shapes product and service design",
    "where": "UXBS Podcast",
    "date": "April 2021",
    "language": "ES",
    "url": ""
  },
  {
    "title": "Educación en pandemia: perspectiva desde profesor y alumno",
    "titleLang": "es",
    "gloss": "Education in the pandemic, from teacher and student",
    "where": "Technolatinas",
    "date": "January 2021",
    "language": "ES",
    "url": ""
  }
];
