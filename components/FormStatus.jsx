"use client";
import { useState } from "react";
import { Field, Form } from "./Form";

export default function FormStatus({ aksi, status, tanggalSelesai, tanggalBongkar }) {
  const [nilai, setNilai] = useState(status);
  return (
    <Form aksi={aksi} skema="status" tombol="Simpan Status">
      <Field
        label="Status pembongkaran"
        name="status"
        jenis="select"
        value={nilai}
        onChange={(e) => setNilai(e.target.value)}
        pilihan={[["BERLANGSUNG", "Berlangsung"], ["SELESAI", "Selesai"]]}
      />
      {nilai === "SELESAI" && (
        <Field label="Complete Date (Tanggal selesai)" name="tanggalSelesai" type="date" min={tanggalBongkar} defaultValue={tanggalSelesai} />
      )}
    </Form>
  );
}
