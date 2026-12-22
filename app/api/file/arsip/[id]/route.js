import { rute } from "@/lib/api";
import { db } from "@/lib/db";
import { kirimFile } from "@/lib/kirim-file";

export const GET = rute("kelolaBast", async ({ req, id }) =>
  kirimFile(req, await db.arsipBast.findUnique({ where: { id } }))
);
