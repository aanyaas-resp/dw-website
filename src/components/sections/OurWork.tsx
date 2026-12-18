import Image from "next/image";
import Reveal from "../motion/Reveal";

// Native pixel sizes of each screenshot. Shown at their own aspect ratio, so nothing is cropped or stretched.
const work = [
  { src: "/images/work/work-1.webp", alt: "Client Instagram profile designed by Digital World by T", width: 523, height: 352 },
  { src: "/images/work/work-2.webp", alt: "Client social feed campaign", width: 486, height: 394 },
  { src: "/images/work/work-3.webp", alt: "Client brand feed and clinic campaign", width: 554, height: 421 },
];

export default function OurWork() {
  return (
    <section id="work" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
            Our <span className="italic">Work</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid items-start gap-3 sm:mt-12 md:grid-cols-3 md:gap-4">
          {work.map((w, i) => (
            <Reveal key={w.src} variant="scale" delay={i * 0.12}>
              <div className="group overflow-hidden bg-zinc-100">
                <Image
                  src={w.src}
                  alt={w.alt}
                  width={w.width}
                  height={w.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  quality={100}
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
