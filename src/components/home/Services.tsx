"use client";

import Link from "next/link";
import { useContactModal } from "@/components/layout/ContactModal";
import Reveal from "@/components/ui/Reveal";

type ServiceRow = {
  title: string;
  description: string;
  // Rows without an existing service page open the contact form instead of a broken link.
  href?: string;
};

const rows: ServiceRow[] = [
  {
    title: "Content Creation",
    description: "Direction, photo & motion. From treatments to delivery — in studio or on location.",
    href: "/services/video-production",
  },
  {
    title: "Performance Marketing",
    description: "Paid social, search & programmatic — creative that compounds on the numbers.",
    href: "/services/integrated-marketing",
  },
  {
    title: "Creative Branding",
    description: "Identity systems, naming, manifestos. Brands that hold their nerve at scale.",
    href: "/services/brand-identity",
  },
  {
    title: "Packaging Design",
    description: "Structure, surface, story — packaging that earns its place on the shelf.",
  },
  {
    title: "Wedding Social Media",
    description: "Cinematic recap reels, day-of coverage, and bespoke socials for weddings worth keeping.",
  },
];

const rowClass =
  "group flex w-full items-center gap-4 border-t border-white/10 py-7 text-left transition-colors duration-500 hover:bg-white/[0.025] sm:gap-6 md:gap-8 md:py-9 lg:px-4";

function RowContent({ number, row }: { number: string; row: ServiceRow }) {
  return (
    <>
      {/* Row number */}
      <span className="w-8 shrink-0 font-mono text-[11px] tracking-[0.2em] text-[#8c8176] sm:w-10">
        {number}
      </span>

      {/* Service name and, on small screens, its description */}
      <span className="min-w-0 flex-1">
        <span className="block break-words font-display text-[clamp(2.4rem,6.2vw,5.25rem)] leading-[0.95] tracking-[0.01em] text-[#f3ebdf] transition-transform duration-500 ease-out group-hover:translate-x-2 md:group-hover:translate-x-3">
          {row.title}
        </span>
        <span className="mt-3 block font-mono text-[11px] leading-relaxed text-[#b8ab9c] md:hidden">
          {row.description}
        </span>
      </span>

      {/* Description for desktop */}
      <span className="hidden max-w-[240px] font-mono text-xs leading-relaxed text-[#b8ab9c] md:block lg:max-w-[300px]">
        {row.description}
      </span>

      {/* Arrow */}
      <span
        aria-hidden="true"
        className="shrink-0 text-xl text-[#f3ebdf] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pink-brand"
      >
        ↗
      </span>
    </>
  );
}

function ServiceRowLink({ number, row }: { number: string; row: ServiceRow }) {
  const { open } = useContactModal();

  if (row.href) {
    return (
      <Link href={row.href} aria-label={`${row.title}: view service`} className={rowClass}>
        <RowContent number={number} row={row} />
      </Link>
    );
  }

  return (
    <button type="button" onClick={open} aria-label={`${row.title}: enquire about this service`} className={rowClass}>
      <RowContent number={number} row={row} />
    </button>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative z-10 bg-[#0d0907] px-5 pb-16 pt-16 text-[#f3ebdf] sm:px-8 sm:pt-20 md:pb-24"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="max-w-3xl">
            <h2 id="services-title" className="font-sans text-3xl font-light leading-tight sm:text-4xl">
              <span className="font-serif italic text-pink-brand">Transform Your Business</span>
              <br />
              With Digital World?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#b8ab9c]">
              At <b className="font-semibold text-[#f3ebdf]">Digital World</b>, we empower businesses of all sizes to thrive in
              today&apos;s digital landscape with innovative marketing solutions, so you can focus on growing your company.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 border-b border-white/10 sm:mt-14">
          {rows.map((row, index) => (
            <li key={row.title}>
              <Reveal delay={index * 0.06}>
                <ServiceRowLink number={String(index + 1).padStart(2, "0")} row={row} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
