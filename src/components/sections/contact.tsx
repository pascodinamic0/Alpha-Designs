"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { contactLinks } from "@/lib/site-data";

export function Contact() {
  return (
    <section id="contact" className="section-shell flex items-center pb-10">
      <div className="section-inner">
        <SpotlightCard className="relative overflow-hidden p-4 md:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_12%,rgba(244,184,103,0.24),transparent_36%),radial-gradient(circle_at_82%_76%,rgba(225,29,72,0.2),transparent_34%)]" />
          <div className="relative grid gap-8 overflow-hidden rounded-[1.7rem] bg-[#12020a]/45 p-6 md:p-10 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative z-10">
              <Reveal>
                <span className="eyebrow">Reach Me</span>
                <h2 className="text-balance mt-6 text-[clamp(3.5rem,8vw,8rem)] font-black uppercase leading-[0.84] tracking-[-0.08em]">
                  Let’s make the next brand asset feel{" "}
                  <span className="gold-text">elite</span>.
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68">
                  Bring the goal, audience, and deadline. Alpha Designs will shape
                  the visual direction, hierarchy, and final production files.
                </p>
              </Reveal>
              <Reveal delay={0.22} className="mt-9 flex flex-col gap-4 sm:flex-row">
                <MagneticButton href="https://wa.me/254757274242">
                  Book via WhatsApp
                </MagneticButton>
                <MagneticButton href="mailto:alekie.thuranira2@gmail.com" variant="secondary">
                  Email Brief
                </MagneticButton>
              </Reveal>

              <div className="mt-12 grid gap-3 sm:grid-cols-2">
                {contactLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <Reveal key={link.href} delay={0.28 + index * 0.05}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-[var(--gold)]/35 hover:bg-[var(--gold)]/10"
                      >
                        <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-[var(--gold)] transition group-hover:scale-105">
                          <Icon className="size-5" />
                        </span>
                        <span>
                          <span className="block text-xs font-black uppercase tracking-[0.18em] text-white/42">
                            {link.label}
                          </span>
                          <span className="mt-1 block text-sm font-bold text-white/78">
                            {link.value}
                          </span>
                        </span>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <motion.div
              className="relative min-h-[520px] overflow-hidden rounded-[1.5rem] border border-white/10"
              initial={{ opacity: 0, y: 60, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src="/brand/contact.jpeg"
                alt="Alpha Designs contact reference"
                width={1024}
                height={1024}
                className="h-full w-full object-cover opacity-80 grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#100108] via-transparent to-transparent" />
              <div className="dotted-frame" />
              <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-black/35 p-5 backdrop-blur-xl">
                <p className="font-display text-3xl italic text-[var(--gold)]">
                  Always bring it out.
                </p>
                <p className="mt-2 text-sm text-white/62">
                  Brand clarity, campaign energy, and final files ready to move.
                </p>
              </div>
            </motion.div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
