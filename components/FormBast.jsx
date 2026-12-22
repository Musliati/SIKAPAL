"use client";
import { Field, Form } from "./Form";

export default function FormBast({ aksi, awal }) {
  return (
    <Form aksi={aksi} skema="bast" tombol="Simpan BAST" className="kartu max-w-xl space-y-3">
      <Field label="Tanggal BAST" name="tanggalBast" type="date" defaultValue={awal.tanggalBast} />
      <Field label="Pihak yang menyerahkan" name="pihakMenyerahkan" defaultValue={awal.pihakMenyerahkan} />
      <Field label="Pihak yang menerima" name="pihakMenerima" defaultValue={awal.pihakMenerima} />
      <Field label="Catatan (opsional)" name="catatan" jenis="textarea" defaultValue={awal.catatan} />
    </Form>
  );
}
