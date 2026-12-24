import type { ReactNode } from "react";
import Link from "next/link";
import Footer from "@/components/sections/Footer";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="min-h-screen bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-[860px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-pink-brand"
          >
            <span aria-hidden="true">←</span> Digital World
          </Link>

          <header className="mt-14 border-b border-zinc-200 pb-8 sm:mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-brand">
              Legal
            </p>
            <h1 className="mt-3 font-serif text-4xl text-zinc-900 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-zinc-500">Last updated: December 24, 2026</p>
          </header>

          <article className="space-y-8 py-8 text-sm leading-7 text-zinc-700 sm:py-10 sm:text-base">
            {children}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
