import Image from "next/image";
import Reveal from "../motion/Reveal";

const awards = [
  { src: "/images/awards/award-1.webp", date: "Press — Jan 03, 2030", title: "Digital World by T partners with a leading brand to launch a new app" },
  { src: "/images/awards/award-2.webp", date: "Press — Jan 03, 2030", title: "Add title of article here" },
  { src: "/images/awards/award-3.webp", date: "Awards — Nov 24, 2030", title: "Digital World by T wins Agency of the Year" },
  { src: "/images/awards/award-4.webp", date: "Press — Jan 03, 2030", title: "Add title of article here" },
];

export default function Awards() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
            Awards <span className="italic">&amp; Press</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-14 sm:gap-x-8 sm:gap-y-14 md:grid-cols-4">
          {awards.map((a, i) => (
            <Reveal key={a.src} variant="scale" delay={i * 0.1}>
              <article className="group">
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-100">
                  <Image src={a.src} alt={a.title} fill sizes="(min-width: 768px) 25vw, 50vw" quality={100} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <p className="mt-4 text-xs font-semibold text-zinc-900">{a.date}</p>
                <h3 className="mt-2 font-serif text-xl leading-snug text-zinc-900 underline decoration-zinc-400 underline-offset-4">{a.title}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
