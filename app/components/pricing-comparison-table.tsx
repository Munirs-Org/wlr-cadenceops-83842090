import Link from "next/link";
import { Check, Minus } from "lucide-react";

type Cell = boolean | string;

const plans = ["Starter", "Growth", "Enterprise"] as const;

const rows: { label: string; values: [Cell, Cell, Cell] }[] = [
  { label: "Cluster cost visibility", values: [true, true, true] },
  { label: "Container rightsizing", values: [true, true, true] },
  { label: "Workload autoscaling", values: [false, true, true] },
  { label: "GPU & spot orchestration", values: [false, true, true] },
  { label: "FinOps spend governance", values: [false, true, true] },
  { label: "API access & custom integrations", values: [false, false, true] },
  { label: "Dedicated FinOps architect", values: [false, false, true] },
];

function CellValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-[#1d4ed8]">
        <Check className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-slate-400">
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="text-sm text-slate-700 tabular-nums">{value}</span>;
}

export default function PricingComparisonTable() {
  return (
    <section
      id="feature-comparison"
      aria-labelledby="feature-comparison-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Compare capabilities
          </p>
          <h2
            id="feature-comparison-heading"
            className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            What each plan includes
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Cost visibility, rightsizing, autoscaling, GPU and spot orchestration, FinOps
            governance, and API access across all tiers.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-12 hidden md:block">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-[var(--border)] bg-white">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Feature comparison across CadenceOps plans
              </caption>
              <thead>
                <tr className="border-b border-[var(--border)] bg-[#f8fafc]">
                  <th
                    scope="col"
                    className="px-6 py-4 text-sm font-semibold text-slate-900"
                  >
                    Capability
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan}
                      scope="col"
                      className="px-6 py-4 text-sm font-semibold text-slate-900"
                    >
                      {plan}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-[var(--border)] last:border-b-0 transition-colors hover:bg-slate-50"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 text-sm font-medium text-slate-700"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-6 py-4 text-sm text-slate-600 tabular-nums">
                        <CellValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile stacked summaries */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:hidden">
          {plans.map((plan, planIndex) => (
            <div
              key={plan}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-white"
            >
              <h3 className="border-b border-[var(--border)] bg-[#f8fafc] px-5 py-3 text-sm font-semibold text-slate-900">
                {plan}
              </h3>
              <ul className="divide-y divide-[var(--border)]">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-4 px-5 py-3"
                  >
                    <span className="text-sm text-slate-700">{row.label}</span>
                    <CellValue value={row.values[planIndex]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <p className="text-sm text-slate-600">
            Operating a large cluster fleet? Volume pricing and custom architecture demos
            available.{" "}
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              className="rounded font-medium text-[#1d4ed8] underline underline-offset-4 transition-colors hover:text-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
            {" "}or{" "}
            <Link
              href="/contact"
              className="rounded font-medium text-[#1d4ed8] underline underline-offset-4 transition-colors hover:text-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              contact our team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
