# UAS-Teknologi-Platform
# 🎓 Database Mahasiswa

Aplikasi web untuk mengelola dan memantau data mahasiswa secara cepat, sederhana, dan efisien. Dibangun menggunakan Node.js dengan tampilan dashboard modern.

## ✨ Fitur Utama

### 1. Dashboard Statistik

- Total mahasiswa.
- Jumlah mahasiswa aktif.
- Rata-rata IPK mahasiswa.
- Ringkasan data mahasiswa.

### 2. Manajemen Data Mahasiswa

- Menampilkan daftar mahasiswa.
- Menampilkan NIM.
- Menampilkan nama lengkap.
- Menampilkan program studi.
- Menampilkan tahun angkatan.
- Menampilkan IPK.

### 3. Pencarian Data

- Pencarian berdasarkan NIM.
- Pencarian berdasarkan nama mahasiswa.
- Pencarian berdasarkan program studi.

### 4. Tampilan Antarmuka

- Desain modern dan minimalis.
- Dashboard responsif.
- Tabel data yang mudah dibaca.
- Navigasi sederhana.

## 🛠️ Teknologi

- Node.js — Backend runtime.
- JavaScript — Bahasa pemrograman.
- HTML — Struktur halaman.
- CSS — Styling antarmuka.
- Cloudflare Tunnel — Akses aplikasi dari internet.

## 📋 Persyaratan Sistem

- Windows 10/11 atau sistem operasi lain yang mendukung Node.js.
- Node.js.
- NPM.
- Browser modern.
- Cloudflared (opsional untuk akses publik).

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
```

### 2. Masuk ke Folder Project

```bash
cd nama-project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Aplikasi

```bash
npm start
```

Jika project menggunakan script development:

```bash
npm run dev
```

### 5. Buka Aplikasi

Akses melalui browser:

```text
http://localhost:3000
```

## 🌐 Akses Publik Menggunakan Cloudflare Tunnel

Untuk mengakses aplikasi dari perangkat lain melalui internet:

```bash
cloudflared tunnel --url http://localhost:3000
```

Cloudflare akan memberikan URL publik dengan domain `trycloudflare.com`.

**Catatan:** Quick Tunnel menggunakan URL acak yang dapat berubah ketika tunnel dibuat ulang. Untuk URL tetap, gunakan Named Tunnel dan domain milik sendiri.

## 📁 Struktur Project

```text
database-mahasiswa/
│
├── public/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── views/
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

*Struktur di atas merupakan contoh. Sesuaikan dengan struktur project sebenarnya.*

## 📊 Contoh Data Mahasiswa

| NIM       | Nama           | Program Studi      | Angkatan | IPK  |
| --------- | -------------- | ------------------ | -------- | ---- |
| 202401001 | Ahmad Fauzan   | Teknik Informatika | 2024     | 3.78 |
| 202401002 | Siti Rahmawati | Sistem Informasi   | 2024     | 3.85 |
| 202302015 | Budi Santoso   | Teknik Komputer    | 2023     | 3.42 |
| 202101044 | Dewi Lestari   | Teknik Informatika | 2021     | 3.91 |

## 🔒 Keamanan

Untuk penggunaan publik dan produksi, disarankan menambahkan:

- Autentikasi administrator.
- Validasi input.
- Proteksi endpoint API.
- Pengamanan database.
- Backup data secara berkala.
- HTTPS untuk koneksi publik.

## 📌 Pengembangan Selanjutnya

- [x] Tambah data mahasiswa.
- [x] Edit data mahasiswa.
- [x] Hapus data mahasiswa.
- [x] Export data ke Excel dan PDF.
- [x] Filter berdasarkan program studi.
- [x] Sistem login administrator.
- [x] Integrasi database MySQL.
- [x] Sistem backup dan restore.

## 👨‍💻 Developer

**Project:** Database Mahasiswa
**Runtime:** Node.js
**Port:** 3000
**Status:** Development

---

© 2026 Database Mahasiswa. All Rights Reserved.
