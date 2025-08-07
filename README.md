# Wedding Invitation Website - Bella & Deni

Sebuah website undangan pernikahan digital yang modern dan elegan untuk Bella & Deni.

## Fitur

- 🏠 **Landing Page** - Halaman utama dengan nama pengantin dan tanggal pernikahan
- � **Perjalanan Cinta** - Section khusus dengan gambar komik perjalanan cinta
- �📅 **Detail Acara** - Informasi lengkap acara akad nikah dan resepsi
- 🖼️ **Galeri Foto** - Koleksi foto prewedding dengan lightbox viewer
- 📝 **RSVP & Wishes** - Form konfirmasi kehadiran dan ucapan
- 🎁 **Wedding Gift** - Informasi rekening untuk hadiah pernikahan
- 🎵 **Background Music** - Musik latar yang dapat dikendalikan
- ⏰ **Countdown Timer** - Hitung mundur menuju hari pernikahan
- 📱 **Responsive Design** - Tampil sempurna di semua perangkat

## Teknologi yang Digunakan

- **HTML5** - Structure dan semantic markup
- **CSS3** - Styling dengan Grid, Flexbox, dan animasi modern
- **Vanilla JavaScript** - Interaktivitas tanpa framework tambahan
- **Google Fonts** - Typography dengan Dancing Script dan Poppins
- **Font Awesome** - Icon library
- **AOS Library** - Animate On Scroll effects

## Struktur File

```
Nikahan/
├── index.html          # File utama website
├── style.css           # Stylesheet utama
├── script.js           # JavaScript functionality
├── README.md           # Dokumentasi project
├── images/             # Folder untuk foto-foto
│   ├── hero-bg.jpg     # Background hero section (menggunakan URL online)
│   ├── Gini kah,jpeg   # Gambar komik perjalanan cinta
│   ├── photo1.jpg      # Foto galeri 1
│   ├── photo2.jpg      # Foto galeri 2
│   └── ...             # Foto galeri lainnya
├── music/              # Folder untuk file musik
│   └── wedding-song.mp3 # Background music
└── .github/
    └── copilot-instructions.md # Instruksi untuk GitHub Copilot
```

## Cara Penggunaan

1. **Setup Awal**
   - Clone atau download project ini
   - Buka folder project di VS Code atau text editor lainnya

2. **Kustomisasi Konten**
   - Edit `index.html` untuk mengubah nama pengantin, tanggal, dan detail acara
   - Update informasi rekening di bagian Wedding Gift
   - Ganti placeholder text dengan informasi yang sesuai

3. **Upload Foto**
   - Background hero section sudah menggunakan URL online
   - Upload gambar komik perjalanan sebagai `images/Gini kah,jpeg`
   - Upload foto galeri dengan nama `photo1.jpg`, `photo2.jpg`, dst.
   - Pastikan resolusi foto optimal untuk web (rekomendasi max 1920px lebar)

4. **Background Music**
   - Upload file musik MP3 ke folder `music/` dengan nama `wedding-song.mp3`
   - Pastikan file musik tidak terlalu besar (rekomendasi < 5MB)

5. **Deploy Website**
   - Upload semua file ke web hosting
   - Atau gunakan GitHub Pages, Netlify, atau platform hosting gratis lainnya

## Kustomisasi Warna

Warna utama website dapat diubah di file `style.css`:

```css
:root {
  --primary-color: #8b7355;    /* Warna utama (coklat emas) */
  --secondary-color: #a0956b;  /* Warna sekunder */
  --accent-color: #ff6b6b;     /* Warna aksen (pink/merah) */
}
```

## Fitur JavaScript

- **Countdown Timer** - Otomatis menghitung mundur ke tanggal pernikahan
- **Smooth Scrolling** - Navigasi yang halus antar section
- **Music Control** - Toggle play/pause background music
- **Image Lightbox** - Viewer foto galeri dengan navigasi keyboard
- **RSVP Form** - Form submission dengan validasi
- **Copy to Clipboard** - Copy nomor rekening dengan satu klik
- **Responsive Navigation** - Menu yang menyesuaikan scroll position

## Browser Support

Website ini kompatibel dengan:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Tips Optimasi

1. **Optimasi Gambar**
   - Compress foto sebelum upload
   - Gunakan format WebP jika memungkinkan
   - Resize foto sesuai kebutuhan display

2. **Performance**
   - Minify CSS dan JavaScript untuk production
   - Gunakan CDN untuk library eksternal
   - Enable gzip compression di server

3. **SEO**
   - Update meta tags di `<head>` section
   - Tambahkan Open Graph tags untuk social sharing
   - Gunakan semantic HTML structure

## Troubleshooting

**Background Music Tidak Bisa Play:**
- Browser modern memerlukan user interaction untuk autoplay audio
- Pastikan user mengklik tombol music toggle terlebih dahulu

**Foto Tidak Muncul:**
- Periksa path file foto di folder `images/`
- Pastikan nama file sesuai dengan yang tertulis di HTML
- Check case sensitivity (huruf besar/kecil)

**Form RSVP Tidak Berfungsi:**
- Saat ini form hanya menyimpan ke localStorage (demo)
- Untuk production, integrate dengan backend atau form service

## Kontribusi

Jika Anda ingin berkontribusi atau melaporkan bug:
1. Fork repository ini
2. Buat branch untuk fitur baru
3. Commit perubahan Anda
4. Push ke branch
5. Buat Pull Request

## Lisensi

Project ini bebas digunakan untuk keperluan personal. Untuk penggunaan komersial, silakan hubungi pengembang.

---

**Selamat Menempuh Hidup Baru! 💒💕**
