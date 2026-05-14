"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { capabilities, brandStats } from "@/lib/site-data";

export function Hero() {
  const { scrollYProgress } = useScroll();
  const portraitY = useTransform(scrollYProgress, [0, 0.22], [0, 80]);
  const glowScale = useTransform(scrollYProgress, [0, 0.22], [1, 1.25]);

  return (
    <section id="home" className="section-shell flex items-center pt-32">
      <div className="section-inner grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative z-10">
          <Reveal>
            <span className="eyebrow">Crimson Precision Studio</span>
          </Reveal>

          <div className="mt-8 overflow-hidden">
            <motion.h1
              className="text-balance text-[clamp(4rem,10vw,9.5rem)] font-black uppercase leading-[0.82] tracking-[-0.08em]"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.18 } },
              }}
            >
              {["Meet", "Alpha", "Designs"].map((word, index) => (
                <motion.span
                  key={word}
                  className={index === 1 ? "gold-text block" : "block"}
                  variants={{
                    hidden: { y: 120, opacity: 0, filter: "blur(18px)" },
                    visible: {
                      y: 0,
                      opacity: 1,
                      filter: "blur(0px)",
                      transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          <Reveal delay={0.35}>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 md:text-xl">
              Founder-led graphic design for brands, campaigns, and print systems
              that need to look instantly credible, memorable, and launch-ready.
            </p>
          </Reveal>

          <Reveal delay={0.5} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="#projects">View Work</MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Start a Project
            </MagneticButton>
          </Reveal>

          <Reveal delay={0.65} className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
            {brandStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-md"
              >
                <div className="font-display text-3xl italic text-[var(--gold)]">
                  {stat.value}
                </div>
                <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.16em] text-white/56">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>
        </div>

        <motion.div className="relative min-h-[640px] lg:min-h-[760px]" style={{ y: portraitY }}>
          <motion.div
            className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)]/20 blur-3xl"
            style={{ scale: glowScale }}
          />
          <motion.div
            className="glass-shell absolute inset-x-0 top-8 overflow-hidden rounded-[2.75rem] p-3"
            initial={{ opacity: 0, rotateX: 18, y: 80 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative overflow-hidden rounded-[2.1rem] bg-[#16020b]">
              <Image
                src="/brand/alpha-hero.jpeg"
                alt="Alpha Designs founder portrait from the reference direction"
                width={1024}
                height={1024}
                priority
                className="h-[560px] w-full object-cover object-center opacity-75 grayscale contrast-125 saturate-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16020b] via-transparent to-transparent" />
              <div className="dotted-frame" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/10 bg-black/30 p-5 backdrop-blur-xl">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--gold)]">
                  Professional Graphic Designer
                </p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Print discipline. Digital energy. Brand systems that feel precise.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="absolute -bottom-3 left-0 right-0 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] py-3 backdrop-blur-xl">
            <div className="project-marquee flex w-max gap-8 whitespace-nowrap text-xs font-black uppercase tracking-[0.24em] text-white/46">
              {[...capabilities, ...capabilities].map((item, index) => {
                const Icon = item.icon;
                return (
                  <span key={`${item.label}-${index}`} className="flex items-center gap-2">
                    <Icon className="size-4 text-[var(--gold)]" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
