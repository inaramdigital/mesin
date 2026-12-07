/* =========================================================
   APP — Garda Mesin
   Toko satu halaman (SPA) dengan routing berbasis hash:
     #/                → Beranda
     #/produk          → Daftar produk (?kategori=&q=&urut=&harga=&merek=&stok=)
     #/produk/:id      → Detail barang
     #/keranjang       → Keranjang
     #/checkout        → Checkout
     #/sukses          → Pesanan berhasil
     #/favorit         → Favorit
   Foto produk ada di folder img/.
   Keranjang & favorit disimpan di localStorage browser.
   ========================================================= */
(function () {
  'use strict';

  const KEYS = { cart: 'gm_cart', fav: 'gm_fav', order: 'gm_last_order' };
  const app = document.getElementById('app');
  const header = document.getElementById('header');

  /* ---------- Ikon produk (garis) ---------- */
  const ICONS = {
    mower: '<svg viewBox="0 0 64 64" class="art"><path d="M10 8l14 26"/><path d="M6 10l8-4"/><path d="M18 34h30a7 7 0 0 1 7 7v3H13v-5a5 5 0 0 1 5-5z"/><rect x="28" y="23" width="15" height="11" rx="2"/><path d="M33 23v-4h5v4"/><circle cx="21" cy="49" r="6"/><circle cx="47" cy="49" r="6"/></svg>',
    trimmer: '<svg viewBox="0 0 64 64" class="art"><path d="M14 14l35 35"/><rect x="5" y="5" width="13" height="11" rx="3" transform="rotate(45 11.5 10.5)"/><path d="M22 22l-7 7M30 30l7-7"/><path d="M13 27l5 5M35 19l5 5"/><path d="M42 54a10 10 0 0 1 12-12"/><circle cx="51" cy="51" r="4"/></svg>',
    chainsaw: '<svg viewBox="0 0 64 64" class="art"><rect x="6" y="26" width="22" height="18" rx="4"/><path d="M10 26c2-9 14-9 16 0"/><path d="M28 29h24a6 6 0 0 1 0 12H28"/><path d="M32 29v-2M38 29v-2M44 29v-2M50 29v-2M32 41v2M38 41v2M44 41v2M50 41v2"/><path d="M12 35h10"/></svg>',
    blade: '<svg viewBox="0 0 64 64" class="art"><circle cx="32" cy="32" r="24"/><path d="M32 10l6 22-6 22-6-22z"/><circle cx="32" cy="32" r="4.5"/></svg>',
    spool: '<svg viewBox="0 0 64 64" class="art"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="14" stroke-dasharray="4 4"/><circle cx="32" cy="32" r="5"/><path d="M54 32h6M4 32h6"/></svg>',
    plug: '<svg viewBox="0 0 64 64" class="art"><path d="M29 4h6v6h-6z"/><rect x="24" y="10" width="16" height="10" rx="1"/><path d="M26 20h12l-2 14h-8z"/><path d="M27 37h10M27 41h10M27 45h10"/><path d="M28 34v14h8V34"/><path d="M32 48v8h7v-4"/></svg>',
    bottle: '<svg viewBox="0 0 64 64" class="art"><rect x="26" y="5" width="12" height="8" rx="1.5"/><path d="M24 13h16v5l6 8v28a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V26l6-8z"/><rect x="22" y="32" width="20" height="14" rx="2"/><path d="M28 39h8"/></svg>',
    shield: '<svg viewBox="0 0 64 64" class="art"><path d="M32 5l22 8v17c0 14-10 24-22 29C20 54 10 44 10 30V13z"/><path d="M21 31l8 8 14-15"/></svg>',
    gear: '<svg viewBox="0 0 64 64" class="art"><circle cx="32" cy="32" r="9"/><path d="M32 6v9M32 49v9M6 32h9M49 32h9M13.6 13.6l6.4 6.4M44 44l6.4 6.4M13.6 50.4l6.4-6.4M44 20l6.4-6.4"/><circle cx="32" cy="32" r="18"/></svg>',
    filter: '<svg viewBox="0 0 64 64" class="art"><rect x="10" y="14" width="44" height="36" rx="6"/><path d="M18 22v20M24 22v20M30 22v20M36 22v20M42 22v20M48 22v20"/></svg>'
  };

  /* ---------- Ikon antarmuka ---------- */
  const UI = {
    heart: '<svg viewBox="0 0 24 24" class="ui ui-heart"><path d="M16.8 4.5c-1.9 0-3.6 1-4.8 2.6-1.2-1.6-2.9-2.6-4.8-2.6C4.3 4.5 2 6.9 2 9.8 2 15.4 12 20 12 20s10-4.6 10-10.2c0-2.9-2.3-5.3-5.2-5.3z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" class="ui"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    left: '<svg viewBox="0 0 24 24" class="ui"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" class="ui"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="ui"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" class="ui"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    filter: '<svg viewBox="0 0 24 24" class="ui"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" class="ui chev"><path d="M6 9l6 6 6-6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" class="ui"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    chat: '<svg viewBox="0 0 24 24" class="ui"><path d="M4 19.5l1.3-3.9A8 8 0 1 1 8.6 19z"/><path d="M9 10.5h6M9 13.5h4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" class="ui"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- Utilitas ---------- */
  const rupiah = (n) => 'Rp' + Number(n).toLocaleString('id-ID');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
  const findCategory = (id) => CATEGORIES.find((c) => c.id === id);
  const variantOf = (p, label) => (p.variants || []).find((v) => v.label === label);
  const priceOf = (p, label) => { const v = variantOf(p, label); return v && v.price ? v.price : p.price; };
  const hasPriceRange = (p) => new Set((p.variants || []).map((v) => priceOf(p, v.label))).size > 1;
  const pctOff = (p, price) => (p.oldPrice && price === p.price && price < p.oldPrice ? Math.round((1 - price / p.oldPrice) * 100) : 0);
  const isMobile = () => window.matchMedia('(max-width: 960px)').matches;
  const shipCost = (opt, subtotal) => (opt.id === 'reguler' && subtotal >= STORE.freeShippingMin ? 0 : opt.cost);
  const stockText = (p) => (p.stock === 0 ? 'Stok habis' : p.stock <= 5 ? `Sisa ${p.stock} unit` : `Stok ${p.stock}`);
  // Link WhatsApp dari nomor di STORE.whatsapp (08xx → 628xx)
  const waLink = (text) => {
    const num = String(STORE.whatsapp).replace(/\D/g, '').replace(/^0/, '62');
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  };

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* abaikan */ }
    }
  };

  /* ---------- Keranjang ---------- */
  const Cart = {
    items: [], // { id, v (varian), qty }
    key: (id, v) => id + '::' + (v || ''),

    load() {
      const s = store.get(KEYS.cart, []);
      this.items = Array.isArray(s) ? s.filter((i) => findProduct(i.id) && i.qty > 0) : [];
    },
    save() { store.set(KEYS.cart, this.items); renderBagCount(); },
    find(key) { return this.items.find((i) => this.key(i.id, i.v) === key); },
    totalFor(id) { return this.items.filter((i) => i.id === id).reduce((s, i) => s + i.qty, 0); },

    add(id, v, qty = 1) {
      const p = findProduct(id);
      if (!p) return false;
      const room = p.stock - this.totalFor(p.id);
      if (p.stock <= 0) { toast('Maaf, stok sedang habis'); return false; }
      if (room <= 0) { toast(`Stok tinggal ${p.stock} unit dan semuanya sudah di keranjang`); return false; }
      const item = this.find(this.key(p.id, v));
      const n = Math.min(qty, room);
      if (item) item.qty += n;
      else this.items.push({ id: p.id, v: v || '', qty: n });
      this.save();
      return true;
    },
    setQty(key, qty) {
      const it = this.find(key);
      if (!it) return;
      const p = findProduct(it.id);
      const others = this.totalFor(it.id) - it.qty;
      it.qty = Math.max(1, Math.min(qty, p.stock - others));
      this.save();
    },
    remove(key) { this.items = this.items.filter((i) => this.key(i.id, i.v) !== key); this.save(); },
    clear() { this.items = []; this.save(); },
    count() { return this.items.reduce((s, i) => s + i.qty, 0); },
    lines() {
      return this.items
        .map((i) => {
          const p = findProduct(i.id);
          return p && { ...i, key: this.key(i.id, i.v), product: p, price: priceOf(p, i.v) };
        })
        .filter(Boolean);
    },
    subtotal() { return this.lines().reduce((s, l) => s + l.price * l.qty, 0); }
  };

  /* ---------- Favorit ---------- */
  const Fav = {
    ids: [],
    load() {
      const s = store.get(KEYS.fav, []);
      this.ids = Array.isArray(s) ? s.filter((id) => findProduct(id)) : [];
    },
    has(id) { return this.ids.includes(Number(id)); },
    toggle(id) {
      id = Number(id);
      this.ids = this.has(id) ? this.ids.filter((x) => x !== id) : [id, ...this.ids];
      store.set(KEYS.fav, this.ids);
      return this.has(id);
    },
    list() { return this.ids.map(findProduct).filter(Boolean); }
  };

  /* ---------- Komponen ---------- */
  // Foto di atas ikon. Alamat foto bisa berisi beberapa pilihan dipisah "|":
  // kalau pilihan pertama tidak ketemu, dicoba pilihan berikutnya.
  // Kalau semua gagal, foto dihapus dan ikon abu-abu yang terlihat.
  window.gmNextPhoto = function (img) {
    const next = (img.dataset.next || '').split('|').filter(Boolean);
    if (next.length) {
      img.src = next.shift();
      img.dataset.next = next.join('|');
    } else {
      img.remove();
    }
  };
  const photo = (src, alt = '', cls = '') => {
    const [first, ...rest] = String(src).split('|');
    return `<img class="${cls}" src="${esc(first)}" data-next="${esc(rest.join('|'))}" alt="${esc(alt)}" loading="lazy" onerror="gmNextPhoto(this)">`;
  };

  function media(p, cls = '') {
    const src = (p.images && p.images[0]) || p.image;
    return `<div class="media ${cls}">${ICONS[p.icon] || ICONS.gear}${src ? photo(src, p.name) : ''}</div>`;
  }

  function priceHTML(p, v) {
    const price = priceOf(p, v);
    const off = pctOff(p, price);
    const from = !v && hasPriceRange(p) ? 'Mulai ' : '';
    return `<span class="price__now">${from}${rupiah(price)}</span>` +
      (off ? `<s class="price__old">${rupiah(p.oldPrice)}</s><span class="price__off">Hemat ${off}%</span>` : '');
  }

  function card(p) {
    const cat = findCategory(p.category);
    const nVar = (p.variants || []).length;
    const off = pctOff(p, p.price);
    const chip = p.stock === 0
      ? '<span class="chip chip--muted">Stok habis</span>'
      : off ? `<span class="chip chip--sale">-${off}%</span>`
      : p.badge ? `<span class="chip">${p.badge}</span>` : '';
    return `
      <a class="pcard" href="#/produk/${p.id}">
        <div class="pcard__media">${media(p)}${chip}</div>
        <div class="pcard__body">
          <p class="pcard__sku">${p.sku || ''}</p>
          <h3 class="pcard__name">${p.name}</h3>
          <p class="pcard__meta">${cat ? cat.short : ''}${nVar ? ` · ${nVar} ukuran` : ''}</p>
          <div class="price">${priceHTML(p)}</div>
          <p class="pcard__stock ${p.stock === 0 ? 'is-out' : p.stock <= 5 ? 'is-low' : ''}">${stockText(p)}</p>
        </div>
      </a>`;
  }

  function rail(title, list, link, sub = '') {
    if (!list.length) return '';
    return `
      <section class="section rail">
        <div class="rail__head">
          <div><h2 class="section__title">${title}</h2>${sub ? `<p class="section__sub">${sub}</p>` : ''}</div>
          <div class="rail__tools">
            ${link ? `<a class="link-u" href="${link}">Lihat Semua</a>` : ''}
            <button class="circle-btn" data-action="scroll" data-dir="-1" aria-label="Sebelumnya">${UI.left}</button>
            <button class="circle-btn" data-action="scroll" data-dir="1" aria-label="Berikutnya">${UI.right}</button>
          </div>
        </div>
        <div class="rail__track">${list.map((p) => `<div class="rail__item">${card(p)}</div>`).join('')}</div>
      </section>`;
  }

  /* =========================================================
     HALAMAN: Beranda
     ========================================================= */
  function renderHome() {
    const featured = PRODUCTS.filter((p) => p.featured);
    const tile = (id, tone, size = '') => {
      const p = findProduct(id);
      if (!p) return '';
      return `
        <a class="tile tile--${tone} ${size ? 'tile--' + size : ''}" href="#/produk/${p.id}">
          ${photo(p.images[0], p.name, 'tile__img')}
          <span class="tile__tag">
            <small>${findCategory(p.category).short}</small>
            <b>${p.name}</b>
            <em>${rupiah(p.price)}</em>
          </span>
        </a>`;
    };
    // Keluhan kompresor yang paling sering ditanyakan → part yang biasanya perlu diganti
    const fixes = [
      { q: 'Tekanan tangki turun sendiri waktu mesin mati', id: 8 },
      { q: 'Angin terus naik, katup pengaman tidak pernah membuang', id: 7 },
      { q: 'Kepala kompresor cepat panas kalau dipakai lama', id: 9 },
      { q: 'Ada bunyi ketukan dari bagian mesin', id: 4 },
      { q: 'Jarum manometer macet atau kacanya berembun', id: 10 }
    ];

    return `
      <section class="hero">
        <div class="hero__copy">
          <p class="eyebrow">Toko teknik · ${STORE.city}</p>
          <h1 class="hero__title">Sparepart kompresor, pompa air &amp; perkakas. <span class="hl">Ready stock.</span></h1>
          <p class="hero__text">Dari stang piston sampai pressure gauge, barangnya ada di rak kami dan harganya jelas. Ragu ukurannya cocok? Kirim foto part lama, kami bantu cek dulu.</p>
          <div class="hero__cta">
            <a href="#/produk" class="btn btn--dark">Lihat Katalog ${UI.arrow}</a>
            <a href="${waLink('Halo Garda Mesin, saya mau tanya part.')}" target="_blank" rel="noopener" class="btn btn--line">${UI.chat} Tanya via WhatsApp</a>
          </div>
          <dl class="hero__facts">
            <div><dt>${PRODUCTS.length}</dt><dd>produk siap kirim</dd></div>
            <div><dt>1–2 hari</dt><dd>sampai di area Bali</dd></div>
            <div><dt>7 hari</dt><dd>garansi tukar barang</dd></div>
          </dl>
        </div>
        <div class="hero__board">
          ${tile(1, 'yellow', 'big')}
          ${tile(3, 'sand')}
          ${tile(11, 'blue')}
        </div>
      </section>

      <section class="section">
        <div class="section__head">
          <h2 class="section__title">Belanja per kategori</h2>
        </div>
        <div class="cats">
          ${CATEGORIES.map((c) => {
            const n = PRODUCTS.filter((p) => p.category === c.id).length;
            return `
              <a class="cat cat--${c.tone}" href="#/produk?kategori=${c.id}">
                <div class="cat__text">
                  <h3>${c.name}</h3>
                  <p>${c.blurb}</p>
                  <span class="cat__count">${n} produk ${UI.arrow}</span>
                </div>
                ${photo(c.image, c.name, 'cat__img')}
              </a>`;
          }).join('')}
        </div>
      </section>

      ${rail('Paling sering dicari', featured, '#/produk', 'Yang paling banyak ditanyakan bengkel dan pelanggan rumahan bulan ini.')}

      <section class="section clinic">
        <div class="clinic__intro">
          <p class="eyebrow eyebrow--yellow">Kompresor bermasalah?</p>
          <h2>Cocokkan gejalanya, temukan part-nya.</h2>
          <p>Ini keluhan yang paling sering kami dengar dari pelanggan bengkel, lengkap dengan part yang biasanya perlu diganti.</p>
          <a href="#/produk?kategori=kompresor" class="btn btn--yellow">Semua sparepart kompresor ${UI.arrow}</a>
        </div>
        <ol class="clinic__list">
          ${fixes.map((f, i) => {
            const p = findProduct(f.id);
            return `
              <li>
                <a href="#/produk/${p.id}">
                  <span class="clinic__no">${String(i + 1).padStart(2, '0')}</span>
                  <span class="clinic__q">${f.q}</span>
                  <span class="clinic__a">
                    ${photo(p.images[0], p.name)}
                    <span><b>${p.name}</b><em>${priceHTML(p)}</em></span>
                  </span>
                </a>
              </li>`;
          }).join('')}
        </ol>
      </section>

      <section class="section">
        <div class="section__head">
          <h2 class="section__title">Katalog lengkap</h2>
          <a class="link-u" href="#/produk">Buka dengan filter</a>
        </div>
        <div class="grid">${PRODUCTS.map(card).join('')}</div>
      </section>

      <section class="section wa">
        <div>
          <h2>Part yang dicari belum ada di katalog?</h2>
          <p>Kirim foto part lama atau nomor part-nya ke WhatsApp kami. Biasanya kami balas di hari yang sama, jam kerja.</p>
        </div>
        <a class="btn btn--dark" href="${waLink('Halo Garda Mesin, saya cari part ini (foto terlampir):')}" target="_blank" rel="noopener">${UI.chat} Kirim foto part</a>
      </section>

      <section class="section perks">
        <div><span>01</span><h3>Dicek sebelum dikirim</h3><p>Ukuran part kami cocokkan lagi dengan pesanan sebelum masuk kardus.</p></div>
        <div><span>02</span><h3>Packing aman</h3><p>Pompa dan piston dibungkus bubble wrap tebal plus kardus double.</p></div>
        <div><span>03</span><h3>COD Denpasar</h3><p>Bayar di tempat untuk area Denpasar dan sekitarnya.</p></div>
        <div><span>04</span><h3>Garansi tukar 7 hari</h3><p>Kalau part tidak cocok atau cacat pabrik, bisa ditukar.</p></div>
      </section>`;
  }

  /* =========================================================
     HALAMAN: Daftar produk (dengan filter)
     ========================================================= */
  let filtersHidden = false;

  function hrefWith(params, changes = {}) {
    const p = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    const s = p.toString();
    return '#/produk' + (s ? '?' + s : '');
  }

  function renderPLP(params) {
    const kategori = params.get('kategori') || '';
    const q = (params.get('q') || '').trim();
    const urut = params.get('urut') || 'unggulan';
    const harga = (params.get('harga') || '').split(',').filter(Boolean);
    const merek = (params.get('merek') || '').split(',').filter(Boolean);
    const stok = params.get('stok') === '1';

    // Pencarian
    let base = PRODUCTS.slice();
    if (q) {
      const t = q.toLowerCase();
      base = base.filter((p) => [p.name, p.brand, p.description, findCategory(p.category)?.name].join(' ').toLowerCase().includes(t));
    }

    // Filter
    let list = base.filter((p) => !kategori || p.category === kategori);
    if (harga.length) {
      const ranges = PRICE_RANGES.filter((r) => harga.includes(r.id));
      list = list.filter((p) => ranges.some((r) => p.price >= r.min && p.price < r.max));
    }
    if (merek.length) list = list.filter((p) => merek.includes(p.brand));
    if (stok) list = list.filter((p) => p.stock > 0);

    // Urutan
    const sorters = {
      unggulan: (a, b) => (b.stock > 0) - (a.stock > 0) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
      termurah: (a, b) => a.price - b.price,
      termahal: (a, b) => b.price - a.price,
      nama: (a, b) => a.name.localeCompare(b.name, 'id')
    };
    list.sort(sorters[urut] || sorters.unggulan);

    const cat = findCategory(kategori);
    const title = q ? `Hasil untuk "${esc(q)}"` : cat ? cat.name : 'Semua Produk';
    const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
    const activeCount = harga.length + merek.length + (stok ? 1 : 0);
    const cb = (group, value, label, checked) => `
      <label class="check"><input type="checkbox" data-filter="${group}" value="${esc(value)}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;

    return `
      <div class="plp ${filtersHidden ? 'is-collapsed' : ''}">
        <header class="plp__head">
          <h1 class="plp__title">${title} <span>(${list.length})</span></h1>
          <div class="plp__tools">
            <button class="tool-btn" data-action="toggle-filters">
              <span class="hide-sm">${filtersHidden ? 'Tampilkan' : 'Sembunyikan'} Filter</span>
              <span class="show-sm">Filter${activeCount ? ` (${activeCount})` : ''}</span>
              ${UI.filter}
            </button>
            <label class="sortby">
              <span>Urutkan:</span>
              <select id="sortSelect">
                <option value="unggulan" ${urut === 'unggulan' ? 'selected' : ''}>Unggulan</option>
                <option value="termurah" ${urut === 'termurah' ? 'selected' : ''}>Harga: Rendah–Tinggi</option>
                <option value="termahal" ${urut === 'termahal' ? 'selected' : ''}>Harga: Tinggi–Rendah</option>
                <option value="nama" ${urut === 'nama' ? 'selected' : ''}>Nama A–Z</option>
              </select>
            </label>
          </div>
        </header>

        <div class="plp__body">
          <aside class="filters" aria-label="Filter produk">
            <div class="filters__mhead">
              <b>Filter</b>
              <button class="icon-btn" data-action="close-filters" aria-label="Tutup">${UI.close}</button>
            </div>

            <nav class="filters__cats">
              <a href="${hrefWith(params, { kategori: '' })}" class="${!kategori ? 'is-active' : ''}">Semua Produk</a>
              ${CATEGORIES.map((c) => `
                <a href="${hrefWith(params, { kategori: c.id })}" class="${kategori === c.id ? 'is-active' : ''}">
                  ${c.name} <small>${base.filter((p) => p.category === c.id).length}</small>
                </a>`).join('')}
            </nav>

            <details class="fgroup" open>
              <summary>Harga ${UI.chevron}</summary>
              ${PRICE_RANGES.map((r) => cb('harga', r.id, r.label, harga.includes(r.id))).join('')}
            </details>
            <details class="fgroup" open>
              <summary>Merek ${UI.chevron}</summary>
              ${brands.map((b) => cb('merek', b, b, merek.includes(b))).join('')}
            </details>
            <details class="fgroup" open>
              <summary>Ketersediaan ${UI.chevron}</summary>
              ${cb('stok', '1', 'Hanya yang tersedia', stok)}
            </details>

            <div class="filters__foot">
              ${activeCount ? '<button class="pill pill--outline" data-action="reset-filters">Hapus Filter</button>' : ''}
              <button class="pill pill--dark show-sm-flex" data-action="close-filters">Terapkan (${list.length})</button>
            </div>
          </aside>

          <div class="plp__grid grid">
            ${list.length
              ? list.map(card).join('')
              : `<div class="empty">
                   <h2>Produk tidak ditemukan</h2>
                   <p>Coba kata kunci lain atau hapus beberapa filter.</p>
                   <a href="#/produk" class="pill pill--dark">Lihat Semua Produk</a>
                 </div>`}
          </div>
        </div>
      </div>`;
  }

  /* =========================================================
     HALAMAN: Detail barang
     ========================================================= */
  let pdpVariant = '';

  function renderPDP(id) {
    const p = findProduct(id);
    if (!p) return renderNotFound();
    const cat = findCategory(p.category);
    const fav = Fav.has(p.id);
    const imgs = p.images || [];
    const related = (p.related || []).map(findProduct).filter(Boolean);
    const similar = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id && !(p.related || []).includes(x.id));

    return `
      <div class="pdp">
        <div class="pdp__gallery ${imgs.length > 1 ? 'has-thumbs' : ''}">
          ${imgs.length > 1 ? `
            <div class="pdp__thumbs">
              ${imgs.map((src, i) => `<button class="pdp__thumb ${i === 0 ? 'is-active' : ''}" data-action="thumb" data-src="${esc(src)}">${photo(src)}</button>`).join('')}
            </div>` : ''}
          ${media(p, 'media--pdp')}
        </div>

        <div class="pdp__info">
          <p class="pdp__sku">${p.sku || ''}${p.badge ? ` <span class="chip">${p.badge}</span>` : ''}</p>
          <h1 class="pdp__name">${p.name}</h1>
          <p class="pdp__cat"><a href="#/produk?kategori=${p.category}">${cat.name}</a> · ${p.brand}</p>
          <div class="price price--pdp" id="pdpPrice">${priceHTML(p, pdpVariant)}</div>

          ${p.variants && p.variants.length ? `
            <div class="variant" id="variantBox">
              <div class="variant__head"><span>Pilih ukuran</span></div>
              <div class="variant__grid">
                ${p.variants.map((v) => `
                  <button class="variant__btn ${pdpVariant === v.label ? 'is-selected' : ''}" data-action="pick-variant" data-id="${p.id}" data-v="${esc(v.label)}" ${p.stock ? '' : 'disabled'}>${v.label}</button>`).join('')}
              </div>
              <p class="variant__err" id="variantErr"></p>
            </div>` : ''}

          <p class="pdp__stock ${p.stock === 0 ? 'is-out' : p.stock <= 5 ? 'is-low' : ''}">${stockText(p)}${p.stock && p.stock <= 5 ? ', segera pesan' : ''}</p>

          <div class="pdp__actions">
            <button class="pill pill--dark pill--xl" data-action="add-bag" data-id="${p.id}" ${p.stock ? '' : 'disabled'}>
              ${p.stock ? 'Tambah ke Keranjang' : 'Stok Habis'}
            </button>
            <div class="pdp__actions-row">
              <button class="pill pill--outline pill--xl ${fav ? 'is-fav' : ''}" data-action="fav" data-id="${p.id}">
                ${UI.heart} ${fav ? 'Difavoritkan' : 'Favorit'}
              </button>
              <a class="pill pill--outline pill--xl" href="${waLink(`Halo Garda Mesin, saya mau tanya ${p.name} (${p.sku}).`)}" target="_blank" rel="noopener">
                ${UI.chat} Tanya stok
              </a>
            </div>
          </div>

          <div class="pdp__ship">
            ${UI.truck}
            <p><b>Gratis Ongkir Reguler</b><br>untuk belanja di atas ${rupiah(STORE.freeShippingMin)}. Bisa COD.</p>
          </div>

          <p class="pdp__desc">${p.description}</p>
          <ul class="pdp__bullets">
            <li>Merek: ${p.brand}</li>
            <li>Kategori: ${cat.name}</li>
          </ul>

          <details class="acc">
            <summary>Spesifikasi ${UI.chevron}</summary>
            <table class="specs">
              ${Object.entries(p.specs || {}).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
            </table>
          </details>
          <details class="acc">
            <summary>Pengiriman & Pengembalian ${UI.chevron}</summary>
            <ul class="acc__list">
              ${SHIPPING_OPTIONS.map((s) => `<li><b>${s.name}:</b> ${s.eta}, ${s.cost ? rupiah(s.cost) : 'gratis'}</li>`).join('')}
            </ul>
            <p>Reguler gratis untuk belanja di atas ${rupiah(STORE.freeShippingMin)}. Barang cacat dari pabrik bisa ditukar maksimal 7 hari setelah diterima.</p>
          </details>
          <details class="acc">
            <summary>Garansi ${UI.chevron}</summary>
            <p>${p.category === 'mesin' || p.category === 'gergaji'
              ? 'Garansi resmi mesin 1 tahun (servis & suku cadang). Simpan nota pembelian dan kartu garansi.'
              : 'Garansi tukar barang 7 hari untuk cacat produksi.'}</p>
          </details>
        </div>
      </div>

      ${rail('Sering dibeli bersama', related)}
      ${rail('Produk lain di kategori ini', similar, `#/produk?kategori=${p.category}`)}`;
  }

  /* =========================================================
     HALAMAN: Keranjang
     ========================================================= */
  function renderBag() {
    const lines = Cart.lines();
    const subtotal = Cart.subtotal();
    const favs = Fav.list();

    if (!lines.length) {
      return `
        <div class="bag bag--empty">
          <div class="bag__main">
            <h1 class="bag__title">Keranjang</h1>
            <p>Tidak ada barang di keranjang Anda.</p>
            <a href="#/produk" class="pill pill--dark pill--xl">Mulai Belanja</a>
          </div>
        </div>
        ${rail('Favorit Anda', favs, '#/favorit')}`;
    }

    const left = STORE.freeShippingMin - subtotal;
    const pct = Math.min(100, Math.round((subtotal / STORE.freeShippingMin) * 100));

    return `
      <div class="bag">
        <div class="bag__main">
          <div class="meter ${left <= 0 ? 'is-done' : ''}">
            <p>${left <= 0
              ? '<b>Selamat!</b> Anda mendapat Gratis Ongkir Reguler.'
              : `Belanja <b>${rupiah(left)}</b> lagi untuk Gratis Ongkir Reguler.`}</p>
            <div class="meter__bar"><span style="width:${pct}%"></span></div>
          </div>

          <h1 class="bag__title">Keranjang</h1>

          ${lines.map((l) => {
            const p = l.product;
            const others = Cart.totalFor(p.id) - l.qty;
            const max = Math.max(l.qty, Math.min(10, p.stock - others));
            return `
              <div class="bag-item">
                <a href="#/produk/${p.id}" class="bag-item__media">${media(p)}</a>
                <div class="bag-item__info">
                  <div class="bag-item__top">
                    <a href="#/produk/${p.id}" class="bag-item__name">${p.name}</a>
                    <b>${rupiah(l.price * l.qty)}</b>
                  </div>
                  <p class="muted">${findCategory(p.category).name}</p>
                  ${l.v ? `<p class="muted">Ukuran: ${esc(l.v)}</p>` : ''}
                  <p class="muted">${rupiah(l.price)} / unit</p>
                  <div class="bag-item__ctrl">
                    <label class="qty-select">
                      <span>Jumlah</span>
                      <select data-qty-key="${esc(l.key)}">
                        ${Array.from({ length: max }, (_, i) => i + 1).map((n) => `<option ${n === l.qty ? 'selected' : ''}>${n}</option>`).join('')}
                      </select>
                    </label>
                    <button class="icon-btn ${Fav.has(p.id) ? 'is-fav' : ''}" data-action="fav" data-id="${p.id}" aria-label="Favorit">${UI.heart}</button>
                    <button class="icon-btn" data-action="remove" data-key="${esc(l.key)}" aria-label="Hapus">${UI.trash}</button>
                  </div>
                </div>
              </div>`;
          }).join('')}
        </div>

        <aside class="bag__summary">
          <h2>Ringkasan</h2>
          <div class="sum-row"><span>Subtotal</span><span>${rupiah(subtotal)}</span></div>
          <div class="sum-row"><span>Estimasi Ongkir</span><span>${left <= 0 ? 'Gratis' : 'Mulai ' + rupiah(SHIPPING_OPTIONS[0].cost)}</span></div>
          <div class="sum-row sum-row--total"><span>Total</span><span>${rupiah(subtotal)}</span></div>
          <p class="fine">Ongkir final dihitung di halaman checkout.</p>
          <a href="#/checkout" class="pill pill--dark pill--xl pill--block">Checkout</a>
        </aside>
      </div>
      ${rail('Favorit Anda', favs, '#/favorit')}`;
  }

  /* =========================================================
     HALAMAN: Checkout
     ========================================================= */
  function renderCheckout() {
    const lines = Cart.lines();
    if (!lines.length) { location.hash = '#/keranjang'; return null; }
    const subtotal = Cart.subtotal();

    const field = (name, label, type = 'text', attrs = '', full = false) => `
      <div class="field ${full ? 'field--full' : ''}">
        <input id="f-${name}" name="${name}" type="${type}" placeholder=" " ${attrs}>
        <label for="f-${name}">${label}</label>
        <small class="field__error"></small>
      </div>`;
    const area = (name, label, rows) => `
      <div class="field field--full">
        <textarea id="f-${name}" name="${name}" rows="${rows}" placeholder=" "></textarea>
        <label for="f-${name}">${label}</label>
        <small class="field__error"></small>
      </div>`;

    return `
      <div class="co">
        <form id="checkoutForm" class="co__form" novalidate>
          <h1 class="co__title">Checkout</h1>

          <section class="co__sec">
            <h2>Data Penerima</h2>
            <div class="fgrid">
              ${field('nama', 'Nama Lengkap*', 'text', 'autocomplete="name"')}
              ${field('hp', 'No. HP / WhatsApp*', 'tel', 'autocomplete="tel"')}
              ${field('email', 'Email (opsional)', 'email', 'autocomplete="email"', true)}
            </div>
          </section>

          <section class="co__sec">
            <h2>Alamat Pengiriman</h2>
            <div class="fgrid">
              ${area('alamat', 'Alamat Lengkap* (jalan, no. rumah, kelurahan, kecamatan)', 3)}
              ${field('kota', 'Kota / Kabupaten*')}
              ${field('kodepos', 'Kode Pos*', 'text', 'inputmode="numeric" maxlength="5"')}
            </div>
          </section>

          <section class="co__sec">
            <h2>Metode Pengiriman</h2>
            <div class="opts">
              ${SHIPPING_OPTIONS.map((s, i) => {
                const c = shipCost(s, subtotal);
                return `
                  <label class="opt">
                    <input type="radio" name="kirim" value="${s.id}" ${i === 0 ? 'checked' : ''}>
                    <span class="opt__body"><b>${s.name}</b><small>${s.eta}</small></span>
                    <span class="opt__price">${c ? rupiah(c) : 'Gratis'}</span>
                  </label>`;
              }).join('')}
            </div>
          </section>

          <section class="co__sec">
            <h2>Pembayaran</h2>
            <div class="opts">
              ${PAYMENT_OPTIONS.map((m, i) => `
                <label class="opt">
                  <input type="radio" name="bayar" value="${m.id}" ${i === 0 ? 'checked' : ''}>
                  <span class="opt__body"><b>${m.name}</b><small>${m.note}</small></span>
                </label>`).join('')}
            </div>
            <div class="fgrid" style="margin-top:16px">${area('catatan', 'Catatan untuk penjual (opsional)', 2)}</div>
          </section>

          <button type="submit" class="pill pill--dark pill--xl pill--block">Buat Pesanan</button>
          <p class="fine center">Dengan menekan "Buat Pesanan", Anda menyetujui syarat & ketentuan Garda Mesin.</p>
        </form>

        <aside class="co__summary">
          <h2>Ringkasan Pesanan</h2>
          <div class="sum-row"><span>Subtotal</span><span>${rupiah(subtotal)}</span></div>
          <div class="sum-row"><span>Ongkir</span><span id="sumShip">-</span></div>
          <div class="sum-row sum-row--total"><span>Total</span><span id="sumTotal">-</span></div>

          <h3 class="co__inbag">Di Keranjang Anda (${Cart.count()})</h3>
          ${lines.map((l) => `
            <div class="mini">
              ${media(l.product)}
              <div>
                <b>${l.product.name}</b>
                ${l.v ? `<span>Ukuran: ${esc(l.v)}</span>` : ''}
                <span>Jumlah: ${l.qty}</span>
                <span>${rupiah(l.price * l.qty)}</span>
              </div>
            </div>`).join('')}
        </aside>
      </div>`;
  }

  function setupCheckout() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;
    const subtotal = Cart.subtotal();

    const updateTotals = () => {
      const opt = SHIPPING_OPTIONS.find((s) => s.id === form.kirim.value) || SHIPPING_OPTIONS[0];
      const c = shipCost(opt, subtotal);
      document.getElementById('sumShip').textContent = c ? rupiah(c) : 'Gratis';
      document.getElementById('sumTotal').textContent = rupiah(subtotal + c);
    };
    form.addEventListener('change', (e) => { if (e.target.name === 'kirim') updateTotals(); });
    form.addEventListener('input', (e) => { const f = e.target.closest('.field'); if (f) setError(f, ''); });
    updateTotals();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const errors = validateCheckout(data);

      form.querySelectorAll('.field').forEach((f) => setError(f, ''));
      const names = Object.keys(errors);
      names.forEach((n) => setError(form.querySelector(`[name="${n}"]`)?.closest('.field'), errors[n]));
      if (names.length) {
        form.querySelector(`[name="${names[0]}"]`)?.focus();
        toast('Mohon lengkapi data yang ditandai');
        return;
      }

      const opt = SHIPPING_OPTIONS.find((s) => s.id === data.kirim);
      const pay = PAYMENT_OPTIONS.find((m) => m.id === data.bayar);
      const ship = shipCost(opt, subtotal);
      const now = new Date();
      const order = {
        no: 'GM-' + now.toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000),
        date: now.toISOString(),
        customer: {
          nama: data.nama.trim(), hp: data.hp.trim(), email: (data.email || '').trim(),
          alamat: data.alamat.trim(), kota: data.kota.trim(), kodepos: data.kodepos.trim(),
          catatan: (data.catatan || '').trim()
        },
        items: Cart.lines().map((l) => ({ id: l.product.id, name: l.product.name, variant: l.v, price: l.price, qty: l.qty })),
        subtotal,
        shipping: { name: opt.name, eta: opt.eta, cost: ship },
        payment: { id: pay.id, name: pay.name, instruction: pay.instruction },
        total: subtotal + ship
      };

      store.set(KEYS.order, order);
      Cart.clear();
      location.hash = '#/sukses';
    });
  }

  function validateCheckout(d) {
    const err = {};
    if (!d.nama || d.nama.trim().length < 3) err.nama = 'Nama minimal 3 huruf.';
    const hp = (d.hp || '').replace(/[\s-]/g, '');
    if (!/^(\+62|62|0)8\d{7,11}$/.test(hp)) err.hp = 'Masukkan nomor HP yang valid, contoh 081234567890.';
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) err.email = 'Format email tidak valid.';
    if (!d.alamat || d.alamat.trim().length < 10) err.alamat = 'Tulis alamat lengkap (minimal 10 karakter).';
    if (!d.kota || !d.kota.trim()) err.kota = 'Kota wajib diisi.';
    if (!/^\d{5}$/.test((d.kodepos || '').trim())) err.kodepos = 'Kode pos harus 5 angka.';
    return err;
  }

  function setError(fieldEl, msg) {
    if (!fieldEl) return;
    fieldEl.classList.toggle('is-invalid', !!msg);
    const s = fieldEl.querySelector('.field__error');
    if (s) s.textContent = msg;
  }

  /* =========================================================
     HALAMAN: Sukses
     ========================================================= */
  function renderSuccess() {
    const o = store.get(KEYS.order, null);
    if (!o) {
      return `<div class="empty"><h2>Belum ada pesanan</h2><p>Silakan belanja terlebih dahulu.</p><a href="#/produk" class="pill pill--dark">Mulai Belanja</a></div>`;
    }
    const c = o.customer;
    const tanggal = new Date(o.date).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });

    return `
      <section class="done">
        <div class="done__check">${UI.check}</div>
        <h1 class="display display--md">Terima Kasih!</h1>
        <p class="done__lead">Pesanan Anda sudah kami terima, ${esc(c.nama)}. Admin akan menghubungi ${esc(c.hp)} via WhatsApp untuk konfirmasi.</p>

        <div class="receipt">
          <div class="receipt__grid">
            <div><small>No. Pesanan</small><b>${esc(o.no)}</b></div>
            <div><small>Tanggal</small><b>${tanggal}</b></div>
            <div><small>Total Bayar</small><b>${rupiah(o.total)}</b></div>
          </div>

          <div class="receipt__pay">
            <b>Cara Bayar: ${esc(o.payment.name)}</b>
            <p>${esc(o.payment.instruction)}</p>
          </div>

          <table class="receipt__table">
            ${o.items.map((i) => `<tr><td>${esc(i.name)}${i.variant ? ` <span class="muted">(${esc(i.variant)})</span>` : ''} <span class="muted">× ${i.qty}</span></td><td>${rupiah(i.price * i.qty)}</td></tr>`).join('')}
            <tr class="sep"><td>Subtotal</td><td>${rupiah(o.subtotal)}</td></tr>
            <tr><td>Ongkir (${esc(o.shipping.name)} · ${esc(o.shipping.eta)})</td><td>${o.shipping.cost ? rupiah(o.shipping.cost) : 'Gratis'}</td></tr>
            <tr class="total"><td>Total</td><td>${rupiah(o.total)}</td></tr>
          </table>

          <div class="receipt__addr">
            <small>Dikirim ke</small>
            <p><b>${esc(c.nama)}</b> · ${esc(c.hp)}<br>${esc(c.alamat)}, ${esc(c.kota)} ${esc(c.kodepos)}</p>
            ${c.catatan ? `<p class="muted">Catatan: ${esc(c.catatan)}</p>` : ''}
          </div>
        </div>

        <div class="done__cta">
          <a href="#/" class="pill pill--outline pill--xl">Kembali ke Beranda</a>
          <a href="#/produk" class="pill pill--dark pill--xl">Belanja Lagi</a>
        </div>
      </section>`;
  }

  /* =========================================================
     HALAMAN: Favorit & 404
     ========================================================= */
  function renderFav() {
    const list = Fav.list();
    return `
      <h1 class="page-title">Favorit</h1>
      ${list.length
        ? `<div class="fav-grid">${list.map((p) => `
            <div class="fav-item">
              ${card(p)}
              <button class="fav-item__btn is-fav" data-action="fav" data-id="${p.id}" aria-label="Hapus dari favorit">${UI.heart}</button>
            </div>`).join('')}</div>`
        : `<div class="empty"><h2>Belum ada favorit</h2><p>Barang yang Anda favoritkan akan muncul di sini.</p><a href="#/produk" class="pill pill--dark">Lihat Produk</a></div>`}`;
  }

  function renderNotFound() {
    return `<div class="empty"><h2>Halaman tidak ditemukan</h2><p>Link yang Anda buka mungkin salah atau produk sudah tidak tersedia.</p><a href="#/" class="pill pill--dark">Ke Beranda</a></div>`;
  }

  /* =========================================================
     Router
     ========================================================= */
  let lastPath = null;

  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, query = ''] = raw.split('?');
    return { path, parts: path.split('/').filter(Boolean), params: new URLSearchParams(query) };
  }

  function router() {
    const { path, parts, params } = parseHash();
    const page = parts[0] || 'home';
    const samePath = path === lastPath;
    if (!samePath) { pdpVariant = ''; document.body.classList.remove('filters-open'); }

    let html;
    if (page === 'home') html = renderHome();
    else if (page === 'produk' && parts[1]) html = renderPDP(parts[1]);
    else if (page === 'produk') html = renderPLP(params);
    else if (page === 'keranjang') html = renderBag();
    else if (page === 'checkout') html = renderCheckout();
    else if (page === 'sukses') html = renderSuccess();
    else if (page === 'favorit') html = renderFav();
    else html = renderNotFound();
    if (html === null) return; // sedang dialihkan

    app.innerHTML = html;
    lastPath = path;
    document.body.classList.toggle('is-checkout', page === 'checkout');
    setActiveNav(page, parts, params);
    closeDrawer();
    hideBagPop();
    if (!samePath) window.scrollTo(0, 0);

    document.querySelectorAll('.js-search-input').forEach((i) => {
      i.value = page === 'produk' && !parts[1] ? params.get('q') || '' : '';
    });
    if (page === 'checkout') setupCheckout();

    const titles = { home: 'Beranda', produk: 'Produk', keranjang: 'Keranjang', checkout: 'Checkout', sukses: 'Pesanan Berhasil', favorit: 'Favorit' };
    const prod = page === 'produk' && parts[1] ? findProduct(parts[1]) : null;
    document.title = (prod ? prod.name : titles[page] || 'Garda Mesin') + ' | Garda Mesin';
  }

  function setActiveNav(page, parts, params) {
    let key = '';
    if (page === 'produk' && !parts[1]) key = params.get('kategori') || (params.get('q') ? '' : 'semua');
    if (page === 'produk' && parts[1]) key = findProduct(parts[1])?.category || '';
    document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === key));
  }

  /* =========================================================
     Header, popup, toast
     ========================================================= */
  function renderBagCount() {
    const n = Cart.count();
    const el = document.getElementById('cartCount');
    el.textContent = n ? (n > 99 ? '9+' : n) : '';
  }

  let popTimer;
  function showBagPop(p, v) {
    const pop = document.getElementById('bagPop');
    pop.innerHTML = `
      <div class="bagpop__head">
        <span class="bagpop__ok">${UI.check}</span>
        <b>Ditambahkan ke Keranjang</b>
        <button class="icon-btn" data-action="close-pop" aria-label="Tutup">${UI.close}</button>
      </div>
      <div class="bagpop__item">
        ${media(p)}
        <div>
          <b>${p.name}</b>
          <span>${findCategory(p.category).name}</span>
          ${v ? `<span>Ukuran: ${esc(v)}</span>` : ''}
          <span>${rupiah(priceOf(p, v))}</span>
        </div>
      </div>
      <div class="bagpop__actions">
        <a href="#/keranjang" class="pill pill--outline pill--xl">Lihat Keranjang (${Cart.count()})</a>
        <a href="#/checkout" class="pill pill--dark pill--xl">Checkout</a>
      </div>`;
    header.classList.remove('is-hidden');
    document.body.classList.add('pop-open');
    clearTimeout(popTimer);
    popTimer = setTimeout(hideBagPop, 6000);
  }
  function hideBagPop() { document.body.classList.remove('pop-open'); }
  function closeDrawer() { document.body.classList.remove('drawer-open'); }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2400);
  }

  /* =========================================================
     Event: klik
     ========================================================= */
  document.addEventListener('click', (e) => {
    // Tutup menu / popup saat link di dalamnya diklik
    if (e.target.closest('.drawer a')) closeDrawer();
    if (e.target.closest('.bagpop a')) hideBagPop();

    const el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    const id = Number(el.dataset.id);

    switch (el.dataset.action) {
      case 'scroll': {
        const track = el.closest('.rail').querySelector('.rail__track');
        track.scrollBy({ left: Number(el.dataset.dir) * track.clientWidth * 0.85, behavior: 'smooth' });
        break;
      }
      case 'pick-variant': {
        pdpVariant = el.dataset.v;
        document.querySelectorAll('.variant__btn').forEach((b) => b.classList.toggle('is-selected', b === el));
        document.getElementById('variantBox').classList.remove('has-error');
        document.getElementById('variantErr').textContent = '';
        document.getElementById('pdpPrice').innerHTML = priceHTML(findProduct(id), pdpVariant);
        break;
      }
      case 'add-bag': {
        const p = findProduct(id);
        if (p.variants && p.variants.length && !pdpVariant) {
          const box = document.getElementById('variantBox');
          box.classList.add('has-error');
          document.getElementById('variantErr').textContent = 'Silakan pilih ukuran terlebih dahulu.';
          box.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        if (Cart.add(id, pdpVariant)) showBagPop(p, pdpVariant);
        break;
      }
      case 'fav': {
        const on = Fav.toggle(id);
        toast(on ? 'Ditambahkan ke Favorit' : 'Dihapus dari Favorit');
        router();
        break;
      }
      case 'remove':
        Cart.remove(el.dataset.key);
        router();
        break;
      case 'thumb': {
        const main = document.querySelector('.media--pdp img');
        if (main) main.src = el.dataset.src.split('|')[0];
        document.querySelectorAll('.pdp__thumb').forEach((t) => t.classList.toggle('is-active', t === el));
        break;
      }
      case 'toggle-filters':
        if (isMobile()) document.body.classList.toggle('filters-open');
        else { filtersHidden = !filtersHidden; router(); }
        break;
      case 'close-filters':
        document.body.classList.remove('filters-open');
        break;
      case 'reset-filters': {
        const { params } = parseHash();
        ['harga', 'merek', 'stok'].forEach((k) => params.delete(k));
        location.hash = hrefWith(params);
        break;
      }
      case 'close-pop': hideBagPop(); break;
      case 'menu': document.body.classList.add('drawer-open'); break;
      case 'close-menu': closeDrawer(); break;
    }
  });

  /* Event: perubahan input (jumlah, filter, urutan) */
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-qty-key]')) {
      Cart.setQty(t.dataset.qtyKey, Number(t.value));
      router();
    } else if (t.matches('[data-filter]')) {
      const { params } = parseHash();
      const group = t.dataset.filter;
      if (group === 'stok') {
        t.checked ? params.set('stok', '1') : params.delete('stok');
      } else {
        const vals = [...document.querySelectorAll(`[data-filter="${group}"]:checked`)].map((i) => i.value);
        vals.length ? params.set(group, vals.join(',')) : params.delete(group);
      }
      location.hash = hrefWith(params);
    } else if (t.id === 'sortSelect') {
      const { params } = parseHash();
      t.value === 'unggulan' ? params.delete('urut') : params.set('urut', t.value);
      location.hash = hrefWith(params);
    }
  });

  /* Pencarian (header & menu HP) */
  document.querySelectorAll('.js-search').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.querySelector('input').value.trim();
      location.hash = q ? '#/produk?q=' + encodeURIComponent(q) : '#/produk';
      closeDrawer();
    });
  });

  /* Header sembunyi saat scroll ke bawah, muncul saat scroll ke atas */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('is-hidden', y > lastY && y > 160 && !document.body.classList.contains('pop-open'));
    lastY = y;
  }, { passive: true });

  /* Tombol Esc menutup popup / menu */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { hideBagPop(); closeDrawer(); document.body.classList.remove('filters-open'); }
  });

  /* Teks promo berganti */
  const promos = [
    `Gratis ongkir Reguler untuk belanja di atas ${rupiah(STORE.freeShippingMin)}`,
    'Pesan sebelum jam 14.00, dikirim hari itu juga',
    'Bisa COD untuk area Denpasar & sekitarnya'
  ];
  let promoIdx = 0;
  const promoEl = document.getElementById('promoText');
  promoEl.textContent = promos[0];
  setInterval(() => {
    promoEl.classList.add('is-fading');
    setTimeout(() => {
      promoIdx = (promoIdx + 1) % promos.length;
      promoEl.textContent = promos[promoIdx];
      promoEl.classList.remove('is-fading');
    }, 300);
  }, 4500);

  /* Sinkron jika toko dibuka di beberapa tab */
  window.addEventListener('storage', (e) => {
    if (e.key === KEYS.cart) { Cart.load(); renderBagCount(); router(); }
    if (e.key === KEYS.fav) { Fav.load(); router(); }
  });

  /* ---------- Mulai ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  Cart.load();
  Fav.load();
  renderBagCount();
  window.addEventListener('hashchange', router);
  router();
})();