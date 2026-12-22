import GrafikBulanan from "@/components/GrafikBulanan";
import KartuAngka from "@/components/KartuAngka";
import TabelKapal from "@/components/TabelKapal";
import { Judul, Kosong } from "@/components/Umum";
import { db } from "@/lib/db";
import { NAMA_BULAN, fBerat, hariIni, rentangBulan } from "@/lib/format";
import { angka } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";
import { ringkasan } from "@/lib/statistik";

export default async function Dashboard({ searchParams }) {
  await wajibLogin();
  const [tahunIni, bulanIni] = hariIni().split("-").map(Number);
  const tahun = angka((await searchParams).tahun, tahunIni, 2000, 2100);

  const [semua, bulan, setahun, terbaru, tertua] = await Promise.all([
    ringkasan(),
    ringkasan({ tanggalBongkar: rentangBulan(tahunIni, bulanIni) }),
    db.kapal.findMany({
      where: { tanggalBongkar: { gte: new Date(Date.UTC(tahun, 0, 1)), lt: new Date(Date.UTC(tahun + 1, 0, 1)) } },
      select: { tanggalBongkar: true },
    }),
    db.kapal.findMany({ orderBy: { createdAt: "desc" }, take: 5, include: { _count: { select: { dokumentasi: true } } } }),
    db.kapal.aggregate({ _min: { tanggalBongkar: true }, _max: { tanggalBongkar: true } }),
  ]);

  const perBulan = Array(12).fill(0);
  for (const k of setahun) perBulan[k.tanggalBongkar.getUTCMonth()]++;

  const awal = Math.min(tertua._min.tanggalBongkar?.getUTCFullYear() ?? tahunIni, tahunIni, tahun);
  const akhir = Math.max(tertua._max.tanggalBongkar?.getUTCFullYear() ?? tahunIni, tahunIni, tahun);
  const daftarTahun = Array.from({ length: akhir - awal + 1 }, (_, i) => akhir - i);

  return (
    <>
      <Judul>Dashboard</Judul>
      <KartuAngka
        data={[
          ["Total kegiatan kapal", semua.total],
          ["Sedang berlangsung", semua.BERLANGSUNG],
          ["Selesai", semua.SELESAI],
          [`Gross weight ${NAMA_BULAN[bulanIni - 1]} ${tahunIni}`, fBerat(bulan.berat)],
        ]}
      />
      <section className="kartu mb-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">Kegiatan bongkar per bulan, {tahun}</h2>
          <form action="/dashboard" className="flex gap-2">
            <select name="tahun" key={tahun} defaultValue={tahun} aria-label="Tahun" className="input">
              {daftarTahun.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <button className="btn-biasa">Tampilkan</button>
          </form>
        </div>
        <GrafikBulanan data={perBulan} />
      </section>
      <h2 className="mb-2 font-semibold">Kegiatan terbaru</h2>
      {terbaru.length ? <TabelKapal data={terbaru} ringkas /> : <Kosong>Belum ada kegiatan.</Kosong>}
    </>
  );
}
