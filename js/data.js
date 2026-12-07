/* =========================================================
   DATA TOKO — Garda Mesin
   Semua produk, kategori, ongkir & pembayaran ada di file ini.

   Kolom produk:
   - id        : angka unik
   - sku       : kode barang (bebas, untuk memudahkan cek stok)
   - category  : salah satu id dari CATEGORIES
   - images    : daftar foto (lihat FOTO di bawah). Foto pertama jadi gambar utama.
   - price     : harga (kalau varian beda harga, isi harga TERMURAH)
   - oldPrice  : (opsional) harga coret
   - variants  : (opsional) { label: 'Ø 40 mm', price: 35000 }
   - specs     : tabel spesifikasi di halaman detail
   - related   : id produk yang cocok dibeli bersama

   CATATAN: harga di bawah adalah perkiraan harga pasar.
   Sesuaikan dengan harga modal & harga jual Anda.
   ========================================================= */

/* ---------------------------------------------------------
   FOTO
   Foto produk diambil dari folder assets/ (sejajar dengan index.html):
   garda-mesin/
   ├── index.html
   ├── assets/   ← foto-foto Anda
   ├── css/
   └── js/
   foto('nama-file-asli.jpg', 'nama-cadangan.jpg') akan mencoba:
   1) assets/nama-file-asli   2) assets/nama-cadangan   3) img/nama-cadangan
   Kalau semuanya tidak ada, yang tampil ikon abu-abu.
   --------------------------------------------------------- */
const FOLDER_FOTO = 'assets';

function foto(namaAsli, namaCadangan) {
  const urutan = []
    .concat(namaAsli)
    .map((n) => FOLDER_FOTO + '/' + n)
    .concat([FOLDER_FOTO + '/' + namaCadangan, 'img/' + namaCadangan]);
  return urutan.map(encodeURI).join('|');
}

/* Daftar foto: nama file asli di folder assets → dipakai untuk produk apa */
const FOTO = {
  pompa:        foto('PS-135-E-BIT-1024x1024.png', 'pompa-shimizu-ps135e.jpg'),
  borKuning:    foto('OIP.webp', 'bor-baterai-impact-kuning.jpg'),
  borBiru:      foto('teknik-bor-kps-steel-toko-besi-jakarta-1024x683.webp', 'bor-obeng-baterai-biru.jpg'),
  conrod2hp:    foto('25f7f4de18ab759120119598fc8ea76e.jpg', 'connecting-rod-kompresor-2hp.jpg'),
  stang1hp:     foto('id-11134207-7r98z-llizwnsbui4185.jpg', 'stang-piston-kompresor-1hp-lazaro.jpg'),
  stangOilless: foto('id-11134207-7r990-lqlb10cwutr2a9.jpg', 'stang-piston-oilless-lazaro.jpg'),
  safetyValve:  foto('571a7be726cd87cffa8b3a60e589e25f.jpg', 'safety-valve-kompresor-1-4.jpg'),
  checkValve:   foto('id-11134207-7r98z-lrb2j6s1li5w27.jpg', 'check-valve-kompresor-3-arah.jpg'),
  kipas:        foto('id-11134207-7r992-m015dcmzrye68f.jpg', 'kipas-kompresor-3-4-1hp.jpg'),
  gauge:        foto('sg-11134201-22100-x6r1r57busiv94.jpg', 'pressure-gauge-kompresor.jpg'),
  pistonCummins: foto([
    '4pcs-Piston-Kit-4955416-for-Cummins-B3_3-QSB3_3-Engine.avif',
    '4pcs-Piston-Kit-4955416-for-Cummins-B3.3-QSB3.3-Engine.avif'
  ], 'piston-kit-cummins-b33.jpg'),
  piston8:      foto('Pistons-1024x680.jpg', 'set-piston-8pcs.jpg')
};

const STORE = {
  name: 'Garda Mesin',
  whatsapp: '08xx-xxxx-xxxx',      // ganti dengan nomor asli
  city: 'Denpasar, Bali',
  freeShippingMin: 500000          // gratis ongkir Reguler di atas nilai ini
};

const CATEGORIES = [
  { id: 'kompresor', name: 'Sparepart Kompresor', short: 'Kompresor', tone: 'yellow',
    blurb: 'Stang piston, valve, kipas, pressure gauge', image: FOTO.safetyValve },
  { id: 'pompa',     name: 'Pompa Air',           short: 'Pompa Air', tone: 'blue',
    blurb: 'Pompa sumur dangkal otomatis', image: FOTO.pompa },
  { id: 'perkakas',  name: 'Perkakas Listrik',    short: 'Perkakas', tone: 'sand',
    blurb: 'Bor baterai & bor obeng', image: FOTO.borKuning },
  { id: 'mesin',     name: 'Sparepart Mesin',     short: 'Part Mesin', tone: 'mint',
    blurb: 'Piston kit mesin diesel & bensin', image: FOTO.pistonCummins }
];

