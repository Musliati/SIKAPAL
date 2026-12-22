import Image from "next/image";
import { redirect } from "next/navigation";
import FormLogin from "@/components/FormLogin";
import { ambilPengguna } from "@/lib/sesi";
import heroImg from "@/public/images/hero.webp";

export default async function HalamanLogin() {
  if (await ambilPengguna()) redirect("/dashboard");

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#0f172a]">
      {/* Latar foto jetty full-bleed */}
      <div aria-hidden="true" className="fixed inset-0 z-0">
        <Image
          src={heroImg}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[28%_center] lg:object-center"
        />
        {/* Overlay ringan agar foto tetap tajam & teks sisi kiri terbaca */}
        <div className="absolute inset-0 bg-[#0f172a]/35 lg:bg-transparent lg:bg-linear-to-r lg:from-[#0f172a]/45 lg:via-[#0f172a]/15 lg:to-[#0f172a]/30" />
        <div className="absolute inset-0 bg-linear-to-t from-[#0f172a]/80 via-transparent to-[#0f172a]/35" />
      </div>

      {/* Layout penuh: area hero di kiri, panel kaca full-height menempel di kanan */}
      <div className="relative z-10 flex min-h-screen w-full flex-col lg:flex-row">
        {/* Identitas kiri */}
        <section className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-12 xl:p-14">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white ring-1 ring-white/25">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <circle cx="12" cy="5" r="2.5" />
                <path d="M12 21V7.5" />
                <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
              </svg>
            </span>
            <div>
              <p className="text-base font-semibold tracking-wide text-white drop-shadow-sm">
                SIKAPAL
              </p>
              <p className="text-xs text-slate-100/90 drop-shadow-sm">
                PT Voltus Amerta Gawai
              </p>
            </div>
          </div>

          <div className="hidden max-w-xl lg:block">
            <h1 className="text-3xl leading-tight font-semibold tracking-tight text-white drop-shadow-sm xl:text-4xl">
              Sistem Informasi Pengelolaan &amp; Pelaporan Kapal
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-100/85">
              Pencatatan kegiatan bongkar, dokumentasi muatan, dan administrasi BAST dalam satu sistem terpadu.
            </p>
          </div>
        </section>

        {/* Panel login efek kaca (full tinggi dari atas ke bawah di sisi kanan) */}
        <section className="mt-auto flex w-full flex-col justify-between border-t border-white/20 bg-[#0f172a]/55 px-6 py-8 backdrop-blur-xl sm:px-10 sm:py-10 lg:mt-0 lg:min-h-screen lg:w-[440px] lg:shrink-0 lg:border-t-0 lg:border-l lg:border-white/15 lg:bg-[#0f172a]/50 lg:px-12 lg:py-10 xl:w-[470px]">
          <div className="hidden lg:block" aria-hidden="true" />

          <div className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none">
            <div className="mb-7">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Masuk ke SIKAPAL
              </h2>
              <p className="mt-1.5 text-sm text-slate-200/80">
                Masukkan username dan password akun Anda untuk melanjutkan.
              </p>
            </div>

            <FormLogin />
          </div>

          <p className="mt-8 border-t border-white/15 pt-4 text-xs text-slate-200/75 lg:mt-0">
            Akses terbatas untuk personel internal PT Voltus Amerta Gawai.
          </p>
        </section>
      </div>
    </main>
  );
}
