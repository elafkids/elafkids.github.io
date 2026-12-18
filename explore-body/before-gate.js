// Close the atlas's modal before the site parental gate opens for an external reference.
document.addEventListener('click', function (e) {
  const a = e.target.closest && e.target.closest('dialog[open] a[href]');
  if (!a) return;
  const to = new URL(a.href, location.href);
  if (to.origin !== location.origin) a.closest('dialog').close();
}, true);
