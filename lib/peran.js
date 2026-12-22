// Sumber tunggal aturan hak akses. Dipakai oleh proxy, halaman, Server Action,
// Route Handler, dan menu.
export const ROLE = {
  JETTY: "ADMIN_JETTY",
  OPS: "ADMIN_OPERASIONAL",
  SPV: "SUPERVISOR_JETTY",
};

export const LABEL_ROLE = {
  ADMIN_JETTY: "Admin Jetty",
  ADMIN_OPERASIONAL: "Admin Operasional",
  SUPERVISOR_JETTY: "Supervisor Jetty",
};

export const IZIN = {
  kelolaKapal: [ROLE.JETTY], // tambah, ubah, hapus, ubah status
  kelolaDokumentasi: [ROLE.OPS],
  kelolaBast: [ROLE.OPS], // termasuk melihat BAST dan arsip
};

export const boleh = (role, izin) => IZIN[izin].includes(role);

// Halaman yang dibatasi per peran (dipakai proxy.js untuk membalas status 403).
export const RUTE_TERBATAS = [
  { pola: /^\/kapal\/baru\/?$/, izin: "kelolaKapal" },
  { pola: /^\/kapal\/[^/]+\/ubah\/?$/, izin: "kelolaKapal" },
  { pola: /^\/bast(\/|$)/, izin: "kelolaBast" },
  { pola: /^\/arsip(\/|$)/, izin: "kelolaBast" },
];

export const MENU = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/kapal", label: "Data Kapal" },
  { href: "/bulanan", label: "Info per Bulan" },
  { href: "/bast", label: "BAST", izin: "kelolaBast" },
  { href: "/arsip", label: "Arsip BAST", izin: "kelolaBast" },
  { href: "/profil", label: "Profil" },
];
