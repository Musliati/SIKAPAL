import bcrypt from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import { db } from "./db";
import { skemaLogin } from "./validasi";

// Hash pembanding agar lama respons sama walaupun username tidak ada.
const HASH_KOSONG = bcrypt.hashSync("tidak-dipakai", 12);

export const opsiAuth = {
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      name: "Username",
      credentials: { username: {}, password: {} },
      async authorize(input) {
        const hasil = skemaLogin.safeParse(input);
        if (!hasil.success) return null;
        const { username, password } = hasil.data;
        const user = await db.user.findUnique({ where: { username } });
        const cocok = await bcrypt.compare(password, user?.passwordHash ?? HASH_KOSONG);
        if (!user || !cocok) return null;
        return { id: String(user.id), name: user.nama, role: user.role };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    session({ session, token }) {
      session.user.id = Number(token.sub);
      session.user.role = token.role;
      return session;
    },
  },
};
