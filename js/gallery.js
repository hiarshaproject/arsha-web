/* ==========================================================================
   ARSHA PROJECT — Interactive Masonry Gallery & Lightbox
   Supports category filtering without reload, keyboard & touch navigation
   ========================================================================== */

(function () {
  let activeCategory = 'all';
  let visibleItems = [];
  let currentIndex = 0;
  let rootPrefix = '';

  function resolvePath(path) {
    return path.startsWith('http') || path.startsWith('/') ? path : rootPrefix + path;
  }

  function getLightboxEl() {
    let lb = document.getElementById('arsha-lightbox');
    if (lb) return lb;

    lb = document.createElement('div');
    lb.id = 'arsha-lightbox';
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image preview lightbox');
    lb.innerHTML = `
      <span class="lightbox-counter" id="lb-counter">01 / 01</span>
      <button type="button" class="lightbox-close" id="lb-close" aria-label="Close lightbox">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      <button type="button" class="lightbox-prev" id="lb-prev" aria-label="Previous image">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <figure class="lightbox-figure">
        <img id="lb-img" src="" alt="" />
        <figcaption class="lightbox-caption">
          <div class="lightbox-caption-cat" id="lb-cat"></div>
          <div class="lightbox-caption-title" id="lb-title"></div>
        </figcaption>
      </figure>
      <button type="button" class="lightbox-next" id="lb-next" aria-label="Next image">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    `;
    document.body.appendChild(lb);

    lb.querySelector('#lb-close').addEventListener('click', closeLightbox);
    lb.querySelector('#lb-prev').addEventListener('click', () => stepLightbox(-1));
    lb.querySelector('#lb-next').addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });

    // Touch swipe support (hanya untuk lightbox)
    let touchStartX = 0;
    lb.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 48) stepLightbox(diff > 0 ? -1 : 1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });

    return lb;
  }

  function renderLightbox() {
    const lb = getLightboxEl();
    const item = visibleItems[currentIndex];
    if (!item) return;

    const img = lb.querySelector('#lb-img');
    img.src = resolvePath(item.image);
    img.alt = window.ArshaLang.loc(item.title);
    lb.querySelector('#lb-cat').textContent = window.ArshaLang.loc(item.caption);
    lb.querySelector('#lb-title').textContent = window.ArshaLang.loc(item.title);
    lb.querySelector('#lb-counter').textContent =
      `${String(currentIndex + 1).padStart(2, '0')} / ${String(visibleItems.length).padStart(2, '0')}`;
  }

  function openLightbox(itemId) {
    const idx = visibleItems.findIndex((i) => i.id === itemId);
    if (idx < 0) return;
    currentIndex = idx;
    renderLightbox();
    const lb = getLightboxEl();
    lb.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    const lb = document.getElementById('arsha-lightbox');
    if (lb) lb.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  function stepLightbox(delta) {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
    renderLightbox();
  }

  function renderGalleryGrid(container) {
    const allItems = (window.ARSHA_DATA && window.ARSHA_DATA.galleryItems) || [];
    const presetFilter = container.getAttribute('data-fixed-category');
    const limit = parseInt(container.getAttribute('data-limit') || '0', 10);

    let list = presetFilter
      ? allItems.filter((item) => item.category === presetFilter)
      : activeCategory === 'all'
        ? allItems
        : allItems.filter((item) => item.category === activeCategory);

    if (limit > 0) list = list.slice(0, limit);
    visibleItems = list;

    container.innerHTML = list
      .map((item) => {
        const title = window.ArshaLang.loc(item.title);
        const catLabel = item.category.charAt(0).toUpperCase() + item.category.slice(1);
        return `
          <div role="button" tabindex="0" class="gallery-item" data-gallery-id="${item.id}" aria-label="${title}">
            <img src="${resolvePath(item.image)}" alt="${title}" loading="lazy" decoding="async" />
            <div class="gallery-overlay">
              <span class="gallery-cat">${catLabel}</span>
              <span class="gallery-title">${title}</span>
            </div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('.gallery-item').forEach((el) => {
      el.addEventListener('click', () => openLightbox(el.getAttribute('data-gallery-id')));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(el.getAttribute('data-gallery-id'));
        }
      });
    });
  }

  window.ArshaGallery = {
    init() {
      const grids = document.querySelectorAll('[data-gallery-grid]');
      if (!grids.length) return;

      rootPrefix = document.body.getAttribute('data-root') || '';

      grids.forEach((grid) => renderGalleryGrid(grid));

      document.querySelectorAll('[data-filter-bar]').forEach((bar) => {
        const targetId = bar.getAttribute('data-target');
        const targetGrid = targetId ? document.getElementById(targetId) : grids[0];

        bar.querySelectorAll('[data-filter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeCategory = btn.getAttribute('data-filter');
            bar.querySelectorAll('[data-filter]').forEach((b) => {
              b.classList.toggle('active', b === btn);
              b.setAttribute('aria-pressed', String(b === btn));
            });
            if (targetGrid) renderGalleryGrid(targetGrid);
          });
        });
      });

      document.addEventListener('arsha:langchange', () => {
        grids.forEach((grid) => renderGalleryGrid(grid));
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => window.ArshaGallery.init());
})();
