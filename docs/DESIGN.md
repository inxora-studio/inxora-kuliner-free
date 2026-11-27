# Saji: arah desain Inxora Kuliner Free

Tanggal: 31 Oktober 2026. Mode antislop: selama implementasi, dipilih pengguna.

## Arahan pengguna

Landing page kuliner Free yang modern, bersih, dan menarik. Pelajari style/layout referensi Dribbble, ubah sesuai kebutuhan, dan gunakan fotografi makanan nyata dari pencarian web. Satu halaman, tanpa fitur transaksi Premium.

Referensi: https://dribbble.com/shots/27624110-Restaurant-Landing-Page-UI-Design-Food-Ordering-Website

Halaman referensi dapat dibaca melalui pencarian web: palet terang hangat, fotografi makanan, menu, dan informasi restoran. Pratinjau visual utuh referensi tidak tersedia melalui kontrol browser pada sesi ini. Komposisi dibuat sendiri; aset Dribbble tidak disalin.

## Pembacaan desain

Landing page rumah makan Nusantara untuk pengunjung yang ingin melihat menu dan menghubungi dapur, dengan bahasa visual hangat dan editorial. ENERGY 2 / RHYTHM 3 / MOTION 2. Gerak ditingkatkan atas permintaan pengguna pada 1 November 2026.

- Identitas demo: Saji, wordmark berupa teks. Seluruh usaha, harga, jadwal, dan lokasi contoh diberi label demo. Testimoni hanya placeholder berlabel sampai ulasan asli tersedia. Tidak ada rating atau klaim jumlah pelanggan.
- Krem #faf6ed memberi suasana meja makan yang hangat; charcoal #252a23 menjaga keterbacaan; hijau gelap #2f3c30 menjadi dasar footer; merah bata #ad4126 menandai CTA utama dan penekanan judul.
- Bricolage Grotesque memberi karakter ramah dan bentuk judul yang tegas. Georgia italic menyuarakan kehangatan rumahan. Arial menjaga teks kecil mudah dibaca. Font dilayani lokal.
- Hero memakai foto besar melingkar yang mengingatkan pada piring. Menu sejajar agar nama, harga, dan tombol mudah dibandingkan. Cerita memakai pasangan foto-teks; kunjungan membalik bobot informasi dan foto.
- Kartu menu seragam karena empat entri setara dalam daftar menu, bukan kartu fitur dekoratif. Label kategori menjelaskan jenis makanan dan bukan kontrol filter.
- Jarak lebih lapang pada hero, lebih rapat pada menu, lalu bidang cerita memisahkan ritme. Pada ponsel kolom ditumpuk dan skala diperkecil.
- Radius besar pada foto dan bingkai piring. Tombol bersudut kecil agar tetap terbaca sebagai kontrol.
- Shadow hanya pada catatan hidangan di atas foto dan dialog di atas halaman.
- Ikon WhatsApp menunjukkan kanal pesan; pin menunjukkan alamat; jam menunjukkan jadwal. Panah CTA menunjukkan lompatan ke menu, panah kembali ke atas menunjukkan arah gulir.
- Gerak: intro hero singkat, elemen bagian halaman muncul sekali saat masuk layar, transisi foto galeri saat selesai dimuat, serta dialog/navigasi yang masuk halus. Tujuannya memperjelas perpindahan perhatian saat menggulir dan membuka foto. Satu IntersectionObserver, native Web Animations API, opacity/transform, tanpa dependency animasi, scroll listener, atau animasi berulang. Ponsel memakai perpindahan 8px selama 320ms, desktop 14px selama 460ms dengan jeda antarkartu maksimal 70ms. Observer melepas elemen setelah tampil; animasi dibersihkan setelah selesai. Reduced motion dan Save-Data menonaktifkan enhancement. Konten SSR selalu terlihat; fokus keyboard, tautan anchor, dan print tidak menunggu reveal.

## Batas edisi Free

Beranda, empat menu contoh, cerita dapur, alamat dan jam buka, serta permintaan per item melalui WhatsApp. Tidak ada keranjang, checkout, filter, akun, booking, atau backend. Tidak ada source Premium tersembunyi.

## Kontak demo

Pengembangan berdasarkan referensi gambar pengguna: galeri memakai satu foto utama dan enam pendamping dengan komposisi asimetris yang secara eksplisit diminta pengguna, sesuai variasi foto meja bersama, hidangan, dan minuman. Ini bukan grid fitur dekoratif. Foto dibuka dalam dialog dengan navigasi, panah keyboard, dan Escape; pada ponsel menjadi satu foto lebar dan pasangan foto.

Testimoni memakai komposisi editorial, satu ulasan utama dan dua pendamping. Data asli masih kosong. Demo menampilkan placeholder dalam kurung siku tanpa identitas pelanggan, foto avatar, bintang, atau kutipan rekaan. Mode usaha menyembunyikan bagian ini bila data belum tersedia.

Footer memakai ajakan makan besar, kontak yang bekerja, navigasi aktual, jam buka, dan masthead wordmark. Huruf besar menutup halaman dengan identitas usaha; informasi tetap mudah dijangkau.

Default `demo: true` dan nomor WhatsApp kosong. Tombol membuka dialog pratinjau dengan pesan yang dapat disalin, tanpa mengirim data. Ketika `demo: false` dan nomor valid tersedia, kontrol menjadi tautan WhatsApp berisi pesan yang sesuai.

## Pemeriksaan

Jalankan format, check, build biasa, dan ekspor statis. Verifikasi HTTP dan aset lokal. QA visual/interaksi browser dicatat terpisah; build berhasil bukan pemeriksaan tampilan.
