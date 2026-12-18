"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useContactModal } from "../ContactModal";

export default function Header() {
  const { open } = useContactModal();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="relative z-30 mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 pt-4 sm:gap-10 sm:px-8 sm:pt-6"
    >
      <Link href="/" aria-label="Digital World by T home" className="shrink-0">
        <Image src="/logo.png" alt="Digital World by T" width={96} height={96} quality={90} priority className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
      </Link>

      <div className="flex items-center gap-6">
        {/* Thin arrow that points toward the call to action, as in the reference. */}
        <svg width="72" height="14" viewBox="0 0 72 14" aria-hidden="true" className="hidden md:block">
          <line x1="0" y1="7" x2="70" y2="7" stroke="#191919" strokeWidth="1.2" />
          <path d="M63 1 L70 7 L63 13" fill="none" stroke="#191919" strokeWidth="1.2" />
        </svg>
        <button
          onClick={open}
          className="rounded-full border border-zinc-900 px-4 py-2 text-xs font-medium text-zinc-900 transition hover:bg-zinc-900 hover:text-white sm:px-7 sm:py-2.5 sm:text-sm"
        >
          Work with us
        </button>
      </div>
    </motion.header>
  );
}
