import Link from "next/link";
import TabelKapal from "@/components/TabelKapal";
import { Halaman, Judul, Kosong } from "@/components/Umum";
import { db } from "@/lib/db";
import { angka, satu } from "@/lib/params";
import { boleh } from "@/lib/peran";
import { wajibLogin } from "@/lib/sesi";

const PER_HALAMAN = 10;

export default async function DaftarKapal({ searchParams }) {
  const user = await wajibLogin();
  const sp = await searchParams;
  const q = satu(sp.q).trim().slice(0, 100);
  const status = ["BERLANGSUNG", "SELESAI"].includes(satu(sp.status)) ? satu(sp.status) : "";
  const where = {
    ...(q && { namaKapal: { contains: q.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" } }),
    ...(status && { status }),
  };
  const jumlah = await db.kapal.count({ where });
  const total = Math.max(1, Math.ceil(jumlah / PER_HALAMAN));
  const halaman = Math.min(angka(sp.halaman, 1, 1, 1000000), total);
  const data = await db.kapal.findMany({
    where,
    orderBy: [{ tanggalBongkar: "desc" }, { id: "desc" }],
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
    include: { _count: { select: { dokumentasi: true } } },
  });

  return (
    <>
      <Judul aksi={boleh(user.role, "kelolaKapal") && <Link href="/kapal/baru" className="btn-utama">Tambah Kapal</Link>}>
        Data Kapal
      </Judul>
      <form className="mb-3 flex flex-col gap-2 sm:flex-row" action="/kapal">
        <input name="q" defaultValue={q} placeholder="Cari nama kapal" aria-label="Cari nama kapal" className="input sm:max-w-xs" />
        <select name="status" defaultValue={status} aria-label="Filter status" className="input sm:max-w-48">
          <option value="">Semua status</option>
          <option value="BERLANGSUNG">Berlangsung</option>
          <option value="SELESAI">Selesai</option>
        </select>
        <button className="btn-biasa">Cari</button>
      </form>
      {data.length ? (
        <TabelKapal data={data} />
      ) : (
        <Kosong>{q || status ? "Tidak ada data yang cocok dengan pencarian." : "Belum ada data kapal."}</Kosong>
      )}
      <Halaman
        halaman={halaman}
        total={total}
        buat={(h) => `/kapal?${new URLSearchParams({ q, status, halaman: String(h) })}`}
      />
    </>
  );
}
