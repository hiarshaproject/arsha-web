/* ==========================================================================
   ARSHA PROJECT - Centralized Data & Business Configuration
   Ubah nomor WhatsApp, katalog, harga, dan foto cukup dari file ini.
   Semua path foto ditulis dari root, tanpa ../ di depan.
   ========================================================================== */
  
window.ARSHA_DATA = {
  business: {
    brandName: 'Arsha Project',
    headerLogo: 'Arsha Project',
    tagline: 'ARSHA | Thoughtful Moments & Details',
    whatsappNumber: '6282314084561',
    whatsappDisplay: '+62 823-1408-4561',
    instagramHandle: '@arshaproject.id',
    instagramUrl: 'https://instagram.com/arshaproject.id',
    email: 'hi.arshaproject@gmail.com',
    location: { id: 'Bali & Seluruh Indonesia', en: 'Bali & Nationwide Indonesia' },
    hours: {
      id: 'Senin - Sabtu, 09.00 - 18.00 WITA',
      en: 'Monday - Saturday, 09:00 - 18:00 WITA'
    }
  },

  heroSlides: [
    {
      image: 'assets/images/hero-wedding.jpg',
      alt: {
        id: 'Pasangan pengantin dalam balutan busana ivory di lorong arsitektur klasik',
        en: 'Bride and groom in timeless ivory attire inside a classic architectural hall'
      },
      label: { id: 'Wedding & Editorial', en: 'Wedding & Editorial' }
    },
    {
      image: 'assets/images/hero-seserahan.jpg',
      alt: {
        id: 'Koleksi box seserahan linen warm taupe dengan pita beludru navy dan anggrek putih',
        en: 'Luxury warm taupe linen seserahan gift boxes with navy velvet ribbons and white orchids'
      },
      label: { id: 'Curated Seserahan', en: 'Curated Seserahan' }
    },
    {
      image: 'assets/images/hero-visual.jpg',
      alt: {
        id: 'Suasana studio fotografi dan content creation minimalis dengan cahaya alami',
        en: 'Minimalist photography and content creation studio with natural daylight'
      },
      label: { id: 'Visual & Content', en: 'Visual & Content' }
    },
    {
      image: 'assets/images/hero-gifts.jpg',
      alt: {
        id: 'Mug keramik custom matte ivory dan navy blue di atas batu travertine',
        en: 'Bespoke matte ivory and navy ceramic mugs styled on travertine stone'
      },
      label: { id: 'Gifts & Custom', en: 'Gifts & Custom' }
    }
  ],

  seserahanCollection: [
    {
      id: 'ivory-acrylic',
      name: { id: 'Seri Ivory Acrylic', en: 'Ivory Acrylic Series' },
      tag: { id: 'Signature', en: 'Signature' },
      /* price: 'Rp 185.000 / box', */
      image: 'assets/images/seserahan-portrait.jpg',
      desc: {
        id: 'Kotak kaca dan akrilik bening dengan tatakan satin ivory, anggrek phalaenopsis putih, dan sentuhan pita linen hangat.',
        en: 'Clear glass and acrylic tray with ivory satin base, white phalaenopsis orchids, and warm linen ribbon accents.'
      }
    },
    {
      id: 'royal-gold',
      name: { id: 'Seri Royal Gold', en: 'Royal Gold Series' },
      tag: { id: 'Bestseller', en: 'Bestseller' },
      /* price: 'Rp 210.000 / box', */
      image: 'assets/images/hero-seserahan.jpg',
      desc: {
        id: 'Nampan ukiran emas klasik dengan box akrilik bening, dirangkai bunga lili pink dan mawar lembut untuk kesan mewah yang hangat dan berkelas.',
        en: 'Classic carved gold tray with a clear acrylic box, styled with pink lilies and soft roses for a warm and refined sense of luxury.'
      }
    },
    {
      id: 'artisan-jewelry',
      name: { id: 'Seri Keepsake Ring & Jewelry', en: 'Keepsake Ring & Jewelry Box' },
      tag: { id: 'Curated', en: 'Curated' },
      /* price: 'Rp 165.000 / box', */
      image: 'assets/images/gallery-seserahan-jewelry.jpg',
      desc: {
        id: 'Kotak akrilik mungil untuk cincin, perhiasan, atau mahar dengan bantalan linen lembut dan detail mutiara halus.',
        en: 'Compact acrylic display for rings, jewelry, or dowry styled on soft linen cushions with delicate pearl accents.'
      }
    }
    /*
    ,{
      id: 'minimal-perfume',
      name: { id: 'Seri Beauty & Fragrance', en: 'Beauty & Fragrance Tray' },
      tag: { id: 'Custom', en: 'Custom' },
      price: 'Rp 175.000 / box',
      image: 'assets/images/gallery-product-seserahan.jpg',
      desc: {
        id: 'Penataan eksklusif untuk koleksi parfum, skincare, dan kosmetik dengan lipatan sutra ivory yang rapi.',
        en: 'Tailored display arrangement for fragrances, skincare, and beauty essentials framed in draped ivory silk.'
      }
    }
    ,{
      id: 'heritage-box',
      name: { id: 'Seri Rigid Linen Gift Box', en: 'Rigid Linen Gift Box' },
      tag: { id: 'Premium', en: 'Premium' },
      price: 'Rp 195.000 / box',
      image: 'assets/images/gallery-seserahan-box.jpg',
      desc: {
        id: 'Box tertutup berlapis kain linen dengan ikatan pita beludru navy untuk kesan elegan, kokoh, dan privat.',
        en: 'Closed rigid linen keepsake box finished with a navy velvet bow for a refined and durable presentation.'
      }
    }
    ,{
      id: 'full-set-curated',
      name: { id: 'Paket Lengkap 7-11 Box', en: 'Full Curated Set (7-11 Boxes)' },
      tag: { id: 'Full Package', en: 'Full Package' },
      price: { id: 'Mulai Rp 1.250.000', en: 'From IDR 1,250,000' },
      image: 'assets/images/gallery-event-stationery.jpg',
      desc: {
        id: 'Kurasi menyeluruh sesuai palet warna lamaran Anda, lengkap dengan konsultasi konsep dan label nama personal.',
        en: 'End-to-end curation tailored to your engagement color palette, complete with concept styling and name tags.'
      }
    }
    */
  ],

  invitationTemplates: [
    {
      id: 'bali-classic',
      slug: 'bali-classic',
      theme: 'ivory',
      bestseller: false,
      coupleSample: { first: 'Made', second: 'Wahyu' },
      dateSample: '14 · 08 · 2027',
      image: 'assets/images/invitation-bali-classic.jpg',
      previewUrl: 'https://arshaproject.id/invite/made-niluh/',
      tier: { id: 'Digital Invitation', en: 'Digital Invitation' },
      name: 'Bali Classic',
      desc: {
        id: 'Bagikan kabar bahagia dengan undangan digital bernuansa Bali yang hangat dan anggun. Bingkai emas, hiasan bunga kamboja, dan tipografi yang lembut menghadirkan kesan klasik sejak pertama kali dibuka.',
        en: 'Share your happy news with a warm, graceful digital invitation inspired by Bali. A golden frame, frangipani accents and flowing script create a timeless feel from the very first screen.'
      },
      price: 'Rp 149k'
    },
    {
      id: 'bali-elegant',
      slug: 'bali-elegant',
      theme: 'navy',
      bestseller: false,
      coupleSample: { first: 'Bagas', second: 'Klara' },
      dateSample: '02 · 10 · 2027',
      image: 'assets/images/invitation-bali-elegant.jpg',
      previewUrl: 'https://arshaproject.id/invite/nadia-raka/',
      tier: { id: 'Digital Invitation', en: 'Digital Invitation' },
      name: 'Bali Elegant',
      desc: {
        id: 'Undangan digital untuk pasangan yang menyukai keindahan yang tenang dan modern. Foto Anda menjadi pusat perhatian, dibingkai garis tipis, tipografi serif yang elegan, dan warna-warna hangat yang natural.',
        en: 'A digital invitation for couples who love a calm, modern aesthetic. Your photo takes center stage, framed by fine lines, elegant serif type and warm, natural tones.'
      },
      price: 'Rp 149k'
    },
    {
      id: 'bali-luxury',
      slug: 'bali-luxury',
      theme: 'taupe',
      bestseller: false,
      coupleSample: { first: 'Dimas', second: 'Aulia' },
      dateSample: '20 · 11 · 2027',
      image: 'assets/images/invitation-bali-luxury.jpg',
      previewUrl: 'https://arshaproject.id/invite/samadi-anggreni/',
      tier: { id: 'Digital Invitation', en: 'Digital Invitation' },
      name: 'Bali Luxury',
      desc: {
        id: 'Nuansa Bali yang mewah dengan bingkai emas dan foto sampul layar penuh, untuk pernikahan yang terasa agung sejak undangan dibuka',
        en: 'A luxurious Balinese design with gold detailing and a full-screen cover photo, for a celebration that feels grand from the first tap.'
      },
      price: 'Rp 150k +'
    }
  ],

  galleryItems: [
    { id: 'g1', category: 'graduation', image: 'assets/images/w1.webp' },
    { id: 'g2', category: 'property', image: 'assets/images/p5.webp' },
    { id: 'g3', category: 'graduation', image: 'assets/images/w10.webp' },
    { id: 'g4', category: 'graduation', image: 'assets/images/w3.webp' },
    { id: 'g5', category: 'graduation', image: 'assets/images/w6.webp' },
    { id: 'g6', category: 'wedding', image: 'assets/images/n1.jpeg' },
    { id: 'g7', category: 'wedding', image: 'assets/images/gallery-wedding-bouquet.jpg' },
    { id: 'g8', category: 'property', image: 'assets/images/p6.webp' },
    { id: 'g9', category: 'wedding', image: 'assets/images/n2.jpeg' },
    { id: 'g10', category: 'wedding', image: 'assets/images/wedding-bride.jpg' },
    { id: 'g11', category: 'graduation', image: 'assets/images/w8.webp' },
    { id: 'g12', category: 'graduation', image: 'assets/images/w2.webp' },
    { id: 'g13', category: 'graduation', image: 'assets/images/w5.webp' }, 
    { id: 'g14', category: 'wedding', image: 'assets/images/n3.jpeg' },
    { id: 'g15', category: 'property', image: 'assets/images/p9.webp' },
    { id: 'g16', category: 'family', image: 'assets/images/hero-wedding.jpg' },
    { id: 'g17', category: 'property', image: 'assets/images/p11.webp' },
    { id: 'g18', category: 'property', image: 'assets/images/p12.webp' },
    { id: 'g19', category: 'property', image: 'assets/images/p2.webp' },
    { id: 'g20', category: 'graduation', image: 'assets/images/w1.webp' },
    { id: 'g20', category: 'wedding', image: 'assets/images/gallery-wedding-hall.jpg' },
    { id: 'g21', category: 'graduation', image: 'assets/images/w9.webp' },
    { id: 'g22', category: 'graduation', image: 'assets/images/w4.webp' },
    { id: 'g23', category: 'graduation', image: 'assets/images/w7.webp' },
    { id: 'g24', category: 'wedding', image: 'assets/images/hero-visual.jpg' }
  ],

  /* Pratinjau personalisasi. Terpisah dari mugProducts,
     jadi ganti foto pratinjau cukup di sini. */
  mugStudio: {
    image: 'assets/images/word.jpg',
    defaultName: 'Arsha & Simple.',
    defaultSub: 'White Mug 2026'
  },

  mugProducts: [
    {
      id: 'mug-1',
      name: { id: 'Customized Mug M01', en: 'Customized Mug M01' },
      tag: { id: 'Custom', en: 'Custom' },
      /* price: 'Rp 50k', */
      colorHex: '#f2ece3',
      colorName: { id: 'Mug Putih', en: 'White Mug' },
      image: 'assets/images/M01.jpg',
      desc: {
        id: 'Mug keramik custom dengan teks personal, cocok untuk hadiah dan kenang-kenangan.',
        en: 'Custom ceramic mug with personal text, perfect for gifts and keepsakes.'
      }
    },
    {
      id: 'mug-2',
      name: { id: 'Customized Mug M02', en: 'Customized Mug M02' },
      tag: { id: 'Custom', en: 'Custom' },
      /* price: 'Rp 50k', */
      colorHex: '#f2ece3',
      colorName: { id: 'Mug Putih', en: 'White Mug' },
      image: 'assets/images/M02.jpg',
      desc: {
        id: 'Mug keramik custom dengan teks personal, cocok untuk hadiah dan kenang-kenangan.',
        en: 'Custom ceramic mug with personal text, perfect for gifts and keepsakes.'
      }
    },
    {
      id: 'mug-3',
      name: { id: 'Customized Mug M03', en: 'Customized Mug M03' },
      tag: { id: 'Custom', en: 'Custom' },
      /* price: 'Rp 50k', */
      colorHex: '#f2ece3',
      colorName: { id: 'Mug Putih', en: 'White Mug' },
      image: 'assets/images/M03.jpg',
      desc: {
        id: 'Mug keramik custom dengan teks personal, cocok untuk hadiah dan kenang-kenangan.',
        en: 'Custom ceramic mug with personal text, perfect for gifts and keepsakes.'
      }
    }
  ],

  contentPackages: [
    {
      id: 'pkg-social',
      tag: { id: 'Short-Form', en: 'Short-Form' },
      title: { id: 'Social Media Reels Pack', en: 'Social Media Reels Pack' },
      price: { id: 'Mulai Rp 850.000', en: 'From IDR 850,000' },
      image: 'assets/images/gallery-content-studio.jpg',
      desc: {
        id: 'Produksi video pendek estetik (Reels / TikTok) lengkap dengan arahan moodboard, styling produk, dan color grading.',
        en: 'Aesthetic short-form video production (Reels / TikTok) with moodboard direction, product styling, and color grading.'
      }
    },
    {
      id: 'pkg-brand',
      tag: { id: 'Editorial', en: 'Editorial' },
      title: { id: 'Brand Visual Lookbook', en: 'Brand Visual Lookbook' },
      price: { id: 'Mulai Rp 1.450.000', en: 'From IDR 1,450,000' },
      image: 'assets/images/service-visual.jpg',
      desc: {
        id: 'Rangkaian foto katalog dan lifestyle beresolusi tinggi untuk website, marketplace, serta kampanye peluncuran produk.',
        en: 'High-resolution catalog and lifestyle photography tailored for websites, storefronts, and product launch campaigns.'
      }
    },
    {
      id: 'pkg-event-creator',
      tag: { id: 'Live Coverage', en: 'Live Coverage' },
      title: { id: 'Wedding Content Creator', en: 'Wedding Content Creator' },
      price: { id: 'Mulai Rp 1.650.000', en: 'From IDR 1,650,000' },
      image: 'assets/images/hero-wedding.jpg',
      desc: {
        id: 'Dokumentasi candid vertikal siap unggah dalam 24 jam untuk mengabadikan momen balik layar hari spesial Anda.',
        en: 'Candid vertical coverage delivered within 24 hours to capture intimate behind-the-scenes moments of your special day.'
      }
    }
  ],

  testimonials: [
    {
      quote: {
        id: '“Setiap box seserahan ditata dengan begitu tenang, rapi, dan penuh perhatian. Rasanya seperti menerima karya seni yang benar-benar dibuat khusus untuk hari kami.”',
        en: '“Every seserahan tray was styled with such calm precision and care. It truly felt like receiving a thoughtful work of art crafted just for our day.”'
      },
      name: 'Nadia & Raka Pratama',
      service: { id: 'Seserahan & Undangan Digital', en: 'Seserahan & Digital Invitation' }
    },
    {
      quote: {
        id: '“Foto katalog dan konten Reels dari Arsha membuat identitas brand kami terlihat jauh lebih matang dan elegan tanpa kehilangan kehangatan aslinya.”',
        en: '“The catalog photos and Reels from Arsha elevated our brand identity effortlessly, refined and editorial without ever losing its warmth.”'
      },
      name: 'Clara Wijaya',
      service: { id: 'Photography & Content Creation', en: 'Photography & Content Creation' }
    },
    {
      quote: {
        id: '“Kami memesan mug custom sebagai hadiah perpisahan tim dan semua rekan terkesan dengan kualitas keramik serta kemasan kotaknya yang premium.”',
        en: '“We ordered custom mugs as farewell gifts for our team and everyone loved the matte ceramic finish and the keepsake packaging.”'
      },
      name: 'Dimas Aditya',
      service: { id: 'Customized Mug Gift Set', en: 'Customized Mug Gift Set' }
    }
  ],

  faqs: [
    {
      q: {
        id: 'Berapa lama waktu pengerjaan seserahan dan custom mug?',
        en: 'How long is the lead time for seserahan and custom mugs?'
      },
      a: {
        id: 'Untuk penataan seserahan kami sarankan pemesanan minimal 2-4 minggu sebelum hari acara. Untuk customized mug, waktu pengerjaan berkisar 3-7 hari kerja tergantung jumlah pesanan dan desain personalisasi.',
        en: 'For seserahan styling we recommend booking 2-4 weeks prior to your event. Customized mugs typically take 3-7 business days depending on quantity and personalization details.'
      }
    },
    {
      q: {
        id: 'Apakah undangan digital bisa disesuaikan dengan warna dan lagu pilihan kami?',
        en: 'Can digital wedding invitations be tailored to our colors and music?'
      },
      a: {
        id: 'Tentu saja. Setiap template dapat disesuaikan palet warna, tipografi, musik latar, foto galeri, lokasi peta, serta nomor rekening amplop digital Anda. Proses revisi sangat fleksibel hingga siap dibagikan.',
        en: 'Yes. Every template can be customized with your preferred palette, typography, background music, gallery photos, map links, and digital gift details, with flexible revisions before launch.'
      }
    },
    {
      q: {
        id: 'Apakah Arsha Project melayani sesi foto di luar wedding?',
        en: 'Does Arsha Project offer photography beyond weddings?'
      },
      a: {
        id: 'Ya! Kami melayani photography untuk Graduation, Family, Product/Brand Catalog, serta Intimate Event. Anda dapat memilih sesi indoor di studio maupun outdoor sesuai konsep.',
        en: 'Absolutely. Beyond weddings, we shoot Graduation, Family, Product/Brand Catalog, and Intimate Event sessions, available both in studio and on location.'
      }
    },
    {
      q: {
        id: 'Bagaimana cara melakukan pemesanan atau berkonsultasi terlebih dahulu?',
        en: 'How do I book or start a consultation?'
      },
      a: {
        id: 'Klik tombol TANYA untuk langsung terhubung melalui WhatsApp, atau isi formulir inquiry pada halaman Kontak. Tim kami akan membalas dengan rekomendasi konsep, ketersediaan tanggal, dan rincian penawaran.',
        en: 'Click any INQUIRE button to chat directly on WhatsApp, or submit the inquiry form on our Contact page. Our team will follow up with tailored concepts, availability, and pricing.'
      }
    }
  ]
};
