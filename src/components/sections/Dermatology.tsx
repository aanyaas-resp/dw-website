"use client";
import Link from "next/link";
import Reveal from "../motion/Reveal";

const clinicVideos = [
  {
    src: "https://jumpshare.com/embed/VHrssdZIzaVCThlQ8ZVK",
    title: "Dermatology and aesthetic clinic feature video",
  },
  {
    src: "https://jumpshare.com/embed/iK3AgqSYmWxL8W94lZg9",
    title: "Dermatology and aesthetic clinic video",
  },
  {
    src: "https://jumpshare.com/embed/gDxh2OsVywqhfaQSvlcI",
    title: "Dermatology and aesthetic clinic video",
  },
];

function ClinicVideo({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-zinc-900">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="autoplay; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}

export default function Dermatology() {
  return (
    <section
      id="dermatology"
      aria-labelledby="dermatology-title"
      className="bg-[#f4f4f4] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-brand sm:text-sm">
              Clinic spotlight
            </p>
            <h2
              id="dermatology-title"
              className="mt-3 font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl"
            >
              Top Dermatology &amp;{" "}
              <span className="italic text-pink-brand">Aesthetic Clinic</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">
              From expert-led education to a glimpse behind the clinic, explore the social content
              created to inform, engage and build trust.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale" className="mx-auto mt-8 max-w-[1120px] sm:mt-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clinicVideos.map(({ src, title }) => (
              <div
                key={src}
                className="rounded-2xl border border-zinc-200/70 bg-white p-2 shadow-[0_8px_30px_rgba(25,25,25,0.04)] sm:p-3"
              >
                <ClinicVideo src={src} title={title} />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-7 flex justify-center sm:mt-9">
          <Link
            href="/services/integrated-marketing"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-pink-brand px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-brand"
          >
            Explore social media marketing
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}