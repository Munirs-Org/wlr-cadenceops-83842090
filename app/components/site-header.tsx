"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Platform", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];

const ctaLabel =
  "Start a free cluster audit or book a technical architecture demo";

function openQuote() {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: { mode: "demo", ctaLabel },
    })
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className="sticky top-0 z-50 isolate w-full border-b border-[var(--border)] bg-[#f8fafc]/90 backdrop-blur supports-[backdrop-filter]:bg-[#f8fafc]/80"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 rounded-md"
          aria-label="CadenceOps home"
        >
          <img
            src={siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="CadenceOps logo"
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">CadenceOps</span>
        </Link>

        {/* Centered nav (desktop) — in normal flow so it can never sit
            underneath the CTA pills */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex min-w-0 items-center"
        >
          <ul className="flex items-center gap-1">
            {navItems.map((item, i) => (
              <li key={item.href} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--border)]"
                  />
                )}
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`whitespace-nowrap rounded-md px-2 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
                    pathname === item.href
                      ? "text-[var(--foreground)] underline underline-offset-4 decoration-[var(--primary)]"
                      : "text-[var(--foreground)] hover:text-[var(--primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA group (desktop) */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={openQuote}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </button>
          <button
            type="button"
            onClick={openQuote}
            className="hidden whitespace-nowrap rounded-full border border-[var(--primary)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 xl:inline-flex"
          >
            Book a technical architecture demo
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--foreground)] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[var(--border)] bg-[#f8fafc] px-4 pb-6 pt-3 sm:px-6"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`block rounded-md px-3 py-3 text-base font-medium ${
                      pathname === item.href
                        ? "text-[var(--primary)]"
                        : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={openQuote}
              className="inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
            <button
              type="button"
              onClick={openQuote}
              className="inline-flex w-full items-center justify-center rounded-full border border-[var(--primary)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
