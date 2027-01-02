"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { useContactModal } from "@/components/layout/ContactModal";
import { site } from "@/lib/site";

const links = [
  ["Home", "top"],
  ["About us", "about"],
  ["Work", "work"],
  ["Services", "services"],
  ["Contact us", "contact"],
];

export default function Header() {
  const { open } = useContactModal();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  // On the home page links scroll in place; on other pages they go back to the home page section.
  const prefix = pathname === "/" ? "" : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Digital World home" className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={96} height={96} priority className="h-14 w-14 object-contain" />
          <span className="max-w-28 font-serif text-sm leading-tight text-zinc-900 sm:max-w-none sm:text-base">Digital World</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map(([label, target], i) => (
            <a
              key={target}
              href={`${prefix}#${target}`}
              className={`text-xs font-medium uppercase transition hover:text-pink-ink ${i === 0 ? "text-zinc-900" : "text-zinc-500"}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-900 transition hover:border-pink-brand md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
          <button
            onClick={open}
            className="hidden rounded-full border border-zinc-900 px-4 py-2 text-xs font-medium transition hover:bg-pink-brand sm:px-6 md:inline-flex"
          >
            Let&apos;s talk
          </button>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Instagram"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition hover:bg-pink-brand hover:text-zinc-900 md:flex"
          >
            <FaInstagram aria-hidden="true" size={16} />
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-[#0A66C2] transition hover:bg-pink-brand hover:text-zinc-900 md:flex"
          >
            <FaLinkedinIn aria-hidden="true" size={16} />
          </a>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-zinc-200 bg-white px-5 py-2 md:hidden">
          <ul>
            {links.map(([label, target]) => (
              <li key={target}>
                <a
                  href={`${prefix}#${target}`}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-zinc-100 py-4 text-sm font-medium uppercase tracking-wide text-zinc-900 transition hover:text-pink-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
