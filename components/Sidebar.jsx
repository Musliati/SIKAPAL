"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const IKON_MENU = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  kapal: (
    <>
      <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
      <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
      <path d="M12 10v4" />
      <path d="M12 2v3" />
    </>
  ),
  bulanan: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M8 2v4M16 2v4M3 10h18" />
      <path d="M8 14h2M14 14h2M8 17.5h2M14 17.5h2" />
    </>
  ),
  bast: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path d="m9 15 2 2 4-4" />
    </>
  ),
  arsip: (
    <>
      <rect x="2" y="3" width="20" height="5" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <path d="M10 12.5h4" />
    </>
  ),
  profil: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
};

const AKSEN_ROLE = {
  ADMIN_JETTY: {
    dot: "bg-sky-400",
    avatar: "border-sky-400/25 bg-sky-400/10 text-sky-200",
  },
  ADMIN_OPERASIONAL: {
    dot: "bg-emerald-400",
    avatar: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  },
  SUPERVISOR_JETTY: {
    dot: "bg-amber-400",
    avatar: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  },
};

const AKSEN_DEFAULT = {
  dot: "bg-slate-400",
  avatar: "border-slate-700 bg-slate-800 text-slate-200",
};

function Ikon({ className = "h-[18px] w-[18px]", children }) {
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

function kelompokkanMenu(menu) {
  const hasil = [];
  for (const item of menu) {
    const nama = item.grup || "Menu";
    let grup = hasil.find((g) => g.nama === nama);
    if (!grup) {
      grup = { nama, items: [] };
      hasil.push(grup);
    }
    grup.items.push(item);
  }
  return hasil;
}

function ambilInisial(nama) {
  return (nama || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((kata) => kata[0]?.toUpperCase() || "")
    .join("");
}

export default function Sidebar({ menu, nama, peran, role }) {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  const [keluar, setKeluar] = useState(false);

  const grupMenu = kelompokkanMenu(menu);
  const aksen = AKSEN_ROLE[role] ?? AKSEN_DEFAULT;
  const inisial = ambilInisial(nama);

  useEffect(() => {
    if (!buka) return;
    const onKey = (e) => {
      if (e.key === "Escape") setBuka(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [buka]);

  const handleLogout = async () => {
    setKeluar(true);
    await signOut({ redirect: false });
    window.location.assign("/login");
  };

  return (
    <aside className="bg-[#0f172a] text-slate-100 border-b border-slate-800 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-r md:border-b-0 print:hidden">
      <div className="flex h-16 shrink-0 items-center justify-between px-4 md:border-b md:border-slate-800/80">
        <Link
          href="/dashboard"
          onClick={() => setBuka(false)}
          className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-sky-600 text-white">
            <Ikon className="h-[18px] w-[18px]">
              <circle cx="12" cy="5" r="2.5" />
              <path d="M12 21V7.5" />
              <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
            </Ikon>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] leading-tight font-semibold tracking-wide text-white">
              SIKAPAL
            </span>
            <span className="block truncate text-[11px] leading-tight text-slate-400">
              PT Voltus Amerta Gawai
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setBuka((v) => !v)}
          aria-expanded={buka}
          aria-controls="nav-sidebar"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/60 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 md:hidden"
        >
          <Ikon className="h-4 w-4">
            {buka ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </Ikon>
          <span>{buka ? "Tutup" : "Menu"}</span>
        </button>
      </div>

      <div
        id="nav-sidebar"
        className={`${buka ? "flex" : "hidden"} flex-col border-t border-slate-800/80 md:flex md:min-h-0 md:flex-1 md:border-t-0`}
      >
        <nav
          aria-label="Navigasi utama"
          className="flex-1 space-y-5 overflow-y-auto px-3 py-4"
        >
          {grupMenu.map((grup) => (
            <div key={grup.nama}>
              <p className="mb-1.5 px-2.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                {grup.nama}
              </p>
              <ul className="space-y-0.5">
                {grup.items.map((m) => {
                  const aktif = path === m.href || path.startsWith(`${m.href}/`);
                  return (
                    <li key={m.href}>
                      <Link
                        href={m.href}
                        onClick={() => setBuka(false)}
                        aria-current={aktif ? "page" : undefined}
                        className={`group relative flex items-center gap-3 rounded-md px-2.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 md:py-2 ${
                          aktif
                            ? "bg-white/[0.08] font-medium text-white"
                            : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        {aktif && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-1.5 -left-3 w-[3px] rounded-r-full bg-sky-400"
                          />
                        )}
                        <Ikon
                          className={`h-[18px] w-[18px] transition-colors ${
                            aktif
                              ? "text-sky-400"
                              : "text-slate-400 group-hover:text-slate-200"
                          }`}
                        >
                          {IKON_MENU[m.ikon] ?? IKON_MENU.dashboard}
                        </Ikon>
                        <span className="truncate">{m.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-slate-800/80 p-3">
          <div className="mb-2 flex items-center gap-2.5 px-1.5 py-1">
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${aksen.avatar}`}
            >
              {inisial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm leading-tight font-medium text-slate-100">
                {nama}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs leading-tight text-slate-400">
                <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${aksen.dot}`} />
                <span className="truncate">{peran}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={keluar}
            onClick={handleLogout}
            className="group flex w-full cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-left text-sm text-slate-300 transition-colors hover:bg-red-500/10 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 disabled:cursor-wait disabled:opacity-60"
          >
            <Ikon className="h-[18px] w-[18px] text-slate-400 transition-colors group-hover:text-red-400">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </Ikon>
            <span>{keluar ? "Keluar..." : "Logout"}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
