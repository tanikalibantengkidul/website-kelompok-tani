/* =========================================================
   Website Kelompok Tani — membaca data dari folder /data
   lalu menyusun isi halaman. Data diedit lewat Pages CMS.
   ========================================================= */

const DATA_FILES = ['site', 'produk', 'pengurus', 'mitra', 'galeri', 'berita'];

/* ---------- Ikon (SVG garis) ---------- */
const ICONS = {
  sprout: '<path d="M12 20v-8"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 14c0-4 3-7 8-7 0 5-3 7-8 7z"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',
  basket: '<path d="M4 10h16l-2 9H6z"/><path d="M8 10l4-6 4 6"/><path d="M10 14v2M14 14v2"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5 5"/>',
  droplet: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  tractor: '<circle cx="7" cy="16" r="3"/><circle cx="18" cy="17" r="2"/><path d="M4 13V7h6l2 6h6v4"/><path d="M14 13V9h3"/>',
  shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  phone: '<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  quote: '<path d="M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  tiktok: '<path d="M14 3v11a4 4 0 1 1-4-4"/><path d="M14 3c1 3 3 4 6 4"/>',
  youtube: '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>',
};
const icon = (name, size = 22, cls = '') =>
  `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.leaf}</svg>`;

/* ---------- Bantuan ---------- */
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (p) => esc(String(p || '').replace(/^\/+/, '')); // path gambar selalu relatif
const inisial = (n) => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]).join('').toUpperCase();
const slugify = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const tanggal = (d) => {
  const t = new Date(d);
  return isNaN(t) ? esc(d) : t.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};
const $ = (sel) => document.querySelector(sel);

let S = {}; // site.json
const waLink = (pesan = '') => {
  const nomor = String(S.whatsapp || '').replace(/\D/g, '');
  return `https://wa.me/${nomor}${pesan ? `?text=${encodeURIComponent(pesan)}` : ''}`;
};
const namaLengkap = () => `${S.jenis || ''} ${S.nama || ''}`.trim();
const btnDot = (size = 16) => `<span class="btn-dot">${icon('arrow', size)}</span>`;

async function loadData() {
  const entries = await Promise.all(
    DATA_FILES.map(async (f) => {
      const res = await fetch(`data/${f}.json`, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`Gagal memuat data/${f}.json`);
      return [f, await res.json()];
    }),
  );
  return Object.fromEntries(entries);
}

