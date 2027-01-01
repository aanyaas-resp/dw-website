import Reveal from "@/components/ui/Reveal";

export default function EditorialSections() {
  return (
    <section className="bg-zinc-900 px-5 py-14 text-center text-white sm:px-8 sm:py-20">
      <Reveal>
        <h2 className="font-serif text-3xl italic text-pink-brand sm:text-4xl">
          Ready to grow your brand?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
          Let&apos;s build a digital presence that earns attention and drives meaningful growth. Tell us where you want to go, and we&apos;ll help shape a strategy to get you there.
        </p>
        <a href="#contact" className="mt-7 inline-flex bg-pink-brand px-6 py-2 text-xs font-semibold text-zinc-900">
          Book Your Free Strategy Call
        </a>
      </Reveal>
    </section>
  );
}
