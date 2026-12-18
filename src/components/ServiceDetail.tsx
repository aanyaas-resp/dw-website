import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import Reveal from "./motion/Reveal";
import type { Service } from "@/lib/services";
import { services } from "@/lib/services";
import { caseStudies } from "@/lib/caseStudies";
import CaseStudy from "./sections/CaseStudy";

type Detail = Pick<Service, "title" | "intro" | "description" | "deliverables" | "process">;

// Shared layout for /services/[slug] pages.
export default function ServiceDetail({ data, basePath }: { data: Detail; basePath: string }) {
  const others = services.filter((s) => `/services/${s.slug}` !== basePath).slice(0, 3);
  const studies = caseStudies[basePath.split("/").pop() ?? ""] ?? [];

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-16">
          <Reveal>
            <Link href="/#services" className="text-sm text-zinc-500 hover:text-pink-brand">← Back to home</Link>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-zinc-900 sm:mt-6 sm:text-5xl md:text-7xl">
              {data.title.split(" ").slice(0, -1).join(" ")} <span className="italic text-pink-brand">{data.title.split(" ").slice(-1)}</span>
            </h1>
            <p className="mt-5 max-w-2xl font-serif text-xl italic text-zinc-600 sm:mt-6 sm:text-2xl">{data.intro}</p>
          </Reveal>
        </section>

        <section className="bg-ink py-16 text-white md:py-20">
          <div className="mx-auto grid max-w-[1280px] gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-12">
            <Reveal>
              <h2 className="font-serif text-3xl sm:text-4xl">About this service</h2>
              <div className="mt-6 space-y-5 leading-relaxed text-zinc-300">
                {data.description.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl">What you get</h2>
              <ul className="mt-6 space-y-4">
                {data.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 border-b border-zinc-800 pb-4 text-zinc-200">
                    <span className="text-pink-brand">●</span> {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {studies.length > 0 && <CaseStudy studies={studies} />}

        <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <h2 className="font-serif text-4xl text-zinc-900 sm:text-5xl">
              How it <span className="italic">works</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-8 sm:mt-12 md:grid-cols-3">
            {data.process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1}>
                <div className="border-t-2 border-pink-brand pt-6">
                  <span className="font-serif text-3xl text-zinc-400">0{i + 1}</span>
                  <h3 className="mt-3 font-serif text-2xl text-zinc-900">{p.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 md:pb-24">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-pink-brand p-6 text-white sm:p-10 md:flex-row md:items-center">
              <h2 className="font-serif text-3xl italic sm:text-4xl">{`Ready to start with ${data.title.toLowerCase()}?`}</h2>
              <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100">
                Work with us <FaArrowRight />
              </Link>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 md:pb-24">
          <Reveal>
            <h2 className="font-serif text-3xl text-zinc-900 sm:text-4xl">Other services</h2>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link href={`/services/${s.slug}`} className="flex min-h-12 items-center justify-between rounded-full border border-zinc-300 px-5 py-3 text-sm text-zinc-900 transition hover:border-pink-brand hover:text-pink-brand sm:px-7 sm:py-4">
                  {s.title} <span aria-hidden="true">→</span>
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
