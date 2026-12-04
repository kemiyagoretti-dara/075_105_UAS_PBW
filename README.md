# POS Toko Bahagia – Sistem Inventaris dan Kasir Mini

## Deskripsi
POS Toko merupakan aplikasi berbasis web untuk mengelola inventaris barang dan transaksi penjualan toko. Aplikasi ini memiliki dua jenis pengguna, yaitu Admin dan Kasir, dengan hak akses yang berbeda.

## Fitur Utama

### Admin
- Login dan logout.
- Mengelola kategori produk.
- Menambah, mengedit, dan menghapus produk.
- Mengelola stok barang.
- Melihat riwayat transaksi penjualan.

### Kasir
- Login dan logout.
- Melihat daftar produk.
- Mengelola keranjang belanja.
- Melakukan checkout.
- Mengurangi stok secara otomatis.
- Mencetak struk penjualan.

## Teknologi
- Node.js
- Express.js
- MySQL
- EJS
- Bootstrap 5
- mysql2/promise
- bcrypt
- express-session
- Joi
- JSON API

## Anggota Kelompok
1. Apolonia Sesilia Karwayu – Autentikasi dan Sisi Admin
2. Goretti Dara Kemiya – Sisi kasir dan Transaksi

## Pembagian Tugas Anggota Kelompok

# PEMBAGIAN TUGAS ANGGOTA KELOMPOK

Keterangan status:
- [ ] Belum selesai
- [x] Sudah selesai

## 1. Mahasiswa 1 – Autentikasi dan Manajemen Admin

| No. | Bagian | Tugas dan Tanggung Jawab | Status |
|---|---|---|---|
| 1 | Autentikasi | Membuat fitur registrasi, login, dan logout menggunakan bcrypt. | [ ] |
| 2 | Session | Mengatur session pengguna menggunakan express-session. | [ ] |
| 3 | Middleware Autentikasi | Memeriksa apakah pengguna sudah login. | [ ] |
| 4 | Middleware Role | Membatasi hak akses berdasarkan role Admin dan Kasir. | [ ] |
| 5 | Manajemen Kategori | Membuat fitur CRUD kategori (tambah, lihat, edit, hapus). | [ ] |
| 6 | Manajemen Produk | Membuat fitur CRUD produk. | [ ] |
| 7 | Manajemen Stok | Membuat fitur melihat dan memperbarui stok produk. | [ ] |
| 8 | Halaman Login dan Register | Membuat tampilan login dan register menggunakan EJS dan Bootstrap. | [ ] |
| 9 | Dashboard Admin | Membuat halaman utama Admin. | [ ] |
| 10 | Halaman Kategori dan Produk | Membuat tampilan daftar, tambah, dan edit kategori serta produk. | [ ] |

## 2. Mahasiswa 2 – Kasir dan Manajemen Transaksi

