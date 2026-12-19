"use client";

import Image from "next/image";
import { motion } from "motion/react";
import MagneticButton from "@/components/motion/MagneticButton";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[420px] items-center overflow-hidden bg-white sm:min-h-[450px]">
      <Image
        src="/images/about/earth-outline.webp"
        alt=""
        aria-hidden="true"
        width={768}
        height={768}
        className="pointer-events-none absolute -bottom-14 left-0 h-40 w-40 object-contain opacity-[0.08] sm:bottom-0 sm:left-[4%] sm:h-48 sm:w-48"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-14 sm:px-10 md:px-14">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="font-serif text-2xl font-bold text-pink-brand sm:text-[27px]"
        >
          The World is Yours.
        </motion.p>
        <br />
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-1 max-w-[980px] text-[26px] font-light leading-[1.16] text-zinc-900 sm:text-4xl md:text-[42px]"
        >
          <span className="font-serif text-[1.25em] font-medium">Digital <i className="font-bold">World</i></span>{" "}
          multi-disciplinary team blossoms with creativity &amp; expertise in{" "}
          <span className="font-serif font-bold italic"> design, strategy, &amp; technology</span>
        </motion.h1>
        <br />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 max-w-[980px] font-serif text-[15px] leading-relaxed text-zinc-800 sm:text-[17px]"
        >
          Beyond borders and time zones, we partner with brands worldwide to create meaningful digital
          experiences and drive impactful growth.
        </motion.p>
        <MagneticButton>
          <motion.a
            href="#work"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex rounded-full bg-pink-brand px-5 py-2 font-serif text-2xl font-bold italic text-white sm:mt-12 sm:text-[28px]"
          >
            Our Work
          </motion.a>
        </MagneticButton>
      </div>
    </section>
  );
}
