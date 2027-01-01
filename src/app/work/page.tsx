import type { Metadata } from "next";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Reveal from "@/components/ui/Reveal";
import { toneClass, workShowcases } from "@/lib/workShowcases";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Our Work | ${site.name}`,
  description: "Explore Digital World's case studies across branding, marketing and digital growth.",
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-pink-soft px-5 py-14 sm:px-8 sm:py-18 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">
              Selected work
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.08] text-zinc-900 sm:text-6xl md:text-7xl">
              Stories built around <span className="italic text-pink-brand">growth.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
              Explore the strategy, creative work and results behind the brands we partner with.
            </p>
          </div>
        </section>

        <section aria-label="Case studies" className="bg-white px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workShowcases.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 3) * 0.06} className="h-full">
                <Link
                  href={`/work/${item.slug}`}
                  aria-label={`Read the ${item.name} case study`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow duration-300 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-pink-brand"
                >
                  <div
                    className={`relative flex aspect-[1.8] items-end overflow-hidden p-6 sm:p-7 ${toneClass[item.tone]}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-current/20 transition-transform duration-500 group-hover:scale-110"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 -top-6 h-28 w-28 rounded-full border border-current/20"
                    />
                    <span className="relative break-words font-serif text-4xl leading-none sm:text-5xl">
                      {item.name}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-pink-brand">
                      {item.category}
                    </p>
                    <h2 className="mt-3 font-serif text-2xl leading-tight text-zinc-900">
                      {item.headline}
                    </h2>
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-zinc-600">
                      {item.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition-colors group-hover:text-pink-brand">
                      Read case study <IoArrowForward aria-hidden="true" size={17} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
