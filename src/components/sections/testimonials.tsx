"use client";

import { Quote } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { testimonials } from "@/lib/site-data";

export function Testimonials() {
  return (
    <section id="reviews" className="section-shell min-h-0">
      <div className="section-inner">
        <Reveal className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <span className="eyebrow">Reputation</span>
            <h2 className="mt-6 text-[clamp(3rem,6vw,6.2rem)] font-black uppercase leading-[0.86] tracking-[-0.07em]">
              Trusted where polish <span className="gold-text">matters</span>.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/66">
            The brand works across private businesses, print partners, institutions,
            and NGOs, with a focus on clarity, consistency, and professional delivery.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.quote} delay={index * 0.08}>
              <SpotlightCard className="h-full p-7">
                <Quote className="size-8 fill-[var(--gold)] text-[var(--gold)]" />
                <p className="mt-8 text-xl leading-8 text-white/76">
                  “{testimonial.quote}”
                </p>
                <div className="mt-10 border-t border-white/10 pt-5">
                  <p className="font-black uppercase tracking-[0.18em] text-white">
                    {testimonial.person}
                  </p>
                  <p className="mt-2 text-sm text-white/46">{testimonial.context}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
