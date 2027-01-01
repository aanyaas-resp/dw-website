import type { ReactNode } from "react";

// Section heading in the reference style: serif with an italic, highlighted word.
export default function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-serif text-5xl leading-tight text-zinc-900 md:text-6xl ${className}`}>{children}</h2>;
}
