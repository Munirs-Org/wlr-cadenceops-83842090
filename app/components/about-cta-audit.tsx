"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutCtaAudit() {
  const [email, setEmail] = useState("");
  const [provider, setProvider] = useState("EKS");
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("pending");
    window.setTimeout(() => setStatus("done"), 600);
  }

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:gap-12 md:px-12">
        <div className="md:col-span-6">
          <p className="mb-4 text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
            Get Started
          </p>
          <h2
            id="about-cta-heading"
            className="text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            Ready to rightsize your workloads?
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
            Book a technical architecture demo and we will map your first
            savings within two weeks.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Book a technical architecture demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+14155550194"
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              +1 (415) 555-0194
            </a>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8">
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
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <option value="EKS">Amazon EKS</option>
                  <option value="GKE">Google GKE</option>
                  <option value="AKS">Azure AKS</option>
                  <option value="Self-managed">Self-managed Kubernetes</option>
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
                disabled={status === "pending"}
                className="w-full rounded-md bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Submit Audit Request
              </button>
              <p aria-live="polite" className="min-h-[1.25rem] text-sm text-slate-300">
                {status === "pending"
                  ? "Submitting your audit request..."
                  : status === "done"
                    ? "Request received. Our team will reach out shortly."
                    : ""}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
