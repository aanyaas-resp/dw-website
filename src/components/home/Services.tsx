import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

type ServiceCard = { title: string; image: string; href: string; isInstagramLogo?: boolean };

const cards: ServiceCard[] = [
  { title: "Branding That Stands Out", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=90", href: "/services/brand-strategy" },
  { title: "Engaging Website Solutions", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=90", href: "/services/website-development" },
  { title: "Social Media Success", image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png", href: "/services/integrated-marketing", isInstagramLogo: true },
  { title: "Effective Design Services", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1400&q=90", href: "/services/brand-identity" },
  { title: "Boost Your Online Visibility with SEO", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=90", href: "/services/seo" },
  { title: "Strategic Advertising Solutions", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=90", href: "/services/integrated-marketing" },
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 bg-white px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-sans text-3xl font-light leading-tight sm:text-4xl">
            <span className="font-serif italic text-pink-brand">Transform Your Business</span>
            <br />With Digital World?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">
            At <b>Digital World</b>, we empower businesses of all sizes to thrive in today&apos;s
            digital landscape with innovative marketing solutions, so you can focus on growing your company.
          </p>
        </div>
      </Reveal>
      <div className="mx-auto mt-8 grid max-w-[1280px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <Reveal key={card.title} variant="scale" delay={index * 0.05}>
            <Link href={card.href} className={`group relative block aspect-[4/5] overflow-hidden rounded-xl ${card.isInstagramLogo ? "bg-white" : "bg-zinc-900"}`}>
              <Image src={card.image} alt={card.isInstagramLogo ? "Instagram logo" : card.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" quality={90} className={card.isInstagramLogo ? "object-contain p-8 transition-transform duration-700 group-hover:scale-105" : "object-cover transition-transform duration-700 group-hover:scale-105"} />
              {!card.isInstagramLogo && <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />}
              <h3 className={`absolute bottom-5 left-5 max-w-[85%] font-serif text-xl italic leading-snug sm:text-2xl ${card.isInstagramLogo ? "text-zinc-900" : "text-white"}`}>{card.title}</h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
