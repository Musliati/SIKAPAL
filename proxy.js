import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { RUTE_TERBATAS, boleh } from "./lib/peran";

// Lapisan pertama: sesi dan peran. Halaman, Server Action, dan Route Handler
// tetap memeriksa ulang di server (lib/sesi.js).
export async function proxy(req) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  if (pathname === "/login") {
    return NextResponse.next();
  }
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  const aturan = RUTE_TERBATAS.find((r) => r.pola.test(pathname));
  if (aturan && !boleh(token.role, aturan.izin)) {
    // Permintaan selain GET (mis. Server Action) langsung ditolak.
    if (req.method !== "GET") return new NextResponse("Akses ditolak.", { status: 403 });
    return NextResponse.rewrite(new URL("/akses-ditolak", req.url), { status: 403 });
  }
  return NextResponse.next();
}

// /api tidak lewat proxy: tiap Route Handler memeriksa sesi sendiri, dan
// unggahan besar tidak terpotong oleh batas buffer proxy.
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
