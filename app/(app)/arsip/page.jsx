import Link from "next/link";
import { Halaman, Judul, Kosong, Tabel } from "@/components/Umum";
import { db } from "@/lib/db";
import { fTanggal, fWaktu } from "@/lib/format";
import { angka, satu } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";

const PER_HALAMAN = 10;

export default async function DaftarArsip({ searchParams }) {
  await wajibLogin("kelolaBast");
  const sp = await searchParams;
  const q = satu(sp.q).trim().slice(0, 100);
  const cari = { contains: q.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" };
  const where = q
    ? {
        bast: {
          OR: [
            { nomorBast: cari },
            { kapal: { namaKapal: cari } },
            { kapal: { namaKlien: cari } },
            { kapal: { nomorBast: cari } },
            { kapal: { noSpk: cari } },
          ],
        },
      }
    : {};
  const total = Math.max(1, Math.ceil((await db.arsipBast.count({ where })) / PER_HALAMAN));
  const halaman = Math.min(angka(sp.halaman, 1, 1, 1000000), total);
  const data = await db.arsipBast.findMany({
    where,
    include: { bast: { include: { kapal: true } } },
    orderBy: { createdAt: "desc" },
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  });

  return (
    <>
      <Judul>Arsip BAST</Judul>
      <form className="mb-3 flex gap-2" action="/arsip">
        <input name="q" defaultValue={q} placeholder="Vessel, klien, no. BAST, atau no. SPK" aria-label="Cari arsip" className="input max-w-xs" />
        <button className="btn-biasa">Cari</button>
      </form>
      {data.length === 0 ? (
        <Kosong>{q ? "Arsip tidak ditemukan." : "Belum ada arsip. Unggah dari halaman detail BAST."}</Kosong>
      ) : (
        <Tabel kepala={["No. BAST", "Vessel", "Tanggal BAST", "Diunggah", "Aksi"]}>
          {data.map((a) => (
            <tr key={a.id}>
              <td className="whitespace-nowrap"><Link className="tautan font-medium" href={`/bast/${a.bastId}`}>{a.bast.nomorBast}</Link></td>
              <td>{a.bast.kapal.namaKapal}</td>
              <td className="whitespace-nowrap">{fTanggal(a.bast.tanggalBast)}</td>
              <td className="whitespace-nowrap">{fWaktu(a.createdAt)}</td>
              <td className="whitespace-nowrap">
                <a className="tautan mr-3" href={`/api/file/arsip/${a.id}`} target="_blank" rel="noreferrer">Lihat</a>
                <a className="tautan" href={`/api/file/arsip/${a.id}?unduh=1`}>Unduh</a>
              </td>
            </tr>
          ))}
        </Tabel>
      )}
      <Halaman halaman={halaman} total={total} buat={(h) => `/arsip?${new URLSearchParams({ q, halaman: String(h) })}`} />
    </>
  );
}
