import { NAMA_BULAN } from "@/lib/format";

export default function GrafikBulanan({ data }) {
  const maks = Math.max(1, ...data);
  return (
    <div className="flex h-48 items-end gap-1 sm:gap-2" role="img" aria-label={`Kegiatan per bulan: ${data.map((n, i) => `${NAMA_BULAN[i]} ${n}`).join(", ")}`}>
      {data.map((n, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${NAMA_BULAN[i]}: ${n} kegiatan`}>
          <span className="text-xs">{n}</span>
          <div className="w-full rounded-t bg-sky-600" style={{ height: `${(n / maks) * 75}%` }} />
          <span className="text-[10px] text-slate-500 sm:text-xs">{NAMA_BULAN[i].slice(0, 3)}</span>
        </div>
      ))}
    </div>
  );
}
