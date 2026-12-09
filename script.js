// Interactive theme switch and print button (no external dependencies).
const themeButton = document.getElementById('themeToggle');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
  themeButton.setAttribute('aria-pressed', String(dark));
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('portfolioTheme') || 'light'; } catch (error) { /* Local storage may be unavailable in file previews. */ }
applyTheme(savedTheme === 'dark');
themeButton.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('portfolioTheme', dark ? 'dark' : 'light'); } catch (error) { /* Theme still works for the current page. */ }
});
const printButton = document.getElementById('printButton');
if (printButton) printButton.addEventListener('click', () => window.print());
document.getElementById('year').textContent = new Date().getFullYear();
