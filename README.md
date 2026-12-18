# Website Kelompok Tani (versi HTML + CSS + JavaScript)

Versi tanpa framework: tidak perlu `npm install` ataupun proses build. Isi website dibaca dari file JSON di folder `data/`, lalu disusun oleh `assets/js/app.js`.

```
Pengurus edit di Pages CMS → tersimpan ke GitHub → Cloudflare Pages update otomatis (±1 menit)
```

## 1. Menjalankan dengan Live Server (VS Code)

1. Ekstrak zip, lalu buka **folder `web-tani-html`** di VS Code (File → Open Folder). Folder inilah yang harus menjadi root.
2. Pasang ekstensi **Live Server** (Ritwick Dey) kalau belum ada.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**, atau klik tombol **Go Live** di pojok kanan bawah.
4. Edit file apa pun dan simpan. Browser otomatis ter-refresh.

> File `index.html` **tidak bisa** dibuka dengan klik dua kali (`file://...`), karena browser memblokir pembacaan file JSON dari komputer. Selalu buka lewat Live Server atau hosting.

## 2. Struktur folder

```
index.html            ← beranda
produk.html           ← katalog + filter kategori
berita.html           ← daftar berita
artikel.html          ← detail berita (artikel.html?slug=judul-berita)
404.html              ← halaman tidak ditemukan (dipakai otomatis oleh Cloudflare)
_headers              ← aturan cache Cloudflare (data JSON selalu yang terbaru)
.pages.yml            ← konfigurasi panel admin Pages CMS
assets/css/style.css  ← seluruh tampilan (warna tema ada di :root paling atas)
assets/js/app.js      ← menyusun halaman dari data JSON
assets/js/marked.umd.js ← pengubah teks berita (Markdown) menjadi HTML
data/site.json        ← profil, kontak, hero, tentang, statistik, CTA
data/produk.json      ← katalog hasil tani
data/berita.json      ← berita & kegiatan
data/pengurus.json, galeri.json, mitra.json
images/uploads/       ← semua foto (unggahan dari CMS juga masuk ke sini)
```

Untuk mengubah teks atau data, cukup edit file di `data/`. Untuk mengubah tata letak, edit fungsi `renderHome`, `renderProduk`, dan seterusnya di `app.js`. Untuk mengubah warna atau ukuran, edit `style.css`.

## 3. Upload ke GitHub

1. Buat akun GitHub memakai **email kelompok tani**, lalu aktifkan 2FA.
2. Buat repository baru, misalnya `web-kelompok-tani`, dan pilih **Private**.
3. Dari folder project:

```bash
git init
git add .
git commit -m "Website kelompok tani"
git branch -M main
git remote add origin https://github.com/NAMA-AKUN/web-kelompok-tani.git
git push -u origin main
```

Kalau belum terbiasa dengan Git, bisa juga lewat web GitHub: buka repo, pilih **Add file → Upload files**, lalu seret semua isi folder ke sana.

## 4. Hosting di Cloudflare Pages

1. Login ke dash.cloudflare.com.
2. Buka **Workers & Pages → Create → Pages → Connect to Git**, lalu pilih repo tadi.
3. Isi pengaturan build:
   - Framework preset: **None**
   - Build command: *(kosongkan)*
   - Build output directory: `/`
4. Klik **Save and Deploy**. Website akan online di `https://nama-project.pages.dev`.

## 5. Panel admin (Pages CMS)

1. Buka https://app.pagescms.org dan login dengan akun GitHub kelompok.
2. Izinkan akses ke repo, lalu buka repo tersebut. Menu admin muncul sesuai `.pages.yml`.
3. Undang pengurus lewat menu **Collaborators**, cukup dengan email.

Menu yang tersedia: Hasil Tani, Berita & Kegiatan, Galeri, Pengurus, Mitra, serta Profil & Kontak.

## 6. Panduan singkat untuk pengurus

| Ingin… | Caranya |
| --- | --- |
| Ganti harga / stok | Hasil Tani → buka produk → ubah **Harga** atau matikan **Stok tersedia** → Save |
| Tambah produk | Hasil Tani → tambah item → isi data & foto → Save |
| Tampilkan di beranda | Nyalakan **Tampilkan di beranda** (maksimal 6 yang tampil) |
| Tambah foto kegiatan | Galeri Foto → tambah item → unggah foto, isi **Judul kegiatan** dan **Deskripsi singkat** → Save |
| Tulis berita | Berita & Kegiatan → tambah item → isi judul, tanggal, foto, isi → Save |
| Ganti nomor WA | Profil & Kontak → **Nomor WhatsApp**, format `628xxxxxxxxxx` |

Catatan: alamat (link) berita dibuat dari judulnya. Kalau judul berita diubah, link lama yang sudah terlanjur dibagikan tidak akan berfungsi lagi.

## 7. Tips foto

- Kompres dulu sebelum diunggah (misalnya lewat squoosh.app atau tinypng.com). Targetnya **di bawah 500 KB**.
- Foto produk paling bagus mendatar (4:3). Foto pengurus sebaiknya persegi.
- Gambar `.svg` bawaan hanya contoh. Ganti dengan foto asli.

## 8. Yang perlu diganti sebelum dipublikasikan

- [ ] Nama, alamat, email, nomor WhatsApp, dan media sosial (`data/site.json`)
- [ ] Link embed Google Maps lokasi kebun
- [ ] Produk & harga asli, nama & foto pengurus
- [ ] Mitra dan berita contoh
- [ ] Logo (`images/uploads/logo.svg` dan `favicon.svg`)
- [ ] Judul dan deskripsi di bagian `<head>` setiap file HTML (untuk tampilan di Google & saat link dibagikan)
