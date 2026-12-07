"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

export default function FaqCtaForm() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider) {
      setStatus("error");
      setMessage("Please select your cluster provider.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid work email address.");
      return;
    }
    setStatus("pending");
    setMessage("");
    window.setTimeout(() => {
      setStatus("success");
      setMessage("Request received. We will reach out to schedule your free cluster audit.");
    }, 600);
  }

  return (
    <section
      aria-labelledby="faq-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left column: headline, copy, primary CTA */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Get started
            </p>
            <h2
              id="faq-cta-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Ready for automated Kubernetes cost optimization?
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-300">
              Rightsize workloads, orchestrate GPU and spot capacity, and govern
              spend across every cluster.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote
                data-quote-mode="quote"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Start a free cluster audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Contact us
              </Link>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Prefer to talk it through? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-slate-200 underline-offset-4 hover:underline"
              >
                +1 (415) 555-0194
              </a>
            </p>
          </div>

          {/* Right column: compact audit request form card */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">
              Request your cluster audit
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Tell us where your clusters run and we will follow up.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="audit-provider"
                  className="block text-sm font-medium text-slate-200"
                >
                  Cluster provider
                </label>
                <select
                  id="audit-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <option value="" disabled>
                    Select a provider
                  </option>
                  <option value="aws-eks">AWS EKS</option>
                  <option value="gcp-gke">Google GKE</option>
                  <option value="azure-aks">Azure AKS</option>
                  <option value="on-prem">On-premises / self-managed</option>
                  <option value="multi-cloud">Multi-cloud</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="audit-email"
                  className="block text-sm font-medium text-slate-200"
                >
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
                  className="mt-1.5 w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                />
              </div>
              <button
                type="submit"
                disabled={status === "pending"}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "pending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Submitting
                  </>
                ) : (
                  "Request audit"
                )}
              </button>
              <p aria-live="polite" className="min-h-[1.25rem] text-sm text-neutral-200">
                {status === "success" && (
                  <span className="text-emerald-400">{message}</span>
                )}
                {status === "error" && (
                  <span className="text-red-400">{message}</span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
