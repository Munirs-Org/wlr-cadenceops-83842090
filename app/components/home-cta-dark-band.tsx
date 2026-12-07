"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomeCtaDarkBand() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    // Open the global quote modal with the audit request context.
    const trigger = document.createElement("button");
    trigger.setAttribute("data-open-quote", "");
    trigger.setAttribute("data-quote-mode", "quote");
    trigger.style.display = "none";
    document.body.appendChild(trigger);
    trigger.click();
    document.body.removeChild(trigger);
    setStatus("success");
  }

  return (
    <section
      id="cta-audit-band"
      aria-labelledby="cta-audit-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
              Start here
            </p>
            <h2
              id="cta-audit-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-md text-sm text-slate-200">
              Automated Kubernetes FinOps that rightsizes workloads, orchestrates GPU and spot
              capacity, and governs spend across EKS, GKE, and AKS.
            </p>
            <p className="mt-6 text-sm text-slate-200">
              Prefer to talk it through?{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-white underline underline-offset-4 hover:text-slate-100"
              >
                Call +1 (415) 555-0194
              </a>
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
            noValidate
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="cta-provider"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-slate-200"
                >
                  Cloud provider
                </label>
                <select
                  id="cta-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-md border border-white/20 bg-[#0f172a] px-3 py-2.5 text-sm text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <option value="" disabled>
                    Select a provider
                  </option>
                  <option value="eks">Amazon EKS</option>
                  <option value="gke">Google GKE</option>
                  <option value="aks">Azure AKS</option>
                  <option value="other">Other / self-managed</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="cta-email"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-slate-200"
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
                  className="w-full rounded-md border border-white/20 bg-[#0f172a] px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                aria-busy={status === "loading"}
                className="w-full whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none disabled:opacity-60"
              >
                {status === "loading" ? "Submitting..." : "Submit audit request"}
              </button>
              <p aria-live="polite" className="min-h-[1.25rem] text-xs text-slate-200">
                {status === "success" && "Request received. We will reach out with your audit details."}
                {status === "error" && "Please enter a valid work email address."}
              </p>
              <p className="text-xs text-slate-300">
                Or{" "}
                <Link
                  href="/contact"
                  className="font-medium text-white underline underline-offset-4 hover:text-slate-100"
                >
                  contact us directly
                </Link>{" "}
                for full details.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
