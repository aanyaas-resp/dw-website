"use client";

import { motion } from "motion/react";
import { FaAward, FaBullseye, FaChartLine, FaUsers } from "react-icons/fa";
import Reveal from "../motion/Reveal";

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
        <div className="mx-1 rounded-[12px] bg-[#652c4d] px-4 py-10 sm:mx-3 sm:px-8 sm:py-12 lg:mx-4 lg:px-12 lg:py-14">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="benefits-title"
              className="font-sans text-2xl font-light leading-tight text-white sm:text-3xl md:text-4xl"
            >
                <span className="font-serif font-semibold italic text-pink-200">
                Benefits of Choosing
              </span>{" "}
              Digital World by T?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
              Choosing Digital World by T means partnering with a team that understands the
              challenges businesses face. Here&apos;s how we help your brand move forward:
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-8 grid max-w-[1160px] gap-4 sm:grid-cols-2 sm:gap-6 md:mt-9 md:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} variant="scale" delay={index * 0.08}>
              <motion.article whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 320, damping: 24 }} className="h-full min-h-[205px] rounded-[5px] bg-[#824264] p-4 sm:p-5">
                <div className="flex h-9 items-center text-[40px] text-pink-200">
                  {benefit.icon}
                </div>
                <h3 className="mt-5 font-sans text-[18px] font-medium uppercase leading-[1.25] tracking-wide text-pink-200">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[21px] leading-[1.99] text-white/90 sm:text-xs">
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
