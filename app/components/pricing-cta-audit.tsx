"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PricingCtaAudit() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const valid = provider !== "" && /.+@.+\..+/.test(email);

  return (
    <section
      aria-labelledby="pricing-audit-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-blue-400">
              Start here
            </p>
            <h2
              id="pricing-audit-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-300">
              Automated Kubernetes FinOps that rightsizes workloads,
              orchestrates GPU and spot capacity, and governs spend across EKS,
              GKE, and AKS.
            </p>
            <p className="mt-6 text-sm text-slate-400">
              Prefer to talk it through? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-blue-400 underline-offset-4 hover:underline"
              >
                +1 (415) 555-0194
              </a>
            </p>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!valid) return;
                setSubmitted(true);
              }}
            >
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
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Work email
                </label>
                <input
                  id="audit-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                />
              </div>
              <button
                type="submit"
                aria-busy={submitted}
                disabled={!valid || submitted}
                data-open-quote
                data-quote-mode="demo"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit audit request
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p aria-live="polite" className="text-sm text-slate-400">
                {submitted
                  ? "Thanks. Your audit request is in, and our team will follow up shortly."
                  : "No agents installed, no credit card required."}
              </p>
            </form>
            <p className="mt-4 border-t border-slate-800 pt-4 text-sm text-slate-400">
              Want the full picture first?{" "}
              <Link
                href="/contact"
                className="font-medium text-blue-400 underline-offset-4 hover:underline"
              >
                Contact CadenceOps
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
