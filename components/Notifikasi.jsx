"use client";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

// Menampilkan pesan sukses setelah redirect (?pesan=...).
export default function Notifikasi() {
  const pesan = useSearchParams().get("pesan");
  const path = usePathname();
  const router = useRouter();
  if (!pesan) return null;
  return (
    <div role="status" className="mb-4 flex justify-between gap-3 rounded-md border border-green-300 bg-green-50 p-3 text-sm text-green-800 print:hidden">
      <span>{pesan}</span>
      <button className="cursor-pointer font-bold" aria-label="Tutup" onClick={() => router.replace(path)}>×</button>
    </div>
  );
}
