import NextAuth from "next-auth";
import { opsiAuth } from "@/lib/auth";

const handler = NextAuth(opsiAuth);
export { handler as GET, handler as POST };
