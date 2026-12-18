const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** Keep native rendering aligned with the active theme. @returns {void} */
function syncTheme() {
  root.style.colorScheme = root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && preference.matches) ? 'dark' : 'light';
}
syncTheme();
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
