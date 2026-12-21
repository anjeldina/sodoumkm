# SODO UMKM DIGITAL — Platform Katalog & Direktori UMKM Kalurahan Sodo

Platform website resmi dan katalog digital untuk Usaha Mikro, Kecil, dan Menengah (UMKM) di Kalurahan Sodo, Kapanewon Paliyan, Kabupaten Gunungkidul, D.I. Yogyakarta. Dikembangkan berbasis desain dari Google Stitch dengan tema **Sodo Lestari Modern**.

---

## 🎨 Design System: Sodo Lestari Modern

Website ini mengadopsi bahasa desain **Modern Warm Editorial** yang memadukan estetika kriya tradisional dan agraris Gunungkidul dengan arsitektur UI kontemporer:

- **Warna Utama (Primary):** `#1B4D3E` (Forest Green — melambangkan kesuburan, pohon jati Paliyan, dan stabilitas).
- **Warna Sekunder (Secondary):** `#8B5A2B` (Earthy Clay Brown — cerminan kriya kayu, perak bakar, anyaman bambu, dan gerabah).
- **Aksen Terakota / Amber (Tertiary):** `#D97706` (Golden Amber — vitalitas hasil bumi, madu hutan klanceng, dan gula aren).
- **Latar & Permukaan (Surface):** `#F8F9FF` & `#FDFBF7` (Warm Off-White — ramah mata, tanpa silau).
- **Tipografi Harmonis:**
  - **Display / Judul Editorial:** `Merriweather` (Hangat, anggun, berkarakter budaya).
  - **Body, Navigasi & UI Data:** `Plus Jakarta Sans` (Geometris bersih, keterbacaan tinggi di layar seluler).
- **Elevasi Alami (Depth):** Bayangan lembut bertingkat `box-shadow: 0 4px 20px -2px rgba(27, 77, 62, 0.05)` tanpa garis tepi kaku industri.

---

## 📂 Struktur File Proyek

```
sodoumkm/
├── index.html              # Halaman Utama (Beranda & Etalase Kurasi)
├── katalog.html            # Halaman Katalog Produk (Filter, Pencarian, & Sortir)
├── daftar-umkm.html        # Halaman Direktori Lengkap Pelaku UMKM 5 Padukuhan
├── detail.html             # Halaman Detail Spesifikasi Produk & Kisah Pengrajin
├── assets/
│   ├── css/
│   │   └── custom.css      # Styling custom elevasi, animasi modal, & scrollbar halus
│   └── js/
│       ├── main.js         # Navigasi mobile menu, toast notification, header scroll
│       ├── katalog.js      # Mesin filter pencarian live, kategori, padukuhan, & sortir
│       ├── daftar.js       # Filter direktori UMKM & penanganan URL parameters
│       └── detail.js       # Galeri thumbnail 4 sudut, toggle simpan, & bagikan
└── README.md               # Dokumentasi sistem & panduan penggunaan
```

---

## 🚀 Fitur Unggulan

1. **Responsif Sepenuhnya (Mobile, Tablet, Desktop):**
   - Header sticky dengan navbar apik untuk desktop dan off-canvas drawer untuk smartphone.
   - Bar transaksi cepat melayang di bagian bawah (*Sticky Bottom Bar*) khusus mobile pada halaman detail.
2. **Pencarian & Filter Interaktif (Real-Time):**
   - Filter menurut 5 Padukuhan: Sodo, Grogol, Jamburejo, Tambakrejo, dan Pelem.
   - Filter menurut Kategori/Sektor Usaha: Kuliner, Makanan & Minuman, Anyaman Bambu, Kriya & Wayang, Pertanian & Madu, dan Produk Olahan.
   - Sortir harga (termurah ke termahal atau sebaliknya), paling populer, dan produk terbaru.
3. **Integrasi Transaksi WhatsApp Tanpa Perantara:**
   - Seluruh produk terhubung langsung ke WhatsApp pemilik usaha dengan pesan otomatis terformat rapi sesuai nama dan harga barang.
4. **Modal Detail Cepat & Halaman Detail Penuh:**
   - Dari katalog, pembeli dapat melihat modal kilat atau membuka halaman detail lengkap (`detail.html`) dengan spesifikasi ukuran, bahan baku, sertifikasi (NIB, P-IRT, Halal), serta profil pengrajin.
5. **Galeri Multi-Sudut & Interaktivitas:**
   - Penukaran gambar galeri dinamis (tampak depan, atas, serat halus, set hampers).
   - Fitur Simpan ke Favorit & Bagikan Tautan dengan notifikasi Toast interaktif.

---

## 💻 Cara Menjalankan

Website ini dibuat dengan arsitektur web modern yang **ringan, tanpa dependensi node_modules yang rumit**. Anda dapat langsung membukanya di browser:

1. **Buka Langsung:**
   - Klik ganda pada file `index.html` untuk membuka di Google Chrome, Microsoft Edge, atau browser modern lainnya.
2. **Atau Menggunakan Live Server / Local Web Server:**
   - VS Code: Pasang ekstensi **Live Server**, klik kanan pada `index.html` lalu pilih *Open with Live Server*.
   - Python (jika tersedia): `python -m http.server 8000`
   - Node / npx: `npx serve .`

---

*Kolaborasi KKN Universitas Duta Bangsa Surakarta bersama Sentra UMKM Kalurahan Sodo, Kapanewon Paliyan, Kabupaten Gunungkidul.*