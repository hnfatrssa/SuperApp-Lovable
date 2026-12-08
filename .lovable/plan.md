# Perbaiki gambar yang tampil rusak

## Temuan
- Semua file gambar (banner, berita, ikon) utuh dan dimuat normal oleh server preview.
- Aplikasi memakai fitur "bisa di-install" yang menyimpan salinan aplikasi di browser. Salinan lama ini bisa menunjuk ke file gambar versi lama yang sudah tidak ada, sehingga gambar tampil rusak.

## Langkah
1. Pastikan penyimpanan salinan aplikasi tidak aktif di preview, supaya preview selalu menampilkan versi terbaru.
2. Tambahkan pembersih otomatis: browser yang masih memegang salinan lama akan menghapusnya dan memuat ulang sekali.
3. Tetap biarkan aplikasi bisa di-install ke layar utama HP (ikon dan nama tetap).
4. Cek di preview bahwa banner, gambar berita, dan ikon tampil di Home, halaman Berita, dan CMS.

## Technical details
- Ikuti jalur cleanup "existing broken PWA" dari skill PWA: ganti konfigurasi `vite-plugin-pwa` (workbox precache) dengan manifest-only + kill-switch service worker, dan unregister SW lama di preview/iframe.
- Tidak mengubah file gambar atau mock-data.
