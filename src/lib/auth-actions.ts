"use server";

/**
 * Email/password auth as Server Actions (works before hydration / without JS).
 * Session cookies are set through the nextCookies() plugin in ./auth.ts.
 */
import { isAPIError } from "better-auth/api";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { MIN_PASSWORD_LENGTH } from "./auth-config";
import { CART_COOKIE_NAME } from "./cart";
import { safeRedirectPath } from "./session";

export type AuthFormState = {
  error: string | null;
  /** Echoed back so the form keeps its values after an error (never the password) */
  values: { name?: string; email?: string };
};

const field = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
};

const messages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "That email and password don't match our records.",
  USER_ALREADY_EXISTS: "An account with this email already exists. Try signing in instead.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "An account with this email already exists. Try signing in instead.",
  INVALID_EMAIL: "Please enter a valid email address.",
  PASSWORD_TOO_SHORT: `Your password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
  PASSWORD_TOO_LONG: "Your password is too long.",
};

function toMessage(error: unknown) {
  if (isAPIError(error)) {
    if (error.status === "TOO_MANY_REQUESTS") return "Too many attempts. Please wait a moment and try again.";
    const code = (error.body as { code?: string } | undefined)?.code;
    if (code && messages[code]) return messages[code];
  }
  console.error("[auth]", error);
  return "Something went wrong. Please try again.";
}

export async function signInAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = field(formData, "email");
  const password = formData.get("password");
  const values = { email };

  if (!email || typeof password !== "string" || !password) {
    return { error: "Please enter your email and password.", values };
  }

  try {
    await auth.api.signInEmail({ body: { email, password }, headers: await headers() });
  } catch (error) {
    return { error: toMessage(error), values };
  }

  redirect(safeRedirectPath(formData.get("next")));
}

export async function signUpAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = field(formData, "name");
  const email = field(formData, "email");
  const password = formData.get("password");
  const values = { name, email };

  if (!name || !email || typeof password !== "string" || !password) {
    return { error: "Please fill in every field.", values };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { error: messages.PASSWORD_TOO_SHORT, values };
  }

  try {
    // autoSignIn (default) creates the session immediately
    await auth.api.signUpEmail({ body: { name, email, password }, headers: await headers() });
  } catch (error) {
    return { error: toMessage(error), values };
  }

  redirect(safeRedirectPath(formData.get("next")));
}

export async function signOutAction() {
  await auth.api.signOut({ headers: await headers() });
  // The bag belongs to the signed-in user: don't leave it on a shared device
  (await cookies()).delete(CART_COOKIE_NAME);
  redirect("/");
}
