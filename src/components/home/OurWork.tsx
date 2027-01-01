import Link from "next/link";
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
          Our <span className="italic text-pink-brand">Work</span>
        </h2>
      </div>

      <div className="grid auto-rows-[220px] grid-cols-2 gap-1 p-1 md:auto-rows-[clamp(180px,22vw,300px)] md:grid-cols-4">
        {workShowcases.map((item, index) => (
          <Reveal
            key={item.slug}
            variant="scale"
            delay={index * 0.06}
            className={`group h-full ${item.span}`}
          >
            <Link
              href={`/work/${item.slug}`}
              aria-label={`View case study: ${item.name}`}
              className={`group flex h-full flex-col justify-end overflow-hidden p-5 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-pink-brand sm:p-7 ${toneClass[item.tone]}`}
            >
              <h3
                className="break-words font-serif text-3xl leading-none transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:text-4xl lg:text-5xl"
              >
                {item.name}
              </h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
