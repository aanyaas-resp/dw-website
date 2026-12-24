import Image from "next/image";
import Link from "next/link";
import Reveal from "../motion/Reveal";
import { workShowcases } from "@/lib/workShowcases";

export default function OurWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-white py-1">
      <h2
        id="work-title"
        className="px-5 py-8 text-center font-serif text-4xl text-zinc-900 sm:py-10 sm:text-5xl md:text-6xl"
      >
        Our <span className="italic text-pink-brand">Work</span>
      </h2>
      <div
        className="grid grid-cols-2 gap-1 p-1 md:grid-cols-4"
        style={{ gridAutoRows: "clamp(140px, 18.75vw, 320px)" }}
      >
        {workShowcases.map((item, index) => (
          <Reveal
            key={item.slug}
            variant="scale"
            delay={index * 0.06}
            className={`h-full ${item.layout}`}
          >
            <Link
              href={`/work/${item.slug}`}
              aria-label={`View demo case study: ${item.title}`}
              className="group relative block h-full cursor-pointer overflow-hidden focus-visible:outline-4 focus-visible:outline-pink-brand"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes={
                  item.wide
                    ? "(min-width: 768px) 50vw, 100vw"
                    : "(min-width: 768px) 25vw, 50vw"
                }
                preload={index === 0}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-end bg-black/0 p-4 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100 group-focus-visible:bg-black/35 group-focus-visible:opacity-100 group-active:bg-black/35 group-active:opacity-100 sm:p-6">
                <span className="translate-y-2 font-sans text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0 sm:text-base">
                  View demo case study <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
