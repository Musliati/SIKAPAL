-- Revisi kolom tabel Kapal mengikuti format Excel operasional (thn 2025).
-- Mengubah jenisMuatan menjadi TEXT sambil menjaga data lama tetap utuh.
ALTER TABLE "Kapal" ALTER COLUMN "jenisMuatan" TYPE TEXT USING "jenisMuatan"::text;
UPDATE "Kapal"
  SET "jenisMuatan" = COALESCE(NULLIF(TRIM("jenisMuatanLain"), ''), 'LAINNYA')
  WHERE "jenisMuatan" = 'LAINNYA';
ALTER TABLE "Kapal" DROP COLUMN "jenisMuatanLain";
DROP TYPE "JenisMuatan";

-- Izinkan beratKotor bernilai NULL untuk muatan majemuk (PKGS/KGS/CBM) atau tanpa angka (mis. cleaning barge).
ALTER TABLE "Kapal" ALTER COLUMN "beratKotor" DROP NOT NULL;

-- Tambah kolom operasional dan administrasi BAST sesuai Excel kantor.
ALTER TABLE "Kapal"
  ADD COLUMN "keteranganBerat" TEXT,
  ADD COLUMN "metodeBongkar" TEXT,
  ADD COLUMN "nomorBast" TEXT,
  ADD COLUMN "noSpk" TEXT,
  ADD COLUMN "vendor" TEXT,
  ADD COLUMN "tglBastDiserahkanOffice" DATE,
  ADD COLUMN "tglBastDiterimaJetty" DATE,
  ADD COLUMN "tglDiserahkanLogistik" DATE,
  ADD COLUMN "tglDiserahkanPic" DATE,
  ADD COLUMN "tglDiterimaOffice" DATE;

-- Indeks untuk pencarian dan filter.
CREATE INDEX "Kapal_namaKlien_idx" ON "Kapal"("namaKlien");
CREATE INDEX "Kapal_metodeBongkar_idx" ON "Kapal"("metodeBongkar");
CREATE INDEX "Kapal_nomorBast_idx" ON "Kapal"("nomorBast");
CREATE INDEX "Kapal_noSpk_idx" ON "Kapal"("noSpk");
