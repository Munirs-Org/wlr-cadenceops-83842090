import Link from "next/link";
import { siteConfig } from "../../site-config";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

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

  return (
    <footer className="w-full border-t border-[#e2e8f0] bg-[#f1f5f9]">
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-12">
          {/* Brand block */}
          <div className="min-w-0 lg:max-w-xs">
            <Link href="/" className="inline-flex items-center" aria-label="CadenceOps home">
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="CadenceOps"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">CadenceOps</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#0f172a]/70">
              Automated Kubernetes cost visibility, rightsizing, and FinOps
              governance for platform engineering teams.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-12">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="min-w-0">
                <h2 className="text-sm font-semibold text-[#0f172a]">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#0f172a]/70 transition-colors hover:text-[#1d4ed8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Contact column (far right) */}
          <div className="min-w-0 lg:max-w-xs">
            <h2 className="text-sm font-semibold text-[#0f172a]">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#0f172a]/70">
              {contact?.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                    className="whitespace-nowrap transition-colors hover:text-[#1d4ed8]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li className="min-w-0">
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-words transition-colors hover:text-[#1d4ed8]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.address ? <li className="min-w-0">{contact.address}</li> : null}
              {contact?.hours ? <li className="min-w-0">{contact.hours}</li> : null}
              {contact?.serviceAreas ? (
                <li className="min-w-0">{contact.serviceAreas}</li>
              ) : null}
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-12 border-t border-[#e2e8f0] pt-6">
          <p className="text-xs text-[#0f172a]/60">
            {siteConfig.footer?.legal ?? "© 2026 CadenceOps. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
