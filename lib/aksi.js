"use server";
// Semua Server Action. Setiap aksi memeriksa sesi dan peran di server.
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "./db";
import { ROMAWI_BULAN, dariInputTanggal, fTanggal } from "./format";
import { hapusFile } from "./penyimpanan";
import { GalatAkses, periksaAkses } from "./sesi";
import {
  galatPerField, skemaBast, skemaDokumentasi, skemaKapal,
  skemaPassword, skemaProfil, skemaStatus,
} from "./validasi";

const gagal = (pesan, errors) => ({ ok: false, pesan, errors, waktu: Date.now() });
const sukses = (pesan) => ({ ok: true, pesan, waktu: Date.now() });
const tujuan = (url, pesan) => redirect(`${url}?pesan=${encodeURIComponent(pesan)}`);

async function jalankan(izin, fn) {
  try {
    const user = await periksaAkses(izin);
    return await fn(user);
  } catch (e) {
    if (e instanceof GalatAkses) return gagal(e.message);
    if (e?.digest?.startsWith("NEXT_")) throw e; // redirect()
    if (e?.code === "P2025") return gagal("Data tidak ditemukan. Muat ulang halaman.");
    console.error(e);
    return gagal("Terjadi kesalahan. Silakan coba lagi.");
  }
}

function baca(skema, form) {
  const hasil = skema.safeParse(Object.fromEntries(form));
  if (hasil.success) return { data: hasil.data };
  return { galat: gagal("Periksa kembali isian Anda.", galatPerField(hasil.error)) };
}

const idSah = (v) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0 || n > 2147483647) throw new GalatAkses(404, "Data tidak ditemukan.");
  return n;
};

/* ---------- Data kapal ---------- */

const keNull = (v) => (v ? v : null);
const keTanggalNull = (v) => (v ? dariInputTanggal(v) : null);

function dataKapal(d) {
  return {
    namaKapal: d.namaKapal,
    jenisMuatan: d.jenisMuatan,
    beratKotor: d.beratKotor ? d.beratKotor : null,
    keteranganBerat: keNull(d.keteranganBerat),
    namaKlien: d.namaKlien,
    tanggalBongkar: dariInputTanggal(d.tanggalBongkar),
    tanggalSelesai: keTanggalNull(d.tanggalSelesai),
    metodeBongkar: keNull(d.metodeBongkar),
    lokasiBongkar: d.lokasiBongkar,
    nomorBast: keNull(d.nomorBast),
    noSpk: keNull(d.noSpk),
    vendor: keNull(d.vendor),
    tglBastDiserahkanOffice: keTanggalNull(d.tglBastDiserahkanOffice),
    tglBastDiterimaJetty: keTanggalNull(d.tglBastDiterimaJetty),
    tglDiserahkanLogistik: keTanggalNull(d.tglDiserahkanLogistik),
    tglDiserahkanPic: keTanggalNull(d.tglDiserahkanPic),
    tglDiterimaOffice: keTanggalNull(d.tglDiterimaOffice),
  };
}

export async function simpanKapal(id, _prev, form) {
  return jalankan("kelolaKapal", async (user) => {
    const { data, galat } = baca(skemaKapal, form);
    if (galat) return galat;
    const isi = dataKapal(data);
    const statusBaru = isi.tanggalSelesai ? "SELESAI" : "BERLANGSUNG";
    if (id) {
      const lama = await db.kapal.findUnique({ where: { id: idSah(id) } });
      if (!lama) return gagal("Data kapal tidak ditemukan.");
      const berubah = statusBaru !== lama.status;
      await db.$transaction([
        db.kapal.update({ where: { id: lama.id }, data: { ...isi, status: statusBaru } }),
        ...(berubah
          ? [db.riwayatStatus.create({
              data: { kapalId: lama.id, statusLama: lama.status, statusBaru, diubahOlehId: user.id },
            })]
          : []),
      ]);
      revalidatePath("/", "layout");
      tujuan(`/kapal/${lama.id}`, "Data kapal berhasil diperbarui.");
    }
    const baru = await db.kapal.create({ data: { ...isi, status: statusBaru, dibuatOlehId: user.id } });
    revalidatePath("/", "layout");
    tujuan(`/kapal/${baru.id}`, "Data kapal berhasil ditambahkan.");
  });
}

export async function ubahStatus(id, _prev, form) {
  return jalankan("kelolaKapal", async (user) => {
    const { data, galat } = baca(skemaStatus, form);
    if (galat) return galat;
    const kapal = await db.kapal.findUnique({ where: { id: idSah(id) } });
    if (!kapal) return gagal("Data kapal tidak ditemukan.");
    const tanggalSelesai = data.status === "SELESAI" ? dariInputTanggal(data.tanggalSelesai) : null;
    if (tanggalSelesai && tanggalSelesai < kapal.tanggalBongkar) {
      const pesan = `Complete Date tidak boleh sebelum Commence Date (${fTanggal(kapal.tanggalBongkar)})`;
      return gagal(pesan, { tanggalSelesai: pesan });
    }
    const berubah = data.status !== kapal.status;
    await db.$transaction([
      db.kapal.update({ where: { id: kapal.id }, data: { status: data.status, tanggalSelesai } }),
      ...(berubah
        ? [db.riwayatStatus.create({
            data: { kapalId: kapal.id, statusLama: kapal.status, statusBaru: data.status, diubahOlehId: user.id },
          })]
        : []),
    ]);
    revalidatePath("/", "layout");
    return sukses(berubah ? "Status berhasil diubah." : "Data status disimpan.");
  });
}

