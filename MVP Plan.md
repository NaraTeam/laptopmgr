# MVP Plan: Laptop Management System (LaptopMgr)

Dokumen ini menguraikan rencana pengembangan versi MVP (Minimum Viable Product) untuk sistem manajemen penjualan laptop, bermigrasi dari prototipe HTML ke aplikasi web modern berbasis Next.js.

## 🎯 Objektif
Membangun sistem manajemen stok dan keuangan yang presisi, mendukung pelacakan unit berdasarkan Serial Number (SN), serta otomatisasi alokasi profit untuk keberlanjutan bisnis.

## 🛠️ Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI + Lucide React (Icons)
- **State Management**: React Context API (LaptopMgrProvider)
- **Persistence**: Supabase (PostgreSQL + Auth)
- **Deployment**: Vercel / Netlify

---

## 📋 Cakupan Fitur MVP

### Fase 0: Integrasi Backend (Supabase)
- [ ] **Setup Proyek Supabase**: Membuat database, tabel (laptops, units, sales, withdrawals, balances), dan konfigurasi RLS (Row Level Security).
- [ ] **Konfigurasi Environment**: Setup `.env.local` untuk URL dan Anon Key Supabase.
- [ ] **Install Dependensi**: Menambahkan `@supabase/supabase-js` dan library pendukung.

### Fase 1: Fondasi & Manajemen Inventaris (Core)
- [x] **Setup Project**: Inisialisasi Next.js, Tailwind, dan Shadcn.
- [/] **Autentikasi Supabase**: Mengganti login lokal dengan Supabase Auth (Real-time sync).
- [/] **Master Data Laptop**: Migrasi CRUD dari LocalStorage ke Supabase Tables.
- [ ] **Manajemen Unit (Stock)**: Pelacakan unit spesifik menggunakan database relasional.

### Fase 2: Mesin Penjualan & Alokasi Finansial
- [ ] **Pencatatan Penjualan**: Form penjualan yang menghubungkan unit stok dengan pembeli.
- [ ] **Otomatisasi Alokasi Profit**: Implementasi logika pembagian profit otomatis:
    - **100% Modal + 50% Profit**: Dialokasikan kembali ke Dana Restock.
    - **30% Profit**: Tabungan Kas.
    - **15% Profit**: Gaji / Prive.
    - **5% Profit**: Biaya Operasional.
- [ ] **Preview Alokasi**: Menampilkan estimasi pembagian dana sebelum transaksi diproses.

### Fase 3: Operasional Keuangan & Pengeluaran
- [ ] **Pencairan Dana (Withdrawal)**: Fitur untuk menarik dana dari pos tertentu (Gaji, Kas, atau Operasional).
- [ ] **Upgrade Modal**: Fitur untuk menambah biaya modal pada unit tertentu (misal: tambah RAM/SSD) yang memotong Dana Restock.
- [ ] **Log Transaksi**: Riwayat lengkap aktivitas keluar masuk uang.

### Fase 4: Dashboard & Pelaporan
- [ ] **Dashboard Eksekutif (Admin Only)**: Visualisasi total aset, saldo tiap pos keuangan, dan performa penjualan.
- [ ] **Laporan Penjualan**: Tabel riwayat penjualan dengan filter periode (bulan/tahun).
- [ ] **Status Stok**: Indikator stok menipis dan unit yang sedang di-booking.

---

## 🏗️ Struktur Data (Types)

Sistem akan menggunakan model data utama sebagai berikut:
- **Laptop**: Definisi model/tipe laptop.
- **Unit**: Unit fisik yang tersedia di toko (punya SN).
- **Sale**: Rekam jejak transaksi penjualan.
- **Withdrawal**: Catatan penarikan dana dari pos keuangan.
- **Balances**: Saldo berjalan untuk Restock, Kas, Gaji, dan Operasional.

---

## 🚀 Rencana Implementasi (Next Steps)

1.  **Supabase Setup**: Inisialisasi skema database di Supabase SQL Editor.
2.  **Supabase Client**: Membuat instance client Supabase di `/lib/supabase.ts`.
3.  **Refaktor Provider**: Mengubah `LaptopMgrProvider` untuk mengambil (fetch) dan menyimpan (upsert) data ke Supabase.
4.  **Migrasi Auth**: Implementasi login menggunakan email/username melalui Supabase Auth.
5.  **Migrasi UI Form**: Membangun form input untuk Laptop dan Unit menggunakan komponen Shadcn.

---

## 🔒 Keamanan & Validasi
- Role-based Access Control (RBAC): Memastikan Karyawan tidak dapat melihat data margin profit atau melakukan pencairan dana.
- Validasi Input: Memastikan Serial Number unik dan harga tidak negatif.

---
*Dibuat oleh: Antigravity AI*
*Tanggal: 29 April 2026*
