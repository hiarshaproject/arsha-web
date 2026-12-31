/* ==========================================================================
   ARSHA PROJECT - Main Application Script
   Hero slideshow, testimonial carousel, scroll reveal,
   and dynamic catalog renderers wired to js/data.js
   ========================================================================== */

(function () {
  function rootPrefix() {
    return document.body.getAttribute('data-root') || '';
  }

  function resolvePath(path) {
    if (!path) return '';
    return path.startsWith('http') || path.startsWith('/') ? path : rootPrefix() + path;
  }

  function tagHtml(item) {
    const tag = window.ArshaLang.loc(item.tag);
    return tag ? `<span class="catalog-tag">${tag}</span>` : '';
  }

  /* ------------------------------------------------------------------------
     01. Hero Slideshow (01 / 04)
     ------------------------------------------------------------------------ */
  function initHeroSlideshow() {
    const hero = document.querySelector('[data-hero-slider]');
    if (!hero || !window.ARSHA_DATA) return;

    const slidesData = window.ARSHA_DATA.heroSlides;
    const slidesWrap = hero.querySelector('.hero-slides');
    const currentEl = hero.querySelector('[data-hero-current]');
    const totalEl = hero.querySelector('[data-hero-total]');
    const labelEl = hero.querySelector('[data-hero-label]');
    const progressEl = hero.querySelector('[data-hero-progress]');
    const prevBtn = hero.querySelector('[data-hero-prev]');
    const nextBtn = hero.querySelector('[data-hero-next]');

    slidesWrap.innerHTML = slidesData
      .map((slide, idx) => `
        <div class="hero-slide${idx === 0 ? ' active' : ''}">
          <img src="${resolvePath(slide.image)}" alt="${window.ArshaLang.loc(slide.alt)}" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
        </div>
      `)
      .join('');

    const slideEls = slidesWrap.querySelectorAll('.hero-slide');
    let index = 0;
    let timer = null;

    const updateUI = () => {
      slideEls.forEach((el, i) => el.classList.toggle('active', i === index));
      if (currentEl) currentEl.textContent = String(index + 1).padStart(2, '0');
      if (totalEl) totalEl.textContent = String(slidesData.length).padStart(2, '0');
      if (labelEl) labelEl.textContent = window.ArshaLang.loc(slidesData[index].label);
      if (progressEl) progressEl.style.width = `${((index + 1) / slidesData.length) * 100}%`;
    };

    const goTo = (nextIdx) => {
      index = (nextIdx + slidesData.length) % slidesData.length;
      updateUI();
    };

    const restartAuto = () => {
      clearInterval(timer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => goTo(index + 1), 6500);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); restartAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); restartAuto(); });

    updateUI();
    restartAuto();
    document.addEventListener('arsha:langchange', updateUI);
  }

  /* ------------------------------------------------------------------------
     02. Invitation Templates Renderer
     Pratinjau di kartu adalah website undangannya langsung (iframe),
     diambil dari previewUrl di data.js.
     ------------------------------------------------------------------------ */
  function renderInvitations() {
    const container = document.getElementById('invitation-grid');
    if (!container || !window.ARSHA_DATA) return;

    container.innerHTML = window.ARSHA_DATA.invitationTemplates
      .map((tpl) => {
        const lang = window.ArshaLang.get();
        const waMsg = lang === 'en'
          ? `Hello Arsha Project, I would like to order the "${tpl.name}" digital wedding invitation template.`
          : `Halo Arsha Project, saya tertarik memesan template undangan digital "${tpl.name}".`;

        const preview = tpl.previewUrl
          ? `<iframe src="${tpl.previewUrl}" title="Pratinjau ${tpl.name}" loading="lazy" scrolling="no" tabindex="-1" aria-hidden="true"></iframe>`
          : `<img src="${resolvePath(tpl.image)}" alt="${tpl.name}" loading="lazy" decoding="async" />`;

        return `
          <article class="invitation-card reveal is-visible">
            <div class="invitation-preview theme-${tpl.theme}">
              <div class="invitation-preview-frame">${preview}</div>
              ${tpl.bestseller ? `<span class="badge-bestseller">${window.ArshaLang.t('common.bestseller')}</span>` : ''}
            </div>
            <div class="invitation-body">
              <div class="catalog-meta-row">
                <span class="invitation-tier">${window.ArshaLang.loc(tpl.tier)}</span>
                <span class="catalog-price">${tpl.price}</span>
              </div>
              <h3 class="invitation-title">${tpl.name}</h3>
              <p class="invitation-desc">${window.ArshaLang.loc(tpl.desc)}</p>
              <div class="invitation-actions">
                <button type="button" class="btn btn-outline" data-demo-open="${tpl.previewUrl || ''}" data-demo-name="${tpl.name}">${window.ArshaLang.t('common.view_demo')}</button>
                <a class="btn btn-primary" href="${window.ArshaNav.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer">${window.ArshaLang.t('common.order_now')}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     03. Demo Undangan Langsung (modal)
     Modal dibuat otomatis, tidak perlu tambahan di HTML.
     ------------------------------------------------------------------------ */
  function initInvitationDemo() {
    if (!document.getElementById('invitation-grid')) return;

    let modal = document.getElementById('demo-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'demo-modal';
      modal.id = 'demo-modal';
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-label', 'Demo undangan');
      modal.innerHTML = `
        <div class="demo-modal-backdrop" data-demo-close></div>
        <div class="demo-modal-box">
          <div class="demo-modal-head">
            <span class="demo-modal-title" id="demo-title">Demo Undangan</span>
            <div class="demo-modal-actions">
              <a class="demo-modal-link" id="demo-open-full" href="#" target="_blank" rel="noopener noreferrer">Buka Penuh</a>
              <button type="button" class="demo-modal-close" data-demo-close aria-label="Tutup demo">&times;</button>
            </div>
          </div>
          <iframe class="demo-modal-frame" id="demo-frame" title="Demo undangan langsung"></iframe>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const frame = modal.querySelector('#demo-frame');
    const title = modal.querySelector('#demo-title');
    const openFull = modal.querySelector('#demo-open-full');

    const open = (url, name) => {
      if (!url) return;
      frame.src = url;
      title.textContent = name || 'Demo Undangan';
      openFull.href = url;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    };

    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      frame.src = 'about:blank';
    };

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-demo-open]');
      if (btn) open(btn.getAttribute('data-demo-open'), btn.getAttribute('data-demo-name'));
      if (e.target.closest('[data-demo-close]')) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  /* ------------------------------------------------------------------------
     04. Seserahan Collection Renderer (wedding.html)
     ------------------------------------------------------------------------ */
  function renderSeserahanCatalog() {
    const container = document.getElementById('seserahan-catalog');
    if (!container || !window.ARSHA_DATA) return;

    const lang = window.ArshaLang.get();
    container.innerHTML = window.ARSHA_DATA.seserahanCollection
      .map((item) => {
        const name = window.ArshaLang.loc(item.name);
        const waMsg = lang === 'en'
          ? `Hello Arsha Project, I would like to inquire about the "${name}" seserahan package.`
          : `Halo Arsha Project, saya ingin bertanya tentang koleksi seserahan "${name}".`;
        return `
          <article class="catalog-card">
            <div class="catalog-media">
              <img src="${resolvePath(item.image)}" alt="${name}" loading="lazy" decoding="async" />
              ${tagHtml(item)}
            </div>
            <div class="catalog-body">
              <div class="catalog-meta-row">
                <h3 class="catalog-title">${name}</h3>
              </div>
              <span class="catalog-price">${window.ArshaLang.loc(item.price)}</span>
              <p class="catalog-desc">${window.ArshaLang.loc(item.desc)}</p>
              <div class="catalog-footer">
                <a class="btn btn-primary btn-sm" href="${window.ArshaNav.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer">${window.ArshaLang.t('common.order_now')}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     05. Mug Catalog (gifts-custom.html)
     ------------------------------------------------------------------------ */
  function renderMugCatalog() {
    const container = document.getElementById('mug-catalog');
    if (!container || !window.ARSHA_DATA) return;

    const lang = window.ArshaLang.get();
    container.innerHTML = window.ARSHA_DATA.mugProducts
      .map((item) => {
        const name = window.ArshaLang.loc(item.name);
        const colorName = window.ArshaLang.loc(item.colorName);
        const label = colorName ? `${name} (${colorName})` : name;
        const waMsg = lang === 'en'
          ? `Hello Arsha Project, I would like to order "${label}".`
          : `Halo Arsha Project, saya ingin memesan "${label}".`;
        return `
          <article class="catalog-card">
            <div class="catalog-media">
              <img src="${resolvePath(item.image)}" alt="${name}" loading="lazy" decoding="async" />
              ${tagHtml(item)}
            </div>
            <div class="catalog-body">
              <div class="catalog-meta-row">
                <h3 class="catalog-title">${name}</h3>
                <span class="catalog-price">${item.price}</span>
              </div>
              <p class="catalog-desc">${window.ArshaLang.loc(item.desc)}</p>
              <div class="catalog-footer">
                <a class="btn btn-primary btn-sm" href="${window.ArshaNav.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer">${window.ArshaLang.t('common.order_now')}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     06. Mug Personalizer Studio (gifts-custom.html)
     Foto pratinjau diambil dari mugStudio di data.js,
     terpisah dari mugProducts.
     ------------------------------------------------------------------------ */
  function initMugStudio() {
    const studio = document.getElementById('mug-studio');
    if (!studio || !window.ARSHA_DATA) return;

    const imgEl = document.getElementById('studio-mug-img');
    const previewName = document.getElementById('studio-preview-name');
    const previewSub = document.getElementById('studio-preview-sub');
    const inputName = document.getElementById('studio-input-name');
    const inputSub = document.getElementById('studio-input-sub');
    const orderBtn = document.getElementById('studio-order-btn');

    if (!previewName || !previewSub || !inputName || !inputSub || !orderBtn) return;

    const config = window.ARSHA_DATA.mugStudio || {};
    const defaultName = config.defaultName || 'Arsha & Simple';
    const defaultSub = config.defaultSub || '2026';

    if (imgEl && config.image) {
      imgEl.src = resolvePath(config.image);
    }

    const sync = () => {
      const nameVal = inputName.value.trim() || defaultName;
      const subVal = inputSub.value.trim() || defaultSub;

      previewName.textContent = nameVal;
      previewSub.textContent = subVal;

      const lang = window.ArshaLang.get();
      const waMsg = lang === 'en'
        ? `Hello Arsha Project, I would like to order a Custom Mug:\n• Left Mug Text: ${nameVal}\n• Right Mug Text: ${subVal}`
        : `Halo Arsha Project, saya ingin memesan Customized Mug:\n• Teks Mug Kiri: ${nameVal}\n• Teks Mug Kanan: ${subVal}`;
      orderBtn.setAttribute('href', window.ArshaNav.buildWhatsAppUrl(waMsg));
    };

    inputName.addEventListener('input', sync);
    inputSub.addEventListener('input', sync);
    document.addEventListener('arsha:langchange', sync);
    sync();
  }

  /* ------------------------------------------------------------------------
     07. Content Creation Packages (visual-content.html)
     ------------------------------------------------------------------------ */
  function renderContentPackages() {
    const container = document.getElementById('content-packages');
    if (!container || !window.ARSHA_DATA) return;

    const lang = window.ArshaLang.get();
    container.innerHTML = window.ARSHA_DATA.contentPackages
      .map((pkg) => {
        const title = window.ArshaLang.loc(pkg.title);
        const waMsg = lang === 'en'
          ? `Hello Arsha Project, I would like to inquire about the "${title}" content creation package.`
          : `Halo Arsha Project, saya ingin bertanya tentang paket "${title}".`;
        return `
          <article class="catalog-card">
            <div class="catalog-media" style="aspect-ratio: 4 / 3;">
              <img src="${resolvePath(pkg.image)}" alt="${title}" loading="lazy" decoding="async" />
              ${tagHtml(pkg)}
            </div>
            <div class="catalog-body">
              <span class="catalog-price">${window.ArshaLang.loc(pkg.price)}</span>
              <h3 class="catalog-title">${title}</h3>
              <p class="catalog-desc">${window.ArshaLang.loc(pkg.desc)}</p>
              <div class="catalog-footer">
                <a class="btn btn-primary btn-sm" href="${window.ArshaNav.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer">${window.ArshaLang.t('common.ask_wa')}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     08. Editorial Testimonial Carousel
     ------------------------------------------------------------------------ */
  function initTestimonials() {
    const wrap = document.querySelector('[data-testimonials]');
    if (!wrap || !window.ARSHA_DATA) return;

    const list = window.ARSHA_DATA.testimonials;
    const viewport = wrap.querySelector('.testimonial-viewport');
    const dotsWrap = wrap.querySelector('.testimonial-dots');
    const prevBtn = wrap.querySelector('[data-testi-prev]');
    const nextBtn = wrap.querySelector('[data-testi-next]');

    let current = 0;
    let timer = null;

    const render = () => {
      viewport.innerHTML = list
        .map((item, idx) => `
          <figure class="testimonial-slide${idx === current ? ' active' : ''}">
            <div class="testimonial-quote-mark" aria-hidden="true">“</div>
            <blockquote class="testimonial-quote">${window.ArshaLang.loc(item.quote)}</blockquote>
            <figcaption class="testimonial-author">
              <span class="testimonial-author-name">${item.name}</span>
              <span class="testimonial-author-meta">${window.ArshaLang.loc(item.service)}</span>
            </figcaption>
          </figure>
        `)
        .join('');

      dotsWrap.innerHTML = list
        .map((_, idx) => `<button type="button" class="testimonial-dot${idx === current ? ' active' : ''}" aria-label="Show testimonial ${idx + 1}" data-dot="${idx}"></button>`)
        .join('');

      dotsWrap.querySelectorAll('.testimonial-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          current = parseInt(dot.getAttribute('data-dot'), 10);
          syncActive();
          restart();
        });
      });
    };

    const syncActive = () => {
      viewport.querySelectorAll('.testimonial-slide').forEach((s, i) => s.classList.toggle('active', i === current));
      dotsWrap.querySelectorAll('.testimonial-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    };

    const step = (delta) => {
      current = (current + delta + list.length) % list.length;
      syncActive();
    };

    const restart = () => {
      clearInterval(timer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => step(1), 6200);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => { step(-1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { step(1); restart(); });

    render();
    restart();
    document.addEventListener('arsha:langchange', render);
  }

  /* ------------------------------------------------------------------------
     09. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroSlideshow();
    renderInvitations();
    initInvitationDemo();
    renderSeserahanCatalog();
    renderMugCatalog();
    initMugStudio();
    renderContentPackages();
    initTestimonials();
    initScrollReveal();

    document.addEventListener('arsha:langchange', () => {
      renderInvitations();
      renderSeserahanCatalog();
      renderMugCatalog();
      renderContentPackages();
    });
  });
})();
