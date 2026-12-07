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

function openQuote(ctaLabel: string, mode: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { mode, ctaLabel } })
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const siteName = siteConfig.header?.siteName ?? "CadenceOps";

  return (
    <header className="sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-background)]/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
          aria-label={`${siteName} home`}
        >
          <img
            src="/assets/brand/logo.png"
            alt={`${siteName} logo`}
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        {/* Center nav */}
        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center gap-x-5 gap-y-1.5 lg:flex"
        >
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] ${
                  active
                    ? "text-[var(--color-primary)] underline underline-offset-8 decoration-2"
                    : "text-[var(--color-foreground)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA cluster */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() =>
              openQuote(
                "Start a free cluster audit",
                "quote"
              )
            }
            className="shrink-0 whitespace-nowrap rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-contrast)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            Start a free cluster audit
          </button>
          <button
            type="button"
            onClick={() =>
              openQuote(
                "Book a technical architecture demo",
                "demo"
              )
            }
            className="shrink-0 whitespace-nowrap rounded-lg border border-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            Book a technical architecture demo
          </button>
        </div>

        {/* Mobile drawer toggle */}
        <button
          type="button"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          onClick={() => setDrawerOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-foreground)] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          {drawerOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div
          id="mobile-drawer"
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
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[var(--color-foreground)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openQuote("Start a free cluster audit", "quote");
                }}
                className="w-full whitespace-nowrap rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                Start a free cluster audit
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openQuote("Book a technical architecture demo", "demo");
                }}
                className="w-full whitespace-nowrap rounded-lg border border-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                Book a technical architecture demo
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
