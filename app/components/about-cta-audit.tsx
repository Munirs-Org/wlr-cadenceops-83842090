"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AboutCtaAudit() {
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setSubmitted(true);
    }, 600);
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
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white"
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
                className="text-sm font-medium text-blue-300 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
              >
                Book a technical architecture demo
              </Link>
              <a
                href="tel:+14155550194"
                className="text-sm font-medium text-slate-300 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
              >
                Call +1 (415) 555-0194
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="text-sm leading-relaxed text-slate-200"
                >
                  <p className="font-semibold text-white">Audit request received.</p>
                  <p className="mt-2">
                    Our FinOps engineers will review your details and reach out
                    within one business day to schedule the audit.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="cta-cluster-provider"
                      className="text-sm text-slate-200"
                    >
                      Cluster provider
                    </Label>
                    <select
                      id="cta-cluster-provider"
                      name="clusterProvider"
                      required
                      className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <option value="aws">AWS EKS</option>
                      <option value="gcp">Google GKE</option>
                      <option value="azure">Azure AKS</option>
                      <option value="onprem">On-premises / other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cta-email" className="text-sm text-slate-200">
                      Work email
                    </Label>
                    <Input
                      id="cta-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-400"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={pending}
                    className="w-full whitespace-nowrap rounded-md bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {pending ? "Submitting..." : "Submit Audit Request"}
                  </Button>
                  <p aria-live="polite" className="sr-only text-neutral-200">
                    {pending ? "Submitting audit request" : ""}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
