import FormProfil from "@/components/FormProfil";
import { Judul } from "@/components/Umum";
import { LABEL_ROLE } from "@/lib/peran";
import { wajibLogin } from "@/lib/sesi";

export default async function Profil() {
  const user = await wajibLogin();
  return (
    <>
      <Judul>Profil Saya</Judul>
      <FormProfil nama={user.nama} username={user.username} peran={LABEL_ROLE[user.role]} />
    </>
  );
}
