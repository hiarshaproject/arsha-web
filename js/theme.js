/* ==========================================================================
   ARSHA PROJECT — Dark / Light Theme Manager
   Persists preference in localStorage and respects prefers-color-scheme
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'arsha_theme';

  function getInitialTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  }

  // Apply ASAP to prevent flash
  applyTheme(getInitialTheme());

  window.ArshaTheme = {
    get() {
      return document.documentElement.getAttribute('data-theme') || 'light';
    },
    toggle() {
      const next = this.get() === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
      return next;
    },
    init() {
      applyTheme(getInitialTheme());
      document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => this.toggle());
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => window.ArshaTheme.init());
})();
