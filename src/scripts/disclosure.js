// Language selector and mobile menu are <details> disclosures: native, keyboard ready.
// This adds what users expect from a popup: Escape closes it and returns focus to its button,
// a click outside closes it, and opening one closes the other.
const all = () => [...document.querySelectorAll('details.langsel, details.menu')];
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  for (const d of all()) if (d.open) { d.open = false; d.querySelector('summary')?.focus(); }
});
document.addEventListener('click', (e) => {
  for (const d of all()) if (d.open && !d.contains(e.target)) d.open = false;
});
for (const d of all()) d.addEventListener('toggle', () => {
  if (d.open) for (const o of all()) if (o !== d) o.open = false;
});
