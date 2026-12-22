import Link from "next/link";
import { fBeratKapal, fMuatan, fTanggalRingkas } from "@/lib/format";
import { Lencana, LencanaStatus, Tabel } from "./Umum";

const KEPALA_RINGKAS = [
  "No",
  "Vessel",
  "Kind of Cargo",
  "Gross Weight (MT)",
  "Client",
  "Commence Date",
  "Complete Date",
  "Discharge / Loading",
  "Location",
  "Status",
  "Dokumentasi",
];

const KEPALA_LENGKAP = [
  "No",
  "Vessel",
  "Kind of Cargo",
  "Gross Weight (MT)",
  "Client",
  "Commence Date",
  "Complete Date",
  "Discharge / Loading",
  "Location",
  "No. BAST",
  "No. SPK",
  "Vendor",
  "Tgl BAST Diserahkan (Office)",
  "Tgl BAST Diterima (Jetty)",
  "Tgl Diserahkan Logistik",
  "Tgl Diserahkan PIC",
  "Tgl Diterima Office",
  "Status",
  "Dokumentasi",
];

export default function TabelKapal({ data, mulai = 1, ringkas = false }) {
  return (
    <Tabel kepala={ringkas ? KEPALA_RINGKAS : KEPALA_LENGKAP}>
      {data.map((k, i) => (
        <tr key={k.id}>
          <td className="tabular-nums text-slate-500">{mulai + i}</td>
          <td className="whitespace-nowrap">
            <Link className="tautan font-medium" href={`/kapal/${k.id}`}>{k.namaKapal}</Link>
          </td>
          <td className="whitespace-nowrap">{fMuatan(k)}</td>
          <td className="whitespace-nowrap tabular-nums">{fBeratKapal(k)}</td>
          <td className="whitespace-nowrap">{k.namaKlien}</td>
          <td className="whitespace-nowrap">{fTanggalRingkas(k.tanggalBongkar)}</td>
          <td className="whitespace-nowrap">{fTanggalRingkas(k.tanggalSelesai)}</td>
          <td className="whitespace-nowrap">{k.metodeBongkar || "-"}</td>
          <td className="whitespace-nowrap">{k.lokasiBongkar}</td>
          {!ringkas && (
            <>
              <td className="whitespace-nowrap">{k.nomorBast || "-"}</td>
              <td className="whitespace-nowrap">{k.noSpk || "-"}</td>
              <td className="whitespace-nowrap">{k.vendor || "-"}</td>
              <td className="whitespace-nowrap">{fTanggalRingkas(k.tglBastDiserahkanOffice)}</td>
              <td className="whitespace-nowrap">{fTanggalRingkas(k.tglBastDiterimaJetty)}</td>
              <td className="whitespace-nowrap">{fTanggalRingkas(k.tglDiserahkanLogistik)}</td>
              <td className="whitespace-nowrap">{fTanggalRingkas(k.tglDiserahkanPic)}</td>
              <td className="whitespace-nowrap">{fTanggalRingkas(k.tglDiterimaOffice)}</td>
            </>
          )}
          <td className="whitespace-nowrap"><LencanaStatus status={k.status} /></td>
          <td className="whitespace-nowrap">
            <Lencana warna={k._count.dokumentasi ? "hijau" : "abu"}>
              {k._count.dokumentasi ? "Sudah ada dokumentasi" : "Belum ada dokumentasi"}
            </Lencana>
          </td>
        </tr>
      ))}
    </Tabel>
  );
}
