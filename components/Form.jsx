"use client";
import { createContext, startTransition, useActionState, useContext, useEffect, useRef, useState } from "react";
import { SKEMA, galatPerField } from "@/lib/validasi";

const Konteks = createContext({});

// Form umum: validasi Zod di klien, lalu Server Action (yang memvalidasi ulang).
export function Form({ aksi, skema, children, tombol, className = "space-y-3", resetSetelahSukses = false }) {
  const [state, jalankan, memuat] = useActionState(aksi, null);
  const [lokal, setLokal] = useState(null);
  const ref = useRef(null);
  const hasil = lokal ?? state;

  useEffect(() => {
    if (state?.ok && resetSetelahSukses) ref.current?.reset();
  }, [state, resetSetelahSukses]);

  function kirim(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const cek = SKEMA[skema].safeParse(Object.fromEntries(data));
    if (!cek.success) {
      return setLokal({ ok: false, pesan: "Periksa kembali isian Anda.", errors: galatPerField(cek.error) });
    }
    setLokal(null);
    startTransition(() => jalankan(data));
  }

  return (
    <Konteks.Provider value={hasil?.errors ?? {}}>
      <form ref={ref} onSubmit={kirim} method="post" className={className} noValidate>
        {children}
        <Pesan hasil={hasil} />
        <button className="btn-utama" disabled={memuat}>{memuat ? "Menyimpan..." : tombol}</button>
      </form>
    </Konteks.Provider>
  );
}

export function Pesan({ hasil }) {
  if (!hasil?.pesan) return null;
  return (
    <p role={hasil.ok ? "status" : "alert"} className={`text-sm ${hasil.ok ? "text-green-700" : "text-red-700"}`}>
      {hasil.pesan}
    </p>
  );
}

export function Field({ label, name, jenis = "input", pilihan, keterangan, children, ...props }) {
  const galat = useContext(Konteks)[name];
  const umum = { name, className: "input mt-1", "aria-invalid": Boolean(galat), ...props };
  return (
    <label className="block text-sm font-medium">
      {label}
      {jenis === "select" ? (
        <select {...umum}>
          {pilihan.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      ) : jenis === "textarea" ? (
        <textarea rows={3} {...umum} />
      ) : (
        <input {...umum} />
      )}
      {keterangan && !galat && <span className="mt-1 block text-xs font-normal text-slate-500">{keterangan}</span>}
      {galat && <span className="mt-1 block text-xs font-normal text-red-700">{galat}</span>}
    </label>
  );
}
