"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Reveal from "../motion/Reveal";

// Logo grid in the reference order. Background-free WebP cut-outs live in /public/images/clients.
const logos = [
  { name: "Vione", src: "/images/clients/vione.webp" },
  { name: "Cetaphil", src: "/images/clients/cetaphil.webp" },
  { name: "Potenza", src: "/images/clients/pontenza.webp" },
  { name: "Imperial Park", src: "/images/clients/imperial-park.webp" },
  { name: "Image Clinic", text: "IMAGE" },
  { name: "Virabyani", src: "/images/clients/virabhyani.webp" },
  { name: "House of Aesthetics", src: "/images/clients/house-of-aesthetics.webp" },
  { name: "Odot", src: "/images/clients/odot.webp" },
  { name: "Zariin", src: "/images/clients/zarin.webp" },
  { name: "Mini", src: "/images/clients/mini.webp" },
  { name: "Ganga", src: "/images/clients/ganga.webp" },
  { name: "Orriva", src: "/images/clients/orriva.webp" },
];

export default function Clients() {
  return (
    <section id="clients" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
            Our <span className="font-bold italic">Clients</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 sm:gap-x-8 sm:gap-y-10 md:grid-cols-4 md:gap-x-10 md:gap-y-12">
          {logos.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 4) * 0.08 }}
              className="flex h-24 items-center justify-center sm:h-28"
              title={l.name}
            >
              {"src" in l && l.src ? (
                <motion.div whileHover={{ scale: 1.06 }} className="relative h-full w-full">
                  <Image src={l.src} alt={l.name} fill sizes="(min-width: 768px) 25vw, 50vw" quality={100} className="object-contain" />
                </motion.div>
              ) : (
                <span className="font-serif text-2xl tracking-[0.3em] text-zinc-800">{l.text}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
