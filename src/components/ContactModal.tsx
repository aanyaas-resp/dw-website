"use client";

import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { FaXmark } from "react-icons/fa6";
import { getWhatsAppUrl, site } from "@/lib/site";

type ContactContextValue = { open: () => void; close: () => void };

const ContactContext = createContext<ContactContextValue>({ open: () => {}, close: () => {} });

export function useContactModal() {
  return useContext(ContactContext);
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  // Open the contact popup automatically 5 seconds after the page loads.
  useEffect(() => {
    const t = setTimeout(() => setIsOpen(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setIsOpen(false);
  };

  return (
    <ContactContext.Provider value={{ open: () => setIsOpen(true), close }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/60 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-xl bg-white p-5 shadow-2xl sm:p-8"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                onClick={close}
                aria-label="Close"
                whileHover={{ rotate: 90 }}
                className="absolute right-4 top-4 text-lg text-zinc-500 hover:text-ink"
              >
                <FaXmark />
              </motion.button>
              <h3 className="font-serif text-3xl italic text-zinc-900">Take the next step</h3>

              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const details = [
                    `Name: ${String(formData.get("name") ?? "").trim()}`,
                    `Email: ${String(formData.get("email") ?? "").trim()}`,
                    `Phone: ${String(formData.get("phone") ?? "").trim()}`,
                    `Project: ${String(formData.get("message") ?? "").trim()}`,
                  ];
                  const message = `Hi ${site.name}, I'd like to discuss a project.\n${details.join("\n")}`;
                  window.location.assign(getWhatsAppUrl(message));
                }}
              >
                {["Name", "Email", "Phone"].map((label) => (
                  <label key={label} className="block text-sm text-zinc-700">
                    {label}
                    <input
                      name={label.toLowerCase()}
                      required={label !== "Phone"}
                      type={label === "Email" ? "email" : label === "Phone" ? "tel" : "text"}
                      autoComplete={label === "Name" ? "name" : label === "Email" ? "email" : "tel"}
                      className="mt-1 w-full border-b border-zinc-300 bg-transparent py-2 outline-none transition focus:border-pink-brand"
                    />
                  </label>
                ))}
                <label className="block text-sm text-zinc-700">
                  Tell us about your project
                  <textarea name="message" rows={3} className="mt-1 w-full border-b border-zinc-300 bg-transparent py-2 outline-none transition focus:border-pink-brand" />
                </label>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded bg-pink-brand px-6 py-3 font-medium text-ink"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ContactContext.Provider>
  );
}
