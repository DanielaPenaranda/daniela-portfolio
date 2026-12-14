# Portfolio · estado y pendientes

Última actualización: 13 de diciembre de 2026. Plazo: miércoles 16 de diciembre, por la tarde.

## Dónde está todo

- **Repositorio:** github.com/DanielaPenaranda/daniela-portfolio (Astro, desplegado en Vercel, proyecto "danielapenaranda").
- **Ramas:**
  - `main`: web publicada en inglés y español → https://danielapenaranda.design (antes danielapenaranda.vercel.app)
  - `es`: inglés + español con selector de idioma → https://danielapenaranda-git-es-daniela-penaranda-s-projects.vercel.app/es/ (se fusiona en `main` solo cuando Daniela lo apruebe).
  - `visual`: laboratorio visual (direcciones A, B, C, D, E con selector abajo a la izquierda). Exploración descartada salvo D; no se fusiona.
- **Fuente de verdad:** el código. El canvas "Portfolio v3" está congelado como archivo (última actualización: sub-barra de los casos).
- **Design system** (artefacto e7ebcac3…): desactualizado en selector de idioma, timeline nuevo, token `--muted-strong` y bloque "Hablemos" oscuro.

## Reglas que no se tocan

- Pixel perfect, accesible (WCAG 2.2 AA, teclado, lector de pantalla) y ecodiseñado (sin tipografías web, sin scripts de terceros, imágenes mínimas).
- Texto mínimo 16 px. Los textos de apoyo de 16 px van en `--muted-strong` (#3F434A); la navegación conserva `--muted`.
- No inventar métricas ni autoría. Las citas son literales; las traducciones, fieles y señaladas ("translated from French", "traducido del inglés"…).
- Nunca publicar capturas de Tableau. No nombrar la empresa de transporte (Ekino sí).
- No usar "brief". "Résumé" en inglés, "CV" en español. Nunca traducir ES↔EN de forma literal. Sin dos puntos a mitad de frase, pocos guiones.
- Las notas internas `<p class="pg-note">` se ocultan en producción (`withoutNotes`).

## Hecho hoy (13/12)

- Testimonios verificados contra sus fuentes: Justine, Oualid, Julien, Rémy (LinkedIn, FR), Mac (LinkedIn, manager: Home + caso de accesibilidad), Sébastien Brett (tarjeta de despedida, caso de accesibilidad), Jesús y Gustavo (originales en ES).
- Enlaces: LinkedIn (marcado "inglés" en ES), Medium (Junipero solo ES; dashboard Poool EN/ES), Gràffica.
- Logos en Speaking and teaching (SVG/PNG optimizados, tamaño óptico homogéneo), IUT Bordeaux Montaigne.
- Timeline: etapas pasadas rellenas y línea continua; etapa actual con anillo y línea de puntos.
- "Hablemos": bloque oscuro, botón "Copiar correo" (solo si el navegador lo permite), correo cortado en la @ en móvil. Sin sonrisa.
- Privacidad: quitada la frase sobre borrar correos.

## Pendientes

### De Daniela
- Reflexiones de los 4 casos y textos "My role".
- Cita de Jeremy Kalinowski: su cargo (opción A, frase sobre seniority, para la Home).
- Fuentes de las citas sin verificar: Aurélie Oudry, Maxime Moné, codirector de la empresa de transporte, Camille Fion, candidata.
- Charla BackSpace en Back Market (co-presentada con Yuna Orsini): fecha e idioma; marcar como interna. Sperientia: marcar como formación interna.
- CV en PDF (EN y ES), URLs de podcasts y grabaciones de charlas, foto de Dali, ilustraciones de los casos.
- ¿Cifra del 44 % del call center confirmada? (Notion dice "tbc").
- Los 7 logos de formación (INR, Shifta, UXER, Access42, IxDF, Opquast, W3C): ¿franja "Learning and certifications" en About?
- Revisión del tono en español. Aprobación para fusionar `es` en `main`.

### Siguiente trabajo
1. Contenidos y material visual de los casos de estudio.
2. Revisión de textos y enlaces.
3. Actualizar el design system (ver arriba).
4. Opcional: imágenes Open Graph por caso, hoja de impresión, cabeceras CSP.
5. Después, en el proyecto "Portafolio 2027": CV, LinkedIn y banner alineados con la web.
