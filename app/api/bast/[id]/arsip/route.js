import { revalidatePath } from "next/cache";
import { json, rute } from "@/lib/api";
import { periksaBerkas } from "@/lib/berkas";
import { db } from "@/lib/db";
import { hapusFile, simpanFile } from "@/lib/penyimpanan";

// Unggah pertama kali, atau ganti arsip yang sudah ada.
export const POST = rute("kelolaBast", async ({ req, user, id }) => {
  const bast = await db.bast.findUnique({ where: { id }, include: { arsip: true } });
  if (!bast) return json(404, "BAST tidak ditemukan.");

  const form = await req.formData().catch(() => null);
  const b = await periksaBerkas(form?.get("file"));
  if (b.galat) return json(400, b.galat);

  const pathFile = await simpanFile("arsip", b.ext, b.isi);
  const data = {
    namaFile: b.nama,
    pathFile,
    mimeType: b.mime,
    ukuran: b.ukuran,
    diunggahOlehId: user.id,
    createdAt: new Date(),
  };
  try {
    await db.arsipBast.upsert({ where: { bastId: id }, update: data, create: { ...data, bastId: id } });
  } catch (e) {
    await hapusFile(pathFile);
    throw e;
  }
  if (bast.arsip) await hapusFile(bast.arsip.pathFile);

  revalidatePath(`/bast/${id}`);
  return json(200, bast.arsip ? "Arsip berhasil diganti." : "Arsip berhasil diunggah.");
});
