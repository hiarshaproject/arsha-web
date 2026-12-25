/* ==========================================================
   Arsha Moment, interactive features
   Slideshow, menu HP, bahasa ID/EN, mode gelap terang
   ========================================================== */

/* ----------------------------------------------------------
   1. Slideshow
   ---------------------------------------------------------- */
const slides = [...document.querySelectorAll(".slide")];
const dotsContainer = document.getElementById("slideDots");
const slideshow = document.querySelector(".slideshow");
const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

let currentSlide = 0;
let slideTimer = null;

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });
  if (dotsContainer) {
    [...dotsContainer.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }
}

function restartTimer() {
  stopTimer();
  if (slides.length > 1) {
    slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
  }
}

function stopTimer() {
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = null;
}

if (slideshow && slides.length) {
  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "slide-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Tampilkan slide ${i + 1}`);
      dot.addEventListener("click", () => {
        showSlide(i);
        restartTimer();
      });
      dotsContainer.appendChild(dot);
    });
  }

  prevButton?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartTimer();
  });

  nextButton?.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartTimer();
  });

  /* Berhenti ganti slide selama disentuh atau diarahkan mouse,
     biar tombolnya sempat diklik */
  slideshow.addEventListener("mouseenter", stopTimer);
  slideshow.addEventListener("mouseleave", restartTimer);
  slideshow.addEventListener("touchstart", stopTimer, { passive: true });
  slideshow.addEventListener("touchend", restartTimer, { passive: true });
  slideshow.addEventListener("focusin", stopTimer);
  slideshow.addEventListener("focusout", restartTimer);

  showSlide(0);
  restartTimer();
}

/* ----------------------------------------------------------
   2. Menu HP
   ---------------------------------------------------------- */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* ----------------------------------------------------------
   3. Gambar produk
   Zoom hover tetap jalan, klik dan drag dimatikan
   ---------------------------------------------------------- */
document.querySelectorAll(".product-image").forEach((image) => {
  image.addEventListener("click", (event) => event.preventDefault());
  image.addEventListener("dragstart", (event) => event.preventDefault());
});

/* ----------------------------------------------------------
   4. Bahasa ID / EN
   Teks diambil dari data-id, data-en,
   data-id-html, dan data-en-html di HTML
   ---------------------------------------------------------- */
const languageButtons = document.querySelectorAll(".language-switch [data-lang]");

function applyLanguage(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-id]").forEach((element) => {
    if (element.dataset[language]) {
      element.textContent = element.dataset[language];
    }
  });

  document.querySelectorAll("[data-id-html]").forEach((element) => {
    const value = element.dataset[language + "Html"];
    if (value) element.innerHTML = value;
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });

  localStorage.setItem("arsha-lang", language);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

/* ----------------------------------------------------------
   5. Mode gelap / terang
   Logo ikut berganti: logo gelap di mode terang,
   logo terang di mode gelap
   ---------------------------------------------------------- */
const themeToggle = document.getElementById("themeToggle");
const logos = document.querySelectorAll(".brand-logo img, .footer-logo img");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  logos.forEach((logo) => {
    logo.src = theme === "dark"
      ? "images/logo-light.png"
      : "images/logo-dark.png";
  });

  if (themeToggle) {
    const isDark = theme === "dark";
    themeToggle.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
    );
    themeToggle.title = isDark ? "Mode terang" : "Mode gelap";
  }

  localStorage.setItem("arsha-theme", theme);
}

themeToggle?.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

/* ----------------------------------------------------------
   6. Tahun di footer
   ---------------------------------------------------------- */
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ----------------------------------------------------------
   7. Terapkan pilihan yang tersimpan
   ---------------------------------------------------------- */
applyLanguage(
  localStorage.getItem("arsha-lang") ||
  localStorage.getItem("arsha-language") ||
  "en"
);
applyTheme(localStorage.getItem("arsha-theme") || "light");