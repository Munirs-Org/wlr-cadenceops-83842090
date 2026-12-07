import Link from "next/link";
import { Cpu, Zap } from "lucide-react";

export default function FeaturesCapabilityGpuSpot() {
  return (
    <section
      id="capability-gpu-spot"
      aria-labelledby="capability-gpu-spot-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Product panel left */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                    GPU &amp; Spot Fleet Manager
                  </span>
                </div>
                <span className="rounded-full border border-[var(--border)] bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-600">
                  live
                </span>
              </div>
              <img
                src="/assets/images/platform__features-4__product.webp"
                alt="GPU and spot fleet manager showing cluster utilization and interruption probability"
                loading="eager"
                decoding="sync"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Copy right (mirrored) */}
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">04 / GPU &amp; Spot</p>
            <h2
              id="capability-gpu-spot-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Optimized GPU &amp; spot fleets
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Orchestrate GPU workloads and leverage spot instances with advanced interruption management to cut spend
              without sacrificing reliability.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-900">GPU resource management</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-900">Spot interruption handling</span>
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
              <Link
                href="/contact"
                className="relative z-10 ml-4 inline-flex items-center text-sm font-medium text-[var(--primary)] hover:underline"
              >
                Or contact the team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
