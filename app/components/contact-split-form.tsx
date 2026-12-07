"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

const inputClasses =
  "w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-1";

const labelClasses = "mb-1.5 block text-sm font-medium text-slate-700";

export default function ContactSplitForm() {
  const [prefill, setPrefill] = useState({ subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item =
      params.get("item") ||
      params.get("service") ||
      params.get("model") ||
      params.get("order") ||
      "";
    const subject = params.get("subject") || "";
    const composed = [subject, item].filter(Boolean).join(" - ");
    setPrefill({
      subject: composed,
      message: item ? `I'd like to ask about ${item}.` : "",
    });
  }, []);

  function openQuoteModal() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "inquiry" } })
      );
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (
      !String(data.get("name") || "").trim() ||
      !String(data.get("email") || "").trim()
    ) {
      setError("Please provide your name and work email so we can reply.");
      return;
    }
    setError("");
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      openQuoteModal();
    }, 400);
  }

  return (
    <section
      id="contact-form-band"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#0f172a] py-20 text-white md:py-28"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          {/* Left column: heading + supporting copy */}
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
              Send a message
            </p>
            <h2
              id="contact-form-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Contact CadenceOps directly
            </h2>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-slate-200">
              Tell us about your clusters and we will route you to the right
              engineer.
            </p>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-200">
              Most inquiries get a same-day response from a platform engineer,
              not a script. Share your estimated cluster count and we will come
              prepared with a rightsizing baseline for your fleet.
            </p>
            <a
              href="tel:+14155550194"
              className="mt-8 inline-flex items-center gap-2 text-base font-medium text-white underline-offset-4 hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">+1 (415) 555-0194</span>
            </a>
          </div>

          {/* Right column: elevated white form card */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-6 shadow-xl md:p-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 gap-5"
            >
              <div aria-live="polite">
                {error ? (
                  <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                    {error}
                  </p>
                ) : null}
                {status === "sent" ? (
                  <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                    Thanks, your message is on its way. Our team will reply
                    shortly.
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="cf-name" className={labelClasses}>
                    Name
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={inputClasses}
                    placeholder="Jane Rivera"
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="cf-email" className={labelClasses}>
                    Work Email
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClasses}
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="cf-company" className={labelClasses}>
                    Company
                  </label>
                  <input
                    id="cf-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    className={inputClasses}
                    placeholder="Company name"
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="cf-clusters" className={labelClasses}>
                    Estimated Cluster Count
                  </label>
                  <input
                    id="cf-clusters"
                    name="clusters"
                    type="number"
                    min="1"
                    inputMode="numeric"
                    className={`${inputClasses} tabular-nums`}
                    placeholder="12"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <label htmlFor="cf-subject" className={labelClasses}>
                  Subject
                </label>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  className={inputClasses}
                  placeholder="Rightsizing question"
                  value={prefill.subject}
                  onChange={(e) =>
                    setPrefill((p) => ({ ...p, subject: e.target.value }))
                  }
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="cf-message" className={labelClasses}>
                  Message
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  className={inputClasses}
                  placeholder="Tell us about your workloads and cloud providers."
                  value={prefill.message}
                  onChange={(e) =>
                    setPrefill((p) => ({ ...p, message: e.target.value }))
                  }
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 disabled:opacity-60"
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
