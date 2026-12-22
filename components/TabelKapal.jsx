import Link from "next/link";
import { fBerat, fMuatan, fTanggal } from "@/lib/format";
import { Lencana, LencanaStatus, Tabel } from "./Umum";

export default function TabelKapal({ data }) {
  return (
    <Tabel kepala={["Nama Kapal", "Klien", "Muatan", "Berat Kotor", "Tanggal Bongkar", "Status", "Dokumentasi"]}>
      {data.map((k) => (
        <tr key={k.id}>
          <td><Link className="tautan font-medium" href={`/kapal/${k.id}`}>{k.namaKapal}</Link></td>
          <td>{k.namaKlien}</td>
          <td>{fMuatan(k)}</td>
          <td className="whitespace-nowrap">{fBerat(k.beratKotor)}</td>
          <td className="whitespace-nowrap">{fTanggal(k.tanggalBongkar)}</td>
          <td><LencanaStatus status={k.status} /></td>
          <td>
            <Lencana warna={k._count.dokumentasi ? "hijau" : "abu"}>
              {k._count.dokumentasi ? "Sudah ada dokumentasi" : "Belum ada dokumentasi"}
            </Lencana>
          </td>
        </tr>
      ))}
    </Tabel>
  );
}
