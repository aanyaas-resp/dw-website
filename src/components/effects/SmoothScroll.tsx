"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Smooth, inertial scrolling for the whole page, including in-page anchor links (#work, #about, ...).
// Lenis turns off its smoothing automatically when the visitor prefers reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      // Ease-out-expo curve: quick start, gentle landing.
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { duration: 1.2, offset: -76 }, // 76px = sticky header height
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
