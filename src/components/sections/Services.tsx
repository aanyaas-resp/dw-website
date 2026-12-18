import Image from "next/image";
import Link from "next/link";
import Reveal from "../motion/Reveal";

export default function Services() {
  const cards = [
    { label: "Branding that stands out", href: "/services/brand-identity", img: "/images/services/branding-that-stands-out.webp", text: "" },
    { label: "Sustainable sourcing", href: "/services/sustainable-sourcing", img: "/images/services/sustainable-sourcing.webp", text: "Further elaborate on the skill/offered service." },
    { label: "Brand strategy", href: "/services/brand-strategy", img: "/images/services/brand-strategy.webp", text: "Further elaborate on the skill/offered service." },
  ];

  return (
    <section id="services" className="bg-white pb-16 pt-8 md:pb-24 md:pt-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="text-center font-sans text-4xl font-black uppercase tracking-tight text-pink-brand sm:text-5xl md:text-7xl">Our Services</h2>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-3 md:gap-10">
          {cards.map((c, i) => (
            <Reveal key={c.label} variant="scale" delay={i * 0.12}>
              <Link href={c.href} className="group block text-center">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <Image src={c.img} alt={c.label} fill sizes="(min-width: 768px) 33vw, 100vw" quality={100} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-wider text-pink-brand">{c.label}</h3>
                {c.text && <p className="mx-auto mt-2 max-w-xs text-sm text-zinc-600">{c.text}</p>}
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal variant="scale" className="mx-auto mt-14 block max-w-[720px] md:mt-20">
          <Link href="/services/brand-identity" className="group block">
            <div className="overflow-hidden bg-zinc-100">
              <Image src="/images/services/vione-feature.webp" alt="Vione brand identity feature" width={779} height={325} sizes="(min-width: 768px) 720px, 100vw" quality={100} className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
