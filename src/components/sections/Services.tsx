import Image from "next/image";
import Link from "next/link";
import Reveal from "../motion/Reveal";

const cards = [
  ["Branding That Stands Out", "/images/services/brand-strategy.webp", "/services/brand-strategy"],
  ["Engaging Website Solutions", "/images/services/website-development.webp", "/services/website-development"],
  ["Social Media Success", "/images/services/social-media-marketing.webp", "/services/integrated-marketing"],
  ["Effective Design Services", "/images/services/public-relations.webp", "/services/brand-identity"],
  ["Boost Your Online Visibility with SEO", "/images/services/seo-optimization.webp", "/services/seo"],
  ["Strategic Advertising Solutions", "/images/services/digital-marketing.webp", "/services/integrated-marketing"],
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 bg-white px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-sans text-3xl font-light leading-tight sm:text-4xl">
            <span className="font-serif italic text-pink-brand">Transform Your Business</span>
            <br />With Digital World by T?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">
            At <b>Digital World by T</b>, we empower businesses of all sizes to thrive in today&apos;s
            digital landscape with innovative marketing solutions, so you can focus on growing your company.
          </p>
        </div>
      </Reveal>
      <div className="mx-auto mt-8 grid max-w-[1280px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([title, img, href], index) => (
          <Reveal key={title} variant="scale" delay={index * 0.05}>
            <Link href={href} className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900">
              <Image src={img} alt={title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <h3 className="absolute bottom-5 left-5 max-w-[85%] font-serif text-xl italic leading-snug text-white sm:text-2xl">{title}</h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
