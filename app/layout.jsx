import "./globals.css";

export const metadata = {
  title: "SIKAPAL - PT Voltus Amerta Gawai",
  description: "Sistem Informasi Pengelolaan dan Pelaporan Kapal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
