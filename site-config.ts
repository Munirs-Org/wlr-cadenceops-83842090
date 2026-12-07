/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "CadenceOps",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Features","href":"/features"},{"label":"Pricing","href":"/pricing"},{"label":"Case Studies","href":"/case-studies"},{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Start a free cluster audit or book a technical architecture demo","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"+1 (415) 555-0194","email":"hello@cadenceops.io"},
    headerBackground: "#f8fafc",
    navAlignment: "center",
  },
  footer: {
    siteName: "CadenceOps",
    columns: [{"title":"Platform","links":[{"label":"Features","href":"/features"},{"label":"Pricing","href":"/pricing"}]},{"title":"Resources","links":[{"label":"Case Studies","href":"/case-studies"},{"label":"Blog","href":"/blog"},{"label":"FAQ","href":"/faq"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#f1f5f9",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"phone":"+1 (415) 555-0194","email":"hello@cadenceops.io"},
    legal: "© 2026 CadenceOps. All rights reserved.",
  },
};
