// "On this page" in case studies.
// 1. Marks the section being read with aria-current, so the reader always knows where they are.
//    The current section is the last one whose top has passed 30% of the window.
// 2. After a jump from the index, moves keyboard focus to the section title,
//    so screen readers announce where you landed and Tab continues from there.
// Under 1 KB, no library, only on case pages.

const links = [...document.querySelectorAll('.cs-aside .toc a[href^="#"]')];
const pairs = links
  .map((a) => {
    const heading = document.getElementById(a.getAttribute('href').slice(1));
    return [heading && heading.closest('section'), a, heading];
  })
  .filter((p) => p[0]);

if (pairs.length) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.3;
    let current = null;
    for (const [section, a] of pairs) if (section.getBoundingClientRect().top <= line) current = a;
    for (const l of links) {
      if (l === current) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();

  for (const [, a, heading] of pairs) {
    a.addEventListener('click', () => {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      // let the browser do the jump (it honours scroll-padding and reduced motion), then move focus
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    });
  }
}
