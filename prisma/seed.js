import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const akun = [
  { nama: "Admin Jetty", username: "adminjetty", role: "ADMIN_JETTY", env: "SEED_PASSWORD_ADMIN_JETTY" },
  { nama: "Admin Operasional", username: "adminops", role: "ADMIN_OPERASIONAL", env: "SEED_PASSWORD_ADMIN_OPERASIONAL" },
  { nama: "Supervisor Jetty", username: "supervisor", role: "SUPERVISOR_JETTY", env: "SEED_PASSWORD_SUPERVISOR_JETTY" },
];

async function main() {
  for (const { env, ...data } of akun) {
    // Satu akun per peran. Akun yang sudah ada (walau username diganti) tidak ditimpa.
    const ada = await prisma.user.findFirst({ where: { role: data.role } });
    if (ada) {
      console.log(`Akun ${data.role} sudah ada (${ada.username}), dilewati.`);
      continue;
    }
    const password = process.env[env];
    if (!password || password.length < 8) {
      throw new Error(`Isi ${env} di .env (minimal 8 karakter).`);
    }
    await prisma.user.create({
      data: { ...data, passwordHash: await bcrypt.hash(password, 12) },
    });
    console.log(`Akun dibuat: ${data.username} (${data.role})`);
  }
}

main()
  .catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
