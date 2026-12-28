/* ==========================================================================
   ARSHA PROJECT — Navigation & Reusable Helpers
   Sticky transparent-to-solid header, mobile drawer, WhatsApp URL builder
   ========================================================================== */

(function () {
  function buildWhatsAppUrl(message) {
    const number = (window.ARSHA_DATA && window.ARSHA_DATA.business.whatsappNumber) || '6281234567890';
    const text = message || (window.ArshaLang && window.ArshaLang.get() === 'en'
      ? 'Hello Arsha Project, I would like to inquire about your services.'
      : 'Halo Arsha Project, saya ingin berkonsultasi mengenai layanan Anda.');
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  function initHeader() {
    const header = document.querySelector('.site-header');
    const waFloat = document.querySelector('.wa-float');
    const footer = document.querySelector('.site-footer');
    if (!header && !waFloat) return;

    const isOverHero = header && header.classList.contains('over-hero');
    const onScroll = () => {
      const y = window.scrollY;
      if (isOverHero) {
        header.classList.toggle('scrolled', y > 56);
      }
      if (waFloat) {
        const showThreshold = isOverHero ? 360 : 80;
        const nearFooter = footer
          ? footer.getBoundingClientRect().top < window.innerHeight - 60
          : false;
        waFloat.classList.toggle('is-visible', y > showThreshold && !nearFooter);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  function initMobileDrawer() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('no-scroll', open);
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
    });
  }

  function initWhatsAppLinks() {
    const update = () => {
      document.querySelectorAll('[data-wa-link]').forEach((el) => {
        const customMsg = el.getAttribute('data-wa-message');
        const msgId = el.getAttribute('data-wa-id');
        const msgEn = el.getAttribute('data-wa-en');
        const lang = window.ArshaLang ? window.ArshaLang.get() : 'id';
        const message = customMsg || (lang === 'en' ? msgEn : msgId) || undefined;
        el.setAttribute('href', buildWhatsAppUrl(message));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      });
    };

    update();
    document.addEventListener('arsha:langchange', update);
  }

  window.ArshaNav = {
    buildWhatsAppUrl,
    init() {
      initHeader();
      initMobileDrawer();
      initWhatsAppLinks();
    }
  };

  document.addEventListener('DOMContentLoaded', () => window.ArshaNav.init());
})();
