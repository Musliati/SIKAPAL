"use client";
import { DAFTAR_MUATAN, PILIHAN_METODE } from "@/lib/format";
import { Field, Form } from "./Form";

export default function FormKapal({ aksi, awal = {} }) {
  return (
    <Form aksi={aksi} skema="kapal" tombol="Simpan Data Kapal" className="kartu max-w-3xl space-y-6">
      <section className="space-y-3">
        <h2 className="border-b border-slate-200 pb-2 text-sm font-semibold text-slate-800">
          Informasi Kapal &amp; Muatan
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field
              label="Vessel (Nama Kapal) *"
              name="namaKapal"
              defaultValue={awal.namaKapal}
              placeholder="Contoh: MV. LUMOSO AMAN"
            />
          </div>
          <Field
            label="Kind of Cargo (Jenis Muatan) *"
            name="jenisMuatan"
            list="daftar-muatan"
            defaultValue={awal.jenisMuatan}
            placeholder="Pilih atau ketik jenis muatan"
          />
          <datalist id="daftar-muatan">
            {DAFTAR_MUATAN.map((m) => <option key={m} value={m} />)}
          </datalist>
          <Field
            label="Client *"
            name="namaKlien"
            defaultValue={awal.namaKlien}
            placeholder="Contoh: PT. GUNBUSTER NICKEL INDUSTRY"
          />
          <Field
            label="Gross Weight (MT)"
            name="beratKotor"
            inputMode="decimal"
            defaultValue={awal.beratKotor}
            placeholder="Contoh: 52100 atau 19993,183"
            keterangan="Kosongkan jika tidak berupa angka. Tanpa titik ribuan."
          />
          <Field
            label="Detail Berat / Kemasan"
            name="keteranganBerat"
            defaultValue={awal.keteranganBerat}
            placeholder="Contoh: 882 PKGS / 1.629.706 KGS / 2.361,310 CBM"
            keterangan="Opsional, untuk muatan general cargo / jumbo bag."
          />
          <Field
            label="Commence Date *"
            name="tanggalBongkar"
            type="date"
            defaultValue={awal.tanggalBongkar}
          />
          <Field
            label="Complete Date"
            name="tanggalSelesai"
            type="date"
            defaultValue={awal.tanggalSelesai}
            keterangan="Isi jika kegiatan selesai (status otomatis menjadi Selesai)."
          />
          <Field
            label="Discharge / Loading"
            name="metodeBongkar"
            jenis="select"
            defaultValue={awal.metodeBongkar ?? ""}
            pilihan={PILIHAN_METODE}
          />
          <Field
            label="Location *"
            name="lokasiBongkar"
            defaultValue={awal.lokasiBongkar}
            placeholder="Contoh: JETTY PT. SAH"
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="border-b border-slate-200 pb-2 text-sm font-semibold text-slate-800">
          Administrasi &amp; Kontrak
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            label="No. BAST"
            name="nomorBast"
            defaultValue={awal.nomorBast}
            placeholder="Contoh: 00001/VAG-MORUT/BAST/I/2025"
          />
          <Field
            label="No. SPK"
            name="noSpk"
            defaultValue={awal.noSpk}
            placeholder="Contoh: SPK-VAG/2025/01/00001"
          />
          <div className="sm:col-span-2">
            <Field
              label="Vendor"
              name="vendor"
              defaultValue={awal.vendor}
              placeholder="Contoh: PT. ANUGERAH LAUTAN MERPATI"
            />
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="border-b border-slate-200 pb-2 text-sm font-semibold text-slate-800">
          Tanggal Serah Terima BAST (Opsional)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            label="Tgl BAST Diserahkan (Office)"
            name="tglBastDiserahkanOffice"
            type="date"
            defaultValue={awal.tglBastDiserahkanOffice}
          />
          <Field
            label="Tgl BAST Diterima (Jetty)"
            name="tglBastDiterimaJetty"
            type="date"
            defaultValue={awal.tglBastDiterimaJetty}
          />
          <Field
            label="Tgl Diserahkan Logistik"
            name="tglDiserahkanLogistik"
            type="date"
            defaultValue={awal.tglDiserahkanLogistik}
          />
          <Field
            label="Tgl Diserahkan PIC"
            name="tglDiserahkanPic"
            type="date"
            defaultValue={awal.tglDiserahkanPic}
          />
          <Field
            label="Tgl Diterima Office"
            name="tglDiterimaOffice"
            type="date"
            defaultValue={awal.tglDiterimaOffice}
          />
        </div>
      </section>
    </Form>
  );
}
