"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const providers = ["AWS EKS", "Google GKE", "Azure AKS", "On-prem / other"];

export default function PricingCtaAudit() {
  const [provider, setProvider] = useState(providers[0]);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid work email address.");
      return;
    }
    setError("");
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSubmitted(true);
    }, 400);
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
              </a>{" "}
              or{" "}
              <Link
                href="/contact"
                className="font-medium text-blue-400 underline-offset-4 hover:underline"
              >
                send a full inquiry
              </Link>
              .
            </p>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-2 py-4 text-center"
              >
                <p className="text-lg font-semibold text-white">
                  Audit request received
                </p>
                <p className="text-sm text-slate-300">
                  Thanks. A CadenceOps engineer will reach out at{" "}
                  <span className="font-medium text-white">{email}</span> to
                  schedule your free cluster audit.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="audit-provider"
                    className="text-sm font-medium text-slate-200"
                  >
                    Cluster provider
                  </Label>
                  <select
                    id="audit-provider"
                    name="provider"
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="h-10 w-full rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {providers.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="audit-email"
                    className="text-sm font-medium text-slate-200"
                  >
                    Work email
                  </Label>
                  <Input
                    id="audit-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "audit-email-error" : undefined}
                    className="h-10 border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-400"
                  />
                  {error ? (
                    <p
                      id="audit-email-error"
                      role="alert"
                      className="text-sm text-red-400"
                    >
                      {error}
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  disabled={busy}
                  aria-busy={busy}
                  className="h-11 w-full whitespace-nowrap rounded-md bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-blue-700"
                >
                  {busy ? "Submitting..." : "Submit audit request"}
                </Button>
                <p className="text-xs text-slate-400">
                  No cost, no agents to install. We review your cluster
                  utilization and reply within one business day.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
