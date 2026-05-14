"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.12, 0.28, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      className="fixed left-1/2 top-4 z-50 w-[min(calc(100%-1.5rem),980px)] -translate-x-1/2"
      initial={{ opacity: 0, y: -24, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="glass-shell flex items-center justify-between gap-3 rounded-full px-3 py-2">
        <a
          href="#home"
          className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-black uppercase tracking-[0.24em] text-white"
        >
          <span className="grid size-7 place-items-center rounded-full border border-[var(--gold)]/50 bg-[var(--gold)]/15 text-[var(--gold)]">
            AD
          </span>
          <span className="hidden sm:inline">Alpha Designs</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const sectionId = item.href.slice(1);
            const isActive = active === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                  isActive ? "text-[#25050d]" : "text-white/68 hover:text-white",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-full bg-[var(--gold)]"
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
        >
          Start
        </a>
      </nav>
    </motion.header>
  );
}
