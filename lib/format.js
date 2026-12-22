export const ZONA = "Asia/Makassar";

// Kolom bertipe DATE disimpan sebagai tengah malam UTC, jadi diformat dalam UTC.
export const fTanggal = (d) =>
  d ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(d) : "-";

export const fTanggalRingkas = (d) =>
  d
    ? new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(d)
    : "-";

export const fWaktu = (d) =>
  `${new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: ZONA }).format(d)} WITA`;

export const fBerat = (n) =>
  `${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 3 }).format(Number(n ?? 0))} MT`;

export const fBeratKapal = (k) => {
  const adaAngka = k?.beratKotor !== null && k?.beratKotor !== undefined && k?.beratKotor !== "";
  const ket = k?.keteranganBerat?.trim();
  if (ket && /\b(MT|KGS|KG|CBM|PKGS?|BAGS?|TON)\b/i.test(ket)) return ket;
  if (adaAngka && ket) return `${fBerat(k.beratKotor)} / ${ket}`;
  if (adaAngka) return fBerat(k.beratKotor);
  return ket || "-";
};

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

export const ROMAWI_BULAN = [
  "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII",
];

// Rentang [awal, akhir) satu bulan; bulan 1-12.
export const rentangBulan = (tahun, bulan) => ({
  gte: new Date(Date.UTC(tahun, bulan - 1, 1)),
  lt: new Date(Date.UTC(tahun, bulan, 1)),
});

export const DAFTAR_MUATAN = [
  "COAL",
  "FERRONICKEL",
  "ANTHRACITE",
  "ANTHRACITE COAL",
  "AUSTRALIAN COAL",
  "NICKEL ORE",
  "NICKEL MATTE",
  "NICKEL MATTE JUMBO BAG",
  "FERRONICKEL JUMBO BAG",
  "CEMENT JUMBO BAG",
  "GENERAL CARGO",
  "LUPPEN FENI",
  "SILICA",
  "QUARTZ STONE",
  "SULFUR",
  "MAGNESITE",
];

export const PILIHAN_METODE = [
  ["", "Pilih metode..."],
  ["JETTY", "JETTY"],
  ["SHIP TO SHIP", "SHIP TO SHIP"],
  ["STS & JETTY", "STS & JETTY"],
];

export const fMuatan = (k) => k?.jenisMuatan?.trim() || "-";

export const LABEL_STATUS = { BERLANGSUNG: "Berlangsung", SELESAI: "Selesai" };
export const LABEL_KATEGORI = { FOTO_MUATAN: "Foto muatan", DOKUMEN_PENDUKUNG: "Dokumen pendukung" };
