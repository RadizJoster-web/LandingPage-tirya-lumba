# Frontend Landing Page PRD — PT Tirya Lumba
## Dokumen Kebutuhan Produk & Arsitektur Teknis Portal Publik

> **Status:** Resmi — Versi 2.4  
> **Framework:** Next.js `16.4.6` (App Router), React 19, TypeScript, Tailwind CSS  
> **Port Standar:** 3000  
> **Batasan Kode:** Maksimal 150 baris per file `.ts` / `.tsx`

---

## 1. Lingkup Modul & Halaman

1. **Beranda (`/`):**
   - Grid paket kursus 2 kolom di mobile yang ringkas (gambar, lokasi, nama, status, harga mulai, tombol *Lihat Detail*) + popup `ProgramDetailModal` yang fokus pada gambar, harga (`/ bulan` untuk Atlit, `/ X sesi` untuk Reguler/Privat), dan detail lengkap.
   - Login tanpa checkbox *"Ingat sesi login"*.
2. **Pendaftaran Murid Multi-Step (`/daftar/murid`):**
   - **Reguler/Privat:** Pilih 1 tanggal mulai + 1 sesi jam latihan + pelatih (`Total murid: X`).
   - **Kelas Atlit / Prestasi (Bulanan):** Pilih **2 tanggal dalam 1 minggu yang sama** mulai **Senin minggu depan** (boleh hari sama asalkan sesi berbeda) + 2 sesi jam latihan -> filter pelatih yang tersedia di kedua jadwal. Tanpa kata *"Fleksibel"* dan tanpa badge `4 Sesi` (gunakan *Program Bulanan / Per Bulan*).
   - Draft (`tl_draft_murid`) dipertahankan saat submit/ditolak agar pendaftar yang ditolak tidak perlu mengisi ulang dari awal.
3. **Pendaftaran Pelatih Multi-Step (`/daftar/guru`):**
   - Proteksi `CoachClosedNotice` bila semua kolam tutup.
   - Matriks jadwal memiliki kolom `Sesi Jam` sticky di kiri dan bebas horizontal scroll window.
   - Draft (`tl_draft_guru`) dipertahankan + pre-fill dari snapshot server saat daftar ulang setelah ditolak.
4. **Portal Profil (`/profile`):**
   - Pending pelatih menampilkan `StatusPendingSection`; status ditolak (murid & pelatih) menampilkan `BlurredDashboard` + banner penolakan.
   - Tanpa badge `USER`/`Terdaftar` di navbar, tanpa `Akun Terverifikasi`, dan lisensi pelatih hanya tampil setelah `APPROVED`.
   - Profil murid Atlit menampilkan **Program Bulanan Aktif** (tanpa badge/titik kuota sesi) dan **Jadwal Kelas Atlit** dalam grid 2 kolom lengkap dengan **jam sesi (`HH.mm - HH.mm WIB`)**.
5. **Atur Ulang Jadwal Pelatih (`/guru/atur-ulang-jadwal`):**
   - Otomatis pre-select (ON) semua kolam & sesi terdaftar pelatih, dengan slot bermurid aktif tampil ON & terkunci.
