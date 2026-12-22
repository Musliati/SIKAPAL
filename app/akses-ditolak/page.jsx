import Link from "next/link";

export default function AksesDitolak() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
      <p className="text-5xl font-bold text-red-700">403</p>
      <h1 className="text-xl font-semibold">Akses ditolak</h1>
      <p className="text-slate-600">Peran Anda tidak memiliki izin untuk membuka halaman ini.</p>
      <Link href="/dashboard" className="btn-utama">Kembali ke Dashboard</Link>
    </main>
  );
}
