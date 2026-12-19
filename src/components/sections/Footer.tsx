"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { site } from "@/lib/site";
import Reveal from "../motion/Reveal";

const socials = [
  { label: "Instagram", href: site.social.instagram, icon: <FaInstagram /> },
  { label: "Facebook", href: site.social.facebook, icon: <FaFacebookF /> },
  { label: "YouTube", href: site.social.youtube, icon: <FaYoutube /> },
  { label: "LinkedIn", href: site.social.linkedin, icon: <FaLinkedinIn /> },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-white">
      <Reveal className="mx-auto max-w-[1120px]">
        <div className="flex flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row sm:px-8">
          <motion.div whileHover={{ rotate: -4, scale: 1.04 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
            <Image src="/logo.png" alt="Digital World by T" width={90} height={90} className="h-14 w-14 object-contain" />
          </motion.div>
          <div className="text-center text-xs leading-relaxed text-zinc-700 sm:text-right">
            <p>Phone: <a className="transition-colors hover:text-pink-brand" href={`tel:${site.phoneHref}`}>{site.phone}</a></p>
            <p>Email: <a className="transition-colors hover:text-pink-brand" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div className="flex items-center gap-3 text-lg text-zinc-900">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                aria-label={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.12, color: "#ff65c3" }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 340, damping: 18 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal variant="fade">
        <div className="flex flex-col items-center justify-between gap-2 bg-black px-5 py-3 text-center text-[10px] text-white sm:flex-row sm:px-8">
          <span>© {site.year} {site.name}. All rights reserved.</span>
          <span>Terms and Conditions&nbsp; | &nbsp;Privacy Policy&nbsp; | &nbsp;Contact Us</span>
        </div>
      </Reveal>
    </footer>
  );
}
