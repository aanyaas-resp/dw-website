import Image from "next/image";
import Link from "next/link";
import Reveal from "../motion/Reveal";

const work = [
  {
    project: "Image Clinic website",
    src: "/images/case/website.webp",
    href: "/services/website-development",
    className: "md:col-span-2 md:row-span-2",
    fit: "cover",
  },
  {
    project: "VIONE table mat design",
    src: "/images/case/vione/accessories/table-mat-1.webp",
    href: "/services/brand-identity",
    className: "",
    fit: "cover",
  },
  {
    project: "VIONE hospitality uniform",
    src: "/images/case/vione/uniforms/blazer-hero.webp",
    href: "/services/brand-identity",
    className: "",
    fit: "contain",
  },
  {
    project: "VIONE table mat pattern",
    src: "/images/case/vione/accessories/table-mat-2.webp",
    href: "/services/brand-identity",
    className: "",
    fit: "cover",
  },
  {
    project: "VIONE apron design",
    src: "/images/case/vione/accessories/apron.webp",
    href: "/services/brand-identity",
    className: "",
    fit: "contain",
  },
  {
    project: "VIONE sales uniform",
    src: "/images/case/vione/uniforms/sales-rep.webp",
    href: "/services/brand-identity",
    className: "",
    fit: "contain",
  },
  {
    project: "Image Clinic logo",
    src: "/images/clients/image-clinic.webp",
    href: "/services/brand-identity",
    className: "",
    fit: "contain",
  },
  {
    project: "Image Clinic website design",
    src: "/images/case/image2.webp",
    href: "/services/website-development",
    className: "md:col-span-2",
    fit: "contain",
  },
];

export default function OurWork() {
  return (
    <section id="work" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <h2 className="text-center font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl">
            Our <span className="italic text-pink-brand">Work</span>
          </h2>
        </Reveal>

        <div className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-1 sm:mt-12 sm:auto-rows-[190px] sm:gap-2 md:auto-rows-[180px] md:grid-cols-4 lg:auto-rows-[220px]">
          {work.map((item, index) => (
            <Reveal
              key={item.project}
              variant="scale"
              delay={(index % 4) * 0.06}
              className={`h-full ${item.className}`}
            >
              <Link
                href={item.href}
                aria-label={`View ${item.project}`}
                title={item.project}
                className="group relative block h-full w-full overflow-hidden bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-brand"
              >
                <Image
                  src={item.src}
                  alt={item.project}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={90}
                  className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.fit === "contain" ? "object-contain p-2" : "object-cover"
                  }`}
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
