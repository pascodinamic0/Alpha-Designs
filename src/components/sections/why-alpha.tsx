"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { valuePillars } from "@/lib/site-data";

export function WhyAlpha() {
  return (
    <section id="why-alpha" className="section-shell">
      <div className="section-inner">
        <Reveal className="max-w-4xl">
          <span className="eyebrow">Why Alpha</span>
          <h2 className="text-balance mt-6 text-[clamp(3rem,7vw,7.6rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">
            Designed to be <span className="gold-text">noticed</span>. Built to be trusted.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {valuePillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.1}>
                <SpotlightCard className="min-h-[360px] p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <motion.div
                        className="grid size-14 place-items-center rounded-2xl border border-[var(--gold)]/25 bg-[var(--gold)]/10 text-[var(--gold)]"
                        whileHover={{ rotate: 6, scale: 1.08 }}
                      >
                        <Icon className="size-6" />
                      </motion.div>
                      <h3 className="mt-9 text-3xl font-black uppercase leading-none tracking-[-0.04em]">
                        {pillar.title}
                      </h3>
                      <p className="mt-5 text-base leading-7 text-white/64">{pillar.copy}</p>
                    </div>
                    <div className="mt-10 h-px w-full bg-gradient-to-r from-[var(--gold)]/60 via-white/10 to-transparent" />
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.25} className="mt-8">
          <div className="glass-shell relative overflow-hidden rounded-[2rem] p-7 md:p-10">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(244,184,103,0.2),transparent_60%)]" />
            <div className="relative grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div>
                <p className="font-display text-4xl italic text-[var(--gold)]">The promise</p>
                <p className="mt-3 text-sm font-black uppercase tracking-[0.22em] text-white/44">
                  Not decoration. Communication.
                </p>
              </div>
              <p className="text-xl leading-9 text-white/72">
                The work should look premium, but more importantly it should make the
                message easier to understand, easier to remember, and easier to act on.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
