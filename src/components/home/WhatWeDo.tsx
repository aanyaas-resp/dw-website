"use client";

import Reveal from "@/components/ui/Reveal";
import { motion } from "motion/react";
import { useContactModal } from "@/components/layout/ContactModal";

const points = [
  {
    title: "Our Services",
    text: (
      <>
        From <b className="font-semibold text-zinc-900">branding and website development</b> to social media management, paid advertising, and search engine optimization, our team brings strategy and creativity together to help your business grow online. We build thoughtful digital experiences, connect brands with their audiences, and make every campaign work toward a clear goal.
      </>
    ),
  },
  {
    title: "What Makes Us Different?",
    text: "We keep things straightforward: clear communication, decisions backed by data, and a real focus on what you need. We also keep up with new tools and with how people actually use their phones and feeds, so your brand keeps growing.",
  },
  {
    title: "Why Digital Marketing Matters",
    text: "Most people look a business up online before they visit or call. Digital marketing helps them find you, trust you and choose you, and that's what makes growth steady over time.",
  },
];

export default function WhatWeDo() {
  const { open } = useContactModal();
  return (
    <>
      <section className="bg-white px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
          <div className="mx-auto grid max-w-[1120px] gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">About the agency</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-zinc-900 sm:text-5xl">Why Digital World?</h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
                Digital World isn&apos;t just another service provider. We&apos;re a small team of strategists, designers and developers who enjoy good work. We use sharp ideas and practical tools to solve real problems, so your brand gets noticed for the right reasons.
              </p>
            </div>

            <div className="divide-y divide-zinc-200 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
              {points.map((point) => (
                <div key={point.title} className="py-6 first:pt-0 last:pb-0">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">{point.title}</h3>
                  <p className="mt-3">{point.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
      <section className="flex min-h-36 items-center justify-center bg-pink-brand px-6 py-12">
        <motion.button
          onClick={open}
          whileHover={{ y: -3, scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className="border border-zinc-900 px-6 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
        >
          Get in Touch
        </motion.button>
      </section>
    </>
  );
}
