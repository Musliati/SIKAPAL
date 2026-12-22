import { notFound } from "next/navigation";
import FormKapal from "@/components/FormKapal";
import { Judul } from "@/components/Umum";
import { simpanKapal } from "@/lib/aksi";
import { db } from "@/lib/db";
import { keInputTanggal } from "@/lib/format";
import { idDari } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";

export default async function UbahKapal({ params }) {
  await wajibLogin("kelolaKapal");
  const id = idDari((await params).id);
  const k = await db.kapal.findUnique({ where: { id } });
  if (!k) notFound();
  return (
    <>
      <Judul>Ubah Data Kapal</Judul>
      <FormKapal
        aksi={simpanKapal.bind(null, id)}
        awal={{
          namaKapal: k.namaKapal,
          jenisMuatan: k.jenisMuatan,
          jenisMuatanLain: k.jenisMuatanLain ?? "",
          beratKotor: k.beratKotor.toString(),
          namaKlien: k.namaKlien,
          tanggalBongkar: keInputTanggal(k.tanggalBongkar),
          lokasiBongkar: k.lokasiBongkar,
        }}
      />
    </>
  );
}
