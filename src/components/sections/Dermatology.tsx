"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "../motion/Reveal";

// Reel links from the project brief (public/top dematolofy/links.txt).
const reels = [
  "https://www.instagram.com/reel/DdWOU4ayYor/",
  "https://www.instagram.com/reel/DTu8ABDgYo7/",
  "https://www.instagram.com/reel/DbsuoK4JhIb/",
];

// Instagram's embed native size. It renders correctly at this size.
const EMBED_W = 328;
const EMBED_H = 480;

function ReelEmbed({ href, title }: { href: string; title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  // Instagram's embed is heavy, so it is only loaded once the card is about to scroll into view.
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    // Shrink the embed only when its card is narrower than 328px. Never enlarge it.
    const update = () => setScale(Math.min(1, el.clientWidth / EMBED_W));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className="flex w-full justify-center overflow-hidden rounded-xl bg-white"
      style={{ height: EMBED_H * scale }}
    >
      {/* Sized to the scaled embed so it stays centered in the card. */}
      <div
        className="relative shrink-0"
        style={{ width: EMBED_W * scale, height: EMBED_H * scale }}
      >
        {inView ? (
          <iframe
            src={`${href}embed/`}
            title={title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            scrolling="no"
            className="absolute left-0 top-0 border-0"
            style={{
              width: EMBED_W,
              height: EMBED_H,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          />
        ) : (
          <div className="absolute inset-0 animate-pulse bg-zinc-100" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

export default function Dermatology() {
  return (
    <section className="bg-white pb-16 md:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="font-sans text-xs font-bold uppercase tracking-wider text-pink-brand sm:text-sm">
            Top dermatology &amp; aesthetic clinic
          </p>
        </Reveal>

        {/* Mobile: swipeable carousel with right padding so the floating sidebar never covers the last card.
            md+: three equal columns. */}
        <div
          className="
            mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            -mx-5 px-5 pr-20
            sm:-mx-8 sm:px-8 sm:pr-8 sm:mt-6
            md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pr-0 md:pb-0
          "
        >
          {reels.map((href, i) => (
            <Reveal
              key={href}
              variant="scale"
              delay={i * 0.1}
              className="shrink-0 snap-center w-[85vw] max-w-[328px] sm:w-[328px] md:w-full md:max-w-none"
            >
              <ReelEmbed
                href={href}
                title={`Instagram reel ${i + 1} from the dermatology and aesthetic clinic`}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 max-w-md font-serif text-2xl leading-snug text-zinc-900 sm:mt-10 sm:text-3xl">
            Inside the <span className="font-bold">PR Playbook</span> of Successful Brands
          </p>
        </Reveal>
      </div>
    </section>
  );
}