"use client";

export default function Galat({ reset }) {
  return (
    <div className="kartu space-y-3">
      <p className="text-red-700">Terjadi kesalahan saat memuat halaman.</p>
      <button className="btn-biasa" onClick={reset}>Coba lagi</button>
    </div>
  );
}
