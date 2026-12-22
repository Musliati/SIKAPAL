import { fBerat, fMuatan, fTanggal } from "@/lib/format";

export default function RingkasanKapal({ kapal }) {
  return (
    <div className="kartu mb-4 max-w-xl text-sm">
      <p className="font-semibold">{kapal.namaKapal} (terisi otomatis)</p>
      <p className="text-slate-600">
        {fMuatan(kapal)} · {fBerat(kapal.beratKotor)} · {kapal.namaKlien} · {fTanggal(kapal.tanggalBongkar)} · {kapal.lokasiBongkar}
      </p>
    </div>
  );
}
