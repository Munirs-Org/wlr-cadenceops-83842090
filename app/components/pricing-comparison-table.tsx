import Link from "next/link";
import { Check, Minus } from "lucide-react";

type Cell = boolean | string;

type Row = {
  label: string;
  values: [Cell, Cell, Cell];
};

const plans = ["Starter", "Growth", "Enterprise"] as const;

const rows: Row[] = [
  { label: "Cluster cost visibility", values: [true, true, true] },
  { label: "Container rightsizing", values: [true, true, true] },
  { label: "Workload autoscaling", values: [false, true, true] },
  { label: "GPU & spot orchestration", values: [false, true, true] },
  { label: "FinOps governance policies", values: [false, false, true] },
  { label: "API & CLI access", values: ["Read-only", "Full", "Full + webhooks"] },
  { label: "Support", values: ["Email", "Priority", "Dedicated engineer"] },
];

function CellValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2">
        <Check aria-hidden="true" className="h-4 w-4 text-[#1d4ed8]" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2">
        <Minus aria-hidden="true" className="h-4 w-4 text-slate-400" />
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
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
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
            Cost visibility, rightsizing, autoscaling, GPU and spot orchestration,
            FinOps governance, and API access across all tiers.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] max-w-5xl mx-auto border-collapse text-left">
            <caption className="sr-only">
              Feature comparison across the Starter, Growth, and Enterprise plans
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th
                  scope="col"
                  className="py-4 pr-6 text-sm font-medium uppercase tracking-widest text-slate-500"
                >
                  Capability
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan}
                    scope="col"
                    className="py-4 px-4 text-sm font-semibold text-slate-900"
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
                  className="border-b border-[var(--border)] transition-colors hover:bg-slate-50"
                >
                  <th
                    scope="row"
                    className="py-4 pr-6 text-sm font-medium text-slate-900"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={plans[i]} className="py-4 px-4">
                      <CellValue value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 max-w-5xl mx-auto">
          <p className="text-sm text-slate-600">
            Operating a large cluster fleet? Volume pricing and custom architecture
            demos available.
          </p>
          <div className="mt-6">
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Prefer to talk it through first?{" "}
            <Link
              href="/contact"
              className="font-medium text-[var(--primary)] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Contact the CadenceOps team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
