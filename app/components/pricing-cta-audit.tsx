"use client";

import { useState } from "react";
import Link from "next/link";

export default function PricingCtaAudit() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const [busy, setBusy] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider || !email || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setBusy(true);
    setStatus("idle");
    window.setTimeout(() => {
      setBusy(false);
      setStatus("sent");
    }, 600);
  }

  return (
    <section
      id="audit-cta-band"
      aria-labelledby="audit-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-blue-400">
              Start here
            </p>
            <h2
              id="audit-cta-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-300">
              Automated Kubernetes FinOps that rightsizes workloads, orchestrates
              GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote
                data-wlr="open-quote"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Request a quote
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Contact us
              </Link>
              <a
                href="tel:+14155550194"
                className="text-sm font-medium text-blue-400 underline-offset-4 hover:underline"
              >
                +1 (415) 555-0194
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="audit-provider"
                    className="mb-1.5 block text-sm font-medium text-white"
                  >
                    Cluster provider
                  </label>
                  <select
                    id="audit-provider"
                    name="provider"
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <option value="">Select a provider</option>
                    <option value="eks">Amazon EKS</option>
                    <option value="gke">Google GKE</option>
                    <option value="aks">Azure AKS</option>
                    <option value="self-managed">Self-managed Kubernetes</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="audit-email"
                    className="mb-1.5 block text-sm font-medium text-white"
                  >
                    Work email
                  </label>
                  <input
                    id="audit-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  aria-busy={busy}
                  className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {busy ? "Submitting..." : "Submit audit request"}
                </button>
              </div>
              <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm text-neutral-200">
                {status === "error" && (
                  <span className="text-blue-400">
                    Please select a provider and enter a valid work email.
                  </span>
                )}
                {status === "sent" && (
                  <span className="text-blue-400">
                    Request received. We will follow up with your audit details.
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
