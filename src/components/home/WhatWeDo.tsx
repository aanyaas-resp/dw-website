"use client";

import Reveal from "@/components/ui/Reveal";
import { motion } from "motion/react";
import { useContactModal } from "@/components/layout/ContactModal";

export default function WhatWeDo() {
  const { open } = useContactModal();
  return <>
    <section className="bg-white px-6 py-12 sm:px-10"><Reveal><div className="mx-auto max-w-[1120px] space-y-7 text-sm leading-relaxed text-zinc-600"><div><h2 className="font-semibold text-zinc-800">Why Digital World?</h2><p className="mt-2">Digital World isn&apos;t just another service provider. We&apos;re a small team of strategists, designers and developers who enjoy good work. We use sharp ideas and practical tools to solve real problems, so your brand gets noticed for the right reasons.</p></div><div><h3 className="font-semibold text-zinc-800">Our Services</h3><p className="mt-2">From <b>branding and website development</b> to social media management, paid advertising, and search engine optimization, our team brings strategy and creativity together to help your business grow online. We build thoughtful digital experiences, connect brands with their audiences, and make every campaign work toward a clear goal.</p></div><div><h3 className="font-semibold text-zinc-800">What Makes Us Different?</h3><p className="mt-2">We keep things straightforward: clear communication, decisions backed by data, and a real focus on what you need. We also keep up with new tools and with how people actually use their phones and feeds, so your brand keeps growing.</p></div><div><h3 className="font-semibold text-zinc-800">Why Digital Marketing Matters</h3><p className="mt-2">Most people look a business up online before they visit or call. Digital marketing helps them find you, trust you and choose you, and that's what makes growth steady over time.</p></div></div></Reveal></section>
    <section className="flex min-h-36 items-center justify-center bg-pink-brand px-6 py-12"><motion.button onClick={open} whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className="border border-zinc-900 px-6 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white">Get in Touch</motion.button></section>
  </>;
}