/* ---------- Header & footer (dipakai semua halaman) ---------- */
function renderHeader() {
  const page = document.body.dataset.page;
  const menu = [
    ['index.html', 'Beranda', 'home'],
    ['index.html#tentang', 'Tentang', ''],
    ['produk.html', 'Hasil Tani', 'produk'],
    ['index.html#pengurus', 'Pengurus', ''],
    ['berita.html', 'Berita', 'berita'],
    ['index.html#kontak', 'Kontak', ''],
  ];
  const sosmed = Object.entries(S.sosmed || {}).filter(([, u]) => u);
  const tanya = waLink(`Halo ${namaLengkap()}, saya ingin bertanya.`);
  $('#site-header').innerHTML = `
  <div class="topbar"><div class="container topbar-inner">
    <div class="topbar-info">
      <span>${icon('pin', 15)} ${esc(S.alamat)}</span>
      <a href="mailto:${esc(S.email)}">${icon('mail', 15)} ${esc(S.email)}</a>
    </div>
    <div class="topbar-social"><span>Ikuti kami:</span>
      ${sosmed.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${icon(n, 15)}</a>`).join('')}
    </div>
  </div></div>
  <header class="navbar" id="navbar"><div class="container navbar-inner">
    <a href="index.html" class="brand"><img src="${img(S.logo)}" alt="" width="40" height="40"><span><small>${esc(S.jenis)}</small>${esc(S.nama)}</span></a>
    <nav class="nav-links" id="nav-links" aria-label="Menu utama">
      ${menu.map(([h, l, p]) => `<a href="${h}" class="${p && p === page ? 'active' : ''}">${l}</a>`).join('')}
      <a href="${tanya}" class="btn btn-dark nav-cta-mobile" target="_blank" rel="noopener">Hubungi Kami ${btnDot()}</a>
    </nav>
    <a href="${tanya}" class="btn btn-dark nav-cta" target="_blank" rel="noopener">Hubungi Kami ${btnDot()}</a>
    <button class="nav-toggle" id="nav-toggle" aria-label="Buka menu" aria-expanded="false" aria-controls="nav-links">${icon('menu', 24)}</button>
  </div></header>`;

  const btn = $('#nav-toggle');
  const links = $('#nav-links');
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(links.classList.toggle('open'))));
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));
  const nav = $('#navbar');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function renderFooter() {
  const sosmed = Object.entries(S.sosmed || {}).filter(([, u]) => u);
  $('#site-footer').innerHTML = `
  <footer class="footer"><div class="container">
    <div class="footer-cta">
      <div><h2>Pesan Hasil Tani Langsung dari Petani</h2><p>Kirim pesan WhatsApp, kami bantu cek ketersediaan dan harga terbaru.</p></div>
      <a href="${waLink(`Halo ${namaLengkap()}, saya ingin memesan hasil tani.`)}" class="btn btn-dark" target="_blank" rel="noopener">${icon('whatsapp', 18)} Chat WhatsApp</a>
    </div>
    <div class="footer-grid">
      <div>
        <a href="index.html" class="brand brand-light"><img src="${img(S.logo)}" alt="" width="40" height="40"><span><small>${esc(S.jenis)}</small>${esc(S.nama)}</span></a>
        <p class="footer-about">${esc(S.tagline)}.</p>
        <div class="footer-social">${sosmed.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${icon(n, 18)}</a>`).join('')}</div>
      </div>
      <div><h3>Menu</h3><ul>
        <li><a href="index.html">Beranda</a></li><li><a href="index.html#tentang">Tentang Kami</a></li>
        <li><a href="produk.html">Hasil Tani</a></li><li><a href="berita.html">Berita</a></li>
      </ul></div>
      <div><h3>Hasil Tani</h3><ul>
        ${['Sayuran', 'Buah', 'Bibit', 'Olahan'].map((k) => `<li><a href="produk.html?kategori=${k}">${k}</a></li>`).join('')}
      </ul></div>
      <div><h3>Kontak</h3><ul class="footer-contact">
        <li>${icon('pin', 16)} ${esc(S.alamat)}</li>
        <li>${icon('phone', 16)} +${esc(S.whatsapp)}</li>
        <li>${icon('mail', 16)} ${esc(S.email)}</li>
        <li>${icon('clock', 16)} ${esc(S.jamLayanan)}</li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${esc(namaLengkap())}. Semua hak dilindungi.</span>
      <span>Website dikembangkan bersama KKN PPM Universitas Semarang</span>
    </div>
  </div></footer>`;
}

/* ---------- Kartu yang dipakai ulang ---------- */
function productCard(p) {
  const tombol = p.tersedia
    ? `<a href="${waLink(`Halo ${namaLengkap()}, saya ingin memesan ${p.nama}. Apakah masih tersedia?`)}" class="btn btn-dark btn-sm" target="_blank" rel="noopener">Pesan via WA ${btnDot(14)}</a>`
    : `<span class="btn btn-disabled btn-sm">Belum tersedia</span>`;
  return `<article class="product-card" data-kategori="${esc(p.kategori)}">
    <div class="product-head">${icon('leaf', 16)} ${esc(p.kategori)}</div>
    <div class="product-img"><img src="${img(p.gambar)}" alt="${esc(p.nama)}" loading="lazy">${p.tersedia ? '' : '<span class="badge badge-off">Stok habis</span>'}</div>
    <div class="product-body">
      <h3>${esc(p.nama)}</h3><p>${esc(p.deskripsi)}</p>
      <div class="product-meta"><span class="price">${esc(p.harga)}<small> / ${esc(p.satuan)}</small></span><span class="season">${icon('calendar', 14)} ${esc(p.musim)}</span></div>
      ${tombol}
    </div></article>`;
}

function newsCard(b) {
  const url = `artikel.html?slug=${slugify(b.judul)}`;
  return `<article class="news-card">
    <a href="${url}" class="news-img"><img src="${img(b.sampul)}" alt="" loading="lazy">
      <span class="news-tags"><span>${esc(b.kategori)}</span><span>${icon('calendar', 13)} ${tanggal(b.tanggal)}</span></span></a>
    <h3><a href="${url}">${esc(b.judul)}</a></h3>
    <p>${esc(b.ringkasan)}</p>
    <a href="${url}" class="link-more">Baca selengkapnya ${icon('arrow', 15)}</a>
  </article>`;
}

