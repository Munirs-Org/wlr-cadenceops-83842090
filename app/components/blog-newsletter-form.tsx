"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BlogNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-4xl rounded-xl border border-slate-700 p-8 md:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            Weekly digest
          </p>
          <h2
            id="newsletter-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl"
          >
            Get FinOps insights, delivered weekly
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate-300">
            One email a week on Kubernetes cost engineering. No vendor fluff.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col gap-4 md:flex-row md:items-start"
          >
            <div className="flex-1">
              <Label htmlFor="work-email" className="sr-only text-white">
                Work email
              </Label>
              <Input
                id="work-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                aria-describedby="newsletter-helper"
                aria-invalid={status === "error"}
                className="h-11 w-full border-slate-600 bg-[#1e293b] text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
              />
              <p id="newsletter-helper" className="mt-2 text-xs text-slate-400">
                We only use your email for the weekly digest. Unsubscribe anytime.
              </p>
            </div>
            <Button
              type="submit"
              className="h-11 whitespace-nowrap bg-[#1d4ed8] px-6 text-[var(--primary-foreground)] hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-white"
            >
              Subscribe
            </Button>
          </form>

          <div aria-live="polite" className="mt-4 min-h-[1.25rem]">
            {status === "error" && (
              <p className="text-sm text-red-300">
                Please enter a valid work email address.
              </p>
            )}
            {status === "success" && (
              <p className="text-sm text-emerald-300">
                You&apos;re subscribed. Watch your inbox for the next issue.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
