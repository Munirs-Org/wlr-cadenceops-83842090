import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogArticleCatalog() {
  return (
    <section
      id="article-grid"
      aria-labelledby="article-grid-heading"
      className="w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
          Latest posts
        </p>
        <h2
          id="article-grid-heading"
          className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
        >
          Explore Kubernetes FinOps Blog
        </h2>
        <p className="mt-4 max-w-[65ch] text-sm text-slate-600">
          Practical guides from engineers cutting container spend without
          sacrificing reliability.
        </p>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
