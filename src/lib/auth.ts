import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    // Signed session snapshot in a cookie, so most page renders skip the session query.
    // A revoked session can stay valid on other devices for up to this long.
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  // nextCookies must be the last plugin
  plugins: [nextCookies()],
});
