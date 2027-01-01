"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";

type ClientLogo = { name: string; href: string; src: string };

const logos: ClientLogo[] = [
  { name: "VIONE", href: "https://www.vione.cc/", src: "/images/clients/vione.webp" },
  { name: "Cetaphil", href: "https://www.cetaphil.in/", src: "/images/clients/cetaphil.webp" },
  { name: "Potenza Wellness", href: "https://potenzawellness.co.in/", src: "/images/clients/potenza-wellness.webp" },
  { name: "Image Clinic", href: "https://www.imageclinicindia.co/", src: "/images/clients/image-clinic.webp" },
  { name: "Virabyani", href: "https://virabyani.com/", src: "/images/clients/virabyani.webp" },
  { name: "House of Aesthetics", href: "https://hoadelhi.in/", src: "/images/clients/house-of-aesthetics.webp" },
  { name: "Odot", href: "https://weddingcrown.co.in/", src: "/images/clients/odot.webp" },
  { name: "Zariin", href: "https://zariin.com/", src: "/images/clients/zariin.webp" },
  { name: "Mini", href: "https://www.mini.in/", src: "/images/clients/mini.webp" },
  { name: "Orriva", href: "https://orriva.co.in/", src: "/images/clients/orriva.webp" },
  { name: "Ganga Realty", href: "https://www.gangarealty.com/", src: "/images/clients/ganga.webp" },
  { name: "Imperial Park", href: "https://www.instagram.com/imperialparksahibabad/", src: "/images/clients/imperial-park.webp" },
];

// Desktop row layout: 6, then 4, then 3
const ROWS = [6, 4, 3];
const rows: ClientLogo[][] = [];
let cursor = 0;
for (const n of ROWS) {
  rows.push(logos.slice(cursor, cursor + n));
  cursor += n;
}

function LogoCell({ logo, index, className }: { logo: ClientLogo; index: number; className: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: (index % 6) * 0.06, duration: 0.5 }}
      className={`flex items-center justify-center p-4 lg:p-6 ${className}`}
    >
      <a
        href={logo.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${logo.name}`}
        className="relative flex h-20 w-full items-center justify-center transition-transform duration-300 hover:scale-105 lg:h-24"
      >
        <div className="relative h-full w-full">
          <Image
            src={logo.src}
            alt={`${logo.name} logo`}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 500px, 600px"
            quality={100}
            className="object-contain"
          />
        </div>
      </a>
    </motion.div>
  );
}

export default function Clients() {
  let counter = 0;

  return (
    <section id="clients" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="text-center font-serif text-4xl tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
            Serving Brands <span className="italic text-pink-brand">worldwide</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-center text-sm text-zinc-600">We work with brands across India and beyond. Wherever you are, we'll help you bring your idea to life.</p>
        </Reveal>

        {/* Mobile / tablet: simple centered wrap */}
        <div className="mx-auto mt-14 flex flex-wrap justify-center lg:hidden">
          {logos.map((l, i) => (
            <LogoCell key={l.name} logo={l} index={i} className="w-1/2 sm:w-1/3" />
          ))}
        </div>

        {/* Desktop: 6 / 4 / 3 rows, same cell width so columns line up */}
        <div className="mx-auto mt-20 hidden flex-col lg:flex">
          {rows.map((row, r) => (
            <div key={r} className="flex justify-center">
              {row.map((l) => (
                <LogoCell key={l.name} logo={l} index={counter++} className="w-1/6" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
