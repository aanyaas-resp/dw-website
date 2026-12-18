import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import Reveal from "../motion/Reveal";

const pills = [
  { label: "Brand Identity", slug: "brand-identity" },
  { label: "Brand Activation", slug: "brand-activation" },
  { label: "Website Development", slug: "website-development" },
  { label: "Brand strategy", slug: "brand-strategy" },
  { label: "Video Production", slug: "video-production" },
  { label: "Integrated Marketing", slug: "integrated-marketing" },
];

export default function WhatWeDo() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <Image
        src="/images/brand/what-we-do-circles.webp"
        alt=""
        width={200}
        height={200}
        quality={90}
        className="pointer-events-none absolute right-4 top-4 h-32 w-32 object-contain opacity-50 sm:right-10 sm:top-10 sm:h-48 sm:w-48 sm:opacity-70"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
            What <span className="italic">we do</span>
          </h2>
          <p className="mt-4 max-w-xl font-serif text-lg italic text-zinc-600 sm:mt-6 sm:text-xl">
            Elevate your brand and make your mark in history.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-5 md:grid-cols-3">
          {pills.map((pill, index) => (
            <Reveal key={pill.slug} variant="scale" delay={index * 0.06}>
              <Link
                href={`/services/${pill.slug}`}
                className="flex min-h-12 items-center justify-between rounded-full border border-zinc-300 px-5 py-3 text-sm text-zinc-900 transition hover:border-pink-brand hover:text-pink-brand sm:px-7 sm:py-4"
              >
                {pill.label}
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="sr-only">{services.length} services available</p>
      </div>
    </section>
  );
}
