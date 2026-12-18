import Image from "next/image";
import Reveal from "../motion/Reveal";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-16 text-white md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 -top-8 z-0 h-48 w-24 overflow-hidden rounded-r-full sm:-top-12 sm:h-64 sm:w-32">
        <Image
          src="/images/about/earth-outline.webp"
          alt=""
          width={768}
          height={768}
          quality={90}
          className="absolute right-0 top-0 h-full w-auto max-w-none object-contain brightness-0 invert opacity-20"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 z-0 h-48 w-24 overflow-hidden rounded-l-full sm:h-64 sm:w-32">
        <Image
          src="/images/about/earth-outline.webp"
          alt=""
          width={768}
          height={768}
          quality={90}
          className="absolute left-0 top-0 h-full w-auto max-w-none object-contain brightness-0 invert opacity-20"
        />
      </div>
      <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-8 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
        <Reveal>
          <h2 className="font-serif text-4xl text-white sm:text-5xl md:text-6xl">About Us</h2>
          <p className="mt-5 font-serif text-xl italic text-zinc-200 sm:mt-6 sm:text-2xl">The World Is Yours, We Just Help You Own It.</p>
          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-zinc-300">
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
              Because when we say &ldquo;The World is Yours,&rdquo; we mean it. It&apos;s your world. We&apos;re just here to make it bigger.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={0.15}>
          <div className="relative aspect-[485/635] w-full max-w-[440px] justify-self-center overflow-hidden md:justify-self-end">
            <Image src="/images/about/tanya-narula.webp" alt="Tanya Narula, founder of Digital World by T" fill sizes="(min-width: 768px) 440px, 90vw" quality={100} className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
