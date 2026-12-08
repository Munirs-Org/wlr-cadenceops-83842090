"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function openQuoteModal() {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
  );
}

export default function FaqCtaForm() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">(
    "idle"
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("pending");
    window.setTimeout(() => setStatus("success"), 600);
  }

  return (
    <section
      aria-labelledby="faq-cta-heading"
      className="w-full bg-[var(--neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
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
              <Button
                type="button"
                data-open-quote
                onClick={openQuoteModal}
                className="bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-700"
              >
                Start a free cluster audit
              </Button>
              <Link
                href="/contact"
                className="text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
              >
                Prefer to talk first? Contact us
              </Link>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Questions in the meantime? Call{" "}
              <a
                href="tel:+14155550194"
                className="tabular-nums text-slate-200 underline-offset-4 hover:underline"
              >
                +1 (415) 555-0194
              </a>
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">
              Request your cluster audit
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Tell us where your workloads run and we will follow up.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="space-y-2">
                <Label
                  htmlFor="faq-cta-provider"
                  className="text-sm text-slate-200"
                >
                  Cluster provider
                </Label>
                <select
                  id="faq-cta-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <option value="" disabled>
                    Select a provider
                  </option>
                  <option value="eks">Amazon EKS</option>
                  <option value="gke">Google GKE</option>
                  <option value="aks">Azure AKS</option>
                  <option value="self-managed">Self-managed Kubernetes</option>
                  <option value="multi-cloud">Multi-cloud</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="faq-cta-email" className="text-sm text-slate-200">
                  Work email
                </Label>
                <Input
                  id="faq-cta-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus-visible:ring-blue-500"
                />
              </div>
              <Button
                type="submit"
                disabled={status === "pending"}
                className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-700"
              >
                {status === "pending" ? "Submitting..." : "Request audit"}
              </Button>
              <p aria-live="polite" className="min-h-5 text-sm text-neutral-200">
                {status === "success" && (
                  <span className="text-emerald-400">
                    Request received. We will reach out within one business day.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-400">
                    Please choose a provider and enter a valid work email.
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
