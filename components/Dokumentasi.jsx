"use client";
import { ubahDokumentasi, hapusDokumentasi } from "@/lib/aksi";
import { Field, Form } from "./Form";
import FormUnggah from "./FormUnggah";
import TombolHapus from "./TombolHapus";
import { Kosong, Lencana } from "./Umum";

const KATEGORI = [["FOTO_MUATAN", "Foto muatan"], ["DOKUMEN_PENDUKUNG", "Dokumen pendukung"]];

export default function Dokumentasi({ kapalId, data, bisaKelola }) {
  return (
    <section className="kartu space-y-4">
      <h2 className="font-semibold">Dokumentasi Kapal</h2>

      {bisaKelola && (
        <FormUnggah url={`/api/kapal/${kapalId}/dokumentasi`} banyak tombol="Unggah">
          <label className="block text-sm font-medium">
            Kategori
            <select name="kategori" className="input mt-1">
              {KATEGORI.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Keterangan (opsional)
            <input name="keterangan" maxLength={300} className="input mt-1" />
          </label>
        </FormUnggah>
      )}

      {data.length === 0 ? (
        <Kosong>Belum ada dokumentasi.</Kosong>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((d) => {
            const url = `/api/file/dokumentasi/${d.id}`;
            return (
              <li key={d.id} className="space-y-2 rounded-md border border-slate-200 p-3 text-sm">
                <a href={url} target="_blank" rel="noreferrer" title="Buka pratinjau">
                  {d.mimeType.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={url} alt={d.namaFile} loading="lazy" className="h-36 w-full rounded object-cover" />
                  ) : (
                    <span className="flex h-36 items-center justify-center rounded bg-slate-100 text-lg font-bold text-slate-500">PDF</span>
                  )}
                </a>
                <Lencana>{d.labelKategori}</Lencana>
                <p className="break-all font-medium">{d.namaFile}</p>
                {d.keterangan && <p className="text-slate-600">{d.keterangan}</p>}
                <p className="text-xs text-slate-500">{d.info}</p>
                <div className="flex flex-wrap gap-2">
                  <a className="btn-biasa" href={url} target="_blank" rel="noreferrer">Pratinjau</a>
                  <a className="btn-biasa" href={`${url}?unduh=1`}>Unduh</a>
                  {bisaKelola && (
                    <TombolHapus
                      aksi={hapusDokumentasi.bind(null, d.id)}
                      judul="Hapus file ini?"
                      keterangan={`${d.namaFile} akan dihapus permanen.`}
                    />
                  )}
                </div>
                {bisaKelola && (
                  <details>
                    <summary className="cursor-pointer text-sky-700">Ubah kategori / keterangan</summary>
                    <Form aksi={ubahDokumentasi.bind(null, d.id)} skema="dokumentasi" tombol="Simpan" className="mt-2 space-y-2">
                      <Field label="Kategori" name="kategori" jenis="select" pilihan={KATEGORI} defaultValue={d.kategori} />
                      <Field label="Keterangan" name="keterangan" defaultValue={d.keterangan ?? ""} />
                    </Form>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
