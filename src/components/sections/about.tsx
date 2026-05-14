"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";

const storyLines = [
  "Alex Thuranira, professionally known as Alpha Designs, is a passionate creative graphic designer with deep experience across design and print production.",
  "The studio works with printing companies, real estate agencies, private businesses, government institutions, and NGOs, shaping communication that is clear, polished, and ready to move.",
  "Every project is treated as a chance to create something meaningful: strategy-led, visually compelling, professionally prepared, and built to leave a strong impression.",
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="section-inner grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal className="relative">
          <SpotlightCard className="p-4">
            <div className="relative overflow-hidden rounded-[1.6rem]">
              <Image
                src="/brand/alpha-about.jpeg"
                alt="About Alpha Designs reference composition"
                width={1024}
                height={1024}
                className="h-[620px] w-full object-cover opacity-80 grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#16010b] via-transparent to-[rgba(244,184,103,0.12)]" />
              <motion.div
                className="absolute left-6 top-6 rounded-full border border-[var(--gold)]/35 bg-[var(--gold)]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[var(--gold)]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                Founder-led
              </motion.div>
            </div>
          </SpotlightCard>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">About the studio</span>
            <h2 className="text-balance mt-6 text-[clamp(3rem,6vw,6.8rem)] font-black uppercase leading-[0.86] tracking-[-0.06em]">
              Design with <span className="gold-text">print-grade</span> discipline.
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5">
            {storyLines.map((line, index) => (
              <Reveal key={line} delay={index * 0.08}>
                <p className="max-w-3xl text-lg leading-8 text-white/68">{line}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28} className="mt-10 grid gap-4 md:grid-cols-3">
            {["Brand identity", "Campaign design", "Pre-press artwork"].map((label, index) => (
              <div
                key={label}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-5"
              >
                <div className="font-display text-5xl italic text-[var(--gold)]">
                  0{index + 1}
                </div>
                <p className="mt-5 text-sm font-black uppercase tracking-[0.18em] text-white/70">
                  {label}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
