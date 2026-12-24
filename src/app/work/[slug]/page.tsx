import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Reveal from "@/components/motion/Reveal";
import { getWorkShowcase, workShowcases } from "@/lib/workShowcases";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return workShowcases.map((showcase) => ({ slug: showcase.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const showcase = getWorkShowcase(slug);

  if (!showcase) return {};

  return {
    title: `${showcase.title} | Demo Case Study | ${site.name}`,
    description: showcase.summary,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const showcase = getWorkShowcase(slug);

  if (!showcase) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="bg-pink-soft px-5 py-12 sm:px-8 sm:py-16 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Link
              href="/#work"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-pink-brand"
            >
              <span aria-hidden="true">←</span> Back to Our Work
            </Link>

            <div className="mt-8 grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">
                  Demo case study · {showcase.category}
                </p>
                <h1 className="mt-4 font-serif text-4xl leading-tight text-zinc-900 sm:text-5xl md:text-6xl">
                  {showcase.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                  {showcase.summary}
                </p>
              </Reveal>

              <Reveal variant="scale" delay={0.1}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-lg sm:rounded-3xl">
                  <Image
                    src={showcase.image}
                    alt={showcase.imageAlt}
                    fill
                    sizes="(min-width: 768px) 55vw, 100vw"
                    preload
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">
                The demo brief
              </p>
              <h2 className="mt-3 font-serif text-3xl text-zinc-900 sm:text-4xl">
                A concept built around a clear idea.
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
              <Reveal delay={0.08}>
                <article className="border-t-2 border-pink-brand pt-5">
                  <h3 className="font-serif text-2xl text-zinc-900">The challenge</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {showcase.challenge}
                  </p>
                </article>
              </Reveal>
              <Reveal delay={0.16}>
                <article className="border-t-2 border-pink-brand pt-5">
                  <h3 className="font-serif text-2xl text-zinc-900">The approach</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {showcase.approach}
                  </p>
                </article>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="mt-12 rounded-2xl bg-pink-soft p-6 sm:p-8">
                <h3 className="font-serif text-2xl text-zinc-900">Demo deliverables</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {showcase.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-3 text-sm text-zinc-700"
                    >
                      <span className="text-pink-brand" aria-hidden="true">
                        •
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <p className="mt-8 text-xs leading-relaxed text-zinc-500">
              Demo concept for illustrative purposes only. This is not a commissioned
              client project, and the online image is used as visual reference only.
            </p>
          </div>
        </section>

        <section className="bg-zinc-950 px-5 py-12 text-white sm:px-8 sm:py-16">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">
                Have a project in mind?
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl">
                Let&apos;s create your next idea.
              </h2>
            </div>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                `Project inquiry: ${showcase.title}`,
              )}`}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-pink-brand px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-brand"
            >
              Start a project <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
