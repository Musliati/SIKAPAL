"use client";
import { useRef, useState, useTransition } from "react";
import { Pesan } from "./Form";

export default function TombolHapus({ aksi, judul, keterangan, label = "Hapus" }) {
  const dialog = useRef(null);
  const [memuat, mulai] = useTransition();
  const [hasil, setHasil] = useState(null);

  return (
    <>
      <button type="button" className="btn-bahaya" onClick={() => { setHasil(null); dialog.current.showModal(); }}>
        {label}
      </button>
      <dialog ref={dialog} className="m-auto w-[min(90vw,24rem)] rounded-lg p-5 text-slate-900 backdrop:bg-black/40">
        <h2 className="font-semibold">{judul}</h2>
        <p className="mt-1 mb-3 text-sm text-slate-600">{keterangan}</p>
        <Pesan hasil={hasil} />
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" className="btn-biasa" onClick={() => dialog.current.close()}>Batal</button>
          <button
            type="button"
            className="btn bg-red-700 text-white"
            disabled={memuat}
            onClick={() => mulai(async () => {
              const r = await aksi();
              if (r?.ok) dialog.current?.close();
              else if (r) setHasil(r);
            })}
          >
            {memuat ? "Menghapus..." : "Ya, hapus"}
          </button>
        </div>
      </dialog>
    </>
  );
}
