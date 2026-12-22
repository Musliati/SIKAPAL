import { fBeratKapal, fMuatan, fTanggalRingkas } from "@/lib/format";

export default function RingkasanKapal({ kapal }) {
  const detail = [
    fMuatan(kapal),
    fBeratKapal(kapal),
    kapal.namaKlien,
    fTanggalRingkas(kapal.tanggalBongkar),
    kapal.tanggalSelesai ? `s.d. ${fTanggalRingkas(kapal.tanggalSelesai)}` : null,
    kapal.metodeBongkar,
    kapal.lokasiBongkar,
    kapal.noSpk ? `SPK: ${kapal.noSpk}` : null,
    kapal.vendor ? `Vendor: ${kapal.vendor}` : null,
  ].filter(Boolean);

  return (
    <div className="kartu mb-4 max-w-2xl text-sm">
      <p className="font-semibold">{kapal.namaKapal} (terisi otomatis)</p>
      <p className="mt-0.5 text-slate-600">{detail.join(" · ")}</p>
    </div>
  );
}
