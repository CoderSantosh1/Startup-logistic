"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/image/hero.svg", alt: "Truck on a coastal road at sunset", line1: "Logistics, Redefined.", line2: "Delivery, Perfected." },
  { src: "/image/hero-bridge.svg", alt: "Trucks crossing a suspension bridge at sunset", line1: "Every Route.", line2: "Every Bridge." },
  { src: "/image/service-ocean.svg", alt: "Container ship at the port", line1: "Oceans Apart.", line2: "Never Out of Reach." },
  { src: "/image/hero-port-night.svg", alt: "Container port lit up at night", line1: "Ports That", line2: "Never Sleep." },
  { src: "/image/service-air.svg", alt: "Cargo plane taking off", line1: "Air Cargo.", line2: "At Full Speed." },
  { src: "/image/hero-convoy.svg", alt: "Truck convoy on a mountain highway at dawn", line1: "Built for", line2: "the Long Haul." },
  { src: "/image/hero-warehouse.svg", alt: "Inside a Vector Transit warehouse", line1: "Stored Smart.", line2: "Shipped Fast." },
  { src: "/image/hero-airport.svg", alt: "Cargo plane at the airport at night", line1: "Day or Night.", line2: "Always Moving." },
];

const INTERVAL = 5000;

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Advances on its own forever; no user controls.
  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearInterval(t);
  }, []);

  const slide = slides[index];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate flex h-svh min-h-[560px] items-end overflow-hidden bg-ink"
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1400ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            sizes="100vw"
            className={`object-cover ${i === index ? "animate-ken-burns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-black/5 to-black/65" />

      <div className="mx-auto w-full max-w-7xl px-4 pb-24 text-center sm:px-6 sm:pb-28" aria-live="polite">
        <h1 key={index} className="text-5xl leading-[0.95] font-normal tracking-tight text-white drop-shadow-lg sm:text-7xl lg:text-[104px]">
          <span className="animate-slide-in block">{slide.line1}</span>
          <span className="animate-slide-in block [animation-delay:180ms]">{slide.line2}</span>
        </h1>
      </div>

      
    </section>
  );
}
