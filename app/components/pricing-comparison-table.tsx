import Link from "next/link";
import { Check, Minus } from "lucide-react";

type CellValue = boolean | string;

type Row = {
  label: string;
  values: [CellValue, CellValue, CellValue];
};

const plans = ["Starter", "Growth", "Enterprise"] as const;

const rows: Row[] = [
  { label: "Cluster cost visibility", values: [true, true, true] },
  { label: "Container rightsizing recommendations", values: [true, true, true] },
  { label: "Workload autoscaling policies", values: [false, true, true] },
  { label: "GPU and spot instance orchestration", values: [false, true, true] },
  { label: "FinOps spend governance and budgets", values: [false, true, true] },
  { label: "Custom architecture review", values: [false, false, true] },
  { label: "API access and integrations", values: ["Read-only", "Full", "Full"] },
  { label: "Support", values: ["Email", "Priority", "Dedicated"] },
];

function Cell({ value }: { value: CellValue }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-[#1d4ed8]">
        <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-slate-400">
        <Minus aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="text-sm text-slate-600 tabular-nums">{value}</span>;
}

export default function PricingComparisonTable() {
  return (
    <section
      id="feature-comparison"
      aria-labelledby="feature-comparison-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Compare capabilities
          </p>
          <h2
            id="feature-comparison-heading"
            className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-[#14161a]"
          >
            What each plan includes
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Cost visibility, rightsizing, autoscaling, GPU and spot orchestration,
            FinOps governance, and API access across all tiers.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-12 hidden md:block">
          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-[#cbd5e1] pb-4">
              <div className="text-sm font-medium uppercase tracking-widest text-slate-500">
                Capability
              </div>
              {plans.map((plan) => (
                <div
                  key={plan}
                  className="text-sm font-semibold tracking-tight text-[#14161a]"
                >
                  {plan}
                </div>
              ))}
            </div>
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center border-b border-[#e2e8f0] py-4 transition-colors hover:bg-slate-50"
              >
                <div className="pr-6 text-sm font-medium text-[#14161a]">
                  {row.label}
                </div>
                {row.values.map((value, i) => (
                  <div key={i}>
                    <Cell value={value} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile stacked summaries */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:hidden">
          {plans.map((plan, planIndex) => (
            <div
              key={plan}
              className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white p-5"
            >
              <h3 className="text-base font-semibold tracking-tight text-[#14161a]">
                {plan}
              </h3>
              <ul className="mt-3 space-y-2">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-slate-600">{row.label}</span>
                    <Cell value={row.values[planIndex]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <p className="text-sm text-slate-600">
            Operating a large cluster fleet? Volume pricing and custom architecture
            demos available.{" "}
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              className="relative z-10 rounded font-medium text-[#1d4ed8] underline underline-offset-4 transition-colors hover:text-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
            {" "}or{" "}
            <Link
              href="/contact"
              className="rounded font-medium text-[#1d4ed8] underline underline-offset-4 transition-colors hover:text-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              contact the team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