const daftarBerita = (D) =>
  (D.berita.items || []).filter((b) => b.tampil !== false).sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

/* ---------- Halaman: Beranda ---------- */
function renderHome(D) {
  const t = S.tentang || {};
  const unggulan = D.produk.items.filter((p) => p.unggulan).slice(0, 6);
  const keunggulan = S.keunggulan || [];

  $('#content').innerHTML = `
  <section class="hero">
    <div class="hero-bg" style="background-image:url('${img(S.hero.gambar)}')"></div>
    <div class="container hero-content">
      <span class="eyebrow eyebrow-light">${icon('sprout', 16)} ${esc(namaLengkap())}</span>
      <h1>${esc(S.hero.judul)}</h1>
      <p>${esc(S.hero.deskripsi)}</p>
      <a href="#hasil-tani" class="btn btn-lime">${esc(S.hero.tombol)} <span class="btn-dot btn-dot-dark">${icon('arrow', 16)}</span></a>
    </div>
  </section>

  <section class="container features">
    ${keunggulan.map((k, i) => `<div class="feature-card ${i === keunggulan.length - 1 ? 'feature-card-accent' : ''}">
      <div class="feature-title"><span class="feature-icon">${icon(k.ikon)}</span><h3>${esc(k.judul)}</h3></div><p>${esc(k.deskripsi)}</p></div>`).join('')}
  </section>

  <section class="section"><div class="container partner-grid">
    <div>
      <span class="eyebrow">${icon('leaf', 16)} Mitra & Pendukung</span>
      <h2 class="section-title">Bersama Membangun Pertanian Warga</h2>
      <p class="lead">Kami bekerja sama dengan berbagai pihak untuk meningkatkan kualitas hasil tani, pelatihan anggota, dan pemasaran.</p>
      <div class="partner-logos">
        ${D.mitra.items.map((m) => {
          const tanda = m.logo ? `<img src="${img(m.logo)}" alt="" loading="lazy">` : `<span class="partner-mark">${esc(inisial(m.nama))}</span>`;
          const isi = `${tanda}<span class="partner-name">${esc(m.nama)}</span>`;
          return m.link ? `<a class="partner-logo" href="${esc(m.link)}" target="_blank" rel="noopener">${isi}</a>` : `<div class="partner-logo">${isi}</div>`;
        }).join('')}
        ${D.mitra.jumlahLainnya ? `<div class="partner-logo partner-more"><strong>${esc(D.mitra.jumlahLainnya)}</strong><span>Mitra lainnya</span></div>` : ''}
      </div>
    </div>
    <figure class="quote-card">
      <img src="${img(S.sambutan.foto)}" alt="${esc(S.sambutan.nama)}" loading="lazy">
      <figcaption>${icon('quote', 28)}<blockquote>“${esc(S.sambutan.kutipan)}”</blockquote>
        <span class="quote-name">— ${esc(S.sambutan.nama)}, ${esc(S.sambutan.jabatan)}</span></figcaption>
    </figure>
  </div></section>

  <section class="section pt-0" id="tentang"><div class="container about-grid">
    <div class="about-visual" style="background-image:url('${img(t.gambar)}')">
      <div class="stats">${(S.statistik || []).map((s, i) => `<div class="stat ${i === 1 || i === 2 ? 'stat-lime' : ''}"><strong>${esc(s.angka)}</strong><span>${esc(s.label)}</span></div>`).join('')}</div>
    </div>
    <div class="about-panel">
      <span class="eyebrow">${icon('leaf', 16)} Tentang Kami</span>
      <h2 class="section-title">${esc(t.judul)}</h2>
      <p>${esc(t.deskripsi)}</p>
      <div class="vm">
        <div><h3>Visi</h3><p>${esc(t.visi)}</p></div>
        <div><h3>Misi</h3><ul>${(t.misi || []).map((m) => `<li>${icon('shield', 16)} ${esc(m)}</li>`).join('')}</ul></div>
      </div>
      <div class="about-thumbs"><img src="${img(t.gambar1)}" alt="Kebun kelompok tani" loading="lazy"><img src="${img(t.gambar2)}" alt="Kegiatan anggota" loading="lazy"></div>
      <a href="#pengurus" class="btn btn-dark">Kenali Pengurus ${btnDot()}</a>
    </div>
  </div></section>

  <section class="section section-tint" id="hasil-tani"><div class="container">
    <div class="section-head center">
      <span class="eyebrow">${icon('basket', 16)} Hasil Tani</span>
      <h2 class="section-title">Hasil Panen Segar Pilihan Kami</h2>
      <p class="lead">Harga dapat berubah mengikuti musim. Klik “Pesan via WA” untuk cek stok dan harga terbaru.</p>
    </div>
    <div class="product-grid">${unggulan.map(productCard).join('')}</div>
    <div class="center mt-lg"><a href="produk.html" class="btn btn-outline">Lihat Semua Hasil Tani ${icon('arrow', 16)}</a></div>
  </div></section>

  <section class="section" id="pengurus"><div class="container">
    <div class="section-head split">
      <div><span class="eyebrow">${icon('users', 16)} Struktur Pengurus</span><h2 class="section-title">Orang-Orang di Balik Kebun Kami</h2></div>
      <p class="lead">Pengurus dipilih dari dan oleh anggota untuk mengelola kegiatan, keuangan, dan produksi kelompok.</p>
    </div>
    <div class="team-grid">${D.pengurus.items.map((o) => `<div class="team-card"><img src="${img(o.foto)}" alt="${esc(o.nama)}" loading="lazy"><div><h3>${esc(o.nama)}</h3><span>${esc(o.jabatan)}</span></div></div>`).join('')}</div>
  </div></section>

  ${D.galeri.items.length ? `<section class="section section-tint" id="galeri"><div class="container">
    <div class="section-head center"><span class="eyebrow">${icon('sun', 16)} Galeri</span><h2 class="section-title">Potret Kegiatan Kelompok</h2></div>
    <div class="gallery">${D.galeri.items.map((g) => {
      const judul = g.judul || g.keterangan || '';
      return `<figure><img src="${img(g.gambar)}" alt="${esc(judul)}" loading="lazy">
        <figcaption><strong>${esc(judul)}</strong>${g.deskripsi ? `<span>${esc(g.deskripsi)}</span>` : ''}</figcaption></figure>`;
    }).join('')}</div>
  </div></section>` : ''}

  <section class="location" id="kontak">
    <div class="location-banner" style="background-image:url('images/uploads/lokasi.svg')">
      <span class="eyebrow eyebrow-light">${icon('pin', 16)} Lokasi Kami</span><h2>Kunjungi Kebun Kami</h2>
    </div>
    <div class="container location-grid">
      <div class="office-card">
        <h3>${esc(namaLengkap())}</h3>
        <ul>
          <li><span class="ico">${icon('pin', 18)}</span>${esc(S.alamat)}</li>
          <li><span class="ico">${icon('phone', 18)}</span>+${esc(S.whatsapp)}</li>
          <li><span class="ico">${icon('mail', 18)}</span>${esc(S.email)}</li>
          <li><span class="ico">${icon('clock', 18)}</span>${esc(S.jamLayanan)}</li>
        </ul>
        <a href="${waLink(`Halo ${namaLengkap()}, saya ingin berkunjung ke kebun.`)}" class="btn btn-dark btn-sm" target="_blank" rel="noopener">Hubungi Kami ${btnDot(14)}</a>
      </div>
      <div class="map-card"><iframe src="${esc(S.mapsEmbed)}" title="Peta lokasi kelompok tani" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div>
  </section>

  <section class="cta">
    <img class="cta-img cta-left" src="${img(S.cta.gambarKiri)}" alt="" loading="lazy">
    <div class="cta-content"><h2>${esc(S.cta.judul)}</h2><p>${esc(S.cta.deskripsi)}</p>
      <a href="${waLink(`Halo ${namaLengkap()}, saya ingin memesan hasil tani.`)}" class="btn btn-lime" target="_blank" rel="noopener">${icon('whatsapp', 18)} ${esc(S.cta.tombol)}</a></div>
    <img class="cta-img cta-right" src="${img(S.cta.gambarKanan)}" alt="" loading="lazy">
  </section>`;

  // lompat ke bagian (#tentang, #kontak) setelah isi selesai dimuat
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();

  // Peta Google digambar sesuai ukuran saat pertama dimuat. Kalau lebar layar
  // berubah (HP diputar, jendela diperkecil), muat ulang supaya peta tetap penuh.
  const peta = $('.map-card iframe');
  let lebarAwal = peta?.clientWidth;
  let jeda;
  window.addEventListener('resize', () => {
    clearTimeout(jeda);
    jeda = setTimeout(() => {
      if (!peta || Math.abs(peta.clientWidth - lebarAwal) < 40) return;
      lebarAwal = peta.clientWidth;
      peta.src = peta.src;
    }, 500);
  });
}

