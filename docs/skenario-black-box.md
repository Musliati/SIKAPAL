# Skenario Black-Box Testing SIKAPAL

Hasil aktual dan status diisi dari pengujian otomatis di browser Chromium pada 22 Desember 2026 (build produksi, PostgreSQL 16). Ini bukan hasil pengujian oleh pengguna.

| No | Fitur | Peran | Skenario | Data masukan | Hasil yang diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| 1 | F-01 | Semua | Login dengan password salah | adminjetty / salah12345 | Pesan "Username atau password salah" | Tampil "Username atau password salah", tetap di halaman login | Berhasil |
| 2 | F-01 | Semua | Login dengan username tidak terdaftar | tidakada / apasaja123 | Pesan gagal yang sama (umum) | Tampil pesan umum yang sama | Berhasil |
| 3 | F-01 | Semua | Login dengan isian kosong | (kosong) | Pesan validasi, tidak login | Tampil "Username wajib diisi" | Berhasil |
| 4 | F-01 | Tanpa sesi | Membuka halaman tanpa login | /dashboard, /kapal, /bast | Diarahkan ke halaman login | Semua diarahkan ke /login | Berhasil |
| 5 | F-01 | Admin Jetty | Login dengan akun yang benar | adminjetty / password seed | Masuk ke dashboard; menu sesuai peran | Dashboard tampil; menu BAST tidak ada; cookie sesi httpOnly | Berhasil |
| 6 | F-01 | Admin Operasional | Login dengan akun yang benar | adminops / password seed | Masuk ke dashboard; menu sesuai peran | Dashboard tampil; menu BAST ada; cookie sesi httpOnly | Berhasil |
| 7 | F-01 | Supervisor Jetty | Login dengan akun yang benar | supervisor / password seed | Masuk ke dashboard; menu sesuai peran | Dashboard tampil; menu BAST tidak ada; cookie sesi httpOnly | Berhasil |
| 8 | F-09 | Admin Jetty | Dashboard saat belum ada data | - | Angka 0 dan tampilan kosong yang jelas | Tampil "Belum ada kegiatan." | Berhasil |
| 9 | F-03 | Admin Jetty | Simpan form kapal kosong | Semua field kosong | Pesan validasi per field, data tidak tersimpan | Pesan validasi tampil; database tetap 0 data | Berhasil |
| 10 | F-03 | Admin Jetty | Berat kotor nol | Berat = 0 | Ditolak: harus lebih dari 0 | Ditolak dengan pesan validasi | Berhasil |
| 11 | F-03 | Admin Jetty | Tambah data kapal yang valid | BG Morowali 01, Batubara, 7500,5 ton, PT Nikel Jaya, 1 Des 2026, Jetty A | Tersimpan, status Berlangsung | Tersimpan di database, status BERLANGSUNG, berat 7500.500 | Berhasil |
| 12 | F-03 | Admin Jetty | Nama kapal sama untuk kegiatan lain, muatan "Lainnya" | BG Morowali 01, Lainnya: Batu kapur, 300 ton | Tersimpan sebagai record terpisah | Ada 2 record dengan nama sama | Berhasil |
| 13 | F-03 | Admin Jetty | Ubah data kapal | Lokasi: Jetty A2 | Perubahan tersimpan | Lokasi berubah menjadi Jetty A2 | Berhasil |
| 14 | F-03 | Supervisor Jetty | Cari nama kapal, tidak peka huruf besar/kecil | morowali | Data BG Morowali 01 tampil | 2 data tampil | Berhasil |
| 15 | F-03 | Supervisor Jetty | Cari nama yang tidak ada | zzz; juga karakter % | Tampilan kosong yang jelas | Tampil "Tidak ada data yang cocok dengan pencarian." | Berhasil |
| 16 | F-04 | Admin Jetty | Status Selesai tanpa tanggal selesai | Selesai, tanggal kosong | Ditolak | Ditolak; status tetap Berlangsung | Berhasil |
| 17 | F-04 | Admin Jetty | Tanggal selesai sebelum tanggal bongkar | Selesai, 30 Nov 2026 (bongkar 1 Des) | Ditolak | Ditolak; status tetap Berlangsung | Berhasil |
| 18 | F-04 | Admin Jetty | Ubah status menjadi Selesai | Selesai, 3 Des 2026 | Tersimpan beserta riwayat (siapa dan kapan) | Status Selesai; riwayat tercatat atas nama Admin Jetty | Berhasil |
| 19 | F-04 | Admin Operasional | Peran lain melihat status tanpa bisa mengubah | Buka detail kapal | Tidak ada form status | Admin Operasional dan Supervisor hanya melihat status | Berhasil |
| 20 | F-05 | Admin Operasional | Unggah format tidak didukung | catatan.txt | Ditolak | Ditolak dengan pesan format | Berhasil |
| 21 | F-05 | Admin Operasional | Unggah file lebih dari 10 MB | PDF 10 MB + 10 byte | Ditolak | Ditolak di browser dan di server (400) | Berhasil |
| 22 | F-05 | Admin Operasional | File bukan gambar diberi ekstensi .jpg | palsu.jpg berisi teks | Ditolak oleh server | Server memeriksa isi file dan menolak | Berhasil |
| 23 | F-05 | Admin Operasional | Unggah banyak file sekaligus | foto.jpg, foto.png, dokumen.pdf | 3 file tersimpan; penanda berubah | 3 file tersimpan; "Sudah ada dokumentasi" | Berhasil |
| 24 | F-05 | Admin Operasional | Ubah kategori dan keterangan | Dokumen pendukung, "Surat jalan" | Perubahan tersimpan | Tersimpan di database | Berhasil |
| 25 | F-05 | Admin Jetty | Pratinjau dan unduh dokumentasi | Tombol Pratinjau/Unduh | File terbuka dan terunduh | Pratinjau tampil; file terunduh | Berhasil |
| 26 | F-05 | Admin Operasional | Pratinjau dan unduh dokumentasi | Tombol Pratinjau/Unduh | File terbuka dan terunduh | Pratinjau tampil; file terunduh | Berhasil |
| 27 | F-05 | Supervisor Jetty | Pratinjau dan unduh dokumentasi | Tombol Pratinjau/Unduh | File terbuka dan terunduh | Pratinjau tampil; file terunduh | Berhasil |
| 28 | F-05 | Tanpa sesi | Membuka URL file langsung | /api/file/dokumentasi/{id} | Ditolak (401) | Status 401 | Berhasil |
| 29 | F-05 | Admin Operasional | Hapus satu file dengan konfirmasi | dokumen.pdf | File terhapus | File terhapus dari daftar dan database | Berhasil |
| 30 | F-06 | Admin Operasional | Buat BAST dengan isian kosong | Pihak kosong | Pesan validasi | Pesan validasi tampil | Berhasil |
| 31 | F-06 | Admin Operasional | Buat BAST dari data kapal | Pihak: Budi / Andi | Nomor otomatis; data kapal terisi sendiri | Nomor BAST/VAG/2026/12/0001; data kapal tampil di dokumen | Berhasil |
| 32 | F-06 | Admin Operasional | Nomor BAST unik | BAST kedua | Nomor urut berikutnya | Nomor BAST/VAG/2026/12/0002 | Berhasil |
| 33 | F-06 | Admin Operasional | Ubah BAST | Catatan: Muatan lengkap | Perubahan tersimpan | Catatan tampil di pratinjau | Berhasil |
| 34 | F-06 | Admin Operasional | Cetak / simpan PDF ukuran A4 | Mode cetak | Hanya dokumen BAST, 1 halaman A4 | PDF 1 halaman A4 berisi BAST tanpa menu | Berhasil |
| 35 | F-03 | Admin Jetty | Hapus kapal yang sudah memiliki BAST | BG Morowali 01 | Ditolak | Ditolak; data tetap ada | Berhasil |
| 36 | F-07 | Admin Operasional | Unggah arsip dengan format salah | catatan.txt | Ditolak | Ditolak | Berhasil |
| 37 | F-07 | Admin Operasional | Unggah hasil pindai BAST | dokumen.pdf | Status "Sudah diarsipkan" | Status berubah menjadi "Sudah diarsipkan" | Berhasil |
| 38 | F-07 | Admin Operasional | Ganti arsip | foto.jpg | Arsip lama diganti | Tetap 1 arsip, berisi foto.jpg | Berhasil |
| 39 | F-07 | Admin Operasional | Cari arsip | Nama kapal "morowali"; nomor "0001"; "zzz" | Arsip ditemukan / tampilan kosong | Ditemukan lewat nama dan nomor; "zzz" kosong | Berhasil |
| 40 | Akses | Admin Jetty | Membuka halaman BAST dan arsip | /bast, /bast/baru, /bast/{id}, /arsip | Halaman "Akses ditolak" (403) | Semua 403 "Akses ditolak" | Berhasil |
| 41 | Akses | Admin Jetty | Akses file arsip dan unggah arsip lewat API | GET /api/file/arsip/{id}, POST arsip | Ditolak (403) | Status 403 | Berhasil |
| 42 | Akses | Admin Jetty | Info BAST pada detail kapal | /kapal/{id} | Tidak ditampilkan | Tidak ada data BAST di halaman | Berhasil |
| 43 | Akses | Supervisor Jetty | Membuka halaman BAST dan arsip | /bast, /bast/baru, /bast/{id}, /arsip | Halaman "Akses ditolak" (403) | Semua 403 "Akses ditolak" | Berhasil |
| 44 | Akses | Supervisor Jetty | Akses file arsip dan unggah arsip lewat API | GET /api/file/arsip/{id}, POST arsip | Ditolak (403) | Status 403 | Berhasil |
| 45 | Akses | Supervisor Jetty | Info BAST pada detail kapal | /kapal/{id} | Tidak ditampilkan | Tidak ada data BAST di halaman | Berhasil |
| 46 | Akses | Admin Operasional | Membuka form tambah/ubah kapal | /kapal/baru, /kapal/{id}/ubah | 403 Akses ditolak | Status 403; tombol Tambah tidak tampil | Berhasil |
| 47 | Akses | Supervisor Jetty | Membuka form tambah/ubah kapal | /kapal/baru, /kapal/{id}/ubah | 403 Akses ditolak | Status 403; tombol Tambah tidak tampil | Berhasil |
| 48 | Akses | Admin Jetty | Unggah dokumentasi lewat API | POST /api/kapal/{id}/dokumentasi | Ditolak (403) | Status 403 | Berhasil |
| 49 | Akses | Supervisor Jetty | Unggah dokumentasi lewat API | POST /api/kapal/{id}/dokumentasi | Ditolak (403) | Status 403 | Berhasil |
| 50 | Akses | Admin Operasional | Memanggil Server Action tambah kapal secara langsung | Permintaan peran berhak dikirim ulang memakai sesi peran ini | Ditolak server; database tidak berubah | Ditolak (status 403, "Akses ditolak"); database tidak berubah | Berhasil |
| 51 | Akses | Supervisor Jetty | Memanggil Server Action tambah kapal secara langsung | Permintaan peran berhak dikirim ulang memakai sesi peran ini | Ditolak server; database tidak berubah | Ditolak (status 403, "Akses ditolak"); database tidak berubah | Berhasil |
| 52 | Akses | Admin Operasional | Memanggil Server Action ubah status secara langsung | Permintaan peran berhak dikirim ulang memakai sesi peran ini | Ditolak server; database tidak berubah | Ditolak (status 200, "Akses ditolak"); database tidak berubah | Berhasil |
| 53 | Akses | Supervisor Jetty | Memanggil Server Action ubah status secara langsung | Permintaan peran berhak dikirim ulang memakai sesi peran ini | Ditolak server; database tidak berubah | Ditolak (status 200, "Akses ditolak"); database tidak berubah | Berhasil |
| 54 | Akses | Admin Jetty | Memanggil Server Action buat BAST secara langsung | Permintaan peran berhak dikirim ulang memakai sesi peran ini | Ditolak server; database tidak berubah | Ditolak (status 403, "Akses ditolak"); database tidak berubah | Berhasil |
| 55 | Akses | Supervisor Jetty | Memanggil Server Action buat BAST secara langsung | Permintaan peran berhak dikirim ulang memakai sesi peran ini | Ditolak server; database tidak berubah | Ditolak (status 403, "Akses ditolak"); database tidak berubah | Berhasil |
| 56 | F-08 | Supervisor Jetty | Filter bulan yang ada datanya | Desember 2026 | 1 kegiatan, 7.500,5 ton, 1 selesai | 1 kegiatan, total 7.500,5 ton | Berhasil |
| 57 | F-08 | Admin Jetty | Filter bulan tanpa data | Januari 2025 | Tampilan kosong | Tampil "Tidak ada kegiatan pada Januari 2025." | Berhasil |
| 58 | F-09 | Admin Operasional | Ringkasan dan grafik dari database | 2 kegiatan (1 berlangsung, 1 selesai) | Angka sesuai database | Kartu ['2', '1', '1', '7.500,5 ton']; grafik Nov 1, Des 1 | Berhasil |
| 59 | F-03 | Supervisor Jetty | Pagination | 12 data kapal | 10 data per halaman | Halaman 1: 10 data; halaman 2: 2 data | Berhasil |
| 60 | F-03 | Supervisor Jetty | Filter status | Selesai | Hanya kegiatan selesai | 1 data selesai tampil | Berhasil |
| 61 | F-02 | Admin Jetty | Ubah nama sendiri | Nama + " Uji" | Tersimpan; peran tidak berubah | Nama tersimpan; peran tetap | Berhasil |
| 62 | F-02 | Admin Operasional | Ubah nama sendiri | Nama + " Uji" | Tersimpan; peran tidak berubah | Nama tersimpan; peran tetap | Berhasil |
| 63 | F-02 | Supervisor Jetty | Ubah nama sendiri | Nama + " Uji" | Tersimpan; peran tidak berubah | Nama tersimpan; peran tetap | Berhasil |
| 64 | F-02 | Supervisor Jetty | Username sudah dipakai | adminjetty | Ditolak | Ditolak | Berhasil |
| 65 | F-02 | Supervisor Jetty | Password lama salah | lama=salahsekali, baru=PasswordBaru1, konfirmasi=PasswordBaru1 | Ditolak | Tampil "Password lama salah" | Berhasil |
| 66 | F-02 | Supervisor Jetty | Password baru kurang dari 8 karakter | lama=UjiSpv#2026, baru=abc, konfirmasi=abc | Ditolak | Tampil "Password baru minimal 8 karakter" | Berhasil |
| 67 | F-02 | Supervisor Jetty | Konfirmasi tidak sama | lama=UjiSpv#2026, baru=PasswordBaru1, konfirmasi=PasswordBaru2 | Ditolak | Tampil "Konfirmasi password tidak sama" | Berhasil |
| 68 | F-02 | Supervisor Jetty | Ganti password lalu login ulang | Password baru: PasswordBaru1 | Password baru berlaku | Login dengan password baru berhasil | Berhasil |
| 69 | F-07 | Admin Operasional | Hapus arsip | Tombol Hapus arsip | Status kembali "Belum diarsipkan" | Arsip terhapus; "Belum diarsipkan" | Berhasil |
| 70 | F-06 | Admin Operasional | Hapus BAST | Kedua BAST | BAST terhapus | BAST terhapus; daftar kosong | Berhasil |
| 71 | F-06 | Admin Operasional | Nomor BAST yang dihapus tidak dipakai ulang | Buat BAST baru | Nomor berlanjut (0003) | Nomor BAST/VAG/2026/12/0003 | Berhasil |
| 72 | F-03 | Admin Jetty | Hapus kapal tanpa BAST | Kegiatan BG Morowali 01 (tanpa BAST) | Data dan file dokumentasi terhapus | Data, riwayat, dan file terhapus | Berhasil |
| 73 | F-01 | Admin Jetty | Logout | Tombol Logout | Sesi terhapus | Kembali ke login; /dashboard tidak bisa dibuka | Berhasil |
