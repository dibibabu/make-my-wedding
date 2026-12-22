"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { buttonPrimary, container } from "./styles";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

const navLinkClass =
  "border-b border-transparent pb-1 font-body text-label-lg font-medium text-on-surface-variant transition-colors duration-200 ease-out hover:border-champagne hover:text-charcoal";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-ivory/95 backdrop-blur-sm">
      <div className={`${container} flex h-20 items-center justify-between gap-6`}>
        <Link
          href="/"
          className="font-display text-headline-md md:text-headline-lg font-medium text-charcoal transition-opacity duration-200 hover:opacity-80"
        >
          Make My Wedding
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/login"
            className="font-body text-label-lg font-medium text-charcoal transition-opacity duration-200 hover:opacity-75"
          >
            Log in
          </Link>
          <Link href="/register" className={`${buttonPrimary} px-6 py-2`}>
            Create your wedding
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-10 items-center justify-center rounded-md border border-outline bg-panel text-charcoal transition-colors duration-200 hover:border-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne md:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="size-5" />
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-outline-variant bg-ivory md:hidden">
          <nav aria-label="Mobile" className={`${container} flex flex-col gap-1 py-4`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="py-3 font-body text-body-lg text-charcoal"
              >
                {link.label}
              </a>
            ))}
            <Link href="/login" onClick={close} className="py-3 font-body text-body-lg text-charcoal">
              Log in
            </Link>
            <Link href="/register" onClick={close} className={`${buttonPrimary} mt-2 px-6 py-3`}>
              Create your wedding
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
