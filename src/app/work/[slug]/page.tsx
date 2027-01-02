import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaInstagram, FaPinterestP } from "react-icons/fa6";
import {
  IoArrowBackOutline,
  IoArrowForward,
  IoFolderOpenOutline,
  IoGlobeOutline,
  IoOpenOutline,
} from "react-icons/io5";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Reveal from "@/components/ui/Reveal";
import {
  getWorkShowcase,
  toneClass,
  workShowcases,
  type WorkShowcaseLink,
} from "@/lib/workShowcases";
import { site } from "@/lib/site";

export const dynamicParams = false;

function WorkLinkIcon({ kind }: Pick<WorkShowcaseLink, "kind">) {
  if (kind === "instagram") return <FaInstagram aria-hidden="true" size={16} />;
  if (kind === "pinterest") return <FaPinterestP aria-hidden="true" size={16} />;
  if (kind === "website") return <IoGlobeOutline aria-hidden="true" size={17} />;
  return <IoFolderOpenOutline aria-hidden="true" size={17} />;
}

export function generateStaticParams() {
  return workShowcases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkShowcase(slug);

  if (!item) return {};

  return {
    title: `${item.name} | Our Work | ${site.name}`,
    description: item.summary,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getWorkShowcase(slug);

  if (!item) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="bg-pink-soft px-5 py-10 sm:px-8 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              <IoArrowBackOutline aria-hidden="true" size={17} />
              All case studies
            </Link>

            <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_0.9fr] md:gap-14">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">
                  Case study · {item.category}
                </p>
                <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.08] text-zinc-900 sm:text-5xl md:text-6xl">
                  {item.headline}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
                  {item.summary}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-pink-brand hover:text-zinc-950 sm:text-sm"
                    >
                      <WorkLinkIcon kind={link.kind} />
                      {link.label}
                      <IoOpenOutline aria-hidden="true" size={14} />
                    </a>
                  ))}
                </div>
              </Reveal>

              <Reveal variant="scale" delay={0.1}>
                <div
                  className={`relative flex ${item.slug === "isaac-luxe" ? "aspect-video" : "aspect-[4/3]"} flex-col justify-between overflow-hidden rounded-2xl p-6 sm:rounded-3xl sm:p-10 ${toneClass[item.tone]}`}
                >
                  {item.image ? (
                    <>
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        quality={90}
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"
                      />
                    </>
                  ) : (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-current/20 sm:h-64 sm:w-64"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-current/20 sm:h-44 sm:w-44"
                      />
                    </>
                  )}
                  <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.18em] opacity-70">
                    Client spotlight
                  </span>
                  <p className="relative z-10 break-words font-serif text-5xl leading-none sm:text-6xl md:text-7xl">
                    {item.name}
                  </p>
                  <span className="relative z-10 max-w-[85%] text-xs font-medium uppercase leading-relaxed tracking-[0.12em] opacity-70 sm:text-sm">
                    {item.category}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <div className="mb-9 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">
                  Behind the work
                </p>
                <h2 className="mt-3 font-serif text-3xl text-zinc-900 sm:text-4xl">
                  The thinking and the doing
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {item.challenge && (
                <Reveal delay={0.08}>
                  <article className="h-full rounded-2xl border border-zinc-200 p-6 sm:p-8">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-pink-ink">
                      01 · The challenge
                    </span>
                    <p className="mt-5 font-serif text-xl leading-relaxed text-zinc-900 sm:text-2xl">
                      {item.challenge}
                    </p>
                  </article>
                </Reveal>
              )}
              <Reveal delay={0.16}>
                <article
                  className={`h-full rounded-2xl bg-pink-soft p-6 sm:p-8 ${
                    item.challenge ? "" : "md:col-span-2"
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-pink-ink">
                    {item.challenge ? "02" : "01"} · Our approach
                  </span>
                  <p className="mt-5 font-serif text-xl leading-relaxed text-zinc-900 sm:text-2xl">
                    {item.approach}
                  </p>
                </article>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="mt-8 rounded-2xl bg-zinc-950 p-6 text-white sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">
                      The work
                    </p>
                    <h2 className="mt-2 font-serif text-2xl sm:text-3xl">What we delivered</h2>
                  </div>
                  <p className="max-w-sm text-sm leading-6 text-white/60">
                    A focused set of services built around {item.name}&apos;s goals.
                  </p>
                </div>
                <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {item.deliverables.map((deliverable, index) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-3 border-t border-white/15 pt-4 text-sm leading-6 text-white/85"
                    >
                      <span className="font-semibold text-pink-brand" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {item.showcase && (
              <section aria-labelledby="showcase-title" className="mt-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">
                  See the work
                </p>
                <h2
                  id="showcase-title"
                  className="mt-3 font-serif text-3xl text-zinc-900 sm:text-4xl"
                >
                  {item.showcase.title}
                </h2>
                <div
                  className={`mt-6 grid gap-5 ${
                    item.showcase.embeds.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"
                  }`}
                >
                  {item.showcase.embeds.map((embed) => (
                    <div
                      key={embed.src}
                      className={`relative mx-auto w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 ${
                        embed.layout === "portrait"
                          ? "aspect-[9/16] max-w-[420px]"
                          : "aspect-video"
                      }`}
                    >
                      <iframe
                        src={embed.src}
                        title={embed.title}
                        loading="lazy"
                        allow="autoplay; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            <Reveal delay={0.13}>
              <article className="mt-8 rounded-2xl border border-pink-brand/30 bg-pink-soft p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">
                  The outcome
                </p>
                <p className="mt-3 max-w-4xl font-serif text-2xl leading-relaxed text-zinc-900 sm:text-3xl">
                  {item.outcome}
                </p>
              </article>
            </Reveal>

            {item.results && (
              <Reveal delay={0.14}>
                <div className="mt-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">
                    The impact
                  </p>
                  <h2 className="mt-3 font-serif text-3xl text-zinc-900 sm:text-4xl">
                    The numbers
                  </h2>
                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    {item.results.map((result) => (
                      <div key={result.label} className="rounded-2xl bg-pink-soft p-5 sm:p-6">
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-600">
                          {result.label}
                        </dt>
                        <dd className="mt-2 break-words font-serif text-2xl text-zinc-900 sm:text-3xl">
                          {result.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {item.note && (
                    <p className="mt-4 text-xs leading-relaxed text-zinc-500">{item.note}</p>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        </section>

        <section className="bg-pink-soft px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-ink">
                Your next growth story
              </p>
              <h2 className="mt-2 max-w-xl font-serif text-3xl leading-tight text-zinc-900 sm:text-4xl">
                Ready to make work worth showing?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                Explore more work <IoArrowForward aria-hidden="true" size={17} />
              </Link>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry: ${item.name}`)}`}
                className="inline-flex items-center gap-2 rounded-full bg-pink-brand px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
              >
                Start your project <IoArrowForward aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
