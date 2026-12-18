"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft, FaEnvelope, FaInstagram, FaPhone, FaWhatsapp, FaXmark } from "react-icons/fa6";
import { getWhatsAppUrl, site } from "@/lib/site";

export default function FloatingButtons() {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const isPanelOpen = isHovered || isPinnedOpen;

  const closePanel = () => {
    setIsPinnedOpen(false);
    setIsHovered(false);
  };

  return (
    <>
      <div
        className="fixed right-0 top-1/2 z-40 flex w-12 -translate-y-1/2 flex-col items-end sm:w-16"
      >
        <motion.button
          type="button"
          onClick={() => {
            if (window.history.length > 1) {
              router.back();
            } else {
              router.push("/");
            }
          }}
          aria-label="Go back"
          whileHover={{ x: -5 }}
          className="flex h-10 w-12 items-center justify-center rounded-tl-lg bg-ink text-white transition-colors hover:bg-zinc-800 sm:h-12 sm:w-16"
        >
          <FaArrowLeft />
        </motion.button>
        <div
          className="relative h-24 w-12 sm:h-28 sm:w-16"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence>
            {isPanelOpen && (
              <motion.aside
                key="quick-contact"
                initial={{ x: 36, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 36, opacity: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                className="absolute right-full top-1/2 mr-2 max-h-[calc(100dvh-1rem)] w-[min(290px,calc(100vw-72px))] -translate-y-1/2 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-xl"
                id="quick-contact"
                aria-label="Quick contact form"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-sans text-xl font-medium text-zinc-950">Contact Form</h2>
                  <button onClick={closePanel} aria-label="Close quick contact form" className="rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
                    <FaXmark />
                  </button>
                </div>

                <form
                  className="mt-4 space-y-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const message = [
                      `Hi ${site.name}, I'd like to discuss a project.`,
                      `Name: ${String(formData.get("name") ?? "").trim()}`,
                      `Phone: ${String(formData.get("phone") ?? "").trim()}`,
                      `Email: ${String(formData.get("email") ?? "").trim()}`,
                      `Message: ${String(formData.get("message") ?? "").trim()}`,
                    ].join("\n");
                    window.location.assign(getWhatsAppUrl(message));
                  }}
                >
                  <label className="sr-only" htmlFor="quick-contact-name">Name</label>
                  <input id="quick-contact-name" required name="name" autoComplete="name" placeholder="Name" className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100" />
                  <label className="sr-only" htmlFor="quick-contact-phone">Phone</label>
                  <input id="quick-contact-phone" required name="phone" type="tel" autoComplete="tel" placeholder="Phone*" className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100" />
                  <label className="sr-only" htmlFor="quick-contact-email">Email</label>
                  <input id="quick-contact-email" required name="email" type="email" autoComplete="email" placeholder="Email*" className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100" />
                  <label className="sr-only" htmlFor="quick-contact-message">Message</label>
                  <textarea id="quick-contact-message" required name="message" rows={4} placeholder="Message" className="w-full resize-none rounded-3xl border border-zinc-300 px-4 py-3 text-sm outline-none transition placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100" />
                  <button type="submit" className="flex h-12 w-full items-center justify-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-zinc-800">
                    Submit
                  </button>
                </form>
              </motion.aside>
            )}
          </AnimatePresence>
          <motion.button
            type="button"
            onClick={() => {
              if (isPanelOpen) {
                closePanel();
              } else {
                setIsPinnedOpen(true);
              }
            }}
            aria-expanded={isPanelOpen}
            aria-controls="quick-contact"
            className="flex h-24 w-12 flex-col items-center justify-center gap-2 bg-[#d6ffa3] text-xs font-medium text-ink transition-colors hover:bg-[#c9f28f] sm:h-28 sm:w-16 sm:text-sm"
          >
            <FaEnvelope />
            <span className="text-[11px] sm:text-[13px]" style={{ writingMode: "vertical-rl" }}>Contact Us</span>
          </motion.button>
        </div>
        <div className="relative h-12 w-12 sm:h-16 sm:w-16">
          <motion.a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Open WhatsApp"
            className="group absolute right-0 top-0 flex h-12 w-12 items-center justify-center bg-[#25D366] text-white transition-colors hover:bg-[#20bd5a] sm:h-16 sm:w-16"
          >
            <FaWhatsapp className="shrink-0 text-xl sm:text-2xl" />
            <span aria-hidden="true" className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-medium text-ink opacity-0 shadow-lg ring-1 ring-black/5 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:text-sm">
              Click WhatsApp
            </span>
          </motion.a>
        </div>
        <div className="relative h-12 w-12 sm:h-16 sm:w-16">
          <motion.a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Instagram"
            className="group absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-bl-lg bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white transition-opacity hover:opacity-90 sm:h-16 sm:w-16"
          >
            <FaInstagram className="shrink-0 text-xl sm:text-2xl" />
            <span aria-hidden="true" className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-medium text-ink opacity-0 shadow-lg ring-1 ring-black/5 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:text-sm">
              Click Instagram
            </span>
          </motion.a>
        </div>
      </div>

      <motion.a
        href={`tel:${site.phoneHref}`}
        aria-label="Call us"
        className="fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-pink-brand text-lg text-ink shadow-lg sm:bottom-6 sm:left-6 sm:h-14 sm:w-14 sm:text-xl"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 260, damping: 14 }}
        whileHover={{ scale: 1.12 }}
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-pink-brand"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
        <FaPhone className="relative" />
      </motion.a>
    </>
  );
}
