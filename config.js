/**
 * ZAR STUDIO — TEMA 02: JAVANESE ROYAL (SOGAN)
 * REPO: zar-premium-tema-02
 * ---------------------------------------------------
 * Cukup edit file ini untuk setiap pesanan baru.
 */
window.PREMIUM_CONFIG = {
  brand: {
    name: "ZAR STUDIO",
    tier: "Paket Premium • Tema 02",
    instagram: "https://instagram.com/zar.studio.id",
    instagramHandle: "@zar.studio.id",
    whatsapp: "https://wa.me/6285709141350",
    email: "zakialfaridho7@gmail.com"
  },

  // MODE DEMO: true = ucapan hanya simulasi lokal di browser (tidak kirim ke SheetDB)
  // Ubah ke false saat membuat undangan asli untuk klien agar RSVP berjalan real-time
  demoMode: true,

  // TOGGLE ADD-ON (true = tampilkan, false = sembunyikan otomatis)
  addons: {
    liveStreaming: false
  },

  couple: {
    monogram: "P&W",
    shortTitle: "Pria & Wanita",
    dateDisplay: "18 . 07 . 2027",
    targetDateISO: "2027-07-18T09:00:00+07:00",
    coverPhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    quotePhoto: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    saveDatePhoto: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    closingPhoto: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=800&q=80",
    bride: {
      nick: "Nama Wanita",
      fullName: "Nama Lengkap Mempelai Wanita",
      childOrder: "Putri dari Bapak Nama Ayah & Ibu Nama Ibu",
      instagram: "@instagram_wanita",
      photo: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=700&q=80"
    },
    groom: {
      nick: "Nama Pria",
      fullName: "Nama Lengkap Mempelai Pria",
      childOrder: "Putra dari Bapak Nama Ayah & Ibu Nama Ibu",
      instagram: "@instagram_pria",
      photo: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80"
    }
  },

  quote: {
    text: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
    source: "QS. Ar-Rum (30) : 21"
  },

  audioUrl: "assets/music.mp3",

  // 5 LAPISAN ILUSTRASI 2.5D TEMA 02 JAVANESE ROYAL (di folder assets/)
  layers: {
    background: "assets/bg.webp",
    trees: "assets/trees.webp",
    midground: "assets/mid.webp",
    fgLeft: "assets/fg-left.webp",
    fgRight: "assets/fg-right.webp"
  },

  events: [
    {
      title: "Akad Nikah",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "08:00 WIB - Selesai",
      venue: "Nama Gedung / Lokasi Acara",
      address: "Alamat Lengkap Lokasi Acara",
      mapUrl: "https://maps.google.com/?q=Yogyakarta"
    },
    {
      title: "Resepsi",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "11:00 WIB - Selesai",
      venue: "Nama Gedung / Lokasi Acara",
      address: "Alamat Lengkap Lokasi Acara",
      mapUrl: "https://maps.google.com/?q=Yogyakarta"
    }
  ],

  loveStory: [
    { year: "2021", stage: "Awal Bertemu", text: "Diperkenalkan dalam sebuah acara budaya keluarga, percakapan sederhana menjadi awal cerita kami." },
    { year: "2024", stage: "Menjalin Komitmen", text: "Melewati berbagai musim dengan saling menghargai, kami yakin untuk berjalan bersama." },
    { year: "2026", stage: "Lamaran", text: "Dengan restu kedua keluarga besar, prosesi lamaran berlangsung hangat penuh doa." },
    { year: "2027", stage: "Pernikahan", text: "Atas izin Allah SWT, kami memulai babak baru membangun keluarga yang sakinah, mawaddah, warahmah." }
  ],

  gallery: [
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80", frame: "arch", caption: "Momen I" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Momen II" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80", frame: "oval", caption: "Momen III" },
    { src: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Momen IV" },
    { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80", frame: "arch wide", caption: "Momen V" },
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Momen VI" },
    { src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=700&q=80", frame: "oval", caption: "Momen VII" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Momen VIII" },
    { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=700&q=80", frame: "arch", caption: "Momen IX" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80", frame: "rect wide", caption: "Momen X" }
  ],

  liveStream: {
    date: "Minggu, 18 Juli 2027",
    time: "09:00 WIB - Selesai",
    platformLabel: "Tonton Live",
    url: "https://instagram.com/zar.studio.id"
  },

  gifts: [
    { bank: "Nama Bank / E-Wallet 1", accountNumber: "Contoh Nomor Rekening", accountName: "Nama Pemilik Rekening" },
    { bank: "Nama Bank / E-Wallet 2", accountNumber: "Contoh Nomor Rekening", accountName: "Nama Pemilik Rekening" }
  ],

  shippingGift: {
    recipient: "Nama Penerima Kado",
    phone: "Contoh Nomor WhatsApp",
    address: "Contoh Alamat Lengkap Pengiriman Kado"
  },

  rsvpEndpoint: "https://sheetdb.io/api/v1/7t3g53jyyqrte",

  initialWishes: [
    {
      name: "ZAR STUDIO",
      attendance: "Hadir",
      message: "Selamat menempuh hidup baru. Semoga sakinah, mawaddah, warahmah!",
      time: "Baru saja"
    }
  ]
};