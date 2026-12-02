# POS Toko – Sistem Inventaris dan Kasir Mini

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
1. Mahasiswa 1 – Autentikasi dan Manajemen Admin

No.

Bagian

Tugas dan Tanggung Jawab

Status

1

Autentikasi

Membuat fitur registrasi, login, dan logout menggunakan bcrypt untuk hashing password.

[ ]

2

Session

Mengatur session pengguna menggunakan express-session.

[ ]

3

Middleware Autentikasi

Membuat middleware untuk memeriksa apakah pengguna sudah login.

[ ]

4

Middleware Role

Membuat pembatasan hak akses berdasarkan role Admin dan Kasir.

[ ]

5

Manajemen Kategori

Membuat fitur CRUD kategori (tambah, lihat, edit, dan hapus).

[ ]

6

Manajemen Produk

Membuat fitur CRUD produk (tambah, lihat, edit, dan hapus).

[ ]

7

Manajemen Stok

Membuat fitur melihat dan memperbarui stok produk.

[ ]

8

Halaman Login dan Register

Membuat tampilan login dan register menggunakan EJS dan Bootstrap.

[ ]

9

Dashboard Admin

Membuat halaman utama Admin.

[ ]

10

Halaman Kategori dan Produk

Membuat tampilan daftar, tambah, dan edit kategori serta produk.

[ ]

2. Mahasiswa 2 – Kasir dan Manajemen Transaksi

No.

Bagian

Tugas dan Tanggung Jawab

Status

1

Keranjang Belanja

Membuat fitur memilih produk, menambah produk ke keranjang, mengubah jumlah, dan menghapus produk.

[ ]

2

Checkout

Membuat proses checkout untuk menyimpan transaksi ke database.

[ ]

3

Pengelolaan Stok Otomatis

Mengurangi stok produk secara otomatis setelah transaksi berhasil.

[ ]

4

Database Transaction

Menggunakan BEGIN, COMMIT, dan ROLLBACK untuk menjaga konsistensi transaksi.

[ ]

5

Transaction Service

Membuat service untuk menyimpan data transaksi dan detail transaksi.

[ ]

6

Transaction Controller

Membuat controller untuk menangani checkout dan riwayat transaksi.

[ ]

7

Transaction Routes

Membuat route untuk checkout, riwayat, dan detail transaksi.

[ ]

8

Validasi Joi

Membuat validasi data transaksi sebelum diproses ke database.

[ ]

9

Error Handler

Membuat penanganan error terpusat.

[ ]

10

Dashboard Kasir

Membuat halaman utama Kasir untuk melihat dan memilih produk.

[ ]

11

Halaman Keranjang

Membuat tampilan keranjang belanja dan total harga.

[ ]

12

Struk Pembayaran

Membuat halaman struk transaksi dan fitur cetak.

[ ]

13

Riwayat Transaksi Admin

Membuat halaman untuk menampilkan daftar transaksi yang dapat diakses Admin.

[ ]

3. Tugas yang Dikerjakan Bersama

No.

Bagian

Tugas dan Tanggung Jawab

Status

1

Perancangan Database

Menentukan struktur tabel, atribut, primary key, foreign key, dan relasi.

[ ]

2

Pembuatan Database

Membuat database pos_toko_db dan lima tabel utama.

[ ]

3

Konfigurasi Database

Mengatur koneksi MySQL menggunakan mysql2/promise dan Connection Pool.

[ ]

4

Migration

Membuat dan menjalankan file migrate.js.

[ ]

5

Konfigurasi Express

Mengatur app.js, middleware, EJS, static files, dan routes.

[ ]

6

Integrasi Sistem

Menggabungkan fitur Mahasiswa 1 dan Mahasiswa 2.

[ ]

7

Pengujian Sistem

Menguji seluruh fitur, validasi, hak akses, dan proses transaksi.

[ ]

8

Dokumentasi

Menyusun README, laporan proyek, dan dokumentasi penggunaan aplikasi.

[ ]

9

Presentasi

Menyiapkan materi dan melakukan presentasi hasil proyek.

[ ]

4. Ketentuan Integrasi Antaranggota

No.

Ketentuan

Status

1

Mahasiswa 1 menyediakan middleware autentikasi, session, dan pembatasan role.

[ ]

2

Mahasiswa 2 menggunakan middleware autentikasi dari Mahasiswa 1.

[ ]

3

Kedua anggota menggunakan struktur database dan nama kolom yang sama.

[ ]

4

Fitur riwayat transaksi hanya dapat diakses oleh Admin.

[ ]

5

Fitur checkout hanya dapat dilakukan oleh pengguna dengan role Kasir.

[ ]

6

Setiap fitur mengikuti struktur arsitektur aplikasi yang telah disepakati.

[ ]

7

Seluruh fitur diuji sebelum digabungkan ke branch utama GitHub.

[ ]

5. Target Akhir Proyek

No.

Fitur

Keterangan

Status

1

Login dan Logout

Admin dan Kasir dapat masuk dan keluar dari sistem.

[ ]

2

Hak Akses Pengguna

Pengguna memiliki akses sesuai role.

[ ]

3

Manajemen Kategori

Admin dapat mengelola kategori produk.

[ ]

4

Manajemen Produk

Admin dapat mengelola data produk.

[ ]

5

Manajemen Stok

Admin dapat melihat dan memperbarui stok.

[ ]

6

Keranjang Belanja

Kasir dapat mengelola produk dalam keranjang.

[ ]

7

Checkout

Kasir dapat melakukan transaksi penjualan.

[ ]

8

Pengurangan Stok Otomatis

Stok berkurang setelah checkout berhasil.

[ ]

9

Struk Pembayaran

Sistem dapat menampilkan dan mencetak struk.

[ ]

10

Riwayat Transaksi

Admin dapat melihat transaksi yang telah dilakukan.

[ ]

6. Keterangan Status Pekerjaan

Tanda

Keterangan

[ ]

Belum dikerjakan

[x]

Sudah selesai
## Tujuan
Membangun aplikasi Point of Sales (POS) sederhana yang dapat membantu pengelolaan stok barang dan pencatatan transaksi penjualan secara terstruktur, aman, dan efisien.

---
**Proyek Akhir Mata Kuliah Pemrograman Web**
