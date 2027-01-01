import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import type { CaseStudy as Study } from "@/lib/caseStudies";

export default function CaseStudy({ studies }: { studies: Study[] }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-wider text-pink-brand">Selected work</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-zinc-900 sm:text-5xl">
            Case studies
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((study, index) => (
            <Reveal key={study.client} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col border border-zinc-200 bg-white">
                {study.images.length > 1 ? (
                  <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-1 bg-zinc-100">
                    {study.images.slice(0, 4).map((src, imageIndex) => (
                      <div key={src} className="relative min-h-0 min-w-0 overflow-hidden">
                        <Image
                          src={src}
                          alt={`${study.client} brand work ${imageIndex + 1}`}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                          quality={90}
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                    <Image
                      src={study.images[0]}
                      alt={`${study.client} brand work`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      quality={90}
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-pink-brand">
                    {study.client}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight text-zinc-900">
                    {study.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{study.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {study.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-sm text-zinc-700">
                        <span className="text-pink-brand" aria-hidden="true">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {study.url && (
                    <a
                      href={study.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition-colors hover:text-pink-brand"
                    >
                      {study.linkLabel ?? "View project"}
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
