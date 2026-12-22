import { json } from "./api";
import { bacaFile } from "./penyimpanan";

export async function kirimFile(req, data) {
  if (!data) return json(404, "File tidak ditemukan.");
  let isi;
  try {
    isi = await bacaFile(data.pathFile);
  } catch {
    return json(404, "File tidak ditemukan di penyimpanan.");
  }
  const unduh = new URL(req.url).searchParams.has("unduh");
  return new Response(isi, {
    headers: {
      "Content-Type": data.mimeType,
      "Content-Length": String(isi.length),
      "Content-Disposition": `${unduh ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(data.namaFile)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
