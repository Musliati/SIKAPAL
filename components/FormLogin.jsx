"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { skemaLogin } from "@/lib/validasi";

function Ikon({ className = "h-4 w-4", children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export default function FormLogin() {
  const [pesan, setPesan] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [lihatPassword, setLihatPassword] = useState(false);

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

  const kelasInput =
    "h-11 w-full rounded-lg border border-white/20 bg-white/[0.08] text-sm text-white placeholder:text-slate-300/65 transition-colors focus:border-sky-400 focus:bg-white/[0.13] focus:outline-2 focus:outline-sky-400/25 [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_rgba(15,23,42,0.85)] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]";

  return (
    <form onSubmit={kirim} method="post" className="space-y-4" noValidate>
      <div>
        <label htmlFor="login-username" className="block text-sm font-medium text-slate-100">
          Username
        </label>
        <div className="relative mt-1.5">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-300/80">
            <Ikon>
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </Ikon>
          </span>
          <input
            id="login-username"
            name="username"
            placeholder="Masukkan username"
            className={`${kelasInput} pr-3.5 pl-10`}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
          />
        </div>
      </div>

      <div>
        <label htmlFor="login-password" className="block text-sm font-medium text-slate-100">
          Password
        </label>
        <div className="relative mt-1.5">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-300/80">
            <Ikon>
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </Ikon>
          </span>
          <input
            id="login-password"
            name="password"
            type={lihatPassword ? "text" : "password"}
            placeholder="Masukkan password"
            className={`${kelasInput} pr-11 pl-10`}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setLihatPassword((v) => !v)}
            aria-label={lihatPassword ? "Sembunyikan password" : "Tampilkan password"}
            aria-pressed={lihatPassword}
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3.5 text-slate-300/80 transition-colors hover:text-white focus-visible:text-sky-300 focus-visible:outline-none"
          >
            <Ikon>
              {lihatPassword ? (
                <>
                  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                  <path d="m2 2 20 20" />
                </>
              ) : (
                <>
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </Ikon>
          </button>
        </div>
      </div>

      {pesan && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-400/35 bg-red-500/15 px-3 py-2.5 text-sm text-red-100"
        >
          <Ikon className="mt-0.5 h-4 w-4 text-red-300">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </Ikon>
          <span>{pesan}</span>
        </div>
      )}

      <button
        type="submit"
        className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-500 active:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:cursor-wait disabled:opacity-60"
        disabled={memuat}
      >
        {memuat ? (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 animate-spin"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span>Memproses...</span>
          </>
        ) : (
          <span>Masuk</span>
        )}
      </button>
    </form>
  );
}
