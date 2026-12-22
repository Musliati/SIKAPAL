import { Suspense } from "react";
import Notifikasi from "@/components/Notifikasi";
import Sidebar from "@/components/Sidebar";
import { LABEL_ROLE, MENU, boleh } from "@/lib/peran";
import { wajibLogin } from "@/lib/sesi";

export default async function LayoutAplikasi({ children }) {
  const user = await wajibLogin();
  const menu = MENU.filter((m) => !m.izin || boleh(user.role, m.izin));
  return (
    <div className="min-h-screen md:flex">
      <Sidebar menu={menu} nama={user.nama} peran={LABEL_ROLE[user.role]} role={user.role} />
      <main className="min-w-0 flex-1 p-4 md:p-6 print:p-0">
        <Suspense>
          <Notifikasi />
        </Suspense>
        {children}
      </main>
    </div>
  );
}
