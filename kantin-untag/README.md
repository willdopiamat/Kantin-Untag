# KantinUntag — Desain ke Kode React & Tailwind CSS

Implementasi antarmuka aplikasi **Kantin Untag Surabaya (ETS Desain Sistem)** yang dikonversi langsung dari desain Figma:
- **Link Figma**: `https://www.figma.com/design/NZcF5SkrjpHwDnvL0KHVwm/desaign-to-code?node-id=0-1`
- **Kelompok 9**: Anggelo Willdo Piamat (1462500099), Mukhammad Gilang Dwi Septianto (1462500102), Zaka Cahya Ramadhan (1462500118)

---

## 🚀 Fitur & Halaman yang Diimplementasikan (K01 - K11)

Aplikasi mencakup seluruh alur tugas (IA) yang terdapat pada desain Figma:

1. **K01 Masuk (`K01Login.jsx`)**
   - Form autentikasi email kampus (`@mahasiswa.untag-sby.ac.id`) & kata sandi
   - Tombol "Masuk Cepat Demo" untuk kemudahan pengujian
   - Validasi input, toggle lihat kata sandi, dan link bantuan kampus

2. **K02 Beranda (`K02Home.jsx`)**
   - Banner operasional kantin buka `07.00–16.00`
   - Headline responsif *"Mau makan apa hari ini?"*
   - Bar pencarian interaktif yang mengarahkan ke halaman jelajah
   - Kategori cepat (Nasi, Mie & Bakso, Minuman)
   - Kartu promosi *"Jeda singkat, makan tetap nikmat"*
   - Daftar kios pilihan (Kantin 1, 2, 3, 4) dengan jam operasional, rating bintang, dan estimasi waktu

3. **K03 Jelajah Kios (`K03Explore.jsx`)**
   - Pencarian real-time berdasarkan nama kios, menu, atau kategori
   - Filter tab kategori (*Semua*, *Makanan*, *Minuman*)
   - Penghitung jumlah kios di Kantin Pusat
   - Navigasi langsung ke detail kios

4. **K04 Halaman Kios (`K04KioskDetail.jsx`)**
   - Profil kios lengkap dengan rating ulasan, kode stan (misal Kios A-01), dan jam buka
   - Tab kategori menu dalam kios (*Makanan utama*, *Minuman*)
   - Kartu menu dengan foto, deskripsi, harga, label favorit, dan tombol "+ Pilih"
   - Bar mengambang ringkasan keranjang

5. **K05 Detail Menu (`K05MenuModal.jsx`)**
   - Gambar menu berkualitas tinggi
   - Pemilih tingkat kepedasan (*Tidak pedas*, *Sedang*, *Pedas*)
   - Pilihan tambahan/add-on berbayar (misal: Telur Ceplok, Ekstra Sambal, Gorengan)
   - Kolom catatan khusus untuk kios
   - Pengatur jumlah porsi (− 1 +)
   - Perhitungan harga total dinamis dan tombol *"Tambah ke keranjang"*

6. **K06 Keranjang (`K06Cart.jsx`)**
   - Daftar item di keranjang dengan kontrol tambah/kurang jumlah dan hapus
   - Notifikasi metode pengambilan (*Ambil sendiri di Kios A-01*)
   - Rincian biaya: Subtotal, Biaya layanan kantin, Diskon mahasiswa Untag, Total tagihan
   - Tombol *"Lanjut checkout"*

7. **K07 Checkout (`K07Checkout.jsx`)**
   - Lokasi penjemputan pesanan
   - Pemilih waktu ambil (*Sekarang 10–15 menit* atau *Jadwalkan 12.30*)
   - Opsi cara terima (*Ambil di kantin* atau *Bungkus bawa pulang*)
   - Pemilihan metode pembayaran (*QRIS Instant* atau *Tunai di Kios*)
   - Ringkasan item dan konfirmasi

8. **K08 Pembayaran (`K08Payment.jsx`)**
   - Simulasi QRIS dengan QR Code interaktif dan timer hitung mundur
   - Instruksi pembayaran tunai kasir jika memilih tunai
   - Tombol interaktif *"Simulasi Pembayaran Berhasil"* untuk memverifikasi transaksi langsung

9. **K09 Status Pesanan / Tiket Ambil (`K09OrderStatus.jsx`)**
   - Tiket digital penjemputan dengan kode antrean (misal `#KU-8492`) dan barcode
   - Timeline proses 4 tahap: *Diterima* ➔ *Dimasak* ➔ *Siap Diambil* ➔ *Selesai*
   - Kontrol prototipe untuk mensimulasikan langkah status secara live
   - Tombol pembuka tiket ulasan setelah status selesai

10. **K10 Riwayat Pesanan (`K10History.jsx`)**
    - Filter tab: *Semua*, *Sedang Berjalan*, *Selesai*
    - Kartu riwayat dengan status badge, detail menu, tanggal, dan harga total
    - Fitur *"Pesan Lagi"* yang otomatis memuat menu ke keranjang belanja

11. **K11 Ulasan Kios (`K11ReviewModal.jsx`)**
    - Penilaian bintang 1 hingga 5 yang interaktif
    - Tag ulasan cepat (*Rasa Enak*, *Porsi Kenyang*, *Cepat Disajikan*, dll.)
    - Kolom testimoni pengalaman makan

12. **06 • Pusat Pengujian Prototipe (`TestingCenter.jsx`)**
    - Sesuai dengan frame Figma `06 • Prototype / Pusat pengujian`
    - Memungkinkan berpindah ke layar K01–K11 secara instan dengan 1 klik
    - Tombol beralih antara tampilan **Mobile (390px iPhone Frame)** dan **Desktop (1440px Multi-Column)**

---

## 🎨 Spesifikasi Design System (Sesuai Figma)

- **Warna Brand Primer**: `#C73532` (Merah Kantin Untag)
- **Warna Soft / Background Badge**: `#FCECE9` (Merah Muda Lembut)
- **Warna Teks Utama (Ink)**: `#292524` (Stone 800)
- **Warna Teks Sekunder (Muted)**: `#625B56` (Stone 600)
- **Warna Permukaan (Surface)**: `#FFFFFF`
- **Warna Background Latar**: `#FAF9F7`
- **Tipografi**: Inter (Display, Bold, Semi-bold, Regular)
- **Border Radius**: 12px (kontrol/tombol), 14px–18px (kartu/kontainer), 44px (frame device)
- **Audit Kontras WCAG AA**: Teks utama pada latar putih memiliki rasio kontras 15.17:1 (LULUS standar AA)

---

## 💻 Cara Menjalankan Proyek

1. Masuk ke direktori proyek:
   ```bash
   cd d:\Python\kantin-untag
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Buka browser pada URL yang ditampilkan di terminal (biasanya `http://localhost:5173`).
