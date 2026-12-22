import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthFormSkeleton, AuthShell } from "@/components/auth/auth-shell";
import { getSession, safeRedirectPath } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in — Atelier Store" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <AuthShell eyebrow="Welcome back" title="Sign in" intro="Sign in to shop and keep track of your bag.">
      {/* Session + ?next= are request data: the shell stays prerendered */}
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignInForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function SignInForm({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  const next = safeRedirectPath((await searchParams).next, "");
  if (await getSession()) redirect(next || "/account");
  return <AuthForm mode="sign-in" next={next || undefined} />;
}
