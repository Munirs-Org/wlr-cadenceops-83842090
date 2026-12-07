"use client";

import { useState } from "react";
import Link from "next/link";

const providers = ["Amazon EKS", "Google GKE", "Azure AKS"];

export default function HomeCtaDarkBand() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider) {
      setStatus("error");
      setMessage("Please select your Kubernetes provider.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid work email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    // Hand off to the global quote modal (wlr:open-quote contract).
    const opener = document.querySelector<HTMLElement>("[data-open-quote-trigger]");
    opener?.click();
    setStatus("success");
    setMessage("Audit request received. Our FinOps team will follow up within one business day.");
  }

  return (
    <section
      id="cta-audit-band"
      aria-labelledby="cta-audit-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--color-neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              Start here
            </p>
            <h2
              id="cta-audit-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              Automated Kubernetes FinOps that rightsizes workloads, orchestrates GPU and spot
              capacity, and governs spend across EKS, GKE, and AKS.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              Prefer to talk it through? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                +1 (415) 555-0194
              </a>{" "}
              or{" "}
              <Link
                href="/contact"
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                send a full inquiry
              </Link>
              .
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label
                  htmlFor="audit-provider"
                  className="mb-1.5 block text-sm font-medium text-white"
                >
                  Kubernetes provider
                </label>
                <select
                  id="audit-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#0f172a] px-3 py-2.5 text-sm text-white focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
                >
                  <option value="" disabled>
                    Select a provider
                  </option>
                  {providers.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="audit-email" className="mb-1.5 block text-sm font-medium text-white">
                  Work email
                </label>
                <input
                  id="audit-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-white/15 bg-[#0f172a] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
                />
              </div>
              <button
                type="submit"
                data-open-quote-trigger="true"
                disabled={status === "loading"}
                aria-busy={status === "loading"}
                className="mt-2 w-full rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] focus-visible:outline-none disabled:opacity-60"
              >
                {status === "loading" ? "Submitting..." : "Submit audit request"}
              </button>
            </div>
            <p aria-live="polite" className="mt-4 min-h-[1.25rem] text-sm text-neutral-200">
              {status === "error" && <span className="text-red-300">{message}</span>}
              {status === "success" && <span className="text-emerald-300">{message}</span>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
