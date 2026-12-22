"use client";

export default function TombolCetak() {
  return <button className="btn-utama" onClick={() => window.print()}>Cetak / Simpan PDF</button>;
}
