"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { useSite } from "@/components/providers/site-provider";
import { locales } from "@/data/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t, locale, setLocale } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 30));

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#stack", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact }
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "transition-all duration-500",
          scrolled ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
        )}
      >
        <div className="container flex h-[4.5rem] items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label="Nurbek Soliyev">
            <span className="flex size-10 items-center justify-center rounded-full border border-gold/50 font-display text-sm font-semibold text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
              NS
            </span>
            <span className="hidden font-display text-lg tracking-wide text-ivory sm:block">Nurbek Soliyev</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-[0.8rem] uppercase tracking-[0.18em] text-stone transition-colors hover:text-ivory after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-line p-1" role="group" aria-label="Language">
              {locales.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  aria-pressed={locale === l}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider transition-colors",
                    locale === l ? "bg-gold text-ink" : "text-stone hover:text-ivory"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            <a href="#contact" className="btn-gold hidden !px-5 !py-2.5 md:inline-flex">
              {t.nav.cta}
            </a>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-full border border-line text-ivory lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-b border-line bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container flex flex-col py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-4 font-display text-2xl text-ivory last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-4">
                {t.nav.cta}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
