// Validasi unggahan di server: ukuran, lalu tipe berdasarkan isi file (magic bytes),
// bukan hanya nama atau tipe yang dikirim browser.
export const UKURAN_MAKS = 10 * 1024 * 1024;
export const JUMLAH_MAKS = 20;

const TIPE = [
  { mime: "image/jpeg", ext: "jpg", tanda: [0xff, 0xd8, 0xff] },
  { mime: "image/png", ext: "png", tanda: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] },
  { mime: "application/pdf", ext: "pdf", tanda: [0x25, 0x50, 0x44, 0x46, 0x2d] },
];

export async function periksaBerkas(file) {
  if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
    return { galat: "File kosong atau belum dipilih." };
  }
  const nama = file.name.replace(/[\\/\u0000-\u001f"]/g, "_").slice(-150);
  if (file.size > UKURAN_MAKS) return { galat: `${nama}: ukuran melebihi 10 MB.` };
  const isi = Buffer.from(await file.arrayBuffer());
  const tipe = TIPE.find((t) => t.tanda.every((b, i) => isi[i] === b));
  if (!tipe) return { galat: `${nama}: format harus JPG, PNG, atau PDF.` };
  return { nama, isi, mime: tipe.mime, ext: tipe.ext, ukuran: file.size };
}
