"use client";
import { ubahPassword, ubahProfil } from "@/lib/aksi";
import { Field, Form } from "./Form";

export default function FormProfil({ nama, username, peran }) {
  return (
    <div className="grid max-w-3xl gap-4 md:grid-cols-2">
      <section className="kartu">
        <h2 className="mb-3 font-semibold">Data akun</h2>
        <p className="mb-3 text-sm text-slate-600">Peran: <b>{peran}</b></p>
        <Form aksi={ubahProfil} skema="profil" tombol="Simpan Profil">
          <Field label="Nama" name="nama" defaultValue={nama} />
          <Field label="Username" name="username" defaultValue={username} autoCapitalize="none" />
        </Form>
      </section>
      <section className="kartu">
        <h2 className="mb-3 font-semibold">Ganti password</h2>
        <Form aksi={ubahPassword} skema="password" tombol="Ganti Password" resetSetelahSukses>
          <Field label="Password lama" name="passwordLama" type="password" autoComplete="current-password" />
          <Field label="Password baru" name="passwordBaru" type="password" autoComplete="new-password" />
          <Field label="Konfirmasi password baru" name="konfirmasi" type="password" autoComplete="new-password" />
        </Form>
      </section>
    </div>
  );
}
