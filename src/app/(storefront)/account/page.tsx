import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthFormSkeleton, AuthShell } from "@/components/auth/auth-shell";
import { signOutAction } from "@/lib/auth-actions";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Account — Atelier Store" };

export default function AccountPage() {
  return (
    <AuthShell eyebrow="Account" title="Your account">
      <Suspense fallback={<AuthFormSkeleton />}>
        <AccountDetails />
      </Suspense>
    </AuthShell>
  );
}

async function AccountDetails() {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/account");

  return (
    <div className="flex flex-col gap-8">
      <dl className="flex flex-col border-t text-sm">
        <div className="flex justify-between gap-4 border-b py-4">
          <dt className="text-muted">Name</dt>
          <dd className="truncate">{session.user.name}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b py-4">
          <dt className="text-muted">Email</dt>
          <dd className="truncate">{session.user.email}</dd>
        </div>
      </dl>
      <form action={signOutAction}>
        <button type="submit" className="btn btn-secondary btn-block">
          Sign out
        </button>
      </form>
    </div>
  );
}
