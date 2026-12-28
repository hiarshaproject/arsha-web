/* ==========================================================================
   ARSHA PROJECT — Contact Inquiry Form & FAQ Accordion
   Validates inputs, builds formatted WhatsApp inquiry, stores last inquiry
   ========================================================================== */

(function () {
  function initContactForm() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;

    const successBox = document.getElementById('form-success');
    const waAnchor = document.getElementById('form-success-wa');

    // Preselect service from URL query ?service=...
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam && form.elements.service) {
      form.elements.service.value = serviceParam;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const email = form.elements.email.value.trim();
      const service = form.elements.service.value;
      const date = form.elements.date.value;
      const message = form.elements.message.value.trim();

      const lang = window.ArshaLang ? window.ArshaLang.get() : 'id';

      const setError = (field, text) => {
        const el = form.querySelector(`[data-error-for="${field}"]`);
        if (el) el.textContent = text;
        if (text) valid = false;
      };

      setError('name', name.length < 2 ? (lang === 'en' ? 'Please enter your name.' : 'Mohon isi nama lengkap Anda.') : '');
      setError('phone', phone.replace(/\D/g, '').length < 8 ? (lang === 'en' ? 'Please enter a valid WhatsApp number.' : 'Mohon isi nomor WhatsApp yang valid.') : '');
      setError('email', email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? (lang === 'en' ? 'Please enter a valid email.' : 'Format email belum valid.') : '');
      setError('message', message.length < 8 ? (lang === 'en' ? 'Please tell us briefly about your needs.' : 'Mohon ceritakan singkat kebutuhan Anda.') : '');

      if (!valid) return;

      const formatted = lang === 'en'
        ? `Hello Arsha Project,\n\nI would like to submit an inquiry:\n• Name: ${name}\n• WhatsApp: ${phone}${email ? `\n• Email: ${email}` : ''}\n• Service: ${service}${date ? `\n• Estimated Date: ${date}` : ''}\n• Details: ${message}`
        : `Halo Arsha Project,\n\nSaya ingin mengirimkan inquiry layanan:\n• Nama: ${name}\n• WhatsApp: ${phone}${email ? `\n• Email: ${email}` : ''}\n• Layanan: ${service}${date ? `\n• Perkiraan Tanggal: ${date}` : ''}\n• Kebutuhan: ${message}`;

      const waUrl = window.ArshaNav.buildWhatsAppUrl(formatted);

      if (waAnchor) {
        waAnchor.setAttribute('href', waUrl);
        waAnchor.setAttribute('target', '_blank');
        waAnchor.setAttribute('rel', 'noopener noreferrer');
      }

      if (successBox) {
        const msgEl = document.getElementById('form-success-msg');
        if (msgEl) {
          msgEl.textContent = lang === 'en'
            ? `Thank you, ${name}. Your inquiry is ready to send via WhatsApp. Click the button below if a new tab did not open automatically.`
            : `Terima kasih, ${name}. Inquiry Anda sudah siap dikirim melalui WhatsApp. Klik tombol di bawah jika tab WhatsApp belum terbuka otomatis.`;
        }
        successBox.classList.add('visible');
      }

      try {
        localStorage.setItem('arsha_last_inquiry', JSON.stringify({ name, service, date, ts: Date.now() }));
      } catch (_) {}

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }

  function renderFaqs() {
    const container = document.getElementById('faq-list');
    if (!container || !window.ARSHA_DATA) return;

    container.innerHTML = window.ARSHA_DATA.faqs
      .map((item, idx) => `
        <div class="faq-item${idx === 0 ? ' open' : ''}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${window.ArshaLang.loc(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel" style="${idx === 0 ? 'max-height: 300px;' : ''}">
            <div class="faq-panel-inner">${window.ArshaLang.loc(item.a)}</div>
          </div>
        </div>
      `)
      .join('');

    container.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const panel = item.querySelector('.faq-panel');
        const isOpen = item.classList.contains('open');

        container.querySelectorAll('.faq-item').forEach((other) => {
          other.classList.remove('open');
          other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-panel').style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });
  }

  window.ArshaContact = {
    init() {
      initContactForm();
      renderFaqs();
      document.addEventListener('arsha:langchange', renderFaqs);
    }
  };

  document.addEventListener('DOMContentLoaded', () => window.ArshaContact.init());
})();
