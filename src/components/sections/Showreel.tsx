"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Reveal from "../motion/Reveal";

export default function Showreel() {
  return <section aria-label="Agency showreel" className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-zinc-900 sm:min-h-[440px]">
    <Image src="/images/work/showreel-bg.jpg" alt="Designer working on a digital branding project" fill sizes="100vw" quality={90} className="object-cover opacity-70" />
    <div className="absolute inset-0 bg-black/55" />
    <Reveal><div className="relative z-10 text-center text-white"><h2 className="text-3xl font-light uppercase sm:text-4xl">Watch our <span className="font-serif italic">showreel</span></h2><motion.a href="#work" whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="mt-7 inline-flex border border-zinc-400 bg-pink-brand px-5 py-2 text-xs font-semibold text-zinc-900">Play Showreel</motion.a></div></Reveal>
  </section>;
}
