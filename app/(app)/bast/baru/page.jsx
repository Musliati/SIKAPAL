import Link from "next/link";
import FormBast from "@/components/FormBast";
import RingkasanKapal from "@/components/RingkasanKapal";
import { Judul, Kosong } from "@/components/Umum";
import { simpanBast } from "@/lib/aksi";
import { db } from "@/lib/db";
import { fTanggalRingkas, hariIni } from "@/lib/format";
import { angka } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";

export default async function BastBaru({ searchParams }) {
  await wajibLogin("kelolaBast");
  const kapalId = angka((await searchParams).kapalId, 0, 1, 2147483647);
  const kapal = kapalId ? await db.kapal.findUnique({ where: { id: kapalId } }) : null;

  if (kapal) {
    return (
      <>
        <Judul aksi={<Link href="/bast/baru" className="btn-biasa">Ganti kapal</Link>}>Buat BAST</Judul>
        <RingkasanKapal kapal={kapal} />
        <p className="mb-2 text-sm text-slate-600">Nomor BAST dibuat otomatis saat disimpan.</p>
        <FormBast key={kapal.id} aksi={simpanBast.bind(null, null, kapal.id)} awal={{ tanggalBast: hariIni() }} />
      </>
    );
  }

  const daftar = await db.kapal.findMany({ orderBy: [{ tanggalBongkar: "desc" }, { id: "desc" }] });
  return (
    <>
      <Judul>Buat BAST</Judul>
      {daftar.length === 0 ? (
        <Kosong>Belum ada data kapal. Data kapal diinput oleh Admin Jetty.</Kosong>
      ) : (
        <form action="/bast/baru" className="kartu max-w-xl space-y-3">
          <label className="block text-sm font-medium">
            Pilih data kapal
            <select name="kapalId" required className="input mt-1">
              <option value="">Pilih...</option>
              {daftar.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.namaKapal} - {fTanggalRingkas(k.tanggalBongkar)} - {k.namaKlien}{k.noSpk ? ` (${k.noSpk})` : ""}
                </option>
              ))}
            </select>
          </label>
          <button className="btn-utama">Lanjutkan</button>
        </form>
      )}
    </>
  );
}
