"use client";

import Reveal from "../motion/Reveal";
import { motion } from "motion/react";
import { useContactModal } from "../ContactModal";

export default function WhatWeDo() {
  const { open } = useContactModal();
  return <>
    <section className="bg-[#fafaf7] px-6 py-12 sm:px-10"><Reveal><div className="mx-auto max-w-[1120px] space-y-7 text-sm leading-relaxed text-zinc-600"><div><h2 className="font-semibold text-zinc-800">Why Digital World by T?</h2><p className="mt-2">Digital World by T is more than a service provider. We&apos;re a team of strategists, designers, and technology enthusiasts dedicated to creating impactful campaigns that drive meaningful growth. By combining creative insights with cutting-edge tools, we address real-world challenges and help your brand stand out.</p></div><div><h3 className="font-semibold text-zinc-800">Our Services</h3><p className="mt-2">From <b>branding and website development</b> to social media management, paid advertising, and search engine optimization, our team brings strategy and creativity together to help your business grow online. We build thoughtful digital experiences, connect brands with their audiences, and make every campaign work toward a clear goal.</p></div><div><h3 className="font-semibold text-zinc-800">What Makes Us Different?</h3><p className="mt-2">We bring proven experience, data-led decisions, clear communication, and a client-first approach to every partnership. Our team keeps pace with new technology and changing audience behavior, so your brand can continue to grow with confidence.</p></div><div><h3 className="font-semibold text-zinc-800">Why Digital Marketing Matters</h3><p className="mt-2">In today&apos;s digital-first world, businesses can&apos;t afford to ignore their online presence. From building brand visibility and reaching the right audience to earning trust, digital marketing is an essential part of sustainable growth.</p></div></div></Reveal></section>
    <section className="flex min-h-36 items-center justify-center bg-pink-brand px-6 py-12"><motion.button onClick={open} whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className="border border-zinc-900 px-6 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white">Get in Touch</motion.button></section>
  </>;
}
