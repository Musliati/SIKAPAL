import { rute } from "@/lib/api";
import { db } from "@/lib/db";
import { kirimFile } from "@/lib/kirim-file";

// Semua peran yang login boleh melihat dan mengunduh dokumentasi.
export const GET = rute(null, async ({ req, id }) =>
  kirimFile(req, await db.dokumentasi.findUnique({ where: { id } }))
);
