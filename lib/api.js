import { GalatAkses, periksaAkses } from "./sesi";

export const json = (status, pesan) => Response.json({ ok: status < 400, pesan }, { status });

// Pembungkus Route Handler: cek asal permintaan, sesi, peran, dan tangani galat.
export function rute(izin, fn) {
  return async (req, ctx) => {
    try {
      if (req.method !== "GET") {
        const asal = req.headers.get("origin");
        if (asal && new URL(asal).host !== req.headers.get("host")) return json(403, "Akses ditolak.");
      }
      const user = await periksaAkses(izin);
      const params = await ctx.params;
      const id = Number(params.id);
      if (!Number.isInteger(id) || id <= 0 || id > 2147483647) return json(404, "Data tidak ditemukan.");
      return await fn({ req, user, id });
    } catch (e) {
      if (e instanceof GalatAkses) return json(e.status, e.message);
      console.error(e);
      return json(500, "Terjadi kesalahan pada server.");
    }
  };
}
