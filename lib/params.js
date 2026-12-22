import { notFound } from "next/navigation";

export function idDari(v) {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0 || n > 2147483647) notFound();
  return n;
}

export const satu = (v) => (Array.isArray(v) ? v[0] : v) ?? "";
export const angka = (v, baku, min, maks) => {
  const n = Number(satu(v));
  return Number.isInteger(n) && n >= min && n <= maks ? n : baku;
};
