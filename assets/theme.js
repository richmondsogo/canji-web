/* Shared theme & sticky topbar controller for Canji Web (native DOM APIs only) */
(function () {
  const STORAGE_KEY = 'canji-site-theme';
  const root = document.documentElement;

  function applyTheme(mode) {
    if (mode === 'dark') {
      root.dataset.theme = 'dark';
    } else {
      delete root.dataset.theme;
    }
    const btn = document.getElementById('theme-btn');
    if (btn) {
      btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    }

    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      });
    }

    const topbar = document.getElementById('topbar');
    if (topbar && !topbar.classList.contains('always-visible')) {
      const syncScroll = () => {
        topbar.classList.toggle('scrolled', window.scrollY > 120);
      };
      window.addEventListener('scroll', syncScroll, { passive: true });
      syncScroll();
    }
  });
})();
