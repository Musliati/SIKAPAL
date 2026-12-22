import { revalidatePath } from "next/cache";
import { json, rute } from "@/lib/api";
import { JUMLAH_MAKS, periksaBerkas } from "@/lib/berkas";
import { db } from "@/lib/db";
import { hapusFile, simpanFile } from "@/lib/penyimpanan";
import { skemaDokumentasi } from "@/lib/validasi";

export const POST = rute("kelolaDokumentasi", async ({ req, user, id }) => {
  const kapal = await db.kapal.findUnique({ where: { id }, select: { id: true } });
  if (!kapal) return json(404, "Data kapal tidak ditemukan.");

  const form = await req.formData().catch(() => null);
  if (!form) return json(400, "Data unggahan tidak terbaca.");
  const hasil = skemaDokumentasi.safeParse({
    kategori: form.get("kategori"),
    keterangan: form.get("keterangan") ?? "",
  });
  if (!hasil.success) return json(400, hasil.error.issues[0].message);

  const files = form.getAll("file");
  if (files.length === 0) return json(400, "Pilih minimal satu file.");
  if (files.length > JUMLAH_MAKS) return json(400, `Maksimal ${JUMLAH_MAKS} file sekali unggah.`);

  // Periksa semua file dulu; kalau satu tidak sah, tidak ada yang disimpan.
  const berkas = [];
  for (const f of files) {
    const b = await periksaBerkas(f);
    if (b.galat) return json(400, b.galat);
    berkas.push(b);
  }

  const tersimpan = [];
  try {
    for (const b of berkas) {
      const pathFile = await simpanFile("dokumentasi", b.ext, b.isi);
      tersimpan.push({
        kapalId: id,
        kategori: hasil.data.kategori,
        keterangan: hasil.data.keterangan || null,
        namaFile: b.nama,
        pathFile,
        mimeType: b.mime,
        ukuran: b.ukuran,
        diunggahOlehId: user.id,
      });
    }
    await db.dokumentasi.createMany({ data: tersimpan });
  } catch (e) {
    await Promise.all(tersimpan.map((t) => hapusFile(t.pathFile)));
    throw e;
  }

  revalidatePath(`/kapal/${id}`);
  return json(200, `${tersimpan.length} file berhasil diunggah.`);
});
