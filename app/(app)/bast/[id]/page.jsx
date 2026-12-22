import Link from "next/link";
import { notFound } from "next/navigation";
import FormUnggah from "@/components/FormUnggah";
import TemplateBast from "@/components/TemplateBast";
import TombolCetak from "@/components/TombolCetak";
import TombolHapus from "@/components/TombolHapus";
import { Judul, Lencana } from "@/components/Umum";
import { hapusArsip, hapusBast } from "@/lib/aksi";
import { db } from "@/lib/db";
import { fUkuran, fWaktu } from "@/lib/format";
import { idDari } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";

export default async function DetailBast({ params }) {
  await wajibLogin("kelolaBast");
  const id = idDari((await params).id);
  const bast = await db.bast.findUnique({ where: { id }, include: { kapal: true, arsip: true } });
  if (!bast) notFound();
  const a = bast.arsip;

  return (
    <div className="space-y-4">
      <Judul
        aksi={
          <>
            <Link href="/bast" className="btn-biasa">Kembali</Link>
            <Link href={`/bast/${id}/ubah`} className="btn-biasa">Ubah</Link>
            <TombolHapus
              aksi={hapusBast.bind(null, id)}
              judul="Hapus BAST ini?"
              keterangan={`${bast.nomorBast}${a ? " beserta arsip pindaiannya" : ""} akan dihapus permanen.`}
            />
            <TombolCetak />
          </>
        }
      >
        {bast.nomorBast}
      </Judul>

      <section className="kartu space-y-3 print:hidden">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold">Arsip BAST bertanda tangan</h2>
          <Lencana warna={a ? "hijau" : "kuning"}>{a ? "Sudah diarsipkan" : "Belum diarsipkan"}</Lencana>
        </div>
        {a && (
          <div className="space-y-2 text-sm">
            <p className="break-all">{a.namaFile} · {fUkuran(a.ukuran)} · {fWaktu(a.createdAt)}</p>
            <div className="flex flex-wrap gap-2">
              <a className="btn-biasa" href={`/api/file/arsip/${a.id}`} target="_blank" rel="noreferrer">Lihat</a>
              <a className="btn-biasa" href={`/api/file/arsip/${a.id}?unduh=1`}>Unduh</a>
              <TombolHapus
                aksi={hapusArsip.bind(null, a.id)}
                label="Hapus arsip"
                judul="Hapus arsip ini?"
                keterangan="Hasil pindai akan dihapus. BAST tetap tersimpan."
              />
            </div>
          </div>
        )}
        <div className="max-w-md">
          <FormUnggah url={`/api/bast/${id}/arsip`} tombol={a ? "Ganti Arsip" : "Unggah Arsip"} />
        </div>
      </section>

      <p className="text-sm text-slate-500 print:hidden">Pratinjau cetak:</p>
      <TemplateBast bast={bast} />
    </div>
  );
}
