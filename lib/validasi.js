// Skema Zod yang dipakai di klien (sebelum kirim) dan di server (sebelum simpan).
import { z } from "zod";

const teks = (label, maks = 150) =>
  z
    .string({ error: `${label} wajib diisi` })
    .trim()
    .min(1, `${label} wajib diisi`)
    .max(maks, `${label} maksimal ${maks} karakter`);

const opsional = (maks = 1000) =>
  z.string().trim().max(maks, `Maksimal ${maks} karakter`).optional().default("");

const tanggal = (label) => z.iso.date(`${label} wajib diisi dengan tanggal yang benar`);
const tanggalOpsional = (label) => z.union([z.literal(""), tanggal(label)]).optional().default("");

const beratOpsional = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine(
    (v) => !v || /^\d{1,11}([.,]\d{1,3})?$/.test(v),
    "Gross Weight harus angka (maksimal 3 desimal, tanpa pemisah ribuan)"
  )
  .transform((v) => (v ? v.replace(",", ".") : ""))
  .refine((v) => !v || Number(v) > 0, "Gross Weight harus lebih dari 0");

const username = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9_.]{3,30}$/, "Username 3-30 karakter: huruf, angka, titik, atau garis bawah");

export const skemaLogin = z.object({
  username: z.string().trim().toLowerCase().min(1, "Username wajib diisi").max(50),
  password: z.string().min(1, "Password wajib diisi").max(200),
});

export const skemaKapal = z
  .object({
    namaKapal: teks("Vessel (nama kapal)"),
    jenisMuatan: teks("Kind of Cargo (jenis muatan)", 100),
    beratKotor: beratOpsional,
    keteranganBerat: opsional(150),
    namaKlien: teks("Client (nama klien)"),
    tanggalBongkar: tanggal("Commence Date"),
    tanggalSelesai: tanggalOpsional("Complete Date"),
    metodeBongkar: z
      .enum(["", "JETTY", "SHIP TO SHIP", "STS & JETTY"], { error: "Pilih metode Discharge / Loading" })
      .optional()
      .default(""),
    lokasiBongkar: teks("Location (lokasi)"),
    nomorBast: opsional(100),
    noSpk: opsional(100),
    vendor: opsional(150),
    tglBastDiserahkanOffice: tanggalOpsional("Tgl BAST Diserahkan (Office)"),
    tglBastDiterimaJetty: tanggalOpsional("Tgl BAST Diterima (Jetty)"),
    tglDiserahkanLogistik: tanggalOpsional("Tgl Diserahkan Logistik"),
    tglDiserahkanPic: tanggalOpsional("Tgl Diserahkan PIC"),
    tglDiterimaOffice: tanggalOpsional("Tgl Diterima Office"),
  })
  .refine((d) => !d.tanggalSelesai || d.tanggalSelesai >= d.tanggalBongkar, {
    path: ["tanggalSelesai"],
    message: "Complete Date tidak boleh sebelum Commence Date",
  });

export const skemaStatus = z
  .object({
    status: z.enum(["BERLANGSUNG", "SELESAI"], { error: "Pilih status" }),
    tanggalSelesai: tanggalOpsional("Complete Date"),
  })
  .refine((d) => d.status !== "SELESAI" || d.tanggalSelesai, {
    path: ["tanggalSelesai"],
    message: "Complete Date wajib diisi",
  });

export const skemaBast = z.object({
  tanggalBast: tanggal("Tanggal BAST"),
  pihakMenyerahkan: teks("Pihak yang menyerahkan"),
  pihakMenerima: teks("Pihak yang menerima"),
  catatan: opsional(1000),
});

export const skemaDokumentasi = z.object({
  kategori: z.enum(["FOTO_MUATAN", "DOKUMEN_PENDUKUNG"], { error: "Pilih kategori" }),
  keterangan: opsional(300),
});

export const skemaProfil = z.object({
  nama: teks("Nama", 100),
  username,
});

export const skemaPassword = z
  .object({
    passwordLama: z.string().min(1, "Password lama wajib diisi"),
    passwordBaru: z.string().min(8, "Password baru minimal 8 karakter").max(72, "Maksimal 72 karakter"),
    konfirmasi: z.string().min(1, "Konfirmasi password wajib diisi"),
  })
  .refine((d) => d.passwordBaru === d.konfirmasi, {
    path: ["konfirmasi"],
    message: "Konfirmasi password tidak sama",
  });

export const SKEMA = {
  kapal: skemaKapal,
  status: skemaStatus,
  bast: skemaBast,
  dokumentasi: skemaDokumentasi,
  profil: skemaProfil,
  password: skemaPassword,
};

export function galatPerField(error) {
  const hasil = {};
  for (const i of error.issues) hasil[i.path[0]] ??= i.message;
  return hasil;
}
