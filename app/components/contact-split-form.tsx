"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Phone } from "lucide-react";

type Fields = {
  name: string;
  email: string;
  company: string;
  clusters: string;
  message: string;
};

const EMPTY: Fields = { name: "", email: "", company: "", clusters: "", message: "" };

export default function ContactSplitForm() {
  const router = useRouter();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? params.get("model") ?? "";
    const subject = params.get("subject") ?? params.get("order") ?? "";
    if (item || subject) {
      setFields((f) => ({
        ...f,
        message: [subject, item].filter(Boolean).join(" - ") || f.message,
      }));
    }
  }, []);

  function set(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Fields> = {};
    if (!fields.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = "Please enter a valid work email.";
    if (!fields.message.trim()) next.message = "Tell us a little about your clusters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "inquiry", source: "contact-form" } })
      );
      setStatus("sent");
    } catch {
      router.push("/contact");
    }
  }

  const inputClass =
    "w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-1";

  return (
    <section id="contact-form-band" className="w-full bg-[var(--accent)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Left column: heading + supporting copy */}
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
              Send a message
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Contact Cadenceops Directly
            </h2>
            <p className="mt-5 max-w-lg text-base text-slate-200">
              Tell us about your clusters and we will route you to the right engineer.
            </p>
            <p className="mt-4 max-w-lg text-base text-slate-200">
              Most inquiries get a reply within one business day. If you would rather talk it
              through, call us and we will pick up.
            </p>
            <a
              href="tel:+14155550194"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">+1 (415) 555-0194</span>
            </a>
          </div>

          {/* Right column: elevated white form card */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-6 shadow-xl md:p-8">
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5">
              <div className="min-w-0">
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-900">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Jane Rivera"
                  className={inputClass}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600" aria-live="polite">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-900">
                  Work Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="jane@company.com"
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600" aria-live="polite">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium text-slate-900">
                  Company
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={fields.company}
                  onChange={(e) => set("company", e.target.value)}
                  placeholder="Company name"
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-clusters" className="mb-1.5 block text-sm font-medium text-slate-900">
                  Estimated Cluster Count
                </label>
                <input
                  id="contact-clusters"
                  name="clusters"
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={fields.clusters}
                  onChange={(e) => set("clusters", e.target.value)}
                  placeholder="e.g. 12"
                  className={`${inputClass} tabular-nums`}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-900">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={fields.message}
                  onChange={(e) => set("message", e.target.value)}
                  placeholder="Tell us about your workloads, cloud provider, and what you want to optimize."
                  className={`${inputClass} resize-y`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600" aria-live="polite">
                    {errors.message}
                  </p>
                )}
              </div>

              <div aria-live="polite">
                {status === "sent" && (
                  <p className="text-sm font-medium text-emerald-700">
                    Thanks, your inquiry is on its way. We will be in touch shortly.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                aria-busy={status === "sending"}
                className="w-full rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
