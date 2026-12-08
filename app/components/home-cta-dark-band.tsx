"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function HomeCtaDarkBand() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [pending, setPending] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setStatus("success");
    }, 600);
  }

  return (
    <section
      id="cta-audit-band"
      aria-labelledby="cta-audit-heading"
      className="w-full bg-[var(--color-neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              Start here
            </p>
            <h2
              id="cta-audit-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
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
              </a>{" "}
              or{" "}
              <Link
                href="/contact"
                className="font-medium text-white underline underline-offset-4 hover:text-slate-200"
              >
                send a full inquiry
              </Link>
              .
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="cta-provider"
                  className="text-sm font-medium text-slate-200"
                >
                  Cloud provider
                </Label>
                <select
                  id="cta-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="h-10 w-full rounded-md border border-slate-600 bg-slate-800 px-3 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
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

              <div className="space-y-2">
                <Label
                  htmlFor="cta-email"
                  className="text-sm font-medium text-slate-200"
                >
                  Work email
                </Label>
                <Input
                  id="cta-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 border-slate-600 bg-slate-800 text-slate-100 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                />
              </div>

              <Button
                type="submit"
                disabled={pending}
                aria-busy={pending}
                className="h-10 w-full whitespace-nowrap rounded-md bg-[var(--color-primary)] text-sm font-semibold text-[var(--primary-foreground)] hover:bg-blue-700"
              >
                {pending ? "Submitting..." : "Submit audit request"}
              </Button>

              <p aria-live="polite" className="min-h-[1.25rem] text-sm text-neutral-200">
                {status === "success" && (
                  <span className="text-emerald-400">
                    Request received. We will reach out within one business day.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-rose-400">
                    Please enter a valid work email address.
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
