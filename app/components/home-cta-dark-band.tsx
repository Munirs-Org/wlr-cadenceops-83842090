"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function openQuoteModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
    );
  }
}

export default function HomeCtaDarkBand() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider) {
      setStatus("Please select your cloud provider.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid work email address.");
      return;
    }
    setStatus(null);
    setLoading(true);
    openQuoteModal();
    setLoading(false);
  }

  return (
    <section
      aria-labelledby="home-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-2 md:px-12">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
            Start here
          </p>
          <h2
            id="home-cta-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            Run a free cluster audit
          </h2>
          <p className="mt-4 max-w-md text-sm text-slate-300">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <p className="mt-6 text-sm text-slate-300">
            Prefer to talk it through?{" "}
            <a
              href="tel:+14155550194"
              className="font-medium text-white underline underline-offset-4 hover:text-slate-200"
            >
              Call +1 (415) 555-0194
            </a>
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="cta-provider"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Cloud provider
              </label>
              <select
                id="cta-provider"
                name="provider"
                required
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-white focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
              >
                <option value="" disabled>
                  Select a provider
                </option>
                <option value="eks">Amazon EKS</option>
                <option value="gke">Google GKE</option>
                <option value="aks">Azure AKS</option>
                <option value="mixed">Mixed / multi-cloud</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="cta-email"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Work email
              </label>
              <input
                id="cta-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              data-open-quote
              className="mt-2 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:outline-none disabled:opacity-60"
            >
              Submit audit request
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p aria-live="polite" className="min-h-5 text-sm text-slate-300">
              {status}
            </p>
            <p className="text-xs text-slate-400">
              Or{" "}
              <Link
                href="/contact"
                className="font-medium text-white underline underline-offset-4 hover:text-slate-200"
              >
                contact us directly
              </Link>{" "}
              for full details.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
