import Link from "next/link";

export default function TidakDitemukan() {
  return (
    <main className="p-8 text-center">
      <p className="mb-3 text-lg">Halaman atau data tidak ditemukan.</p>
      <Link href="/dashboard" className="btn-utama">Ke Dashboard</Link>
    </main>
  );
}
