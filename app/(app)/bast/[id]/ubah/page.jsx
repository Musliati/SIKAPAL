import { notFound } from "next/navigation";
import FormBast from "@/components/FormBast";
import RingkasanKapal from "@/components/RingkasanKapal";
import { Judul } from "@/components/Umum";
import { simpanBast } from "@/lib/aksi";
import { db } from "@/lib/db";
import { keInputTanggal } from "@/lib/format";
import { idDari } from "@/lib/params";
import { wajibLogin } from "@/lib/sesi";

export default async function UbahBast({ params }) {
  await wajibLogin("kelolaBast");
  const id = idDari((await params).id);
  const b = await db.bast.findUnique({ where: { id }, include: { kapal: true } });
  if (!b) notFound();
  return (
    <>
      <Judul>Ubah {b.nomorBast}</Judul>
      <RingkasanKapal kapal={b.kapal} />
      <FormBast
        aksi={simpanBast.bind(null, id, b.kapalId)}
        awal={{
          tanggalBast: keInputTanggal(b.tanggalBast),
          pihakMenyerahkan: b.pihakMenyerahkan,
          pihakMenerima: b.pihakMenerima,
          catatan: b.catatan ?? "",
        }}
      />
    </>
  );
}
