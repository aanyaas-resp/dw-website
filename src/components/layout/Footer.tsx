"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

const socials = [
  { label: "Instagram", href: site.social.instagram, icon: <FaInstagram /> },
  { label: "LinkedIn", href: site.social.linkedin, icon: <FaLinkedinIn /> },
];

const explore = [
  { label: "About", href: "/#about" },
  { label: "Clients", href: "/#clients" },
  { label: "Our work", href: "/#work" },
  { label: "Services", href: "/#services" },
];

const legal = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-zinc-950 text-white">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=85"
        alt=""
        fill
        sizes="100vw"
        quality={90}
        className="object-cover object-center"
        aria-hidden="true"
      />
      {/* Dark overlay for legibility */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/70" />

      <div className="relative mx-auto w-full max-w-[1200px] px-6 sm:px-8">
        {/* Top: heading + CTA */}
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-white/15 py-16 md:flex-row md:items-end md:justify-between md:py-20">
            <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
              Let&apos;s talk about your project.
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex w-fit items-center gap-2 border border-white px-6 py-3 text-sm font-medium transition-colors duration-300 hover:bg-white hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start a project
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {/* Main grid */}
        <Reveal>
          <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-5">
              <motion.div
                whileHover={{ rotate: -3, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="flex w-fit items-center gap-4"
              >
                <Image
                  src="/logo.png"
                  alt=""
                  width={80}
                  height={80}
                  className="h-12 w-12 rounded-full bg-white p-1 object-contain"
                />
                <span className="font-serif text-xl">Digital World</span>
              </motion.div>

              <div className="mt-8 flex items-center gap-5 text-lg">
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    aria-label={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Explore */}
            <nav aria-label="Footer navigation" className="lg:col-span-3">
              <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-white/50">Explore</h3>
              <ul className="space-y-3 text-sm">
                {explore.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-white/80 transition-colors duration-300 hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="lg:col-span-4">
              <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-white/50">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href={`tel:${site.phoneHref}`} className="text-base text-white/85 transition-colors duration-300 hover:text-white">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="break-all text-base text-white/85 transition-colors duration-300 hover:text-white">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <Reveal variant="fade">
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-xs text-white/55 md:flex-row">
            <span>© {site.year} Digital World. All rights reserved.</span>
            <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {legal.map((item) => (
                <a key={item.label} href={item.href} className="transition-colors duration-300 hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}