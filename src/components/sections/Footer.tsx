"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { useContactModal } from "../ContactModal";
import { site } from "@/lib/site";
import Reveal from "../motion/Reveal";

export default function Footer() {
  const { open } = useContactModal();

  return (
    <footer id="contact" className="bg-zinc-100 p-2.5 sm:p-4">
      <div className="mx-auto max-w-[1280px] overflow-hidden bg-ink text-white">
        <div className="grid min-h-[240px] grid-cols-1 gap-3 px-5 py-6 min-[420px]:grid-cols-[1.1fr_0.9fr] sm:px-8">
          <Reveal>
            <div>
              <p className="text-[10px] font-semibold">{site.name}</p>
              <h2 className="mt-8 font-serif text-[1.625rem] leading-[1.05] sm:text-3xl md:text-5xl">
                Make your <span className="block italic">mark</span>
              </h2>
              <button
                onClick={open}
                className="mt-4 rounded-full border border-white/70 px-4 py-1 text-[10px] font-medium text-white transition hover:bg-white hover:text-ink"
              >
                Work with us
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="pt-6 min-[420px]:pt-12 sm:pt-14">
            <div className="text-[9px] leading-snug text-white sm:text-xs">
              <a href={`mailto:${site.email}`} className="break-all hover:text-pink-brand">{site.email}</a>
              <p className="mt-1">
                <a href={`tel:${site.phoneHref}`} className="hover:text-pink-brand">{site.phone}</a>
              </p>
              <p className="mt-4">
                Digital World by T
                <br />
                Serving brands worldwide
              </p>
              <div className="mt-5 flex gap-2.5">
                <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 transition hover:bg-white hover:text-ink"><FaFacebookF /></a>
                <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X" className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 transition hover:bg-white hover:text-ink"><FaXTwitter /></a>
                <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 transition hover:bg-white hover:text-ink"><FaInstagram /></a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative flex h-[235px] items-start px-6 sm:px-8 md:h-[300px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/2 z-0 h-[210px] w-[210px] -translate-y-1/2 sm:right-6 md:h-[280px] md:w-[280px]"
          >
            <Image
              src="/images/about/earth-outline.webp"
              alt=""
              fill
              sizes="(min-width: 768px) 280px, 210px"
              quality={90}
              className="object-contain brightness-0 invert opacity-20"
            />
          </div>
          <Reveal className="relative z-10 h-[235px] w-[320px] max-w-full md:h-[300px] md:w-[480px]">
            <Image src="/images/illustrations/laptop.webp" alt="" fill sizes="(min-width: 768px) 480px, 320px" quality={90} className="object-contain object-top" />
          </Reveal>
          <Reveal delay={0.12} className="absolute bottom-4 right-6 z-10 flex flex-col items-end gap-2 text-right text-[9px] text-white/50 sm:right-8">
            <p>© {site.year} {site.name}. All rights reserved.</p>
            <a href="https://aniketwebdev.in" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              Website developed by aniketwebdev.in
            </a>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
