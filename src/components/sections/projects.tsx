"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { projectGroups } from "@/lib/site-data";

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="section-inner">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <Reveal>
            <span className="eyebrow">Selected Work</span>
            <h2 className="text-balance mt-6 text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">
              Proof that <span className="gold-text">travels</span> from screen to print.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-2xl text-lg leading-8 text-white/66">
              The reference carousel becomes a premium case-study wall: high-contrast
              artifacts, cinematic crops, and brand-system storytelling that makes the
              work feel bigger than individual posts.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6">
          {projectGroups.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <SpotlightCard className="grid overflow-hidden p-3 lg:grid-cols-[0.92fr_1.08fr]">
                <motion.div
                  className="relative min-h-[360px] overflow-hidden rounded-[1.55rem] bg-black/20"
                  whileHover="hover"
                >
                  <motion.div
                    variants={{ hover: { scale: 1.06 } }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} portfolio reference`}
                      width={1024}
                      height={1024}
                      className="h-full min-h-[360px] w-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-[rgba(244,184,103,0.1)]" />
                  <div className="dotted-frame" />
                </motion.div>

                <div className="flex min-h-[360px] flex-col justify-between p-6 md:p-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-white/52">
                        {project.type}
                      </span>
                      <span className="font-display text-lg italic text-[var(--gold)]">
                        {project.accent}
                      </span>
                    </div>
                    <h3 className="mt-8 text-[clamp(2.6rem,5vw,5.4rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">
                      {project.title}
                    </h3>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-white/66">
                      {project.copy}
                    </p>
                  </div>

                  <div className="mt-10 flex flex-wrap gap-3">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full bg-[var(--gold)]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[var(--gold)]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
