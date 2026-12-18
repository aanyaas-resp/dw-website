"use client";

import { motion } from "motion/react";
import MagneticButton from "@/components/motion/MagneticButton";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Pink panel on the right edge, as in the reference. */}

      <div className="relative mx-auto max-w-[1280px] px-5 pb-24 pt-12 sm:px-8 sm:pb-20 sm:pt-8 md:pt-14">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="font-serif text-2xl italic text-pink-brand sm:text-3xl md:text-4xl"
        >
          The World is Yours.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.8 }}
          className="mt-4 font-sans text-2xl font-light leading-[1.2] text-zinc-900 sm:mt-2 sm:text-4xl sm:leading-[1.1] md:text-[46px]"
        >
          <span className="font-serif text-4xl font-semibold italic sm:text-5xl md:text-6xl">Digital World</span>{" "}
          multi-disciplinary team blossoms with
          <br className="hidden md:block" />
          creativity &amp; expertise in <span className="font-serif italic">design, strategy &amp; technology</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-zinc-700 sm:mt-6"
        >
          Beyond borders and time zones, we partner with brands worldwide to create meaningful digital experiences and drive impactful growth.
        </motion.p>

        <MagneticButton>
          <motion.a
            href="#work"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-10 inline-block rounded-full bg-pink-brand px-8 py-3 font-serif text-xl italic text-white shadow-md sm:mt-10 sm:px-10 sm:py-3.5 sm:text-2xl"
          >
            Our Work
          </motion.a>
        </MagneticButton>
      </div>
    </section>
  );
}