const PRODUCTS = [
  /* ---------------- POMPA AIR ---------------- */
  {
    id: 1, sku: 'GM-PMP-135E',
    name: 'Pompa Air Otomatis Shimizu PS-135 E',
    category: 'pompa', brand: 'Shimizu',
    images: [FOTO.pompa],
    price: 1150000, oldPrice: 1290000, stock: 6, badge: 'Terlaris', featured: true,
    description: 'Pompa air sumur dangkal otomatis untuk kebutuhan rumah tangga. Pompa menyala sendiri saat keran dibuka dan mati saat keran ditutup berkat pressure switch bawaan. Cocok untuk sumur dengan kedalaman air sampai 9 meter dan mengisi toren di lantai atas.',
    specs: {
      'Jenis': 'Pompa sumur dangkal otomatis',
      'Daya output': '125 Watt',
      'Daya input': '± 300 Watt',
      'Daya hisap': 'Maks. 9 meter',
      'Total head': 'Maks. 30 meter',
      'Debit air': 'Maks. 31 liter/menit',
      'Listrik': '220 V / 50 Hz',
      'Pipa hisap & dorong': '1 inci (25 mm)'
    },
    related: []
  },

  /* ---------------- PERKAKAS LISTRIK ---------------- */
  {
    id: 2, sku: 'GM-PRK-IMP1',
    name: 'Bor Baterai Impact Drill Cordless Kuning',
    category: 'perkakas', brand: 'Non-merek',
    images: [FOTO.borKuning],
    price: 485000, oldPrice: 560000, stock: 12, badge: 'Promo', featured: true,
    description: 'Bor baterai dengan mode impact (hammer) untuk mengebor kayu, besi tipis, dan tembok ringan, sekaligus bisa dipakai sebagai obeng untuk pasang sekrup. Kepala chuck tanpa kunci, jadi ganti mata bor cukup diputar tangan. Ada klip besi untuk digantung di sabuk saat kerja di atas tangga.',
    specs: {
      'Tipe': 'Bor baterai (cordless) dengan mode impact',
      'Chuck': 'Keyless (tanpa kunci)',
      'Fungsi': 'Bor kayu, bor besi, bor tembok ringan, obeng',
      'Kelengkapan': 'Unit bor + baterai (cek isi box ke admin)',
      'Fitur lain': 'Klip sabuk, pengatur torsi'
    },
    related: [3]
  },
  {
    id: 3, sku: 'GM-PRK-DRL2',
    name: 'Bor Obeng Baterai Cordless Biru-Merah',
    category: 'perkakas', brand: 'Non-merek',
    images: [FOTO.borBiru],
    price: 375000, stock: 9,
    description: 'Bor obeng baterai yang ringan untuk pekerjaan rumah: pasang rak, rakit lemari, pasang gorden, dan mengebor kayu atau plastik. Ring pengatur torsi membuat sekrup tidak dol saat dikencangkan. Baterai dilengkapi tali pengaman supaya tidak mudah jatuh.',
    specs: {
      'Tipe': 'Bor obeng baterai (cordless drill driver)',
      'Chuck': 'Keyless (tanpa kunci)',
      'Pengatur torsi': 'Ada (ring putar di depan)',
      'Fungsi': 'Bor kayu & plastik, pasang/lepas sekrup',
      'Kelengkapan': 'Unit bor + baterai, 1 mata bor (cek isi box ke admin)'
    },
    related: [2]
  },

  /* ---------------- SPAREPART KOMPRESOR ---------------- */
  {
    id: 4, sku: 'GM-KMP-CR2H',
    name: 'Connecting Rod Kompresor 2 HP',
    category: 'kompresor', brand: 'Non-merek',
    images: [FOTO.conrod2hp],
    price: 85000, stock: 24, featured: true,
    description: 'Connecting rod (stang seher) pengganti untuk kompresor angin 2 HP. Model belah dengan 2 baut di bagian bawah, jadi bisa dipasang tanpa membongkar kruk as. Ganti bila mesin kompresor mulai terdengar bunyi ketukan atau ada jarak (oblak) di bagian stang.',
    specs: {
      'Untuk': 'Kompresor angin 2 HP',
      'Lubang besar (kruk as)': '25,5 mm',
      'Lubang kecil (pen piston)': '14,5 mm',
      'Jarak as ke as': '90 mm',
      'Bahan': 'Aluminium cor'
    },
    related: [5, 7, 8, 10]
  },
  {
    id: 5, sku: 'GM-KMP-SP1L',
    name: 'Stang Piston Kompresor 1 HP Lazaro (LKN)',
    category: 'kompresor', brand: 'Lazaro',
    images: [FOTO.stang1hp],
    price: 65000, stock: 18,
    description: 'Stang piston original Lazaro untuk kompresor 1 HP tipe LKN. Dilengkapi sendok (dipper) di ujung kepala untuk memercikkan oli ke dinding silinder, jadi pelumasan tetap terjaga. Cocokkan dulu ukuran lubang dengan stang lama sebelum memesan.',
    specs: {
      'Untuk': 'Kompresor 1 HP tipe LKN',
      'Merek': 'Lazaro',
      'Model': 'Belah, dengan sendok oli (dipper)',
      'Bahan': 'Aluminium cor'
    },
    related: [4, 6, 7, 9]
  },
  {
    id: 6, sku: 'GM-KMP-SPOL',
    name: 'Stang Piston Kompresor Oilless Lazaro',
    category: 'kompresor', brand: 'Lazaro',
    images: [FOTO.stangOilless],
    price: 95000, stock: 10,
    description: 'Stang piston sekaligus kepala piston untuk kompresor oilless (tanpa oli). Kepala piston menyatu dengan stang dan memakai ring seal, jadi pemasangannya lebih ringkas. Biasa dipakai di kompresor oilless untuk airbrush, cat semprot, dan isi angin ban.',
    specs: {
      'Untuk': 'Kompresor oilless (tanpa oli)',
      'Merek': 'Lazaro',
      'Model': 'Stang + kepala piston menyatu',
      'Pengunci': 'Baut klem pada lubang kruk as'
    },
    related: [7, 8, 10]
  },
  {
    id: 7, sku: 'GM-KMP-SV14',
    name: 'Safety Valve Kompresor 1/4" Kuningan',
    category: 'kompresor', brand: 'Wipro',
    images: [FOTO.safetyValve],
    price: 45000, oldPrice: 55000, stock: 40, badge: 'Wajib Punya', featured: true,
    description: 'Katup pengaman tekanan untuk tangki kompresor. Membuang angin secara otomatis saat tekanan di tangki melebihi batas, sehingga tangki tidak sampai bocor atau pecah. Pin di ujung bisa ditarik untuk tes manual. Bahan kuningan, tahan karat.',
    specs: {
      'Ukuran drat': '1/4 inci (drat luar)',
      'Bahan': 'Kuningan',
      'Fungsi': 'Membuang tekanan berlebih di tangki',
      'Tes manual': 'Tarik pin di ujung katup'
    },
    related: [8, 10, 4]
  },
  {
    id: 8, sku: 'GM-KMP-CV3A',
    name: 'Check Valve Kompresor 3 Arah Kuningan',
    category: 'kompresor', brand: 'Non-merek',
    images: [FOTO.checkValve],
    price: 60000, stock: 22,
    description: 'Check valve (katup satu arah) untuk jalur angin dari kepala kompresor ke tangki. Menahan angin di tangki supaya tidak balik ke pompa saat mesin mati. Ada lubang tambahan untuk selang unloader. Ganti bila tekanan tangki pelan-pelan turun saat kompresor tidak dipakai.',
    specs: {
      'Tipe': 'Check valve 3 arah (dengan port unloader)',
      'Bahan': 'Kuningan',
      'Fungsi': 'Menahan angin agar tidak balik dari tangki',
      'Gejala rusak': 'Tekanan tangki turun saat mesin mati'
    },
    related: [7, 10, 4]
  },
  {
    id: 9, sku: 'GM-KMP-KP34',
    name: 'Kipas Pendingin Kompresor 3/4 – 1 HP',
    category: 'kompresor', brand: 'Non-merek',
    images: [FOTO.kipas],
    price: 25000, stock: 55, badge: 'Perintilan',
    description: 'Kipas pendingin pengganti untuk kompresor 3/4 HP sampai 1 HP. Dipasang di ujung as motor untuk menghembuskan angin ke kepala silinder, supaya mesin tidak cepat panas saat dipakai lama. Bahan plastik tebal, 9 daun.',
    specs: {
      'Untuk': 'Kompresor 3/4 HP – 1 HP',
      'Jumlah daun': '9',
      'Bahan': 'Plastik tebal',
      'Warna': 'Hitam'
    },
    related: [5, 4]
  },
  {
    id: 10, sku: 'GM-KMP-PG12',
    name: 'Pressure Gauge Kompresor 0–12 Bar',
    category: 'kompresor', brand: 'Non-merek',
    images: [FOTO.gauge],
    price: 35000, stock: 60, featured: true,
    variants: [
      { label: 'Kecil Ø 40 mm', price: 35000 },
      { label: 'Besar Ø 50 mm', price: 45000 }
    ],
    description: 'Manometer untuk membaca tekanan angin di tangki atau regulator kompresor. Skala ganda: kg/cm² (bar) warna hitam dan psi warna merah, dengan garis merah sebagai batas aman. Tersedia ukuran kecil dan besar, sesuaikan dengan dudukan di kompresor Anda.',
    specs: {
      'Skala': '0–12 kg/cm² (bar) & 0–180 psi',
      'Ukuran': 'Ø 40 mm / Ø 50 mm',
      'Pemasangan': 'Drat belakang',
      'Untuk': 'Tangki & regulator kompresor angin'
    },
    related: [7, 8]
  },

  /* ---------------- SPAREPART MESIN ---------------- */
  {
    id: 11, sku: 'GM-MSN-4955416',
    name: 'Piston Kit Cummins B3.3 / QSB3.3 (4955416) Isi 4',
    category: 'mesin', brand: 'Aftermarket',
    images: [FOTO.pistonCummins],
    price: 4350000, stock: 3, badge: 'Kode Part 4955416',
    description: 'Satu set piston untuk overhaul mesin diesel Cummins B3.3 dan QSB3.3 yang banyak dipakai di excavator mini, forklift, dan genset. Isi 4 piston lengkap dengan pen piston dan snap ring. Pastikan kode part 4955416 cocok dengan mesin Anda; kirim foto nomor mesin via WhatsApp kalau ragu.',
    specs: {
      'Kode part': '4955416',
      'Untuk mesin': 'Cummins B3.3, QSB3.3',
      'Isi': '4 piston, 4 pen piston, snap ring',
      'Ukuran': 'STD (standar)',
      'Kondisi': 'Baru, aftermarket'
    },
    related: [12]
  },
  {
    id: 12, sku: 'GM-MSN-PST8',
    name: 'Set Piston Mesin Bensin 8 pcs',
    category: 'mesin', brand: 'Aftermarket',
    images: [FOTO.piston8],
    price: 3200000, stock: 2,
    description: 'Satu set 8 piston untuk mesin bensin 8 silinder (V8). Model flat-top dengan coakan klep dan 3 alur ring. Ukuran diameter dan tipe mesin berbeda-beda, jadi tanyakan dulu kecocokan dengan mesin Anda via WhatsApp sebelum checkout.',
    specs: {
      'Isi': '8 piston',
      'Untuk': 'Mesin bensin 8 silinder (V8)',
      'Model': 'Flat-top dengan coakan klep',
      'Alur ring': '3 alur',
      'Catatan': 'Konfirmasi diameter & tipe mesin sebelum order'
    },
    related: [11]
  }
];

