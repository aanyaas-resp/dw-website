"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft, FaEnvelope, FaInstagram, FaLinkedinIn, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { getWhatsAppUrl, site } from "@/lib/site";

const spring = { type: "spring" as const, stiffness: 360, damping: 24 };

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
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ ...spring, delay: 0.4 }}
        className="fixed right-2 top-1/2 z-40 -translate-y-1/2 sm:right-4"
      >
        <div className="flex flex-col items-center gap-1.5 rounded-[26px] border border-white/80 bg-white/90 p-1.5 shadow-[0_16px_45px_rgba(25,25,25,0.2)] backdrop-blur-md sm:gap-2 sm:p-2">
          <motion.button
            type="button"
            onClick={() => {
              if (window.history.length > 1) router.back();
              else router.push("/");
            }}
            aria-label="Go back"
            whileHover={{ scale: 1.08, rotate: -8 }}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-sm text-white shadow-sm sm:h-10 sm:w-10"
          >
            <FaArrowLeft />
          </motion.button>

          <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence>
              {isPanelOpen && (
                <motion.aside
                  key="quick-contact"
                  initial={{ x: 14, opacity: 0, scale: 0.97 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  exit={{ x: 14, opacity: 0, scale: 0.97 }}
                  transition={spring}
                  className="absolute right-full top-1/2 mr-3 max-h-[min(90dvh,680px)] w-[min(360px,calc(100vw-4.5rem))] -translate-y-1/2 overflow-y-auto rounded-[26px] border border-white bg-white text-zinc-900 shadow-[0_24px_70px_rgba(25,25,25,0.28)]"
                  id="quick-contact"
                  aria-label="Quick contact form"
                >
                  
                  <form
                    className="space-y-3.5 p-5 sm:p-6"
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
                    <label htmlFor="quick-contact-name" className="block text-[11px] font-semibold uppercase tracking-wide text-zinc-600">Your name
                      <input id="quick-contact-name" required name="name" autoComplete="name" placeholder="e.g. Alex Morgan" className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm font-normal normal-case tracking-normal text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
                    </label>
                    <label htmlFor="quick-contact-phone" className="block text-[11px] font-semibold uppercase tracking-wide text-zinc-600">Phone number
                      <input id="quick-contact-phone" required name="phone" type="tel" autoComplete="tel" placeholder="Your best contact number" className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm font-normal normal-case tracking-normal text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
                    </label>
                    <label htmlFor="quick-contact-email" className="block text-[11px] font-semibold uppercase tracking-wide text-zinc-600">Email address
                      <input id="quick-contact-email" required name="email" type="email" autoComplete="email" placeholder="you@company.com" className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm font-normal normal-case tracking-normal text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
                    </label>
                    <label htmlFor="quick-contact-message" className="block text-[11px] font-semibold uppercase tracking-wide text-zinc-600">Project details
                      <textarea id="quick-contact-message" required name="message" rows={3} placeholder="What would you like to create or grow?" className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-pink-brand focus:bg-white focus:ring-4 focus:ring-pink-brand/15" />
                    </label>
                    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={spring} type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-pink-brand px-4 text-sm font-semibold text-zinc-900 shadow-[0_8px_22px_rgba(255,101,195,0.3)]">
                      <FaWhatsapp className="text-base" /> Continue in WhatsApp
                    </motion.button>
                    <p className="text-center text-[10px] leading-relaxed text-zinc-400">Your details will be added to a WhatsApp message for our team.</p>
                  </form>
                </motion.aside>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={() => {
                if (isPanelOpen) closePanel();
                else setIsPinnedOpen(true);
              }}
              aria-expanded={isPanelOpen}
              aria-controls="quick-contact"
              aria-label="Contact us"
              whileHover={{ scale: 1.04, x: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className="flex min-h-[104px] w-10 flex-col items-center justify-center gap-2 rounded-2xl bg-pink-brand px-1 py-4 text-zinc-900 shadow-[0_5px_18px_rgba(255,101,195,0.35)] sm:min-h-[112px] sm:w-11"
            >
              <span
                className="shrink-0 text-[12px] font-semibold uppercase tracking-wider"
                style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
              >
                contact
              </span>
              <FaEnvelope className="shrink-0 text-sm" />
            </motion.button>
          </div>

          <motion.a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Open WhatsApp"
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            className="group relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-sm sm:h-11 sm:w-11"
          >
            <FaWhatsapp className="text-lg" />
            <span className="pointer-events-none absolute right-full mr-3 translate-x-1 whitespace-nowrap rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100">WhatsApp us</span>
          </motion.a>

          <motion.a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Instagram"
            whileHover={{ scale: 1.08, rotate: -5 }}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            className="group relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white shadow-sm sm:h-11 sm:w-11"
          >
            <FaInstagram className="text-lg" />
            <span className="pointer-events-none absolute right-full mr-3 translate-x-1 whitespace-nowrap rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100">Instagram</span>
          </motion.a>

          <motion.a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn"
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            className="group relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0A66C2] text-white shadow-sm sm:h-11 sm:w-11"
          >
            <FaLinkedinIn className="text-lg" />
            <span className="pointer-events-none absolute right-full mr-3 translate-x-1 whitespace-nowrap rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100">LinkedIn</span>
          </motion.a>

        </div>
      </motion.div>

      <motion.a
        href={`tel:${site.phoneHref}`}
        aria-label={`Call ${site.phone}`}
        initial={{ scale: 0, rotate: -35 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ ...spring, delay: 0.6 }}
        whileHover={{ scale: 1.12, rotate: 8 }}
        whileTap={{ scale: 0.93 }}
        className="fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-pink-brand text-lg text-zinc-900 shadow-[0_8px_24px_rgba(255,101,195,0.45)] sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-pink-brand"
          animate={{ scale: [1, 1.55], opacity: [0.42, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut" }}
        />
        <FaPhone className="relative" />
      </motion.a>
    </>
  );
}
