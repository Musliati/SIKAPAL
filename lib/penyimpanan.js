// Lapisan penyimpanan file. Untuk pindah ke object storage (S3, R2, dll.),
// cukup ganti isi simpanFile, bacaFile, dan hapusFile dengan kunci yang sama.
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const akar = () => path.resolve(/*turbopackIgnore: true*/ process.env.STORAGE_DIR || "./storage");

function lokasi(kunci) {
  const penuh = path.resolve(/*turbopackIgnore: true*/ akar(), kunci);
  if (!penuh.startsWith(akar() + path.sep)) throw new Error("Lokasi file tidak sah");
  return penuh;
}

export async function simpanFile(folder, ekstensi, isi) {
  const kunci = `${folder}/${randomUUID()}.${ekstensi}`;
  const tujuan = lokasi(kunci);
  await mkdir(path.dirname(tujuan), { recursive: true });
  await writeFile(tujuan, isi);
  return kunci;
}

export const bacaFile = (kunci) => readFile(lokasi(kunci));
export const hapusFile = (kunci) => rm(lokasi(kunci), { force: true });