/* Pilihan pengiriman (Reguler otomatis gratis di atas STORE.freeShippingMin) */
const SHIPPING_OPTIONS = [
  { id: 'reguler', name: 'Reguler',             eta: '2–4 hari kerja',      cost: 20000 },
  { id: 'express', name: 'Express',             eta: '1–2 hari kerja',      cost: 45000 },
  { id: 'kargo',   name: 'Kargo (barang berat)', eta: '4–7 hari kerja',     cost: 75000 },
  { id: 'ambil',   name: 'Ambil di Toko',       eta: 'Siap hari yang sama', cost: 0 }
];

/* Metode pembayaran */
const PAYMENT_OPTIONS = [
  { id: 'transfer', name: 'Transfer Bank',         note: 'BCA / BRI / Mandiri',
    instruction: 'Transfer sesuai total ke rekening toko, lalu kirim bukti transfer via WhatsApp. (Ganti dengan nomor rekening asli Anda.)' },
  { id: 'ewallet',  name: 'E-Wallet / QRIS',       note: 'GoPay, OVO, DANA',
    instruction: 'Scan QRIS toko yang akan dikirim admin via WhatsApp, lalu bayar sesuai total.' },
  { id: 'cod',      name: 'Bayar di Tempat (COD)', note: 'Khusus area Denpasar & sekitarnya',
    instruction: 'Siapkan uang pas sesuai total saat kurir mengantar pesanan.' }
];

/* Rentang harga untuk filter di halaman produk */
const PRICE_RANGES = [
  { id: '0-100',     label: 'Di bawah Rp100rb',  min: 0,       max: 100000 },
  { id: '100-500',   label: 'Rp100rb – Rp500rb', min: 100000,  max: 500000 },
  { id: '500-2000',  label: 'Rp500rb – Rp2jt',   min: 500000,  max: 2000000 },
  { id: '2000+',     label: 'Di atas Rp2jt',     min: 2000000, max: Infinity }
];