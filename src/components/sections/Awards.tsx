"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Reveal from "../motion/Reveal";

const posts = [
  { title: "Why Some Hyderabad Business Websites Fail to Generate Leads Even After SEO", image: "/images/awards/award-1.webp" },
  { title: "The Role of UI/UX in Business Website Growth", image: "/images/awards/award-2.webp" },
  { title: "Why Mobile-First Website Development Is No Longer Optional", image: "/images/awards/award-3.webp" },
  { title: "Inside the PR Playbook of Successful Brands", image: "/images/awards/award-4.webp" },
];

export default function Awards() {
  return (
    <section id="thoughts" className="border-b border-pink-100 bg-white px-6 py-14 text-zinc-900 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <h2 className="text-center font-serif text-4xl leading-tight sm:text-5xl md:text-[58px]">
            Awards <span className="italic text-pink-brand">&amp; Press</span>
          </h2>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {posts.map((post, index) => (
            <Reveal key={post.title} delay={index * 0.06} className="h-full">
              <motion.article whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 320, damping: 24 }} className="h-full overflow-hidden border border-zinc-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
                <Link href="/services/website-development" className="group block">
                  <div className="relative aspect-[1.65] w-full overflow-hidden bg-pink-50">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 40vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-[11px] font-semibold leading-relaxed text-pink-brand">March 6, 2026</p>
                    <h3 className="mt-2 min-h-[4.5rem] font-sans text-sm font-semibold leading-[1.45] text-zinc-800 underline decoration-zinc-300 underline-offset-2 sm:text-base">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
