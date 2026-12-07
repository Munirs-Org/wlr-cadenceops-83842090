import Link from "next/link";
import { siteConfig } from "../../site-config";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const logoSrc = siteConfig.footer?.logoImageSrc || "/assets/brand/logo.png";

  return (
    <footer className="w-full border-t border-[#cbd5e1] bg-[#f1f5f9]">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="CadenceOps home"
            >
              <img
                src={logoSrc}
                alt="CadenceOps"
                loading="eager"
                decoding="sync"
                className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
              />
              <span className="sr-only">CadenceOps</span>
            </Link>
            {contact?.phone ? (
              <p className="mt-4 text-sm text-[#0f172a]">
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className="tabular-nums hover:text-[#1d4ed8]"
                >
                  {contact.phone}
                </a>
              </p>
            ) : null}
            {contact?.email ? (
              <p className="mt-1 text-sm text-[#0f172a]">
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#1d4ed8]"
                >
                  {contact.email}
                </a>
              </p>
            ) : null}
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h2 className="text-sm font-semibold text-[#0f172a]">
                {col.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#334155] transition-colors hover:text-[#1d4ed8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-[#cbd5e1] pt-6">
          <p className="text-xs text-[#475569]">
            © 2026 CadenceOps. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
