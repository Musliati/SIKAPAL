"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { skemaLogin } from "@/lib/validasi";

export default function FormLogin() {
  const [pesan, setPesan] = useState("");
  const [memuat, setMemuat] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    const isian = Object.fromEntries(new FormData(e.currentTarget));
    const hasil = skemaLogin.safeParse(isian);
    if (!hasil.success) return setPesan(hasil.error.issues[0].message);
    setPesan("");
    setMemuat(true);
    const res = await signIn("credentials", { ...hasil.data, redirect: false }).catch(() => null);
    if (res?.ok) return window.location.assign("/dashboard");
    setMemuat(false);
    setPesan(res?.status === 401 ? "Username atau password salah" : "Tidak dapat terhubung ke server.");
  }

  return (
    <form onSubmit={kirim} method="post" className="space-y-3" noValidate>
      <label className="block text-sm font-medium">
        Username
        <input name="username" className="input mt-1" autoComplete="username" autoCapitalize="none" />
      </label>
      <label className="block text-sm font-medium">
        Password
        <input name="password" type="password" className="input mt-1" autoComplete="current-password" />
      </label>
      {pesan && <p role="alert" className="text-sm text-red-700">{pesan}</p>}
      <button className="btn-utama w-full" disabled={memuat}>{memuat ? "Memproses..." : "Masuk"}</button>
    </form>
  );
}
