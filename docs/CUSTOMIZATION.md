# Menggunakan Inxora Kuliner Free

## Identitas dan kontak

Edit src/config/business.json: name, wordmark, description, city, address, openingHours. Isi whatsapp dalam format internasional atau 08 Indonesia. Isi mapsUrl dengan tautan HTTPS Google Maps usaha jika petunjuk arah diperlukan.

Default demo tetap true. Dalam mode itu semua tombol pesan membuka pratinjau; tidak ada pesan yang dikirim. Setelah konten, izin aset, dan kontak benar, ubah demo ke false. Nomor kosong tetap membuka pratinjau informasi kontak belum tersedia. Nomor tidak valid ditolak helper.

Sesuaikan cerita dan headline di src/app/page.tsx untuk usaha asli. Jangan hanya mematikan label demo dan membiarkan klaim/data contoh seolah nyata. Teks demo tidak menetapkan sumber atau izin untuk bisnis lain.

## Menu dan foto

Edit src/content/menu.ts. Setiap item mempunyai id unik, name, description, price dalam angka rupiah, category, image, imageAlt, dan imagePosition opsional. Halaman menampilkan semua item; kategori adalah label, bukan filter Premium.

Taruh foto di public/images/food dan gunakan path /images/food/nama.webp. Gunakan foto yang sesuai hidangan dengan izin yang jelas. Catat sumber di docs/ASSETS.md. Crop memakai object-fit; atur imagePosition jika subjek berada di tepi.

## Desain

Animasi: src/components/ui/motion-enhancements.tsx dan src/app/motion.css. Pengaturan gerak perangkat dihormati. Elemen yang sudah tampak saat halaman dimuat tidak diberi scroll reveal; sisanya dianimasikan sekali oleh satu observer. Untuk mematikan animasi masuk layar, hapus MotionEnhancements dari layout. Konten server tetap terbaca tanpa JavaScript.

Galeri: edit src/content/gallery.ts dan letakkan foto lokal dengan izin yang sesuai. Pilih foto meja lebar untuk entri pertama. Galeri mempunyai pratinjau besar dengan navigasi dan Escape.

Testimoni: edit src/content/testimonials.ts hanya dengan ulasan asli, nama yang diizinkan, konteks, serta sourceUrl jika tersedia. Daftar default kosong. Demo menampilkan placeholder dalam tanda kurung siku; mode usaha menyembunyikan bagian ini jika belum ada ulasan.

Footer: src/components/layout/footer.tsx. Navigasi, jam buka, kontak, dan wordmark memakai konfigurasi usaha. Gaya galeri, testimoni, dan footer tambahan ada di src/app/sections.css.

Token warna ada di src/app/globals.css. Font judul lokal di public/fonts. Layout menyesuaikan empat kolom desktop, dua kolom tablet/ponsel, satu kolom pada ponsel tersempit. Navigasi ponsel memakai tombol Navigasi, ditutup lewat pilihan tautan atau Escape.

## Menjalankan dan menerbitkan

Gunakan Node 22.18+. Di PowerShell, gunakan npm.cmd bila npm.ps1 dibatasi execution policy; tidak perlu mengubah kebijakan Windows.

    npm ci
    npm run dev

URL dan indexing ada di .env.local, dengan contoh pada .env.example. Biarkan indexing false pada demo. Metadata dibuat saat build, jadi isi URL produksi sebelum build akhir.

    npm run format
    npm run check
    npm run build
    npm run build:static

Ekspor statis menghasilkan out. Halaman dan alur WhatsApp tidak membutuhkan server/API/database. Uji isi out dengan HTTP server sebelum upload. npm start hanya dipakai setelah build Next.js biasa, bukan setelah output export.

Free dan Premium tetap paket terpisah. Template ini hanya mempunyai source fitur Free. Tetapkan lisensi produk akhir dan cakupan dukungan sebelum distribusi publik; lisensi internal starter tidak otomatis menjadi lisensi distribusi template.
