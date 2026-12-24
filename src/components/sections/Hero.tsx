"use client";

import Image from "next/image";
import { motion } from "motion/react";
import MagneticButton from "@/components/motion/MagneticButton";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden rounded-b-[25px] bg-zinc-950">
      <Image
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=85"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        quality={90}
        className="absolute inset-0 z-0 object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-zinc-950/60" />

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
          className="mt-1 max-w-[980px] text-[26px] font-light leading-[1.16] text-white sm:text-4xl md:text-[42px]"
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
          className="mt-4 max-w-[980px] font-serif text-[15px] leading-relaxed text-white/85 sm:text-[17px]"
        >
          Beyond borders and time zones, we partner with brands worldwide to create meaningful digital
          experiences and drive impactful growth.
        </motion.p>
        <MagneticButton>
          <motion.a
            href="#work"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex rounded-full bg-pink-brand px-5 py-2 font-serif text-2xl font-bold italic text-zinc-900 sm:mt-12 sm:text-[28px]"
          >
            Our Work
          </motion.a>
        </MagneticButton>
      </div>
    </section>
  );
}
