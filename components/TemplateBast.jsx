// Template cetak BAST (A4). Sesuaikan isi komponen ini dengan format resmi perusahaan.
import { fBeratKapal, fMuatan, fTanggal } from "@/lib/format";

export default function TemplateBast({ bast }) {
  const k = bast.kapal;
  const baris = [
    ["Vessel (Nama kapal)", k.namaKapal],
    ["Kind of Cargo (Jenis muatan)", fMuatan(k)],
    ["Gross Weight (MT)", fBeratKapal(k)],
    ["Client", k.namaKlien],
    ["Commence Date", fTanggal(k.tanggalBongkar)],
    ["Complete Date", fTanggal(k.tanggalSelesai)],
    ["Discharge / Loading", k.metodeBongkar || "-"],
    ["Location", k.lokasiBongkar],
    ["No. SPK", k.noSpk || "-"],
    ["Vendor", k.vendor || "-"],
  ];
  return (
    <article className="mx-auto max-w-[210mm] bg-white p-6 text-[11pt] leading-relaxed text-black shadow-sm sm:p-12 print:max-w-none print:p-0 print:shadow-none">
      <header className="border-b-2 border-black pb-3 text-center">
        <p className="text-[15pt] font-bold">PT VOLTUS AMERTA GAWAI</p>
        <p className="text-[10pt]">Jasa Bongkar Muat (Stevedoring) · Morowali Utara, Sulawesi Tengah</p>
      </header>

      <div className="my-5 text-center">
        <h2 className="text-[13pt] font-bold underline">BERITA ACARA SERAH TERIMA</h2>
        <p>Nomor: {bast.nomorBast}</p>
      </div>

      <p>Pada tanggal {fTanggal(bast.tanggalBast)} telah dilakukan serah terima atas kegiatan bongkar muat berikut:</p>
      <table className="my-4 w-full border-collapse">
        <tbody>
          {baris.map(([l, v]) => (
            <tr key={l}>
              <th className="w-2/5 border border-black px-2 py-1 text-left font-normal">{l}</th>
              <td className="border border-black px-2 py-1">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Pihak yang menyerahkan: <b>{bast.pihakMenyerahkan}</b></p>
      <p>Pihak yang menerima: <b>{bast.pihakMenerima}</b></p>
      {bast.catatan && (
        <p className="mt-3 whitespace-pre-wrap">Catatan: {bast.catatan}</p>
      )}
      <p className="mt-4">Demikian berita acara ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>

      <div className="mt-12 grid break-inside-avoid grid-cols-2 gap-8 text-center">
        {[["Yang menyerahkan", bast.pihakMenyerahkan], ["Yang menerima", bast.pihakMenerima]].map(([l, n]) => (
          <div key={l}>
            <p>{l},</p>
            <div className="h-24" />
            <p className="border-t border-black pt-1">{n}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
