import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <p className="font-serif text-8xl leading-none text-pink-brand sm:text-9xl">404</p>
      <h1 className="mt-6 font-serif text-3xl text-zinc-900 sm:text-4xl">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-zinc-600">
        The page may have moved, or the address may be incorrect.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-pink-brand px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white"
      >
        Back to Digital World
      </Link>
    </main>
  );
}
