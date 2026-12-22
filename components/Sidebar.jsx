"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function Sidebar({ menu, nama, peran }) {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  const [keluar, setKeluar] = useState(false);

  return (
    <aside className="border-b border-slate-200 bg-slate-900 text-slate-100 md:w-60 md:shrink-0 md:border-b-0 print:hidden">
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="text-lg font-bold">SIKAPAL</p>
          <p className="text-xs text-slate-400">{nama} · {peran}</p>
        </div>
        <button className="btn border border-slate-600 md:hidden" onClick={() => setBuka(!buka)} aria-expanded={buka}>
          Menu
        </button>
      </div>
      <nav className={`${buka ? "block" : "hidden"} space-y-1 px-2 pb-4 md:block`}>
        {menu.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            onClick={() => setBuka(false)}
            className={`block rounded-md px-3 py-2 text-sm ${path.startsWith(m.href) ? "bg-sky-700" : "hover:bg-slate-800"}`}
          >
            {m.label}
          </Link>
        ))}
        <button
          className="block w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm text-red-300 hover:bg-slate-800"
          disabled={keluar}
          onClick={async () => {
            setKeluar(true);
            await signOut({ redirect: false });
            window.location.assign("/login");
          }}
        >
          {keluar ? "Keluar..." : "Logout"}
        </button>
      </nav>
    </aside>
  );
}
