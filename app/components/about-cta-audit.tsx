"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function AboutCtaAudit() {
  const [email, setEmail] = useState("");
  const [provider, setProvider] = useState("EKS");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus("Opening your audit request...");
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
    setPending(false);
  }

  return (
    <section
      id="about-cta-band"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12 md:items-center">
          <div className="md:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Get Started
            </p>
            <h2
              id="about-cta-heading"
              className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-white"
            >
              Ready to rightsize your workloads?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
              Book a technical architecture demo and we will map your first
              savings within two weeks.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="tel:+14155550194"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                +1 (415) 555-0194
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white underline-offset-4 hover:underline"
              >
                Book a technical architecture demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8"
            >
              <div className="space-y-5">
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
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                    className="block text-sm font-medium text-slate-200"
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
                    className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={pending}
                  data-open-quote
                  data-open-quote-mode="book"
                  className="w-full whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {pending ? "Submitting..." : "Submit Audit Request"}
                </button>
                <p aria-live="polite" className="text-xs text-slate-400">
                  {status}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
