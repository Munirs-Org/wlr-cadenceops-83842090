"use client";

import { useState } from "react";
import Link from "next/link";

const providers = ["Amazon EKS", "Google GKE", "Microsoft AKS"];

export default function HomeCtaDarkBand() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: {
          mode: "quote",
          ctaLabel: "Submit audit request",
          provider,
          email,
        },
      })
    );
  }

  return (
    <section
      id="cta-audit-band"
      aria-labelledby="cta-audit-band-heading"
      className="w-full bg-[#0f172a] py-20 text-white md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-12">
        <div className="flex flex-col justify-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            Start here
          </p>
          <h2
            id="cta-audit-band-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            Run a free cluster audit
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 md:text-base">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <p className="mt-6 text-sm text-slate-300">
            Prefer to talk it through? Call{" "}
            <a
              href="tel:+14155550194"
              className="font-semibold text-white underline underline-offset-4 hover:text-blue-200"
            >
              +1 (415) 555-0194
            </a>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-semibold text-white underline underline-offset-4 hover:text-blue-200"
            >
              send a full inquiry
            </Link>
            .
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8"
        >
          <label
            htmlFor="cta-provider"
            className="block text-sm font-medium text-white"
          >
            Kubernetes provider
          </label>
          <select
            id="cta-provider"
            name="provider"
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/20 bg-[#1e293b] px-4 py-2.5 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <option value="">Select a provider</option>
            {providers.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <label
            htmlFor="cta-email"
            className="mt-5 block text-sm font-medium text-white"
          >
            Work email
          </label>
          <input
            id="cta-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/20 bg-[#1e293b] px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          />

          <button
            type="submit"
            className="mt-2 w-full whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Submit audit request
          </button>
        </form>
      </div>
    </section>
  );
}
