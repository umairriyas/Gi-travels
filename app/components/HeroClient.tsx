"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

export type Slide = {
  image: string;
  alt?: string;
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
};

const FALLBACK_SLIDES: Slide[] = [
  {
    image: "/hero-1.jpg",
    alt: "Pilgrims at the Holy Mosque in Makkah",
    eyebrow: "Trusted Hajj & Umrah Partner",
    headline: "Experience Comfortable and Quality Worship",
    subheadline:
      "Make your Hajj and Umrah dream come true with reliable package options, complete facilities, and caring guidance from start to finish.",
    ctaText: "View Packages",
    ctaLink: "/packages",
  },
  {
    image: "/hero-2.jpg",
    alt: "Pilgrims performing Umrah around the Kaaba",
    eyebrow: "Regular Umrah Package",
    headline: "A 10-Day Journey of Peace and Purpose",
    subheadline:
      "Visa, flights, accommodation near Haram Shariff with three meals, Ziyarat tours, and 24/7 group assistance included.",
    ctaText: "Explore Umrah",
    ctaLink: "/umrah",
  },
  {
    image: "/hero-3.jpg",
    alt: "Pilgrims in Mina during Hajj",
    eyebrow: "Regular Hajj Package",
    headline: "Your Sacred Journey, Handled with Care",
    subheadline:
      "25 days of complete support — visa, flights, premium B-category tents in Mina & Arafa, religious guidance, and on-ground assistance.",
    ctaText: "Explore Hajj",
    ctaLink: "/hajj",
  },
];

export default function HeroClient({ slides }: { slides?: Slide[] }) {
  const valid = slides?.filter((s) => s?.image && s?.headline);
  const items: Slide[] =
    valid && valid.length >= 3 ? valid.slice(0, 3) : FALLBACK_SLIDES;

  const [active, setActive] = useState(0);

  const goTo = useCallback(
    (i: number) => setActive((i + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [items.length]);

  const current = items[active] ?? FALLBACK_SLIDES[0];

  return (
    <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden">
      {items.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === active ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={i !== active}
        >
          <Image
            src={slide.image}
            alt={slide.alt || slide.headline}
            fill
            priority={i === 0}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
      ))}

      <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
        <div className="max-w-3xl">
          {current.eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-300">
              {current.eyebrow}
            </p>
          )}
          <h1 className="mb-4 text-4xl font-bold text-white drop-shadow-lg sm:text-5xl md:text-6xl">
            {current.headline}
          </h1>
          {current.subheadline && (
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-100 drop-shadow sm:text-lg">
              {current.subheadline}
            </p>
          )}
          {current.ctaText && (
            <Link
              href={current.ctaLink || "/packages"}
              className="inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-primary/90"
            >
              {current.ctaText}
            </Link>
          )}
        </div>
      </div>

      <button
        onClick={() => goTo(active - 1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60 md:left-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        onClick={() => goTo(active + 1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60 md:right-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === active
                ? "w-8 bg-white"
                : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
