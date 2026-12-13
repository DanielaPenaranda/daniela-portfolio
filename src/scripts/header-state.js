// Only for browsers without CSS scroll-driven animations (older Safari, Firefox).
// Everywhere else the header turns sage and the case sub-bar appears with CSS alone.
if (!(window.CSS && CSS.supports('animation-timeline', 'scroll()'))) {
  const header = document.querySelector('header.nav');
  if (header) {
    header.classList.add('js-scroll');
    let ticking = false;
    const update = () => {
      ticking = false;
      header.classList.toggle('is-scrolled', window.scrollY > 64);
      header.classList.toggle('sub-on', window.scrollY > 350);
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}
