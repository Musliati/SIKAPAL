import Link from "next/link";
import { notFound } from "next/navigation";
import Dokumentasi from "@/components/Dokumentasi";
import FormStatus from "@/components/FormStatus";
import TombolHapus from "@/components/TombolHapus";
import { Judul, Kosong, Lencana, LencanaStatus, Tabel } from "@/components/Umum";
import { hapusKapal, ubahStatus } from "@/lib/aksi";
import { db } from "@/lib/db";
import {
  LABEL_KATEGORI, LABEL_STATUS, fBerat, fMuatan, fTanggal, fUkuran, fWaktu, keInputTanggal,
} from "@/lib/format";
import { idDari } from "@/lib/params";
import { boleh } from "@/lib/peran";
import { wajibLogin } from "@/lib/sesi";

export default async function DetailKapal({ params }) {
  const user = await wajibLogin();
  const id = idDari((await params).id);
  const kelolaKapal = boleh(user.role, "kelolaKapal");
  const kelolaBast = boleh(user.role, "kelolaBast");

  const k = await db.kapal.findUnique({
    where: { id },
    include: {
      dibuatOleh: { select: { nama: true } },
      riwayatStatus: { orderBy: { diubahPada: "desc" }, include: { diubahOleh: { select: { nama: true } } } },
      dokumentasi: { orderBy: { createdAt: "desc" }, include: { diunggahOleh: { select: { nama: true } } } },
    },
  });
  if (!k) notFound();
  // Data BAST hanya diambil untuk peran yang berhak.
  const bast = kelolaBast
    ? await db.bast.findMany({ where: { kapalId: id }, include: { arsip: { select: { id: true } } }, orderBy: { id: "desc" } })
    : [];

  const rincian = [
    ["Jenis muatan", fMuatan(k)],
    ["Berat kotor", fBerat(k.beratKotor)],
    ["Nama klien", k.namaKlien],
    ["Tanggal bongkar", fTanggal(k.tanggalBongkar)],
    ["Lokasi bongkar", k.lokasiBongkar],
    ["Tanggal selesai", fTanggal(k.tanggalSelesai)],
    ["Diinput oleh", `${k.dibuatOleh.nama}, ${fWaktu(k.createdAt)}`],
  ];

  return (
    <div className="space-y-4">
      <Judul
        aksi={
          <>
            <Link href="/kapal" className="btn-biasa">Kembali</Link>
            {kelolaKapal && (
              <>
                <Link href={`/kapal/${id}/ubah`} className="btn-biasa">Ubah</Link>
                <TombolHapus
                  aksi={hapusKapal.bind(null, id)}
                  judul="Hapus data kapal ini?"
                  keterangan={`Data ${k.namaKapal}, riwayat status, dan dokumentasinya akan dihapus permanen.`}
                />
              </>
            )}
          </>
        }
      >
        {k.namaKapal}
      </Judul>

      <section className="kartu">
        <div className="mb-3 flex flex-wrap gap-2">
          <LencanaStatus status={k.status} />
          <Lencana warna={k.dokumentasi.length ? "hijau" : "abu"}>
            {k.dokumentasi.length ? "Sudah ada dokumentasi" : "Belum ada dokumentasi"}
          </Lencana>
        </div>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          {rincian.map(([l, v]) => (
            <div key={l}>
              <dt className="text-slate-500">{l}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="kartu space-y-3">
        <h2 className="font-semibold">Status Pembongkaran</h2>
        {kelolaKapal && (
          <div className="max-w-sm">
            <FormStatus
              aksi={ubahStatus.bind(null, id)}
              status={k.status}
              tanggalSelesai={keInputTanggal(k.tanggalSelesai)}
              tanggalBongkar={keInputTanggal(k.tanggalBongkar)}
            />
          </div>
        )}
        {k.riwayatStatus.length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada perubahan status.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {k.riwayatStatus.map((r) => (
              <li key={r.id}>
                {LABEL_STATUS[r.statusLama]} → <b>{LABEL_STATUS[r.statusBaru]}</b> oleh {r.diubahOleh.nama}, {fWaktu(r.diubahPada)}
              </li>
            ))}
          </ul>
        )}
      </section>

      <Dokumentasi
        kapalId={id}
        bisaKelola={boleh(user.role, "kelolaDokumentasi")}
        data={k.dokumentasi.map((d) => ({
          id: d.id,
          namaFile: d.namaFile,
          mimeType: d.mimeType,
          kategori: d.kategori,
          labelKategori: LABEL_KATEGORI[d.kategori],
          keterangan: d.keterangan,
          info: `${fUkuran(d.ukuran)} · ${d.diunggahOleh.nama} · ${fWaktu(d.createdAt)}`,
        }))}
      />

      {kelolaBast && (
        <section className="kartu space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">BAST</h2>
            <Link href={`/bast/baru?kapalId=${id}`} className="btn-utama">Buat BAST</Link>
          </div>
          {bast.length === 0 ? (
            <Kosong>Belum ada BAST untuk kegiatan ini.</Kosong>
          ) : (
            <Tabel kepala={["Nomor", "Tanggal", "Status"]}>
              {bast.map((b) => (
                <tr key={b.id}>
                  <td><Link className="tautan" href={`/bast/${b.id}`}>{b.nomorBast}</Link></td>
                  <td>{fTanggal(b.tanggalBast)}</td>
                  <td>
                    <Lencana warna={b.arsip ? "hijau" : "kuning"}>{b.arsip ? "Sudah diarsipkan" : "Belum diarsipkan"}</Lencana>
                  </td>
                </tr>
              ))}
            </Tabel>
          )}
        </section>
      )}
    </div>
  );
}
