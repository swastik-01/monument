"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const NAV_LINKS = [
  { label: "Platform", href: "/platform" },
  { label: "Simulator", href: "/#simulator" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
];

export function MonumentNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-navy/12 bg-parchment/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="MONUMENT Financial Home"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-navy font-mono text-xs font-bold text-parchment">
              M
            </span>
            <span className="text-lg font-semibold tracking-[-0.02em] text-navy">
              MONUMENT
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-steel-blue"
                      : "text-slate-blue hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#onboarding"
              className="hidden rounded-sm bg-navy px-4 py-2 text-xs font-medium tracking-wide text-parchment transition-colors hover:bg-steel-blue sm:inline-flex"
            >
              Request Treasury Demo
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="monument-mobile-drawer"
              aria-label={open ? "Close Menu" : "Open Menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-navy/20 text-navy md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="monument-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-parchment px-6 pb-8 pt-24 text-navy md:hidden"
          >
            <nav className="flex flex-col divide-y divide-navy/12 border-t border-navy/12">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-5 text-2xl font-medium tracking-tight text-navy hover:text-steel-blue"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#onboarding"
                onClick={() => setOpen(false)}
                className="py-5 text-2xl font-medium tracking-tight text-steel-blue"
              >
                Request Treasury Demo
              </Link>
            </nav>

            <div className="rounded-sm border border-navy/15 bg-ledger p-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-blue">
              MONUMENT TREASURY · CONCEPTUAL INSTITUTIONAL FINTECH PLATFORM
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
