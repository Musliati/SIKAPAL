import { db } from "./db";

// Jumlah kegiatan, total berat, dan jumlah per status untuk satu filter.
export async function ringkasan(where = {}) {
  const grup = await db.kapal.groupBy({ by: ["status"], where, _count: true, _sum: { beratKotor: true } });
  const hasil = { total: 0, BERLANGSUNG: 0, SELESAI: 0, berat: 0 };
  for (const g of grup) {
    hasil[g.status] = g._count;
    hasil.total += g._count;
    hasil.berat += Number(g._sum.beratKotor ?? 0);
  }
  return hasil;
}
