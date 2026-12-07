"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, type HeroData, type SectionProps } from "@/data";

export default function Hero({ data = site.hero }: SectionProps<HeroData>) {
  const { slides, intervalMs } = data;
  const [index, setIndex] = useState(0);

  // Advances on its own forever; no user controls.
  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), intervalMs);
    return () => window.clearInterval(t);
  }, [slides.length, intervalMs]);

  const slide = slides[index];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate flex h-svh min-h-[560px] items-center overflow-hidden bg-ink sm:items-end"
    >
      {slides.map((s, i) => (
        <div
          key={s.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1400ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.image}
            alt={s.alt}
            fill
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            sizes="100vw"
            className={`object-cover ${i === index ? "animate-ken-burns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/30 to-black/60 sm:from-black/20 sm:via-black/5 sm:to-black/65" />

      <div className="mx-auto w-full max-w-7xl px-4 pb-0 text-center sm:px-6 sm:pb-28" aria-live="polite">
        <h1 key={index} className="text-5xl leading-[0.95] font-normal tracking-tight text-white drop-shadow-lg sm:text-7xl lg:text-[104px]">
          <span className="animate-slide-in block">{slide.line1}</span>
          <span className="animate-slide-in block [animation-delay:180ms]">{slide.line2}</span>
        </h1>
      </div>

      
    </section>
  );
}
