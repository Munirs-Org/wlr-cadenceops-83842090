"use client";

import { useEffect, useState } from "react";

export default function BlogNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [context, setContext] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? params.get("subject") ?? "";
    if (item) setContext(item);
  }, []);

  function openQuoteModal() {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "inquiry", subject: context || "Newsletter subscription" },
      })
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    openQuoteModal();
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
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
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                aria-describedby="work-email-help"
                aria-invalid={status === "error"}
                placeholder="you@company.com"
                className="w-full rounded-md border border-slate-600 bg-[#1e293b] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
              />
              <p id="work-email-help" className="mt-2 text-xs text-slate-400">
                We only use your email for the weekly digest.
              </p>
            </div>
            <button
              type="submit"
              className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#1d4ed8] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Subscribe
            </button>
          </form>

          <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm text-neutral-200">
            {status === "error" && (
              <span className="text-red-400">
                Please enter a valid email address.
              </span>
            )}
            {status === "success" && (
              <span className="text-emerald-400">
                You are on the list. Watch for the next digest.
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
