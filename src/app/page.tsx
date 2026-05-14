import { BackgroundField } from "@/components/background-field";
import { CursorAura } from "@/components/cursor-aura";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyAlpha } from "@/components/sections/why-alpha";

export default function Home() {
  return (
    <>
      <BackgroundField />
      <CursorAura />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <WhyAlpha />
        <Projects />
        <Process />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
