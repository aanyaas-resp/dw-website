"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFine() {
  return window.matchMedia("(pointer: fine)").matches;
}

// Colorful star that eases behind the mouse and grows over interactive elements.
export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribePointer, getPointerFine, () => false);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const interactive = "a, button, input, textarea, select, label, [role='button']";
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(interactive)) setHover(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(interactive)) setHover(false);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [enabled, mx, my]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[200]"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.span
        className="block h-3.5 w-3.5 rounded-full bg-ink"
        animate={{
          scale: hover ? 2.6 : 1,
          opacity: hover ? 0.35 : 1,
          y: [0, -5, 0],
        }}
        transition={{
          scale: { type: "spring", stiffness: 300, damping: 20 },
          opacity: { duration: 0.2 },
          y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
        }}
      />
    </motion.div>
  );
}
