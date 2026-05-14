"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  glow?: string;
};

export function SpotlightCard({
  children,
  className,
  glow = "rgba(245, 178, 90, 0.18)",
}: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    <motion.div
      className={cn("spotlight-card group relative overflow-hidden", className)}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      style={{
        background: useMotionTemplate`radial-gradient(480px circle at ${mouseX}px ${mouseY}px, ${glow}, transparent 42%), rgba(255,255,255,0.045)`,
      }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
