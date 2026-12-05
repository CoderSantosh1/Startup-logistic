"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { site, type GalleryData, type SectionProps } from "@/data";
import Reveal from "../ui/Reveal";

export default function Gallery({ data = site.gallery }: SectionProps<GalleryData>) {
  const categories = [data.allLabel, ...data.categories];
  const galleryItems = data.items;
  const [filter, setFilter] = useState(data.allLabel);
  const [index, setIndex] = useState<number | null>(null);

  const items = filter === data.allLabel ? galleryItems : galleryItems.filter((g) => g.category === filter);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index === null ? null : items[index];

  return (
    <section id="gallery" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="up" className="mb-10 text-center sm:mb-12">
          <p className="text-sm font-medium tracking-[0.25em] text-brand uppercase">{data.badge}</p>
          <h2 className="mt-3 text-4xl tracking-tight sm:text-5xl">{data.title}</h2>
          <span className="title-line text-brand" aria-hidden />
        </Reveal>

        <div role="tablist" aria-label="Filter gallery" className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                filter === c ? "bg-brand text-white" : "bg-white text-ink hover:bg-brand/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
          {items.map((g, i) => (
            <Reveal as="li" key={g.id} variant="zoom" delay={(i % 4) * 110} className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block h-full w-full overflow-hidden rounded-sm focus-visible:outline-4 focus-visible:outline-brand"
                aria-label={`Open image: ${g.alt}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-brand opacity-0 transition group-hover:opacity-100">
                  {g.category}
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <div className="relative aspect-[16/10] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className="rounded-sm object-contain" />
            <p className="absolute -bottom-10 left-0 text-white/80">{current.alt}</p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="absolute top-4 right-4 h-12 w-12 rounded-full bg-white/10 text-3xl text-white hover:bg-white/25">
            ×
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-2 h-12 w-12 rounded-full bg-white/10 text-2xl text-white hover:bg-white/25 sm:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-2 h-12 w-12 rounded-full bg-white/10 text-2xl text-white hover:bg-white/25 sm:right-6"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
