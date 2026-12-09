# Frontend Landing Page PRD — PT Tirya Lumba
## Dokumen Kebutuhan Produk & Arsitektur Teknis Portal Publik

> **Status:** Resmi — Versi 2.6  
> **Framework:** Next.js `16.4.6` (App Router), React 19, TypeScript, Tailwind CSS  
> **Port Standar:** 3000  
> **Batasan Kode:** Maksimal 150 baris per file `.ts` / `.tsx`

---

## 1. Lingkup Modul & Halaman

1. **Beranda (`/`):** Grid paket 2 kolom di mobile yang ringkas + modal detail paket (`ProgramDetailModal`) untuk tipe **Reguler** dan **Privat**. Kontak CS & footer seragam ke nomor WA aktif.
2. **Pendaftaran Murid Multi-Step (`/daftar/murid`):**
   - **Step 1:** Validasi minimal usia **4 tahun** (tanggal lahir dibatasi maksimal 4 tahun lalu + indikator inline) & draft `tl_draft_murid` persisten.
   - **Step 2:** Pilih wilayah, kolam, paket (**Reguler** / **Privat**), tanggal mulai, sesi jam latihan, dan pelatih tersedia (`Total murid: X`).
   - **Step 3:** Rincian nota, pilih kategori metode pembayaran (**Uang Digital / QRIS**, **Transfer Bank**, dan **Tunai di Kolam**) lalu pilih media pembayaran spesifik dari `/api/payment-methods` (otomatis terpilih jika hanya 1 media aktif) sebelum menampilkan nomor rekening/QRIS, serta upload bukti bayar.
3. **Pendaftaran Pelatih (`/daftar/guru`):** Guard `CoachClosedNotice`, matriks jadwal sticky kiri di mobile, dan draft `tl_draft_guru` persisten saat ditolak.
4. **Portal Profil (`/profile`) & Atur Ulang Jadwal (`/guru/atur-ulang-jadwal`):** Status pending/rejected ter-blur rapi; atur ulang jadwal otomatis pre-select (ON) seluruh kolam & sesi terdaftar.