/* ---------- Halaman: Katalog ---------- */
function renderProduk(D) {
  const items = D.produk.items;
  const kategori = ['Semua', ...new Set(items.map((p) => p.kategori))];
  $('#filter').innerHTML = kategori.map((k, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-filter="${esc(k)}">${esc(k)}</button>`).join('');
  $('#product-grid').innerHTML = items.map(productCard).join('');

  const buttons = document.querySelectorAll('#filter button');
  const cards = document.querySelectorAll('#product-grid .product-card');
  const apply = (k) => {
    let shown = 0;
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.filter === k));
    cards.forEach((c) => {
      const ok = k === 'Semua' || c.dataset.kategori === k;
      c.hidden = !ok;
      if (ok) shown++;
    });
    $('#empty').hidden = shown > 0;
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.filter;
    apply(k);
    const url = new URL(location.href);
    k === 'Semua' ? url.searchParams.delete('kategori') : url.searchParams.set('kategori', k);
    history.replaceState(null, '', url);
  }));
  const awal = new URLSearchParams(location.search).get('kategori');
  if (awal && kategori.includes(awal)) apply(awal);
}

/* ---------- Halaman: Daftar berita ---------- */
function renderBerita(D) {
  const list = daftarBerita(D);
  $('#news-list').innerHTML = list.length ? `<div class="news-grid">${list.map(newsCard).join('')}</div>` : '<p class="empty">Belum ada berita.</p>';
}

/* ---------- Halaman: Detail berita ---------- */
function renderArtikel(D) {
  const slug = new URLSearchParams(location.search).get('slug');
  const b = daftarBerita(D).find((x) => slugify(x.judul) === slug);
  if (!b) {
    $('#article').innerHTML = `<div class="center notfound"><h1>404</h1><p>Berita tidak ditemukan.</p><a href="berita.html" class="btn btn-dark">Lihat Semua Berita ${btnDot()}</a></div>`;
    return;
  }
  document.title = `${b.judul} | ${namaLengkap()}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', b.ringkasan || '');
  const isi = window.marked ? window.marked.parse(String(b.body || '')) : esc(b.body);
  $('#article').innerHTML = `
    <a href="berita.html" class="link-more back">${icon('arrow', 15, 'flip')} Kembali ke berita</a>
    <span class="news-tags static"><span>${esc(b.kategori)}</span><span>${icon('calendar', 13)} ${tanggal(b.tanggal)}</span></span>
    <h1>${esc(b.judul)}</h1>
    <img class="article-cover" src="${img(b.sampul)}" alt="">
    <div class="prose">${isi}</div>
    <div class="article-share"><span>Bagikan:</span>
      <a href="${waLink(`${b.judul} – ${location.href}`)}" target="_blank" rel="noopener" class="btn btn-dark btn-sm">${icon('whatsapp', 16)} WhatsApp</a></div>`;
}

/* ---------- Mulai ---------- */
(async function init() {
  try {
    const D = await loadData();
    S = D.site;
    renderHeader();
    renderFooter();
    const page = document.body.dataset.page;
    if (page === 'home') renderHome(D);
    if (page === 'produk') renderProduk(D);
    if (page === 'berita') renderBerita(D);
    if (page === 'artikel') renderArtikel(D);
  } catch (err) {
    console.error(err);
    const box = document.getElementById('content') || document.body;
    box.insertAdjacentHTML('afterbegin', `<div class="container load-error"><strong>Data website gagal dimuat.</strong>
      Jika membuka file langsung (file://), jalankan lewat Live Server atau unggah ke hosting. Detail: ${esc(err.message)}</div>`);
  }
})();
