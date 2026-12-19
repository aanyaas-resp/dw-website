"use client";

import Image from "next/image";
import Link from "next/link";
import { useContactModal } from "../ContactModal";

const links = [["Home", "top"],["About us", "about"], ["Work", "work"], ["Services", "services"], ["Resources", "thoughts"], ["Contact us", "contact"]];

export default function Header() {
  const { open } = useContactModal();
  return <header className="relative z-30 border-b border-zinc-200 bg-white">
    <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
      <Link href="/" aria-label="Digital World by T home"><Image src="/logo.png" alt="Digital World by T" width={96} height={96} priority className="h-14 w-14 object-contain" /></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">{links.map(([label, target], i) => <a key={target} href={`#${target}`} className={`text-[11px] font-medium uppercase transition hover:text-pink-brand ${i === 0 ? "text-zinc-900" : "text-zinc-500"}`}>{label}</a>)}</nav>
      <button onClick={open} className="rounded-full border border-zinc-900 px-4 py-2 text-xs font-medium transition hover:bg-pink-brand sm:px-6">Let&apos;s talk</button>
    </div>
  </header>;
}
