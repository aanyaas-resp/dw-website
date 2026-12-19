import Image from "next/image";
import Reveal from "../motion/Reveal";

export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-ink py-14 text-white sm:py-16 md:py-20">
      <Image
        src="/images/about/earth-outline.webp"
        alt=""
        aria-hidden="true"
        width={768}
        height={768}
        className="pointer-events-none absolute right-[-8%] top-[-28%] z-0 h-[390px] w-[390px] object-contain brightness-0 invert opacity-[0.2] sm:h-[500px] sm:w-[500px]"
      />
      <Image
        src="/images/about/earth-outline.webp"
        alt=""
        aria-hidden="true"
        width={768}
        height={768}
        className="pointer-events-none absolute -bottom-28 -left-20 z-0 h-56 w-56 object-contain brightness-0 invert opacity-[0.2] sm:-bottom-32 sm:left-[-3%] sm:h-72 sm:w-72"
      />

      <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-9 px-6 sm:px-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:px-14">
        <Reveal>
          <h2 className="font-serif text-5xl leading-none sm:text-6xl md:text-[72px]">About Us</h2>
          <p className="mt-2 font-serif text-base font-semibold sm:text-lg">The World Is Yours. We Just Help You Own It.</p>
          <div className="mt-6 space-y-4 text-[13px] leading-relaxed text-zinc-200 sm:text-sm">
            <p>
              <strong className="text-white">Founded by Tanya Narula,</strong> Digital World By T is a global marketing and PR agency built on the belief that every brand has a story worth telling and a world of possibilities waiting to be explored.
            </p>
            <p>
              Our journey began in healthcare, working with <strong className="text-white">doctors and aesthetic brands</strong> across the globe, before expanding into hospitality, real estate, e-commerce, luxury, lifestyle, and beyond.
            </p>
            <p>
              We don&apos;t believe in being just another agency. We believe in becoming an extension of your team, where your vision becomes our mission, your challenges become our responsibility, and your growth becomes our achievement.
            </p>
            <p>
              Because when we say “The World Is Yours,” we mean it. It&apos;s your world. We&apos;re just here to make it bigger.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={0.12}>
          <div className="relative mx-auto aspect-[485/635] w-full max-w-[390px] overflow-hidden md:ml-auto md:mr-0 md:max-w-[440px]">
            <Image
              src="/images/about/tanya-narula.webp"
              alt="Tanya Narula, founder of Digital World by T"
              fill
              sizes="(min-width: 768px) 440px, 90vw"
              quality={100}
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
