import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import {
  GeneratedImage_a53_blog__product_grid_1,
  GeneratedImage_a53_blog__product_grid_2,
  GeneratedImage_a53_blog__product_grid_3,
} from "../../components/generated-assets";

export default function BlogArticleCatalog() {
  return (
    <section
      id="article-grid"
      aria-labelledby="article-grid-heading"
      className="w-full bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
          Latest posts
        </p>
        <h2
          id="article-grid-heading"
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
        >
          Explore Kubernetes FinOps Blog
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-slate-600">
          Practical guides from engineers cutting container spend without
          sacrificing reliability.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          <div className="aspect-[16/10] min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <GeneratedImage_a53_blog__product_grid_1 className="h-full w-full object-cover" />
          </div>
          <div className="aspect-[16/10] min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <GeneratedImage_a53_blog__product_grid_2 className="h-full w-full object-cover" />
          </div>
          <div className="aspect-[16/10] min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <GeneratedImage_a53_blog__product_grid_3 className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
