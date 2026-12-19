"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import Reveal from "../motion/Reveal";

const categories = ["Instagram", "Branding"] as const;
type Category = (typeof categories)[number];

const instagramShowcase = [
  { name: "Potenza Wellness", handle: "@potenzawellness", image: "/images/work/work-1.png", href: "https://www.instagram.com/potenzawellness/" },
  { name: "Image Clinic", handle: "@imageclinicindia", image: "/images/work/work-2.png", href: "https://www.instagram.com/imageclinicindia/" },
  { name: "ISAAC Luxe", handle: "@isaacluxe", image: "/images/work/work-3.png", href: "https://www.instagram.com/isaacluxe/" },
];

const brandingShowcase = [
  {
    name: "Vione Banquet Akshardham",
    image: "/images/case/vione/accessories/table-mat-1.webp",
    href: "https://drive.google.com/drive/folders/1C7aT6xccyIA1yZdoSUuj5qbOryaKugys?usp=sharing",
    label: "View Brand Work",
  },
  {
    name: "Oradina",
    image: "/images/work/oradina-brand.jpg",
    href: "https://oradina.com/",
    label: "Visit Oradina",
  },
  {
    name: "Porter Gulch",
    image: "https://portergulch.com/cdn/shop/files/Copy_of_20230111_PorterGulch_ABatz-9084_1_1_1.jpg?v=1791533913&width=1200",
    href: "https://portergulch.com/",
    label: "Visit Porter Gulch",
  },
];

export default function OurWork() {
  const [activeCategory, setActiveCategory] = useState<Category>("Instagram");
  const isBranding = activeCategory === "Branding";

  return (
    <section id="work" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal>
          <h2 className="text-center font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
            Our <span className="italic text-pink-brand">Work</span>
          </h2>
        </Reveal>

        <div className="mt-7 flex justify-center gap-3" aria-label="Work categories">
          {categories.map((category) => {
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(category)}
                className={`border px-5 py-2 text-xs font-semibold transition-colors ${selected ? "border-pink-brand bg-pink-brand text-zinc-900" : "border-zinc-300 bg-white text-zinc-700 hover:border-pink-brand"}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-9 grid grid-cols-2 gap-5 sm:gap-8 md:gap-10">
          {isBranding
            ? brandingShowcase.map((item, index) => {
                const centered = index === 2;
                return (
                  <Reveal key={item.name} variant="scale" delay={index * 0.08} className={`h-full ${centered ? "col-span-2 flex justify-center" : ""}`}>
                    <motion.article whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 320, damping: 24 }} className={`${centered ? "w-1/2" : "w-full"} h-full overflow-hidden border border-zinc-200 bg-white p-2 shadow-sm sm:p-3`}>
                      <div className="relative aspect-[2.15] w-full overflow-hidden bg-zinc-100">
                        <Image src={item.image} alt={`${item.name} branding project`} fill sizes="(min-width: 768px) 520px, 46vw" className="object-cover" />
                      </div>
                      <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-2 py-3">
                        <h3 className="text-sm font-semibold text-zinc-900">{item.name}</h3>
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-pink-brand px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-brand">
                          {item.label}
                        </a>
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })
            : instagramShowcase.map((item, index) => {
                const centered = index === 2;
                return (
                  <Reveal key={item.handle} variant="scale" delay={index * 0.08} className={`h-full ${centered ? "col-span-2 flex justify-center" : ""}`}>
                    <motion.article whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 320, damping: 24 }} className={`${centered ? "w-1/2" : "w-full"} h-full overflow-hidden border border-zinc-200 bg-white p-2 shadow-sm sm:p-3`}>
                      <div className="relative aspect-[2.15] w-full overflow-hidden bg-zinc-950">
                        <Image src={item.image} alt={`${item.name} Instagram profile screenshot`} fill sizes="(min-width: 768px) 520px, 46vw" className="object-contain" />
                      </div>
                      <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-2 py-3">
                        <div>
                          <h3 className="text-sm font-semibold text-zinc-900">{item.name}</h3>
                          <p className="mt-0.5 text-xs text-zinc-500">{item.handle}</p>
                        </div>
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-pink-brand px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-brand">
                          Visit Instagram
                        </a>
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })}
        </div>
      </div>
    </section>
  );
}
