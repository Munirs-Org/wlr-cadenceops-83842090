import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

type CellValue = boolean | string;

type Capability = {
  label: string;
  values: [CellValue, CellValue, CellValue];
};

const capabilities: Capability[] = [
  {
    label: "Cluster cost visibility",
    values: [true, true, true],
  },
  {
    label: "Automated container rightsizing",
    values: [true, true, true],
  },
  {
    label: "Workload autoscaling policies",
    values: [false, true, true],
  },
  {
    label: "GPU & spot instance orchestration",
    values: [false, true, true],
  },
  {
    label: "FinOps spend governance & budgets",
    values: [false, false, true],
  },
  {
    label: "API & CI/CD integration access",
    values: ["Read-only", true, true],
  },
  {
    label: "Dedicated FinOps architect review",
    values: [false, false, true],
  },
];

const plans = ["Starter", "Growth", "Enterprise"] as const;

function Cell({ value }: { value: CellValue }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1.5 text-slate-900">
        <Check aria-hidden="true" className="h-4 w-4 text-blue-700" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-1.5 text-slate-400">
        <Minus aria-hidden="true" className="h-4 w-4" />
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
      className="wlr-bg-editorial-rules w-full bg-white py-20 md:py-28"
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
          <p className="mt-3 text-sm text-slate-600">
            Cost visibility, rightsizing, autoscaling, GPU and spot
            orchestration, FinOps governance, and API access across all tiers.
          </p>
        </div>

        {/* Desktop comparison table */}
        <div className="mt-12 hidden md:block">
          <div className="mx-auto max-w-5xl">
            <div
              role="table"
              aria-label="Plan capability comparison"
              className="grid grid-cols-[2fr_1fr_1fr_1fr] border-y border-slate-200"
            >
              {/* Header row */}
              <div role="row" className="col-span-4 grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-slate-200">
                <div role="columnheader" className="py-4 pr-4 text-sm font-medium uppercase tracking-widest text-slate-500">
                  Capability
                </div>
                {plans.map((plan) => (
                  <div
                    key={plan}
                    role="columnheader"
                    className="py-4 text-center text-sm font-semibold text-slate-900"
                  >
                    {plan}
                  </div>
                ))}
              </div>

              {/* Capability rows */}
              {capabilities.map((cap) => (
                <div
                  key={cap.label}
                  role="row"
                  className="col-span-4 grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-slate-200 transition-colors hover:bg-slate-50"
                >
                  <div role="cell" className="py-4 pr-4 text-sm text-slate-700">
                    {cap.label}
                  </div>
                  {cap.values.map((value, i) => (
                    <div key={i} role="cell" className="flex items-center justify-center py-4">
                      <Cell value={value} />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-slate-600">
              Operating a large cluster fleet? Volume pricing and custom
              architecture demos available.
            </p>

            <div className="mt-6">
              <Button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-800 rounded-lg"
              >
                Book a technical architecture demo
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile stacked plan summaries */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:hidden">
          {plans.map((plan, planIndex) => (
            <div
              key={plan}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h3 className="text-base font-semibold text-slate-900">{plan}</h3>
              <ul className="mt-3 space-y-2">
                {capabilities.map((cap) => (
                  <li
                    key={cap.label}
                    className="flex items-start justify-between gap-3 text-sm"
                  >
                    <span className="text-slate-600">{cap.label}</span>
                    <Cell value={cap.values[planIndex]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-2">
            <Button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-800 rounded-lg whitespace-nowrap"
            >
              Book a technical architecture demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
