import BlogArticleCatalog from "../components/blog-article-catalog";
import BlogCta from "../components/blog-cta";
import BlogHero from "../components/blog-hero";
import BlogNewsletterForm from "../components/blog-newsletter-form";

export const metadata = {
  title: "CadenceOps: Kubernetes FinOps Blog (Official Site)",
  description:
    "Discover kubernetes finops blog with CadenceOps. Featuring verified standards, dedicated quality, and client care. Explore more details today.",
};

export default function BlogPage() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a]">
      <BlogHero />
      <BlogArticleCatalog />
      <BlogNewsletterForm />
      <BlogCta />
    </div>
  );
}
