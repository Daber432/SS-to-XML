# SS to XML — Netlify

Tool untuk mendeteksi baris teks dari screenshot dan menyiapkan layer teks editable untuk Alight Motion.

## Alur V5
1. Upload screenshot PNG/JPG/WebP.
2. Jalankan OCR. OCR bekerja pada level baris, bukan membuat satu layer untuk setiap kata.
3. Sistem memperkirakan warna teks dari piksel di area teks, ukuran dari tinggi bounding box, dan ketebalan dari kepadatan piksel. Font family saat ini memakai Roboto sebagai fallback yang konsisten; OCR tidak dapat mengidentifikasi nama font asli secara pasti.
4. Export project ZIP. Paket berisi `project.xml`, screenshot asli pada `assets/`, dan README.

## Deploy Netlify
- Build command: kosong
- Publish directory: `public`
- Functions directory: `netlify/functions`
- Branch: `main`
- Node: 20+

## Batas kompatibilitas Alight Motion
XML contoh dari pengguna menggunakan URI Android MediaStore seperti `content://media/external/images/media/...`. Website statis tidak memiliki akses untuk mendaftarkan file unggahan ke Android MediaStore, sehingga tidak boleh membuat URI palsu. V5 membundel file gambar dan memakai referensi relatif `assets/<filename>` di XML. Alight Motion mungkin tidak menyelesaikan URI relatif secara otomatis; jika media ditandai hilang, ekstrak ZIP dan relink layer gambar ke file di folder `assets` dari dalam Alight Motion.

Struktur layer gambar mengikuti pola `media` + `shape fillType="media"` pada XML contoh Alight Motion 5.0.273. Hasil impor tetap harus diuji pada versi Alight Motion target.

## Batas OCR / styling
OCR berbasis Tesseract (bahasa Inggris + Indonesia). Filtering mengurangi noise tetapi tidak menjamin semua coretan/sketsa ditolak. Warna, ukuran, dan ketebalan adalah estimasi dari piksel, bukan pemulihan metadata font asli. Font family belum dikenali dengan model font-classification khusus.
