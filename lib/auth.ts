import type { NextAuthOptions } from "next-auth";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongoClientPromise";

export function authOptions({ GitHubProvider }: any) {
  const opts: NextAuthOptions = {
    adapter: MongoDBAdapter(clientPromise) as any,
    providers: [
      GitHubProvider({
        clientId: process.env.GITHUB_ID!,
        clientSecret: process.env.GITHUB_SECRET!,
      }),
    ],
    session: { strategy: "jwt" },
    callbacks: {
      async signIn({ profile }) {
        const allowed = (process.env.ADMIN_GITHUB_LOGINS || "").split(",").map(s => s.trim()).filter(Boolean);
        if (allowed.length === 0) return true; // open by default if not configured
        const username = (profile as any)?.login || (profile as any)?.name;
        return allowed.includes(username);
      },
    },
    secret: process.env.NEXTAUTH_SECRET,
    debug: false,
  };
  return opts;
}
