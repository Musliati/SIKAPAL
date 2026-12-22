-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN_JETTY', 'ADMIN_OPERASIONAL', 'SUPERVISOR_JETTY');

-- CreateEnum
CREATE TYPE "JenisMuatan" AS ENUM ('BATUBARA', 'FERONIKEL', 'LAINNYA');

-- CreateEnum
CREATE TYPE "StatusBongkar" AS ENUM ('BERLANGSUNG', 'SELESAI');

-- CreateEnum
CREATE TYPE "KategoriDokumentasi" AS ENUM ('FOTO_MUATAN', 'DOKUMEN_PENDUKUNG');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Kapal" (
    "id" SERIAL NOT NULL,
    "namaKapal" TEXT NOT NULL,
    "jenisMuatan" "JenisMuatan" NOT NULL,
    "jenisMuatanLain" TEXT,
    "beratKotor" DECIMAL(14,3) NOT NULL,
    "namaKlien" TEXT NOT NULL,
    "tanggalBongkar" DATE NOT NULL,
    "lokasiBongkar" TEXT NOT NULL,
    "status" "StatusBongkar" NOT NULL DEFAULT 'BERLANGSUNG',
    "tanggalSelesai" DATE,
    "dibuatOlehId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Kapal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RiwayatStatus" (
    "id" SERIAL NOT NULL,
    "kapalId" INTEGER NOT NULL,
    "statusLama" "StatusBongkar" NOT NULL,
    "statusBaru" "StatusBongkar" NOT NULL,
    "diubahOlehId" INTEGER NOT NULL,
    "diubahPada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RiwayatStatus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dokumentasi" (
    "id" SERIAL NOT NULL,
    "kapalId" INTEGER NOT NULL,
    "kategori" "KategoriDokumentasi" NOT NULL,
    "namaFile" TEXT NOT NULL,
    "pathFile" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "ukuran" INTEGER NOT NULL,
    "keterangan" TEXT,
    "diunggahOlehId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Dokumentasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bast" (
    "id" SERIAL NOT NULL,
    "nomorBast" TEXT NOT NULL,
    "kapalId" INTEGER NOT NULL,
    "tanggalBast" DATE NOT NULL,
    "pihakMenyerahkan" TEXT NOT NULL,
    "pihakMenerima" TEXT NOT NULL,
    "catatan" TEXT,
    "dibuatOlehId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Bast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ArsipBast" (
    "id" SERIAL NOT NULL,
    "bastId" INTEGER NOT NULL,
    "namaFile" TEXT NOT NULL,
    "pathFile" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "ukuran" INTEGER NOT NULL,
    "diunggahOlehId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ArsipBast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NomorUrutBast" (
    "tahun" INTEGER NOT NULL,
    "terakhir" INTEGER NOT NULL,

    CONSTRAINT "NomorUrutBast_pkey" PRIMARY KEY ("tahun")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE INDEX "Kapal_tanggalBongkar_idx" ON "Kapal"("tanggalBongkar");

-- CreateIndex
CREATE INDEX "Kapal_status_idx" ON "Kapal"("status");

-- CreateIndex
CREATE INDEX "Kapal_namaKapal_idx" ON "Kapal"("namaKapal");

-- CreateIndex
CREATE INDEX "RiwayatStatus_kapalId_idx" ON "RiwayatStatus"("kapalId");

-- CreateIndex
CREATE INDEX "Dokumentasi_kapalId_idx" ON "Dokumentasi"("kapalId");

-- CreateIndex
CREATE UNIQUE INDEX "Bast_nomorBast_key" ON "Bast"("nomorBast");

-- CreateIndex
CREATE INDEX "Bast_kapalId_idx" ON "Bast"("kapalId");

-- CreateIndex
CREATE UNIQUE INDEX "ArsipBast_bastId_key" ON "ArsipBast"("bastId");

-- AddForeignKey
ALTER TABLE "Kapal" ADD CONSTRAINT "Kapal_dibuatOlehId_fkey" FOREIGN KEY ("dibuatOlehId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RiwayatStatus" ADD CONSTRAINT "RiwayatStatus_kapalId_fkey" FOREIGN KEY ("kapalId") REFERENCES "Kapal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RiwayatStatus" ADD CONSTRAINT "RiwayatStatus_diubahOlehId_fkey" FOREIGN KEY ("diubahOlehId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dokumentasi" ADD CONSTRAINT "Dokumentasi_kapalId_fkey" FOREIGN KEY ("kapalId") REFERENCES "Kapal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dokumentasi" ADD CONSTRAINT "Dokumentasi_diunggahOlehId_fkey" FOREIGN KEY ("diunggahOlehId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bast" ADD CONSTRAINT "Bast_kapalId_fkey" FOREIGN KEY ("kapalId") REFERENCES "Kapal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bast" ADD CONSTRAINT "Bast_dibuatOlehId_fkey" FOREIGN KEY ("dibuatOlehId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ArsipBast" ADD CONSTRAINT "ArsipBast_bastId_fkey" FOREIGN KEY ("bastId") REFERENCES "Bast"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ArsipBast" ADD CONSTRAINT "ArsipBast_diunggahOlehId_fkey" FOREIGN KEY ("diunggahOlehId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
