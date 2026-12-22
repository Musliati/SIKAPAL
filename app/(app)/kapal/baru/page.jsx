import FormKapal from "@/components/FormKapal";
import { Judul } from "@/components/Umum";
import { simpanKapal } from "@/lib/aksi";
import { wajibLogin } from "@/lib/sesi";

export default async function KapalBaru() {
  await wajibLogin("kelolaKapal");
  return (
    <>
      <Judul>Tambah Data Kapal</Judul>
      <FormKapal aksi={simpanKapal.bind(null, null)} />
    </>
  );
}
