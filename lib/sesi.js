import { cache } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { opsiAuth } from "./auth";
import { db } from "./db";
import { boleh } from "./peran";

// Data pengguna selalu dibaca ulang dari database, bukan hanya dari cookie.
export const ambilPengguna = cache(async () => {
  const sesi = await getServerSession(opsiAuth);
  if (!sesi?.user?.id) return null;
  return db.user.findUnique({
    where: { id: sesi.user.id },
    select: { id: true, nama: true, username: true, role: true },
  });
});

// Untuk halaman.
export async function wajibLogin(izin) {
  const user = await ambilPengguna();
  if (!user) redirect("/login");
  if (izin && !boleh(user.role, izin)) redirect("/akses-ditolak");
  return user;
}

export class GalatAkses extends Error {
  constructor(status, pesan) {
    super(pesan);
    this.status = status;
  }
}

// Untuk Server Action dan Route Handler.
export async function periksaAkses(izin) {
  const user = await ambilPengguna();
  if (!user) throw new GalatAkses(401, "Sesi berakhir. Silakan login kembali.");
  if (izin && !boleh(user.role, izin)) throw new GalatAkses(403, "Akses ditolak.");
  return user;
}
