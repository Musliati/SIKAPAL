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
    namaKapal: teks("Nama kapal"),
    jenisMuatan: z.enum(["BATUBARA", "FERONIKEL", "LAINNYA"], { error: "Pilih jenis muatan" }),
    jenisMuatanLain: opsional(100),
    beratKotor: z
      .string()
      .trim()
      .regex(/^\d{1,11}([.,]\d{1,3})?$/, "Berat kotor harus angka (maksimal 3 desimal, tanpa pemisah ribuan)")
      .transform((v) => v.replace(",", "."))
      .refine((v) => Number(v) > 0, "Berat kotor harus lebih dari 0"),
    namaKlien: teks("Nama klien"),
    tanggalBongkar: tanggal("Tanggal bongkar"),
    lokasiBongkar: teks("Lokasi bongkar"),
  })
  .refine((d) => d.jenisMuatan !== "LAINNYA" || d.jenisMuatanLain, {
    path: ["jenisMuatanLain"],
    message: "Sebutkan jenis muatannya",
  });

export const skemaStatus = z
  .object({
    status: z.enum(["BERLANGSUNG", "SELESAI"], { error: "Pilih status" }),
    tanggalSelesai: z.union([z.literal(""), tanggal("Tanggal selesai")]).optional().default(""),
  })
  .refine((d) => d.status !== "SELESAI" || d.tanggalSelesai, {
    path: ["tanggalSelesai"],
    message: "Tanggal selesai wajib diisi",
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