export async function hapusKapal(id) {
  return jalankan("kelolaKapal", async () => {
    const kapal = await db.kapal.findUnique({
      where: { id: idSah(id) },
      include: { dokumentasi: true, _count: { select: { bast: true } } },
    });
    if (!kapal) return gagal("Data kapal tidak ditemukan.");
    if (kapal._count.bast > 0) return gagal("Kapal yang sudah memiliki BAST tidak boleh dihapus.");
    await db.kapal.delete({ where: { id: kapal.id } });
    await Promise.all(kapal.dokumentasi.map((d) => hapusFile(d.pathFile)));
    revalidatePath("/", "layout");
    tujuan("/kapal", "Data kapal berhasil dihapus.");
  });
}

/* ---------- Dokumentasi ---------- */

export async function ubahDokumentasi(id, _prev, form) {
  return jalankan("kelolaDokumentasi", async () => {
    const { data, galat } = baca(skemaDokumentasi, form);
    if (galat) return galat;
    const d = await db.dokumentasi.update({
      where: { id: idSah(id) },
      data: { kategori: data.kategori, keterangan: data.keterangan || null },
    });
    revalidatePath(`/kapal/${d.kapalId}`);
    return sukses("Dokumentasi diperbarui.");
  });
}

export async function hapusDokumentasi(id) {
  return jalankan("kelolaDokumentasi", async () => {
    const d = await db.dokumentasi.delete({ where: { id: idSah(id) } });
    await hapusFile(d.pathFile);
    revalidatePath(`/kapal/${d.kapalId}`);
    return sukses("File dihapus.");
  });
}

/* ---------- BAST ---------- */

export async function simpanBast(id, kapalId, _prev, form) {
  return jalankan("kelolaBast", async (user) => {
    const { data, galat } = baca(skemaBast, form);
    if (galat) return galat;
    const isi = { ...data, catatan: data.catatan || null, tanggalBast: dariInputTanggal(data.tanggalBast) };

    if (id) {
      const bast = await db.bast.update({ where: { id: idSah(id) }, data: isi });
      revalidatePath("/", "layout");
      tujuan(`/bast/${bast.id}`, "BAST berhasil diperbarui.");
    }

    const kapal = await db.kapal.findUnique({ where: { id: idSah(kapalId) } });
    if (!kapal) return gagal("Data kapal tidak ditemukan.");
    const tahun = isi.tanggalBast.getUTCFullYear();
    const romawi = ROMAWI_BULAN[isi.tanggalBast.getUTCMonth()];
    const bast = await db.$transaction(async (tx) => {
      const urut = await tx.nomorUrutBast.upsert({
        where: { tahun },
        create: { tahun, terakhir: 1 },
        update: { terakhir: { increment: 1 } },
      });
      const nomorBast = `${String(urut.terakhir).padStart(5, "0")}/VAG-MORUT/BAST/${romawi}/${tahun}`;
      const dibuat = await tx.bast.create({
        data: { ...isi, nomorBast, kapalId: kapal.id, dibuatOlehId: user.id },
      });
      // Sinkronkan No. BAST ke Data Kapal bila belum terisi.
      if (!kapal.nomorBast) {
        await tx.kapal.update({ where: { id: kapal.id }, data: { nomorBast } });
      }
      return dibuat;
    });
    revalidatePath("/", "layout");
    tujuan(`/bast/${bast.id}`, `BAST ${bast.nomorBast} berhasil dibuat.`);
  });
}

export async function hapusBast(id) {
  return jalankan("kelolaBast", async () => {
    const bast = await db.bast.findUnique({ where: { id: idSah(id) }, include: { arsip: true, kapal: true } });
    if (!bast) return gagal("BAST tidak ditemukan.");
    await db.$transaction(async (tx) => {
      await tx.bast.delete({ where: { id: bast.id } });
      if (bast.kapal.nomorBast === bast.nomorBast) {
        await tx.kapal.update({ where: { id: bast.kapalId }, data: { nomorBast: null } });
      }
    });
    if (bast.arsip) await hapusFile(bast.arsip.pathFile);
    revalidatePath("/", "layout");
    tujuan("/bast", "BAST berhasil dihapus.");
  });
}

export async function hapusArsip(id) {
  return jalankan("kelolaBast", async () => {
    const arsip = await db.arsipBast.delete({ where: { id: idSah(id) } });
    await hapusFile(arsip.pathFile);
    revalidatePath("/", "layout");
    return sukses("Arsip dihapus.");
  });
}

/* ---------- Profil ---------- */

export async function ubahProfil(_prev, form) {
  return jalankan(null, async (user) => {
    const { data, galat } = baca(skemaProfil, form);
    if (galat) return galat;
    try {
      // Hanya nama dan username yang diambil dari input; role tidak bisa diubah.
      await db.user.update({ where: { id: user.id }, data: { nama: data.nama, username: data.username } });
    } catch (e) {
      if (e?.code === "P2002") return gagal("Username sudah dipakai.", { username: "Username sudah dipakai" });
      throw e;
    }
    revalidatePath("/", "layout");
    return sukses("Profil berhasil disimpan.");
  });
}

export async function ubahPassword(_prev, form) {
  return jalankan(null, async (user) => {
    const { data, galat } = baca(skemaPassword, form);
    if (galat) return galat;
    const { passwordHash } = await db.user.findUnique({ where: { id: user.id } });
    if (!(await bcrypt.compare(data.passwordLama, passwordHash))) {
      return gagal("Password lama salah.", { passwordLama: "Password lama salah" });
    }
    await db.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(data.passwordBaru, 12) },
    });
    return sukses("Password berhasil diganti.");
  });
}
