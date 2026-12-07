"use client";

import { useEffect, useRef, useState } from "react";

export default function BlogNewsletterForm() {
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [loading, setLoading] = useState(false);
  const prefilled = useRef(false);

  useEffect(() => {
    if (prefilled.current) return;
    prefilled.current = true;
    const params = new URLSearchParams(window.location.search);
    const subject =
      params.get("subject") || params.get("item") || params.get("service") || "";
    if (subject) setTopic(subject);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setLoading(true);
    setStatus("idle");
    // Simulated local confirmation; no navigation away from the page.
    window.setTimeout(() => {
      setLoading(false);
      setStatus("success");
      setEmail("");
    }, 600);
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
            className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl"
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
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                aria-describedby="work-email-help"
                aria-invalid={status === "error"}
                className="w-full rounded-md border border-slate-600 bg-[#1e293b] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
              />
              <p id="work-email-help" className="mt-2 text-xs text-slate-400">
                {topic
                  ? `Subscribing you to updates on: ${topic}`
                  : "Unsubscribe anytime. We never share your address."}
              </p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                  Subscribing
                </span>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>

          <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm text-neutral-200">
            {status === "error" && (
              <span className="text-red-300">
                Please enter a valid email address.
              </span>
            )}
            {status === "success" && (
              <span className="text-emerald-300">
                You are subscribed. Watch your inbox for the next digest.
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
