import Link from "next/link";
import { Halaman, Judul, Kosong, Lencana, Tabel } from "@/components/Umum";
import { db } from "@/lib/db";
import { fTanggal } from "@/lib/format";
import { angka } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";

const PER_HALAMAN = 10;

export default async function DaftarBast({ searchParams }) {
  await wajibLogin("kelolaBast");
  const sp = await searchParams;
  const total = Math.max(1, Math.ceil((await db.bast.count()) / PER_HALAMAN));
  const halaman = Math.min(angka(sp.halaman, 1, 1, 1000000), total);
  const data = await db.bast.findMany({
    include: { kapal: true, arsip: { select: { id: true } } },
    orderBy: { id: "desc" },
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
  });

  return (
    <>
      <Judul aksi={<Link href="/bast/baru" className="btn-utama">Buat BAST</Link>}>BAST</Judul>
      {data.length === 0 ? (
        <Kosong>Belum ada BAST.</Kosong>
      ) : (
        <Tabel kepala={["No. BAST", "Tanggal", "Vessel", "Client", "Kind of Cargo", "Status"]}>
          {data.map((b) => (
            <tr key={b.id}>
              <td className="whitespace-nowrap"><Link className="tautan font-medium" href={`/bast/${b.id}`}>{b.nomorBast}</Link></td>
              <td className="whitespace-nowrap">{fTanggal(b.tanggalBast)}</td>
              <td className="whitespace-nowrap">{b.kapal.namaKapal}</td>
              <td>{b.kapal.namaKlien}</td>
              <td className="whitespace-nowrap">{b.kapal.jenisMuatan}</td>
              <td><Lencana warna={b.arsip ? "hijau" : "kuning"}>{b.arsip ? "Sudah diarsipkan" : "Belum diarsipkan"}</Lencana></td>
            </tr>
          ))}
        </Tabel>
      )}
      <Halaman halaman={halaman} total={total} buat={(h) => `/bast?halaman=${h}`} />
    </>
  );
}
