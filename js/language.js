/* ==========================================================================
   ARSHA PROJECT — Language Switcher (ID | EN)
   Persists preference in localStorage and broadcasts arsha:langchange
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'arsha_lang';

  function getInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
    return 'id'; // Default Indonesian per brief
  }

  function t(key, lang) {
    const active = lang || window.ArshaLang.get();
    const dict = (window.ARSHA_TRANSLATIONS && window.ARSHA_TRANSLATIONS[active]) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function loc(value, lang) {
    if (value && typeof value === 'object') {
      const active = lang || window.ArshaLang.get();
      return value[active] || value.id || value.en || '';
    }
    return value || '';
  }

  function applyTranslations(lang) {
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key, lang);
      if (val !== key) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key, lang);
      if (val !== key) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.dispatchEvent(new CustomEvent('arsha:langchange', { detail: { lang } }));
  }

  window.ArshaLang = {
    get() {
      return localStorage.getItem(STORAGE_KEY) || 'id';
    },
    set(lang) {
      if (lang !== 'id' && lang !== 'en') return;
      localStorage.setItem(STORAGE_KEY, lang);
      applyTranslations(lang);
    },
    t,
    loc,
    init() {
      const current = getInitialLang();
      applyTranslations(current);
      document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.set(btn.getAttribute('data-lang-btn'));
        });
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => window.ArshaLang.init());
})();
