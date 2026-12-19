"use client";

import { useState } from "react";

/** UI only — wire up to an email provider later. */
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p role="status" className="text-sm">
        Thank you. You&apos;ll hear from us soon.
      </p>
    );
  }

  return (
    <form
      className="flex w-full flex-col gap-3 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="Email address"
        className="h-12 w-full min-w-0 border sm:w-auto sm:flex-1 border-line-strong bg-transparent px-4 text-sm placeholder:text-muted focus-visible:outline-offset-0"
      />
      <button type="submit" className="btn btn-primary">
        Subscribe
      </button>
    </form>
  );
}
