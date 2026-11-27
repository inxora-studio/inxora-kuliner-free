# Inxora Kuliner Free

Landing page rumah makan Nusantara dengan identitas demo **Saji**. Satu halaman berisi hero, empat menu berharga, cerita dapur, galeri foto asimetris dengan pratinjau besar, area testimoni, informasi kunjungan, serta footer dan pemesanan WhatsApp. Testimoni default berupa placeholder berlabel, tanpa ulasan rekaan. Foto nyata dan font disimpan lokal.

Desain menggunakan krem hangat, merah bata, hijau gelap, dan tipografi editorial. Arahan lengkap ada di [DESIGN.md](docs/DESIGN.md), sumber foto/font di [ASSETS.md](docs/ASSETS.md), dan panduan pemakaian di [CUSTOMIZATION.md](docs/CUSTOMIZATION.md).

## Stack

Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, pemeriksaan TypeScript, dan Prettier. npm adalah package manager utama; package-lock.json dikomit. Node.js 22.18 atau lebih baru diperlukan untuk menjalankan pengujian TypeScript.

## Mulai

1. Jalankan npm ci jika dependensi belum terpasang.
2. Salin .env.example ke .env.local hanya jika berkas belum ada.
3. Jalankan npm run dev, lalu buka http://localhost:3000.
4. Edit src/config/business.json untuk identitas dan kontak, src/content/menu.ts untuk menu, serta src/app/page.tsx untuk cerita/headline.

Di PowerShell yang membatasi npm.ps1, gunakan npm.cmd. Proyek sudah diinisialisasi sebagai inxora-kuliner-free; template:init tidak perlu dijalankan ulang.

Default demo: true dan WhatsApp kosong. Tombol pesan membuka dialog contoh pesan yang dapat disalin. Untuk usaha asli, ganti seluruh data contoh, isi nomor WhatsApp, lalu ubah demo menjadi false. Kontak kosong tetap tidak menghasilkan tautan palsu. Tidak ada pengiriman pesanan dari demo.

## Struktur

- src/app: route, layout, metadata, dan halaman status Next.js.
- src/components/ui: elemen antarmuka dasar yang dipakai ulang.
- src/components/layout: header, footer, dan navigasi milik template.
- src/components/sections: bagian halaman sesuai kebutuhan bisnis.
- src/config: identitas usaha, URL, dan identitas edisi.
- src/content: data menu, produk, layanan, proyek, atau kamar.
- src/features: fitur khusus seperti pencarian atau ringkasan pesanan.
- src/hooks: hook React yang dipakai lebih dari satu komponen.
- src/lib: helper kontak, format mata uang, URL, dan metadata.
- src/types: tipe domain yang dibutuhkan template.
- public/images dan public/fonts: aset milik proyek dengan izin distribusi.
- scripts: inisialisasi template dan build statis lintas sistem operasi.
- tests: pengujian konfigurasi kontak dan inisialisasi.
- docs: panduan arsitektur, pengembangan, edisi, distribusi, dan GitHub.

## Perintah

- npm run dev: development.
- npm run check: typecheck, pengujian, dan pengecekan format.
- npm run format: merapikan format.
- npm run build: production build Next.js.
- npm start: menjalankan production build.
- npm run build:static: membuat folder out untuk hosting statis.
- npm run verify:static: memeriksa hasil ekspor lewat HTTP lokal, aset, anchor, noindex demo, dan 404.

## Dokumen

- [Arsitektur](docs/ARCHITECTURE.md)
- [Membuat template baru](docs/CREATE-TEMPLATE.md)
- [GitHub template repository](docs/GITHUB.md)
- [Design brief](docs/DESIGN-BRIEF.md)
- [Free dan Premium](docs/FREE-PREMIUM.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Checklist rilis](docs/RELEASE-CHECKLIST.md)

Indexing default nonaktif untuk demo. Isi URL domain dan metadata produksi sebelum build akhir. Setiap nama, harga, jadwal, dan area pada demo adalah contoh; foto adalah ilustrasi.

Paket ini hanya memuat fitur Free. Tidak ada CMS, database, akun, keranjang, checkout, filter menu, atau booking otomatis. Permintaan pesanan memerlukan konfirmasi pemilik. Lisensi ada di LICENSE: bebas dipakai untuk usaha sendiri maupun klien, tetapi tidak boleh dijual ulang atau dibagikan ulang sebagai template.
