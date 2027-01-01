import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import type { Service } from "@/lib/services";
import { services } from "@/lib/services";
import { caseStudies } from "@/lib/caseStudies";
import CaseStudy from "@/components/service/CaseStudy";
import ServiceInquiryForm from "@/components/service/ServiceInquiryForm";

type Detail = Pick<Service, "title" | "intro" | "description" | "deliverables" | "process" | "image">;

const reasons = [
  { title: "Built around your goals", text: "We begin with your audience, ambitions, and business context, then shape the work around what matters to you." },
  { title: "One connected team", text: "Strategy, creativity, and execution work together, keeping every decision aligned from the first conversation to launch." },
  { title: "Clear next steps", text: "You get a practical plan, transparent communication, and milestones that make progress easy to understand." },
];

// Shared layout for /services/[slug] pages.
export default function ServiceDetail({ data, basePath }: { data: Detail; basePath: string }) {
  const others = services.filter((service) => `/services/${service.slug}` !== basePath).slice(0, 3);
  const studies = caseStudies[basePath.split("/").pop() ?? ""] ?? [];
  const titleParts = data.title.split(" ");
  const titleLead = titleParts.slice(0, -1).join(" ");
  const titleAccent = titleParts.at(-1) ?? data.title;

  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-pink-soft px-5 py-14 sm:px-8 sm:py-16 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-1/2 size-72 -translate-y-1/2 rounded-full bg-pink-brand/15 blur-3xl" />
          <div className="relative mx-auto grid max-w-[1120px] items-center gap-10 md:grid-cols-[1fr_0.95fr] md:gap-14">
            <Reveal>
              <Link href="/#services" className="text-sm font-medium text-zinc-500 transition-colors hover:text-pink-brand">Back to services</Link>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-pink-brand">Digital World service</p>
              <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-[1.04] text-zinc-900 sm:text-6xl md:text-[70px]">
                {titleLead}{titleLead ? " " : ""}<span className="italic text-pink-brand">{titleAccent}</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">{data.intro}</p>
              <a href="#service-contact" className="mt-7 inline-flex items-center justify-center rounded-full bg-pink-brand px-6 py-3 text-sm font-semibold text-zinc-900 shadow-[0_8px_22px_rgba(255,101,195,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,101,195,0.35)]">
                Discuss your project
              </a>
            </Reveal>
            <Reveal variant="scale" delay={0.12}>
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[28px] border border-pink-brand/20 bg-white shadow-[0_24px_65px_rgba(25,25,25,0.12)] md:ml-auto">
                <Image src={data.image} alt={`${data.title} service`} fill priority sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-5 pt-14 sm:px-7 sm:pb-7">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/80">Digital World</p>
                  <p className="mt-1 font-serif text-2xl text-white sm:text-3xl">{data.title}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="process-title" className="bg-white px-5 py-16 sm:px-8 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">Our process</p>
              <h2 id="process-title" className="mt-3 font-serif text-4xl text-zinc-900 sm:text-5xl">How it <span className="italic">works.</span></h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-3">
              {data.process.map((step, index) => (
                <Reveal key={step.step} delay={index * 0.1}>
                  <article className="h-full border-t-2 border-pink-brand pt-5">
                    <span className="font-serif text-3xl text-zinc-400">0{index + 1}</span>
                    <h3 className="mt-3 font-serif text-2xl text-zinc-900">{step.step}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="service-description-title" className="bg-white px-5 py-16 sm:px-8 md:py-20">
          <div className="mx-auto grid max-w-[1120px] gap-7 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">The service</p>
              <h2 id="service-description-title" className="mt-3 font-serif text-4xl leading-tight text-zinc-900 sm:text-5xl">A thoughtful approach to <span className="italic">{data.title.toLowerCase()}</span></h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 text-base leading-7 text-zinc-600">
                {data.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="why-choose-title" className="bg-zinc-900 px-5 py-16 text-white sm:px-8 md:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">Why choose us</p>
              <h2 id="why-choose-title" className="mt-3 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">A partner who sees the <span className="italic text-pink-brand">whole picture.</span></h2>
            </Reveal>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {reasons.map((reason, index) => (
                <Reveal key={reason.title} delay={index * 0.08}>
                  <article className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition-colors hover:border-pink-brand/50 hover:bg-white/[0.09] sm:p-6">
                    <span className="font-serif text-3xl italic text-pink-brand">0{index + 1}</span>
                    <h3 className="mt-5 font-serif text-2xl">{reason.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{reason.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="deliverables-title" className="bg-white px-5 py-16 sm:px-8 md:py-20">
          <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">What you get</p>
              <h2 id="deliverables-title" className="mt-3 font-serif text-4xl text-zinc-900 sm:text-5xl">Made to move you <span className="italic text-pink-brand">forward.</span></h2>
            </Reveal>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {data.deliverables.map((deliverable, index) => (
                <Reveal key={deliverable} delay={index * 0.05}>
                  <div className="flex gap-4 border-b border-zinc-200 py-5">
                    <span className="font-serif text-lg italic text-pink-brand">0{index + 1}</span>
                    <p className="text-sm font-medium leading-relaxed text-zinc-800">{deliverable}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {studies.length > 0 && <CaseStudy studies={studies} />}

        <section className="bg-white px-5 py-14 sm:px-8 md:py-16">
          <div className="mx-auto max-w-[1120px]">
            <Reveal>
              <h2 className="font-serif text-3xl text-zinc-900 sm:text-4xl">Explore other services</h2>
            </Reveal>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {others.map((service, index) => (
                <Reveal key={service.slug} delay={index * 0.08}>
                  <Link href={`/services/${service.slug}`} className="flex min-h-14 items-center justify-between rounded-xl border border-zinc-200 px-5 py-4 text-sm font-medium text-zinc-900 transition-all hover:-translate-y-0.5 hover:border-pink-brand hover:text-pink-brand hover:shadow-sm">
                    {service.title}<span aria-hidden="true">→</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ServiceInquiryForm serviceName={data.title} />
      </main>
      <Footer />
    </>
  );
}
