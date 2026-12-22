"use client";

import Link from "next/link";
import { useActionState, type InputHTMLAttributes } from "react";
import { signInAction, signUpAction, type AuthFormState } from "@/lib/auth-actions";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth-config";

type Mode = "sign-in" | "sign-up";

const initialState: AuthFormState = { error: null, values: {} };

const copy = {
  "sign-in": {
    submit: "Sign in",
    pending: "Signing in…",
    switchPrompt: "New to Atelier?",
    switchLabel: "Create an account",
    switchHref: "/sign-up",
  },
  "sign-up": {
    submit: "Create account",
    pending: "Creating account…",
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/sign-in",
  },
} as const;

function Field({ label, hint, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="h-12 w-full min-w-0 border border-line-strong bg-transparent px-4 text-sm placeholder:text-muted focus-visible:outline-offset-0"
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="text-2xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** `next` is the path to return to after authenticating (validated server-side). */
export function AuthForm({ mode, next }: { mode: Mode; next?: string }) {
  const [state, formAction, pending] = useActionState(mode === "sign-in" ? signInAction : signUpAction, initialState);
  const text = copy[mode];
  const switchHref = next ? `${text.switchHref}?next=${encodeURIComponent(next)}` : text.switchHref;

  return (
    <div className="flex flex-col gap-8">
      <form action={formAction} className="flex flex-col gap-5">
        {next ? <input type="hidden" name="next" value={next} /> : null}

        {mode === "sign-up" ? (
          <Field
            id="name"
            name="name"
            label="Name"
            type="text"
            autoComplete="name"
            required
            defaultValue={state.values.name}
          />
        ) : null}
        <Field
          id="email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values.email}
        />
        <Field
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          required
          minLength={mode === "sign-up" ? MIN_PASSWORD_LENGTH : undefined}
          hint={mode === "sign-up" ? `At least ${MIN_PASSWORD_LENGTH} characters.` : undefined}
        />

        {state.error ? (
          <p role="alert" className="text-sm text-sale">
            {state.error}
          </p>
        ) : null}

        <button type="submit" className="btn btn-primary btn-block mt-2" aria-disabled={pending}>
          {pending ? text.pending : text.submit}
        </button>
      </form>

      <p className="border-t pt-6 text-sm text-muted">
        {text.switchPrompt}{" "}
        <Link href={switchHref} className="link text-ink">
          {text.switchLabel}
        </Link>
      </p>
    </div>
  );
}
