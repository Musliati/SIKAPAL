"use client";
import { useState } from "react";
import { Field, Form } from "./Form";

export default function FormKapal({ aksi, awal = {} }) {
  const [jenis, setJenis] = useState(awal.jenisMuatan ?? "");
  return (
    <Form aksi={aksi} skema="kapal" tombol="Simpan" className="kartu max-w-xl space-y-3">
      <Field label="Nama kapal" name="namaKapal" defaultValue={awal.namaKapal} />
      <Field
        label="Jenis muatan"
        name="jenisMuatan"
        jenis="select"
        value={jenis}
        onChange={(e) => setJenis(e.target.value)}
        pilihan={[["", "Pilih..."], ["BATUBARA", "Batubara"], ["FERONIKEL", "Feronikel"], ["LAINNYA", "Lainnya"]]}
      />
      {jenis === "LAINNYA" && (
        <Field label="Sebutkan jenis muatan" name="jenisMuatanLain" defaultValue={awal.jenisMuatanLain} />
      )}
      <Field label="Berat kotor (ton)" name="beratKotor" inputMode="decimal" defaultValue={awal.beratKotor} />
      <Field label="Nama klien" name="namaKlien" defaultValue={awal.namaKlien} />
      <Field label="Tanggal bongkar" name="tanggalBongkar" type="date" defaultValue={awal.tanggalBongkar} />
      <Field label="Lokasi bongkar" name="lokasiBongkar" defaultValue={awal.lokasiBongkar} />
    </Form>
  );
}
