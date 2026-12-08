import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogArticleCatalog from "../components/blog-article-catalog";
import BlogNewsletterForm from "../components/blog-newsletter-form";
import BlogCta from "../components/blog-cta";

export const metadata: Metadata = {
  title: "CadenceOps: Kubernetes FinOps Blog (Official Site)",
  description:
    "Discover kubernetes finops blog with CadenceOps. Featuring verified standards, dedicated quality, and client care. Explore more details today.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogArticleCatalog />
      <BlogNewsletterForm />
      <BlogCta />
    </>
  );
}
