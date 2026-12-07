"use client";

import { useEffect, useState } from "react";

export default function BlogNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [prefill, setPrefill] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("subject") || params.get("order") || params.get("model");
    if (item) setPrefill(item);
  }, []);

  function openQuoteModal() {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "inquiry", subject: prefill || "Newsletter subscription" } })
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    openQuoteModal();
  }

  return (
    <section
      id="newsletter-band"
      aria-labelledby="newsletter-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-4xl rounded-xl border border-slate-700 p-8 md:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            Weekly digest
          </p>
          <h2
            id="newsletter-heading"
            className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-white"
          >
            Get FinOps insights, delivered weekly
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate-300">
            One email a week on Kubernetes cost engineering. No vendor fluff.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col gap-4 md:flex-row"
          >
            <div className="flex-1">
              <label htmlFor="work-email" className="sr-only text-white">
                Work email
              </label>
              <input
                id="work-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={prefill ? `Work email (re: ${prefill})` : "you@company.com"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                aria-describedby="newsletter-helper"
                aria-invalid={status === "error"}
                className="w-full rounded-md border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              />
              <p id="newsletter-helper" className="mt-2 text-xs text-slate-400">
                {status === "error"
                  ? "Please enter a valid work email address."
                  : "Unsubscribe anytime. We never share your address."}
              </p>
            </div>
            <button
              type="submit"
              className="h-fit shrink-0 whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:opacity-60"
            >
              Subscribe
            </button>
          </form>

          <p aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm text-slate-300">
            {status === "success"
              ? "You're on the list. Watch your inbox for the next digest."
              : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
