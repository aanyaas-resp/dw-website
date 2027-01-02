"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// Pink panel with pulsing dots. After a short beat it slides off to the LEFT (right-to-left reveal).
export default function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      // Storage can be blocked (private mode); the intro still plays once.
    }
    if (seen) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => setShow(false), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-pink-brand"
          initial={{ x: 0 }}
          exit={{ x: "-100%", transition: { duration: 0.9, ease: [0.77, 0, 0.18, 1] } }}
        >
          <div className="flex gap-4">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-4 w-4 rounded-full bg-zinc-800"
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
