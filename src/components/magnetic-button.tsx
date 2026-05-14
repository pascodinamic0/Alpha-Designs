"use client";

import {
  motion,
  type HTMLMotionProps,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = HTMLMotionProps<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function MagneticButton({
  children,
  className,
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 190, damping: 18, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 190, damping: 18, mass: 0.45 });
  const shineX = useTransform(springX, [-24, 24], ["15%", "85%"]);

  return (
    <motion.a
      className={cn(
        "magnetic-button relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] transition-colors",
        variant === "primary"
          ? "bg-[var(--gold)] text-[#25050d]"
          : "border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.1]",
        className,
      )}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.22);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {variant === "primary" ? (
        <motion.span
          aria-hidden
          className="absolute inset-y-0 w-20 -skew-x-12 bg-white/35 blur-xl"
          style={{ left: shineX }}
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      <ArrowUpRight className="relative z-10 size-4" />
    </motion.a>
  );
}
