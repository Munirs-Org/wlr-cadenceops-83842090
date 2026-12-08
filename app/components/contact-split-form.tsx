"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactSplitForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [clusters, setClusters] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("model") ?? params.get("order");
    const service = params.get("service");
    const subject = params.get("subject");
    const parts = [subject, service, item].filter(Boolean);
    if (parts.length > 0) {
      setMessage((prev) =>
        prev ||
        `I'm interested in ${parts.join(" - ")}. Here are the details of our environment: `
      );
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, work email, and message.");
      return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
    }, 600);
  }

  return (
    <section
      id="contact-form-band"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              Send a message
            </p>
            <h2
              id="contact-form-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Contact Cadenceops Directly
            </h2>
            <p className="mt-4 max-w-prose text-base text-slate-300">
              Tell us about your clusters and we will route you to the right engineer.
            </p>
            <p className="mt-4 max-w-prose text-base text-slate-300">
              Share your estimated cluster count and current cost pain points. We reply
              within one business day with a scoped plan for your audit.
            </p>
            <p className="mt-6 text-base text-slate-300">
              Prefer to talk now? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                +1 (415) 555-0194
              </a>
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-6 shadow-xl md:p-8">
            {status === "sent" ? (
              <div aria-live="polite" className="py-8 text-center">
                <p className="text-lg font-semibold text-[#0f172a]">Message received</p>
                <p className="mt-2 text-base text-slate-600">
                  Thanks, {name || "there"}. A CadenceOps engineer will follow up within
                  one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5">
                <div aria-live="polite">
                  {error ? (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      {error}
                    </p>
                  ) : null}
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      className="mt-1.5"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="min-w-0">
                    <Label htmlFor="contact-email">Work Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="mt-1.5"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <Label htmlFor="contact-company">Company</Label>
                    <Input
                      id="contact-company"
                      name="company"
                      autoComplete="organization"
                      className="mt-1.5"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="min-w-0">
                    <Label htmlFor="contact-clusters">Estimated Cluster Count</Label>
                    <Input
                      id="contact-clusters"
                      name="clusters"
                      inputMode="numeric"
                      className="mt-1.5 tabular-nums"
                      value={clusters}
                      onChange={(e) => setClusters(e.target.value)}
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    className="mt-1.5"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
                  className="w-full whitespace-nowrap rounded-md bg-[#1d4ed8] text-[var(--primary-foreground)] hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                >
                  {status === "sending" ? "Sending..." : "Submit"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
