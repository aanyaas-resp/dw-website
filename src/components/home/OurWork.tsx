import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { toneClass, workShowcases } from "@/lib/workShowcases";

export default function OurWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-white py-16 sm:py-20 md:py-24">
      <div className="px-5 pb-8 text-center sm:px-8 sm:pb-10">
        <h2
          id="work-title"
          className="font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl"
        >
          Our <span className="italic text-pink-ink">Work</span>
        </h2>
      </div>

      <div className="grid auto-rows-[calc(50vw_-_12px)] grid-cols-2 gap-2 p-2 md:auto-rows-[calc(16.6667vw_-_14px)] md:grid-cols-12 md:gap-3 md:p-3">
        {workShowcases
          .filter((item) => item.slug !== "jasmine-park" && item.slug !== "isaac-luxe")
          .map((item, index) => (
            <Reveal
              key={item.slug}
              variant="scale"
              delay={index * 0.06}
              className={`group h-full ${item.span} ${item.slug === "oradina" ? "order-last" : ""}`}
            >
              <Link
                href={`/work/${item.slug}`}
                aria-label={`View case study: ${item.name}`}
                className={`group relative flex h-full flex-col justify-end overflow-hidden p-5 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-pink-brand sm:p-7 ${toneClass[item.tone]}`}
              >
                {item.image && (
                  <>
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      quality={90}
                      sizes={item.slug === "oradina" ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/5"
                    />
                  </>
                )}
                {/* <h3
                  className={`relative z-10 break-words font-serif text-2xl leading-none transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:text-3xl lg:text-4xl ${item.image ? "text-white" : ""}`}
                >
                  {item.name}
                </h3> */}
              </Link>
            </Reveal>
            ))}
      </div>
    </section>
  );
}
