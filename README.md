# SS to XML

Tool untuk menyusun layer teks dan mengekspor XML eksperimental untuk pengujian Alight Motion.

## OCR review update

- OCR berjalan di browser menggunakan Tesseract.js 5 (bahasa Inggris + Indonesia).
- Kandidat kata disaring berdasarkan confidence, komposisi karakter, ukuran kotak, dan rasio aspek.
- Hasil OCR ditampilkan sebagai kandidat yang harus ditinjau. Pengguna memilih mana yang akan dijadikan layer.
- Posisi kandidat dipetakan dari bounding box OCR ke koordinat gambar sumber; font dan ukuran tetap perlu diperiksa manual.

## Batasan yang belum diselesaikan

- Tesseract melakukan OCR/layout analysis, bukan model text-detector khusus seperti DBNet/CRAFT. Filter heuristik mengurangi sebagian false positive, tetapi **tidak menjamin sketsa tidak terbaca sebagai teks**.
- Belum ada inpainting untuk menghapus tulisan asli dari gambar.
- XML saat ini hanya berisi layer teks. Gambar sumber belum tertanam/terhubung sebagai media native Alight Motion; jangan menganggap ZIP/XML otomatis membawa gambar ke project.
- Identifikasi font asli belum tersedia. Font di editor adalah pilihan manual.
- Kompatibilitas XML dan transformasi harus diuji terhadap versi Alight Motion target. Tidak ada klaim bahwa hasil sudah identik pixel-perfect.

## Deploy

Deploy repository ini ke Vercel. OCR membutuhkan koneksi internet untuk memuat Tesseract.js dari CDN dan model bahasa saat pertama kali dipakai.
