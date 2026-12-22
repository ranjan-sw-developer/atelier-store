import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthFormSkeleton, AuthShell } from "@/components/auth/auth-shell";
import { getSession, safeRedirectPath } from "@/lib/session";

export const metadata: Metadata = { title: "Create an account — Atelier Store" };

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <AuthShell eyebrow="Join Atelier" title="Create an account" intro="An account lets you build your bag and check out faster.">
      {/* Session + ?next= are request data: the shell stays prerendered */}
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignUpForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function SignUpForm({ searchParams }: Pick<PageProps<"/sign-up">, "searchParams">) {
  const next = safeRedirectPath((await searchParams).next, "");
  if (await getSession()) redirect(next || "/account");
  return <AuthForm mode="sign-up" next={next || undefined} />;
}
