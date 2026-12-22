/** Server-side session access. Reads request headers: render callers inside <Suspense>. */
import { headers } from "next/headers";
import { cache } from "react";
import { auth } from "./auth";

/** Current session or null. Deduplicated per request. */
export const getSession = cache(async () => auth.api.getSession({ headers: await headers() }));

/**
 * Only allow same-site relative paths as post-auth destinations (prevents open
 * redirects such as ?next=//evil.example).
 */
export function safeRedirectPath(value: unknown, fallback = "/") {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }
  return value;
}
