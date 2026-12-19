"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { ease, fadeIn, fadeUp, scaleIn, slideLeft, slideRight } from "@/lib/motion";

const variants = {
  up: fadeUp,
  fade: fadeIn,
  scale: scaleIn,
  left: slideLeft,
  right: slideRight,
} satisfies Record<string, Variants>;

// Animates an element the first time it scrolls into view.
// variant: "up" (default), "fade", "scale" (for images), "left" or "right" (for side-by-side columns).
export default function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: keyof typeof variants;
}) {
  return (
    <motion.div
      className={className}
      variants={variants[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.16, margin: "0px 0px -48px 0px" }}
      transition={{ delay, duration: 0.68, ease }}
    >
      {children}
    </motion.div>
  );
}
