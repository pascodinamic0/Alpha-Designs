"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { processSteps, toolStack } from "@/lib/site-data";

export function Process() {
  return (
    <section id="process" className="section-shell">
      <div className="section-inner">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="eyebrow">Tools and Process</span>
          <h2 className="text-balance mt-6 text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">
            A precise system for <span className="gold-text">premium output</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="relative h-full">
                  {index < processSteps.length - 1 ? (
                    <div className="absolute left-[calc(100%-1rem)] top-10 hidden h-px w-10 bg-gradient-to-r from-[var(--gold)]/60 to-transparent lg:block" />
                  ) : null}
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <Icon className="size-6 text-[var(--gold)]" />
                      <span className="font-display text-4xl italic text-white/16">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-12 text-2xl font-black uppercase tracking-[-0.04em]">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/62">{step.copy}</p>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-8">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#12010a]/50 p-6 md:p-10">
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,184,103,0.16),transparent_42%)]"
              animate={{ opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative flex flex-wrap gap-3">
              {toolStack.map((tool, index) => (
                <motion.span
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-3 text-sm font-bold text-white/72"
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.035, duration: 0.45 }}
                  whileHover={{
                    y: -4,
                    color: "var(--gold)",
                    borderColor: "rgba(244,184,103,0.38)",
                  }}
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
