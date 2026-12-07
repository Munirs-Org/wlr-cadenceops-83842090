"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function PricingCtaAudit() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider || !email) return;
    setStatus("sending");
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "demo", provider, email },
      })
    );
    setStatus("sent");
  }

  return (
    <section
      id="audit-cta-band"
      aria-labelledby="audit-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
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
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="tel:+14155550194"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                +1 (415) 555-0194
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Prefer the full contact form?
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            {status === "sent" ? (
              <p
                role="status"
                aria-live="polite"
                className="text-base font-medium text-white"
              >
                Thanks. Your audit request is in, and our team will reach out
                shortly with next steps.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="audit-provider"
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Cluster provider
                  </label>
                  <select
                    id="audit-provider"
                    name="provider"
                    required
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <option value="" disabled>
                      Select a provider
                    </option>
                    <option value="eks">Amazon EKS</option>
                    <option value="gke">Google GKE</option>
                    <option value="aks">Azure AKS</option>
                    <option value="self-managed">Self-managed Kubernetes</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="audit-email"
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Work email
                  </label>
                  <input
                    id="audit-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
                  data-open-quote
                  data-quote-mode="demo"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-60"
                >
                  {status === "sending" ? "Submitting..." : "Submit audit request"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
