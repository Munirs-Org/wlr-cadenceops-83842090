"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function openQuote(ctaLabel: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: { mode: "demo", ctaLabel },
    })
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-background)]/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
          aria-label="CadenceOps home"
        >
          <img
            src={siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="CadenceOps logo"
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">CadenceOps</span>
        </Link>

        {/* Center nav */}
        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center gap-x-5 gap-y-1.5 lg:flex lg:flex-wrap"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-md px-1 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] ${
                  active
                    ? "text-[var(--color-primary)] underline underline-offset-4"
                    : "text-[var(--color-ink)] hover:text-[var(--color-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA cluster */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() =>
              openQuote("Start a free cluster audit")
            }
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-contrast)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] md:inline-flex"
          >
            Start a free cluster audit
          </button>
          <button
            type="button"
            onClick={() =>
              openQuote(
                "Book a technical architecture demo"
              )
            }
            className="hidden shrink-0 whitespace-nowrap rounded-lg border border-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] xl:inline-flex"
          >
            Book a technical architecture demo
          </button>

          {/* Mobile drawer toggle */}
          <button
            type="button"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] lg:hidden"
          >
            {drawerOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--color-border)] bg-[var(--color-background)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-lg px-3 py-3 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                  pathname === item.href
                    ? "bg-[var(--color-surface)] text-[var(--color-primary)]"
                    : "text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openQuote("Start a free cluster audit");
              }}
              className="mt-2 w-full whitespace-nowrap rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              Start a free cluster audit
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
