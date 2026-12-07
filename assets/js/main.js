(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  const themeToggle = document.querySelector('[data-theme-toggle]');
  let savedTheme = '';
  try { savedTheme = localStorage.getItem('adroit-ai-theme') || ''; } catch (_) { /* Storage can be unavailable in restricted browsing modes. */ }
  const setTheme = theme => {
    if (theme === 'ember') document.documentElement.dataset.colorTheme = 'ember';
    else delete document.documentElement.dataset.colorTheme;
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(theme === 'ember'));
      themeToggle.setAttribute('aria-label', theme === 'ember' ? 'Switch to original blue color theme' : 'Switch to Ember color theme');
      themeToggle.title = theme === 'ember' ? 'Switch to original blue color theme' : 'Switch to Ember color theme';
    }
  };
  setTheme(savedTheme === 'ember' ? 'ember' : 'original');
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.dataset.colorTheme === 'ember' ? 'original' : 'ember';
    setTheme(next);
    try { localStorage.setItem('adroit-ai-theme', next === 'ember' ? 'ember' : 'original'); } catch (_) { /* Theme remains active for this page view. */ }
  });
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 18);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    links?.classList.toggle('open', open);
  });
  links?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
    links.classList.remove('open');
  }));
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
