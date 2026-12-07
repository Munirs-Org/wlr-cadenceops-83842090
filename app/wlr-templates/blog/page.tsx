import type { Metadata } from "next";
import WlrTemplatesBlogOverview from "../../components/wlr-templates-blog-overview";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Blog by CadenceOps - Official Site",
  description:
    "Explore wlr templates/blog with CadenceOps. Serving clients with reliable cadenceops solutions and verified quality standards. Call our team now.",
  keywords: ["wlr templates/blog", "CadenceOps", "Kubernetes FinOps"],
};

export default function WlrTemplatesBlogPage() {
  return <WlrTemplatesBlogOverview />;
}