| No. | Bagian | Tugas dan Tanggung Jawab | Status |
|---|---|---|---|
| 1 | Keranjang Belanja | Membuat fitur memilih, menambah, mengubah jumlah, dan menghapus produk dari keranjang. | [ ] |
| 2 | Checkout | Membuat proses checkout untuk menyimpan transaksi ke database. | [ kode sudah dibuat, belum diuji ] |
| 3 | Pengelolaan Stok Otomatis | Mengurangi stok produk setelah transaksi berhasil. | [  Membuat proses checkout untuk menyimpan transaksi ke database. | [ kode sudah dibuat, belum diuji] |
| 4 | Database Transaction | Menggunakan BEGIN, COMMIT, dan ROLLBACK. | [ sudah sibuat] |
| 5 | Transaction Service | Membuat service untuk menyimpan transaksi dan detail transaksi. | [sudah dibuat ] |
| 6 | Transaction Controller | Menangani proses checkout dan riwayat transaksi. | [ sudah dibuat, riwayat belum dibuat] |
| 7 | Transaction Routes | Membuat route checkout, riwayat, dan detail transaksi. | [Route checkout dan struk sudah dibuat riwayat belum dibuat  ] |
| 8 | Validasi Joi | Membuat validasi data transaksi. | [ sudah dibuat  ] |
| 9 | Error Handler | Membuat penanganan error terpusat. | [ sudah dibuat] |
| 10 | Dashboard Kasir | Membuat halaman utama Kasir. | [sudah dibuat dan berhasil ditampilkan ] |
| 11 | Halaman Keranjang | Membuat tampilan keranjang dan total harga. | [ Tampilan sudah dibuat, fitur belum terhubung ] |
| 12 | Struk Pembayaran | Membuat halaman struk dan fitur cetak. | [ belum selesai ] |
| 13 | Riwayat Transaksi Admin | Membuat halaman daftar transaksi yang dapat diakses Admin. | [belum selesai ] |

## 3. Tugas yang Dikerjakan Bersama

| No. | Bagian | Tugas dan Tanggung Jawab | Status |
|---|---|---|---|
| 1 | Perancangan Database | Menentukan struktur tabel, atribut, primary key, foreign key, dan relasi. | [ sudah  ] |
| 2 | Pembuatan Database | Membuat database `pos_toko_db` dan lima tabel utama. | [ sudah ] |
| 3 | Konfigurasi Database | Mengatur koneksi MySQL menggunakan mysql2/promise dan Connection Pool. | [ sudah ] |
| 4 | Migration | Membuat dan menjalankan file `migrate.js`. | [ sudah  ] |
| 5 | Konfigurasi Express | Mengatur app.js, middleware, EJS, static files, dan routes. | [ sudah ] |
| 6 | Integrasi Sistem | Menggabungkan fitur Mahasiswa 1 dan Mahasiswa 2. | [ ] |
| 7 | Pengujian Sistem | Menguji fitur, validasi, hak akses, dan transaksi. | [ ] |
| 8 | Dokumentasi | Menyusun README, laporan, dan dokumentasi aplikasi. | [ ] |
| 9 | Presentasi | Menyiapkan materi dan presentasi hasil proyek. | [ ] |

## 4. Ketentuan Integrasi Antaranggota

| No. | Ketentuan | Status |
|---|---|---|
| 1 | Mahasiswa 1 menyediakan middleware autentikasi, session, dan pembatasan role. | [ ] |
| 2 | Mahasiswa 2 menggunakan middleware dari Mahasiswa 1. | [ ] |
| 3 | Kedua anggota menggunakan struktur database dan nama kolom yang sama. | [ ] |
| 4 | Riwayat transaksi hanya dapat diakses Admin. | [ ] |
| 5 | Checkout hanya dapat dilakukan oleh pengguna dengan role Kasir. | [ ] |
| 6 | Setiap fitur mengikuti struktur arsitektur aplikasi yang disepakati. | [ ] |
| 7 | Seluruh fitur diuji sebelum digabungkan ke branch utama GitHub. | [ ] |

## 5. Target Akhir Proyek

| No. | Fitur | Keterangan | Status |
|---|---|---|---|
| 1 | Login dan Logout | Admin dan Kasir dapat masuk dan keluar dari sistem. | [ ] |
| 2 | Hak Akses Pengguna | Pengguna memiliki akses sesuai role. | [ ] |
| 3 | Manajemen Kategori | Admin dapat mengelola kategori produk. | [ ] |
| 4 | Manajemen Produk | Admin dapat mengelola data produk. | [ ] |
| 5 | Manajemen Stok | Admin dapat melihat dan memperbarui stok. | [ ] |
| 6 | Keranjang Belanja | Kasir dapat mengelola produk dalam keranjang. | [ ] |
| 7 | Checkout | Kasir dapat melakukan transaksi penjualan. | [ ] |
| 8 | Pengurangan Stok Otomatis | Stok berkurang setelah checkout berhasil. | [ ] |
| 9 | Struk Pembayaran | Sistem dapat menampilkan dan mencetak struk. | [ ] |
| 10 | Riwayat Transaksi | Admin dapat melihat transaksi yang telah dilakukan. | [ ] |

## 6. Keterangan Status

- [ ] Belum dikerjakan
- [x] Sudah selesai

**Catatan:** Setiap anggota bertanggung jawab memperbarui checklist setelah menyelesaikan tugasnya. Tugas dinyatakan selesai apabila fitur sudah dibuat dan berhasil diuji.


## Tujuan
Membangun aplikasi Point of Sales (POS) sederhana yang dapat membantu pengelolaan stok barang dan pencatatan transaksi penjualan secara terstruktur, aman, dan efisien.

---
**Proyek Akhir Mata Kuliah Pemrograman Web**
