import Link from "next/link";
import { LABEL_STATUS } from "@/lib/format";

export function Judul({ children, aksi }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
      <h1 className="text-xl font-bold">{children}</h1>
      <div className="flex flex-wrap gap-2">{aksi}</div>
    </div>
  );
}

export function Lencana({ warna = "abu", children }) {
  const w = {
    hijau: "bg-green-100 text-green-800",
    kuning: "bg-amber-100 text-amber-800",
    abu: "bg-slate-100 text-slate-700",
  }[warna];
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${w}`}>{children}</span>;
}

export const LencanaStatus = ({ status }) => (
  <Lencana warna={status === "SELESAI" ? "hijau" : "kuning"}>{LABEL_STATUS[status]}</Lencana>
);

export const Kosong = ({ children }) => (
  <p className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">{children}</p>
);

export function Tabel({ kepala, children }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-left text-sm [&_td]:px-3 [&_td]:py-2 [&_th]:px-3 [&_th]:py-2">
        <thead className="bg-slate-100">
          <tr>{kepala.map((k) => <th key={k} className="whitespace-nowrap font-semibold">{k}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );
}

export function Halaman({ halaman, total, buat }) {
  if (total <= 1) return null;
  return (
    <nav className="mt-3 flex items-center justify-between text-sm" aria-label="Halaman">
      {halaman > 1 ? <Link className="btn-biasa" href={buat(halaman - 1)}>Sebelumnya</Link> : <span />}
      <span>Halaman {halaman} dari {total}</span>
      {halaman < total ? <Link className="btn-biasa" href={buat(halaman + 1)}>Berikutnya</Link> : <span />}
    </nav>
  );
}
