# SIKAPAL

Sistem Informasi Pengelolaan dan Pelaporan Kapal, PT Voltus Amerta Gawai.

Next.js 16 (App Router, JavaScript), Tailwind CSS 4, PostgreSQL, Prisma 7, NextAuth.js 4 (Auth.js, Credentials), bcrypt, Zod.

## Kebutuhan

- Node.js 20.19 atau lebih baru (diuji dengan 22)
- PostgreSQL (diuji dengan 16)

## Instalasi dari nol

1. Buat database kosong:

       createdb sikapal

2. Pasang dependensi:

       npm install

3. Salin `.env.example` menjadi `.env`, lalu isi:

       cp .env.example .env

   - `DATABASE_URL`: sesuaikan user dan password PostgreSQL Anda.
     Di macOS (Homebrew/Postgres.app) biasanya `postgresql://NAMA_USER_MAC@localhost:5432/sikapal`.
   - `NEXTAUTH_SECRET`: hasil `openssl rand -base64 32`.
   - `NEXTAUTH_URL`: alamat yang dibuka di browser.
   - `SEED_PASSWORD_*`: password awal tiap akun, minimal 8 karakter.

4. Siapkan client, tabel, dan akun awal:

       npx prisma generate
       npm run db:migrate
       npm run db:seed

5. Jalankan:

       npm run dev                      # pengembangan
       npm run build && npm start       # mode produksi

   Buka http://localhost:3000.

## Akun awal

| Username   | Peran             | Password                                    |
|------------|-------------------|---------------------------------------------|
| adminjetty | Admin Jetty       | isi `SEED_PASSWORD_ADMIN_JETTY`             |
| adminops   | Admin Operasional | isi `SEED_PASSWORD_ADMIN_OPERASIONAL`       |
| supervisor | Supervisor Jetty  | isi `SEED_PASSWORD_SUPERVISOR_JETTY`        |

Seed tidak menimpa akun yang sudah ada.

## Membuka dari ponsel (jaringan yang sama)

Ubah `NEXTAUTH_URL` menjadi `http://IP-KOMPUTER:3000`, lalu `npm run build && npm start`.
Gunakan HTTPS saat deploy sungguhan.

## Struktur

    app/            halaman dan Route Handler
    components/     komponen tampilan (TemplateBast.jsx = format cetak BAST)
    lib/peran.js    aturan hak akses
    lib/aksi.js     Server Action
    lib/validasi.js skema Zod (klien dan server)
    lib/penyimpanan.js  lapisan penyimpanan file
    proxy.js        pemeriksaan sesi dan peran sebelum halaman
    prisma/         skema, migrasi, seed

## Tambahan pada rancangan data

| Tambahan | Alasan |
|---|---|
| `Kapal.jenisMuatanLain` | Menyimpan nama muatan jika memilih "Lainnya". |
| Tabel `NomorUrutBast` | Nomor BAST tetap unik saat dibuat bersamaan, dan nomor terhapus tidak dipakai ulang. |
| Indeks tanggal, status, nama | Untuk filter dan laporan. |
| `ON DELETE RESTRICT` pada BAST | Kapal ber-BAST tidak bisa dihapus, juga di level database. |

## Asumsi

1. "Auth.js" memakai `next-auth` 4, versi stabil; versi 5 masih beta.
2. Prisma 7.10 dipakai, bukan 8 yang masih release candidate. Generator `prisma-client-js`
   dipilih karena generator baru menghasilkan file TypeScript.
3. Format nomor BAST: `BAST/VAG/TAHUN/BULAN/0001`, urut per tahun. Nomor tidak berubah saat BAST diedit.
4. Satu kegiatan kapal boleh punya lebih dari satu BAST, dan BAST boleh dibuat saat status masih Berlangsung.
5. Status Selesai boleh dikembalikan ke Berlangsung; tanggal selesai dikosongkan dan perubahan dicatat.
6. BAST membaca data kapal terkini. Jika data kapal diubah, cetak ulang ikut berubah;
   arsip hasil pindai tetap seperti saat ditandatangani.
7. Menghapus kapal atau BAST juga menghapus file terkait.
8. "Total berat kotor bulan ini" dan laporan bulanan berdasarkan tanggal bongkar (WITA).
9. Satu kali unggah maksimal 20 file, masing-masing 10 MB.
10. Sesi login berlaku 12 jam. Ganti password tidak mengeluarkan sesi di perangkat lain.

## Catatan deploy

- Folder `storage/` perlu disk permanen dan ikut dicadangkan bersama database.
  Di hosting serverless, ganti isi `lib/penyimpanan.js` dengan object storage, dan perhatikan
  bahwa hosting semacam itu biasanya membatasi ukuran unggahan di bawah 10 MB.
- Tidak ada pembatasan percobaan login.
- `npm audit` (22 Des 2026) melaporkan 4 temuan tingkat tinggi pada dependensi alat CLI Prisma
  (`mysql2`, `effect`). Perbaikan otomatisnya menurunkan versi Prisma, jadi tidak diterapkan.

## Pengujian

Skenario Black-Box ada di `docs/skenario-black-box.md`.
