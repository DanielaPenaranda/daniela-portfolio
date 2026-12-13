// Copy the email address. Shown only when the Clipboard API is available; the mailto link stays as the fallback.
for (const b of document.querySelectorAll('.copy-email')) {
  if (!navigator.clipboard) continue;
  b.hidden = false;
  const label = b.querySelector('.ce-label'), status = b.nextElementSibling, initial = label.textContent;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.email); } catch { return; }
    b.style.minWidth = b.offsetWidth + 'px'; // keep the width so nothing next to it moves
    label.textContent = b.dataset.done; b.classList.add('is-done'); status.textContent = b.dataset.msg;
    setTimeout(() => { label.textContent = initial; b.classList.remove('is-done'); status.textContent = ''; }, 2500);
  });
}
