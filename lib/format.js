export const ZONA = "Asia/Makassar";

// Kolom bertipe DATE disimpan sebagai tengah malam UTC, jadi diformat dalam UTC.
export const fTanggal = (d) =>
  d ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(d) : "-";

export const fWaktu = (d) =>
  `${new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: ZONA }).format(d)} WITA`;

export const fBerat = (n) =>
  `${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 3 }).format(Number(n ?? 0))} ton`;

export const fUkuran = (b) =>
  b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`;

export const keInputTanggal = (d) => (d ? d.toISOString().slice(0, 10) : "");
export const dariInputTanggal = (s) => new Date(`${s}T00:00:00.000Z`);

// Hari ini menurut WITA, format YYYY-MM-DD.
export const hariIni = () => new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(new Date());

export const NAMA_BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

// Rentang [awal, akhir) satu bulan; bulan 1-12.
export const rentangBulan = (tahun, bulan) => ({
  gte: new Date(Date.UTC(tahun, bulan - 1, 1)),
  lt: new Date(Date.UTC(tahun, bulan, 1)),
});

export const LABEL_MUATAN = { BATUBARA: "Batubara", FERONIKEL: "Feronikel", LAINNYA: "Lainnya" };
export const fMuatan = (k) =>
  k.jenisMuatan === "LAINNYA" && k.jenisMuatanLain ? k.jenisMuatanLain : LABEL_MUATAN[k.jenisMuatan];

export const LABEL_STATUS = { BERLANGSUNG: "Berlangsung", SELESAI: "Selesai" };
export const LABEL_KATEGORI = { FOTO_MUATAN: "Foto muatan", DOKUMEN_PENDUKUNG: "Dokumen pendukung" };
