"use client";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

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
      className="bg-pink-soft py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="dermatology-title"
              className="mt-3 font-serif text-4xl text-zinc-900 sm:text-5xl md:text-6xl"
            >
              Our PR That <span className="italic text-pink-brand">Performs</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">
              See how our PR and creative work help brands reach and engage their audiences.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale" className="mx-auto mt-8 max-w-[1120px] sm:mt-10">
          <div className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-3">
            {clinicVideos.map(({ src, title }, index) => (
              <div
                key={src}
                className={`rounded-[22px] border border-zinc-200/70 bg-white p-2 shadow-[0_8px_30px_rgba(25,25,25,0.04)] sm:p-3 ${
                  index === 2
                    ? "col-span-2 mx-auto w-full max-w-[170px] sm:max-w-[280px] lg:col-span-1 lg:max-w-none"
                    : ""
                }`}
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
