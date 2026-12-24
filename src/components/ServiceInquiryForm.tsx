"use client";

import type { FormEvent } from "react";
import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa6";
import { getWhatsAppUrl, site } from "@/lib/site";

export default function ServiceInquiryForm({ serviceName }: { serviceName: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hi ${site.name}, I'm interested in ${serviceName}.`,
      `Name: ${String(formData.get("name") ?? "").trim()}`,
      `Email: ${String(formData.get("email") ?? "").trim()}`,
      `Phone: ${String(formData.get("phone") ?? "").trim() || "Not provided"}`,
      `Project details: ${String(formData.get("message") ?? "").trim()}`,
    ].join("\n");

    window.location.assign(getWhatsAppUrl(message));
  }

  return (
    <section id="service-contact" aria-labelledby="service-contact-title" className="bg-pink-soft px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1120px] gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-brand">Let&apos;s work together</p>
          <h2 id="service-contact-title" className="mt-3 font-serif text-4xl leading-tight text-zinc-900 sm:text-5xl">
            Start your <span className="italic text-pink-brand">{serviceName.toLowerCase()}</span> project.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600">
            Tell us a little about what you need. Your details will open in WhatsApp so you can send them directly to our team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-pink-brand/20 bg-white p-5 shadow-[0_18px_55px_rgba(25,25,25,0.07)] sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-zinc-700">
              Name <span className="text-pink-brand">*</span>
              <input required name="name" autoComplete="name" placeholder="Your name" className="mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm font-normal outline-none transition focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
            </label>
            <label className="block text-xs font-semibold text-zinc-700">
              Email <span className="text-pink-brand">*</span>
              <input required name="email" type="email" autoComplete="email" placeholder="you@company.com" className="mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm font-normal outline-none transition focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
            </label>
          </div>
          <label className="mt-5 block text-xs font-semibold text-zinc-700">
            Phone number <span className="font-normal text-zinc-400">(optional)</span>
            <input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" className="mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm font-normal outline-none transition focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
          </label>
          <label className="mt-5 block text-xs font-semibold text-zinc-700">
            Tell us about your project <span className="text-pink-brand">*</span>
            <textarea required name="message" rows={4} placeholder={`What would you like help with for ${serviceName.toLowerCase()}?`} className="mt-2 w-full resize-y rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
          </label>
          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 320, damping: 22 }} type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-pink-brand px-6 text-sm font-semibold text-zinc-900 shadow-[0_8px_22px_rgba(255,101,195,0.24)] transition-shadow hover:shadow-[0_12px_28px_rgba(255,101,195,0.35)] sm:w-auto">
            Continue in WhatsApp <FaArrowRight className="text-xs" />
          </motion.button>
        </form>
      </div>
    </section>
  );
}
