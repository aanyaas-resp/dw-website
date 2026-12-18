import Image from "next/image";
import Link from "next/link";
import Reveal from "../motion/Reveal";

type Card = { label: string; href: string; img: string; text: string };

export default function Services() {
  const cards: Card[] = [
    {
      label: "Website development solutions",
      href: "/services/website-development",
      img: "/images/services/website-development.webp",
      text: "Responsive, search-friendly websites designed to turn visitors into clients.",
    },
    {
      label: "Social media marketing",
      href: "/services/integrated-marketing",
      img: "/images/services/social-media-marketing.webp",
      text: "Platform-first content and campaigns that grow meaningful connections.",
    },
    {
      label: "SEO optimization",
      href: "/services/seo",
      img: "/images/services/seo-optimization.webp",
      text: "Technical SEO, keywords and content that push your site up the search results.",
    },
    {
      label: "Brand strategy",
      href: "/services/brand-strategy",
      img: "/images/services/brand-strategy.webp",
      text: "Clear positioning and a practical roadmap to guide every brand decision.",
    },
    {
      label: "Digital marketing",
      href: "/services/integrated-marketing",
      img: "/images/services/digital-marketing.webp",
      text: "Connected search and marketing campaigns that help the right people find you.",
    },
    {
      label: "Influencer marketing",
      href: "/services/influencer-marketing",
      img: "/images/services/influencer-marketing.webp",
      text: "Creator partnerships that put your brand in front of audiences who already trust them.",
    },
   
  ];

  return (
    <section id="services" className="bg-white pb-16 pt-8 md:pb-24 md:pt-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="text-center font-sans text-4xl font-black uppercase tracking-tight text-pink-brand sm:text-5xl md:text-7xl">Our Services</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal
              key={c.label}
              variant="scale"
              delay={i * 0.08}
            >
              <Link href={c.href} className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-zinc-900">
                <Image
                  src={c.img}
                  alt={c.label}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  quality={90}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* dark gradient so the text stays readable on light images */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 text-left sm:p-6">
                  <h3 className="font-serif text-2xl italic leading-tight text-white sm:text-[28px]">{c.label}</h3>
                  <p className="mt-2 max-w-xs translate-y-2 text-sm text-white/80 transition-all duration-500 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    {c.text}
                  </p>
                  <span className="mt-4 block h-px w-10 bg-pink-brand transition-all duration-500 group-hover:w-20" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

       
      </div>
    </section>
  );
}