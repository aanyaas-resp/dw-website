"use client";

import Image from "next/image";
import Link from "next/link";
import { useContactModal } from "@/components/layout/ContactModal";

const links = [["Home", "top"],["About us", "about"], ["Work", "work"], ["Services", "services"], ["Contact us", "contact"]];

export default function Header() {
  const { open } = useContactModal();
  return <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
    <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
      <Link href="/" aria-label="Digital World home" className="flex items-center gap-2">
        <Image src="/logo.png" alt="" width={96} height={96} priority className="h-14 w-14 object-contain" />
        <span className="max-w-28 font-serif text-sm leading-tight text-zinc-900 sm:max-w-none sm:text-base">Digital World</span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">{links.map(([label, target], i) => <a key={target} href={`#${target}`} className={`text-[11px] font-medium uppercase transition hover:text-pink-brand ${i === 0 ? "text-zinc-900" : "text-zinc-500"}`}>{label}</a>)}</nav>
      <button onClick={open} className="rounded-full border border-zinc-900 px-4 py-2 text-xs font-medium transition hover:bg-pink-brand sm:px-6">Let&apos;s talk</button>
    </div>
  </header>;
}
