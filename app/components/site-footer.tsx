import Link from "next/link";
import { siteConfig } from "../../site-config";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full border-t border-[#cbd5e1] bg-[#f1f5f9]">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="CadenceOps logo"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">CadenceOps</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold text-[#0f172a]">Navigation</h2>
            <ul className="mt-4 space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#0f172a]/80 transition-colors hover:text-[#1d4ed8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold text-[#0f172a]">Contact</h2>
            <ul className="mt-4 space-y-3">
              {contact?.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                    className="text-sm text-[#0f172a]/80 transition-colors hover:text-[#1d4ed8]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm text-[#0f172a]/80 transition-colors hover:text-[#1d4ed8]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Address / service areas */}
          <div>
            <h2 className="text-sm font-semibold text-[#0f172a]">Contact us</h2>
            <div className="mt-4 space-y-2 text-sm text-[#0f172a]/80">
              {contact?.address ? <p>{contact.address}</p> : null}
              {contact?.hours ? <p>{contact.hours}</p> : null}
              {contact?.serviceAreas ? <p>{contact.serviceAreas}</p> : null}
              {!contact?.address && !contact?.hours && !contact?.serviceAreas ? (
                <p>
                  Reach the team through the{" "}
                  <Link
                    href="/contact"
                    className="text-[#1d4ed8] underline-offset-2 hover:underline"
                  >
                    contact form
                  </Link>
                  .
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#cbd5e1] pt-6">
          <p className="text-xs text-[#0f172a]/70">
            {siteConfig.footer?.legal ??
              "© 2026 CadenceOps. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
