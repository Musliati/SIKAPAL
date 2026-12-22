import KartuAngka from "@/components/KartuAngka";
import TabelKapal from "@/components/TabelKapal";
import { Judul, Kosong } from "@/components/Umum";
import { db } from "@/lib/db";
import { NAMA_BULAN, fBerat, hariIni, rentangBulan } from "@/lib/format";
import { angka } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";
import { ringkasan } from "@/lib/statistik";

export default async function InfoBulanan({ searchParams }) {
  await wajibLogin();
  const sp = await searchParams;
  const [tahunIni, bulanIni] = hariIni().split("-").map(Number);
  const bulan = angka(sp.bulan, bulanIni, 1, 12);
  const tahun = angka(sp.tahun, tahunIni, 2000, 2100);
  const where = { tanggalBongkar: rentangBulan(tahun, bulan) };

  const [r, data] = await Promise.all([
    ringkasan(where),
    db.kapal.findMany({
      where,
      orderBy: [{ tanggalBongkar: "asc" }, { id: "asc" }],
      include: { _count: { select: { dokumentasi: true } } },
    }),
  ]);

  return (
    <>
      <Judul>Informasi Kapal per Bulan</Judul>
      <form action="/bulanan" className="mb-4 flex flex-wrap gap-2" key={`${bulan}-${tahun}`}>
        <select name="bulan" defaultValue={bulan} aria-label="Bulan" className="input max-w-40">
          {NAMA_BULAN.map((n, i) => <option key={n} value={i + 1}>{n}</option>)}
        </select>
        <input name="tahun" type="number" min="2000" max="2100" defaultValue={tahun} aria-label="Tahun" className="input max-w-28" />
        <button className="btn-biasa">Tampilkan</button>
      </form>
      <KartuAngka
        data={[
          ["Jumlah kegiatan", r.total],
          ["Total gross weight", fBerat(r.berat)],
          ["Berlangsung", r.BERLANGSUNG],
          ["Selesai", r.SELESAI],
        ]}
      />
      {data.length ? <TabelKapal data={data} /> : <Kosong>Tidak ada kegiatan pada {NAMA_BULAN[bulan - 1]} {tahun}.</Kosong>}
    </>
  );
}
