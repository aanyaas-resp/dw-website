"use client";

import type { FormEvent } from "react";
import Reveal from "../motion/Reveal";
import { getWhatsAppUrl, site } from "@/lib/site";

function BotanicalLineArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1800 320"
      preserveAspectRatio="xMidYMax meet"
      className="pointer-events-none absolute bottom-0 left-1/2 h-[230px] w-[1200px] max-w-none -translate-x-1/2 text-zinc-900 sm:h-[270px] sm:w-full"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    >
      <path d="M0 319C110 314 190 319 300 315c130-5 236 4 365 0 155-5 270 4 414 0 135-4 270 4 401 0 130-4 212 3 320 0" />
      <path d="M90 318c-4-48 4-87-6-139m3 93c-24-10-37-29-44-48m47 23c18-14 25-32 28-53m-32 24c-18-8-28-21-35-37m39 12c14-13 18-27 21-42m-31 91c15-5 26-15 33-27" />
      <path d="M245 318c8-65-5-111 2-182m0 142c-34-11-48-34-58-60m59 33c26-20 36-45 39-74m-39 40c-25-10-38-27-45-49m45 21c20-17 26-37 29-59m-28 122c26-7 43-24 53-46m-55-39c-23-8-34-23-41-42" />
      <path d="M420 318c-6-48 9-91 4-143m-2 112c-27-9-39-29-44-49m47 21c22-14 30-34 34-56m-34 25c-19-7-28-21-32-37m34 9c16-13 20-29 22-45" />
      <path d="M590 318c6-73-5-122 5-202m-1 157c-30-10-44-30-50-54m53 26c25-18 33-39 38-65m-40 37c-22-9-33-24-40-45m45 10c17-17 22-37 25-57m-25 122c24-7 40-22 49-42" />
      <path d="M760 318c-3-48 4-82-2-128m0 90c-21-8-32-25-37-43m39 18c17-13 25-29 28-48m-31 23c-16-7-24-18-29-33m34 5c12-12 16-25 17-39" />
      <path d="M930 318c8-65-2-105 9-177m-4 140c-27-9-40-27-48-50m53 25c20-15 30-35 33-58m-37 31c-20-8-31-22-36-41m39 11c16-14 22-31 24-49m-27 100c22-7 36-21 45-39" />
      <path d="M1110 318c-7-58 5-97 0-151m-1 118c-26-8-38-26-43-47m45 21c21-15 29-34 32-56m-33 27c-20-7-29-20-35-38m39 10c14-13 19-28 20-43" />
      <path d="M1285 318c7-74-8-122 3-193m-1 152c-28-8-43-27-50-50m52 27c23-16 34-36 38-61m-40 31c-22-8-34-23-40-43m44 11c17-15 23-33 26-52m-30 111c23-7 39-22 48-43" />
      <path d="M1470 318c-4-49 7-84 3-133m-1 99c-24-8-36-26-42-45m44 20c19-13 27-31 30-52m-33 25c-17-7-27-20-32-36m36 8c14-12 18-26 20-42" />
      <path d="M1650 318c7-63-4-105 5-171m-2 135c-26-8-39-27-46-48m49 25c21-16 30-35 34-58m-37 30c-19-8-29-22-35-41m39 10c15-14 20-30 22-48" />
      <g>
        <path d="M350 318c10-55 22-90 29-127m-20 82c-20-6-32-16-40-32m47 8c17-11 24-24 30-42" />
        <circle cx="380" cy="174" r="7" />
        <path d="M380 174c-14-14-28-5-24 7 3 8 15 7 24-7Zm0 0c-2-19 13-25 20-15 5 7-3 17-20 15Zm0 0c16-10 29 1 22 12-5 7-17 3-22-12Zm0 0c10 16-1 28-12 20-7-5-3-16 12-20Zm0 0c-19 3-26-12-16-20 7-5 17 2 16 20Z" />
      </g>
      <g>
        <path d="M700 318c-4-47 4-83 0-120m0 82c-17-6-28-17-33-32m34 10c16-12 23-25 26-42" />
        <circle cx="701" cy="180" r="6" />
        <path d="M701 180c-14-12-26-4-22 6 3 7 13 6 22-6Zm0 0c-1-16 12-21 18-12 4 6-3 14-18 12Zm0 0c14-8 24 1 18 10-4 6-14 3-18-10Zm0 0c8 13-1 23-10 16-6-4-3-13 10-16Zm0 0c-16 2-21-10-13-17 6-4 14 2 13 17Z" />
      </g>
      <g>
        <path d="M1050 318c-5-57 9-93 2-133m2 92c-18-5-31-17-37-35m39 13c17-11 25-26 29-44" />
        <circle cx="1052" cy="163" r="7" />
        <path d="M1052 163c-15-13-28-4-23 7 3 7 14 6 23-7Zm0 0c-1-18 13-24 19-14 5 7-3 16-19 14Zm0 0c15-9 27 1 20 11-5 7-16 3-20-11Zm0 0c9 15-1 26-11 18-6-5-3-15 11-18Zm0 0c-18 3-24-11-15-19 7-5 16 2 15 19Z" />
      </g>
      <g>
        <path d="M1390 318c4-48-1-85 8-124m-5 86c-18-7-29-18-34-36m39 14c16-11 24-25 28-42" />
        <circle cx="1400" cy="174" r="6" />
        <path d="M1400 174c-13-12-25-4-21 6 3 7 13 6 21-6Zm0 0c-1-16 12-21 18-12 4 6-3 14-18 12Zm0 0c14-8 24 1 18 10-4 6-14 3-18-10Zm0 0c8 13-1 23-10 16-6-4-3-13 10-16Zm0 0c-16 2-21-10-13-17 6-4 14 2 13 17Z" />
      </g>
    </svg>
  );
}

