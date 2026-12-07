"use client";

import { useEffect, useState } from "react";
import { Phone, Mail } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactSplitForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [clusters, setClusters] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? params.get("model") ?? params.get("order");
    const subject = params.get("subject");
    if (item || subject) {
      setMessage((prev) => {
        if (prev) return prev;
        const parts = [subject, item].filter(Boolean);
        return `I'd like to ask about ${parts.join(" - ")}.`;
      });
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, work email, and message.");
      setStatus("error");
      return;
    }
    setError("");
    setStatus("submitting");
    try {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", {
          detail: {
            mode: "inquiry",
            prefill: { name, email, company, clusters, message },
          },
        })
      );
      setStatus("success");
    } catch {
      window.location.href = "/contact";
    }
  }

  return (
    <section
      id="contact-form-band"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Left column: heading + supporting copy */}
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
            <p className="mt-5 max-w-prose text-base text-slate-300">
              Tell us about your clusters and we will route you to the right engineer.
            </p>
            <p className="mt-4 max-w-prose text-base text-slate-300">
              Whether you are evaluating rightsizing, autoscaling, or full FinOps
              governance, a short note here gets you a direct answer, not a queue.
            </p>
            <ul className="mt-8 space-y-3 text-base text-slate-300">
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href="tel:+14155550194"
                  className="tabular-nums underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  +1 (415) 555-0194
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href="mailto:hello@cadenceops.io"
                  className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  hello@cadenceops.io
                </a>
              </li>
            </ul>
          </div>

          {/* Right column: elevated white form card */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5">
              <div className="min-w-0">
                <label htmlFor="csf-name" className="block text-sm font-medium text-slate-900">
                  Name
                </label>
                <input
                  id="csf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="csf-email" className="block text-sm font-medium text-slate-900">
                  Work Email
                </label>
                <input
                  id="csf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="csf-company" className="block text-sm font-medium text-slate-900">
                  Company
                </label>
                <input
                  id="csf-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="csf-clusters" className="block text-sm font-medium text-slate-900">
                  Estimated Cluster Count
                </label>
                <input
                  id="csf-clusters"
                  name="clusters"
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={clusters}
                  onChange={(e) => setClusters(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base tabular-nums text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="csf-message" className="block text-sm font-medium text-slate-900">
                  Message
                </label>
                <textarea
                  id="csf-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
                />
              </div>

              <div aria-live="polite">
                {status === "error" && error ? (
                  <p className="text-sm text-red-700">{error}</p>
                ) : null}
                {status === "success" ? (
                  <p className="text-sm text-emerald-700">
                    Thanks, your inquiry is ready to send. Our team will follow up shortly.
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                aria-busy={status === "submitting"}
                className="w-full rounded-lg bg-[#1d4ed8] px-5 py-3 text-base font-semibold whitespace-nowrap text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
