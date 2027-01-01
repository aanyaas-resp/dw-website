"use client";

import { motion } from "motion/react";
import { FaAward, FaBullseye, FaChartLine, FaUsers } from "react-icons/fa";
import Reveal from "@/components/ui/Reveal";

const benefits = [
  {
    title: "Increased brand visibility",
    description:
      "Get noticed across search and social with a connected presence that puts your brand in front of the right audience.",
    icon: <FaUsers aria-hidden="true" />,
  },
  {
    title: "Smarter marketing ROI",
    description:
      "Focus your investment on the channels and ideas that matter, with strategy shaped around your goals.",
    icon: <FaBullseye aria-hidden="true" />,
  },
  {
    title: "Stronger brand credibility",
    description:
      "Build recognition and trust through a consistent story and thoughtful experience at every touchpoint.",
    icon: <FaAward aria-hidden="true" />,
  },
  {
    title: "Long-term growth",
    description:
      "Create a flexible foundation that can scale with your business and keep delivering as your ambitions evolve.",
    icon: <FaChartLine aria-hidden="true" />,
  },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="bg-white py-4 sm:py-6"
    >
      <div className="mx-2 rounded-[22px] bg-pink-brand px-4 py-8 sm:mx-4 sm:px-7 sm:py-10 lg:mx-5 lg:px-10 lg:py-12">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="benefits-title"
              className="font-sans text-2xl font-light leading-tight text-zinc-900 sm:text-3xl md:text-4xl"
            >
              <span className="font-serif font-semibold italic text-zinc-900">
                Benefits of Choosing
              </span>{" "}
              Digital World?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-zinc-900/80 sm:mt-4">
              Choosing Digital World means partnering with a team that understands the
              challenges businesses face. Here&apos;s how we help your brand move forward:
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-7 grid max-w-[1160px] grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} variant="scale" delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="h-full min-h-[205px] rounded-[22px] bg-white p-5 sm:min-h-[220px] sm:p-6"
              >
                <div className="flex h-9 items-center text-3xl text-pink-brand sm:text-4xl">
                  {benefit.icon}
                </div>
                <h3 className="mt-4 font-sans text-base font-semibold uppercase leading-snug tracking-wide text-zinc-900 sm:mt-5 sm:text-lg">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-700">
                  {benefit.description}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