export default function Newsletter() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = `Hi ${site.name}, I'd like to subscribe to the newsletter.\nName: ${name}\nEmail: ${email}`;

    window.location.assign(getWhatsAppUrl(message));
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="relative isolate min-h-[540px] overflow-hidden border-t border-lime-200 bg-white pl-5 pr-16 pb-56 pt-14 sm:pl-8 sm:pr-20 sm:pt-20 md:min-h-[640px] md:pr-24 md:pb-64 md:pt-24 xl:pr-8"
    >
      <BotanicalLineArt />
      <div className="relative z-10 mx-auto max-w-[1080px]">
        <Reveal>
          <h2
            id="newsletter-title"
            className="text-center font-sans text-3xl font-light uppercase tracking-[0.06em] text-zinc-900 sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Subscribe to our newsletter
          </h2>
          <span aria-hidden="true" className="mx-auto mt-4 block size-3.5 rounded-full bg-black" />
        </Reveal>

        <Reveal delay={0.12}>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-x-10 gap-y-6 sm:mt-10 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Name</span>
              <input
                required
                autoComplete="name"
                name="name"
                placeholder="Name *"
                aria-label="Name"
                className="h-12 w-full border-b border-zinc-500 bg-transparent px-0 text-lg text-zinc-900 outline-none transition placeholder:text-zinc-700 focus:border-zinc-900"
              />
            </label>
            <label className="block">
              <span className="sr-only">Email address</span>
              <input
                required
                autoComplete="email"
                name="email"
                type="email"
                placeholder="Email Address *"
                aria-label="Email address"
                className="h-12 w-full border-b border-zinc-500 bg-transparent px-0 text-lg text-zinc-900 outline-none transition placeholder:text-zinc-700 focus:border-zinc-900"
              />
            </label>
            <button
              type="submit"
              className="mt-1 inline-flex min-h-14 w-fit items-center justify-center bg-zinc-800 px-10 text-lg font-semibold text-white transition-colors hover:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 sm:col-span-2"
            >
              Send
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
