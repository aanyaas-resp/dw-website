import Image from "next/image";

export default function CaseStudy() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-8 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-5xl text-zinc-900 md:text-6xl">Sprig &amp; Sky</h2>
          <span className="mt-4 inline-block rounded-full border border-zinc-300 px-5 py-1 text-xs text-zinc-700">Website</span>

          <div className="mt-12 space-y-10">
            <div className="flex gap-6">
              <span className="font-serif text-3xl text-zinc-500">01</span>
              <div>
                <h3 className="font-serif text-2xl text-zinc-900">Background</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600">Give a brief overview of your project here. You may talk about the client brand and the main project challenge.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="font-serif text-3xl text-zinc-500">02</span>
              <div>
                <h3 className="font-serif text-2xl text-zinc-900">Solution</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600">Talk about your idea here. Expound a bit on how you solved the challenge and how your work helped your client.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-[923/615] w-full overflow-hidden bg-zinc-100">
          <Image src="/images/case/sprig-sky.webp" alt="Sprig & Sky website on a monitor" fill sizes="(min-width: 768px) 50vw, 100vw" quality={90} className="object-cover" />
        </div>
      </div>
    </section>
  );
}
