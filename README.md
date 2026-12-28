# ARSHA PROJECT — Thoughtful Moments & Details

Website resmi & katalog digital **Arsha Project** yang dibangun dengan konsep **Modern Minimalist, Elegant, Editorial, dan Premium** menggunakan HTML5, CSS3 (Vanilla), dan JavaScript modular.

## Identitas Visual
| Warna | Hex | Penggunaan |
| --- | --- | --- |
| White | `#FFFFFF` | Background utama (light mode) |
| Navy Blue | `#0A1E54` | Identitas brand & elemen utama |
| Soft Gray | `#CFC7C8` | Garis pemisah & background sekunder |
| Warm Taupe | `#B39A84` | Aksen & elemen dekoratif |

**Tipografi:** `Playfair Display` (heading & judul editorial), `Inter` (body text), dan `Montserrat` (navigasi, label, & tombol).

## Struktur Proyek
```text
arsha-project/
├── index.html                  # Landing page lengkap (12 section sesuai brief)
├── 404.html                    # Custom branded 404 error page
├── pages/
│   ├── wedding.html            # Layanan Wedding (Seserahan, Undangan, Foto)
│   ├── visual-content.html     # Galeri Photography & Paket Content Creation
│   ├── gifts-custom.html       # Katalog Mug & Live Personalizer Preview Studio
│   ├── contact.html            # Form Inquiry WhatsApp & FAQ Accordion
│   └── invitation-demo.html    # Demo interaktif 3 template undangan digital
├── css/
│   ├── style.css               # Design tokens, tema light/dark, layout utama
│   ├── responsive.css          # Adaptasi desktop, tablet, dan mobile
│   └── animations.css          # Marquee, reveal on scroll, reduced-motion
├── js/
│   ├── data.js                 # Konfigurasi bisnis, katalog, galeri, testimoni
│   ├── translations.js         # Kamus bahasa Indonesia (ID) & English (EN)
│   ├── theme.js                # Pengatur Dark / Light mode (localStorage)
│   ├── language.js             # Pengatur bahasa ID | EN (localStorage)
│   ├── navigation.js           # Sticky header, drawer mobile, helper WhatsApp
│   ├── gallery.js              # Filter masonry tanpa reload & lightbox
│   ├── contact.js              # Validasi inquiry form & FAQ accordion
│   └── main.js                 # Hero slider (01/04), testimoni, render katalog
├── assets/
│   ├── images/                 # Aset fotografi editorial lokal (teroptimasi)
│   ├── icons/                  # Favicon SVG brand Arsha
│   ├── videos/                 # Siap untuk video Content Creation / Reels
│   └── fonts/                  # Siap untuk self-hosted fonts bila diperlukan
└── README.md
```

## Cara Menjalankan di Visual Studio Code
1. Buka folder `arsha-project` di **Visual Studio Code**.
2. Install ekstensi **Live Server** (opsional tetapi direkomendasikan).
3. Klik kanan `index.html` lalu pilih **Open with Live Server**.
   Atau jalankan server lokal lewat terminal:
   ```bash
   python3 -m http.server 8080
   ```
   lalu buka `http://localhost:8080`.

## Panduan Kustomisasi Cepat
Seluruh data bisnis terpusat di [`js/data.js`](js/data.js):
- **Nomor WhatsApp, Instagram, Email, & Jam Operasional**: ubah bagian `business` (`whatsappNumber` tanpa `+` atau spasi, contoh `6281234567890`).
- **Koleksi Seserahan**: edit array `seserahanCollection`.
- **Template Undangan Online**: tambah/ubah objek pada `invitationTemplates` (otomatis muncul di katalog & dapat diakses di `pages/invitation-demo.html?template=<slug>`).
- **Portofolio Photography**: tambah/ubah objek pada `galleryItems` dengan `category`: `wedding`, `graduation`, `family`, `product`, atau `event`.
- **Customized Mug**: edit array `mugProducts` (terhubung langsung ke Live Preview Studio di `pages/gifts-custom.html`).
- **Testimoni & FAQ**: edit array `testimonials` dan `faqs`.
- **Teks ID / EN**: perbarui [`js/translations.js`](js/translations.js).

## Fitur Utama
- Header transparan di atas hero yang bertransisi menjadi *sticky solid* saat di-scroll + menu drawer responsif di mobile.
- Hero editorial slideshow dengan indikator `01 / 04`, progress bar, dan navigasi manual/otomatis.
- Horizontal marquee kategori layanan.
- Language switcher **ID | EN** dan **Dark / Light mode** tersimpan di `localStorage`.
- Katalog undangan online dengan label **TERLARIS** dan **live demo interaktif** (cover buka undangan, countdown, amplop digital salin rekening, form RSVP & ucapan).
- Galeri masonry photography dengan filter kategori tanpa reload + **lightbox** (navigasi panah, keyboard, dan swipe layar sentuh).
- Live Preview personalisasi Mug custom sebelum mengirim pesanan ke WhatsApp.
- Form inquiry dengan validasi real-time yang langsung membentuk pesan WhatsApp terstruktur.
- SEO tags, Open Graph preview, lazy loading gambar, aksesibilitas (`aria-*`, focus state, `prefers-reduced-motion`), dan halaman `404.html`.

## Roadmap Pengembangan Lanjutan
Arsitektur `js/data.js` telah dipisahkan dari layer UI sehingga mudah diintegrasikan dengan backend/API di masa mendatang tanpa membangun ulang halaman depan:
1. Ganti objek statis di `js/data.js` dengan panggilan `fetch('/api/...')` untuk katalog, portofolio, dan testimoni.
2. Tambahkan CMS / Admin Dashboard untuk manajemen produk, harga, dan ketersediaan tanggal.
3. Hubungkan `pages/contact.html` dan RSVP undangan ke endpoint database pelanggan & order tracking.
4. Integrasikan payment gateway (Midtrans / Xendit) serta analytics (GA4 / Plausible).
