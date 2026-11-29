(() => {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const saved = document.cookie.match(/(?:^|;\s*)theme=(light|dark)(?:;|$)/);
  let preference = saved ? saved[1] : null;

  function applyTheme() {
    const theme = preference || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector('.theme-toggle');
    if (button) button.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  applyTheme();
  system.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    button.hidden = false;
    applyTheme();
    button.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.cookie = 'theme=' + preference + '; path=/; max-age=31536000; SameSite=Lax';
      applyTheme();
    });
  });
})();
