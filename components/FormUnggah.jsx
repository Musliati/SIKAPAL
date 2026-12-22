"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pesan } from "./Form";

const UKURAN_MAKS = 10 * 1024 * 1024;
const TIPE = ["image/jpeg", "image/png", "application/pdf"];

export default function FormUnggah({ url, banyak = false, tombol, children }) {
  const [hasil, setHasil] = useState(null);
  const [memuat, setMemuat] = useState(false);
  const router = useRouter();

  async function kirim(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const files = [...form.elements.file.files];
    const salah = (pesan) => setHasil({ ok: false, pesan });
    if (files.length === 0) return salah("Pilih file terlebih dahulu.");
    if (files.length > 20) return salah("Maksimal 20 file sekali unggah.");
    for (const f of files) {
      if (!TIPE.includes(f.type)) return salah(`${f.name}: format harus JPG, PNG, atau PDF.`);
      if (f.size > UKURAN_MAKS) return salah(`${f.name}: ukuran melebihi 10 MB.`);
    }
    setHasil(null);
    setMemuat(true);
    try {
      const res = await fetch(url, { method: "POST", body: new FormData(form) });
      const data = await res.json();
      setHasil(data);
      if (data.ok) {
        form.reset();
        router.refresh();
      }
    } catch {
      salah("Unggahan gagal. Periksa koneksi lalu coba lagi.");
    } finally {
      setMemuat(false);
    }
  }

  return (
    <form onSubmit={kirim} className="space-y-3">
      <label className="block text-sm font-medium">
        {banyak ? "File (bisa lebih dari satu)" : "File"}
        <input type="file" name="file" multiple={banyak} accept=".jpg,.jpeg,.png,.pdf" className="input mt-1" />
        <span className="mt-1 block text-xs font-normal text-slate-500">JPG, PNG, atau PDF, maksimal 10 MB per file.</span>
      </label>
      {children}
      <Pesan hasil={hasil} />
      <button className="btn-utama" disabled={memuat}>{memuat ? "Mengunggah..." : tombol}</button>
    </form>
  );
}
