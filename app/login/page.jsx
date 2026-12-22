import { redirect } from "next/navigation";
import FormLogin from "@/components/FormLogin";
import { ambilPengguna } from "@/lib/sesi";

export default async function HalamanLogin() {
  if (await ambilPengguna()) redirect("/dashboard");
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="kartu w-full max-w-sm">
        <h1 className="text-2xl font-bold text-sky-800">SIKAPAL</h1>
        <p className="mb-4 text-sm text-slate-600">PT Voltus Amerta Gawai</p>
        <FormLogin />
      </div>
    </main>
  );
}
