"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, type HeaderData, type SectionProps } from "@/data";

export default function Header({ data = site.header }: SectionProps<HeaderData>) {
  const navLinks = data.navItems;
  const idsKey = [...navLinks, data.cta].map((l) => l.href.replace(/^#/, "")).join(",");
  const [active, setActive] = useState<string>(idsKey.split(",")[0]);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = idsKey.split(",");
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const line = window.innerHeight * 0.35;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [idsKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-brand-dark/90 shadow-lg backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href={navLinks[0].href} aria-label={`${data.logo.alt} home`} className="shrink-0">
          <Image src={data.logo.src} alt={data.logo.alt} width={data.logo.width} height={data.logo.height} preload />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-3 lg:flex">
          <ul className="flex items-center gap-1 rounded-sm bg-white/95 px-3 py-2 shadow">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                  className={`block rounded px-3 py-1.5 text-[15px] text-ink transition hover:text-brand ${
                    active === l.href.slice(1) ? "font-medium text-brand underline underline-offset-4" : ""
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={data.cta.href}
            className="rounded-sm bg-brand px-7 py-3 text-[15px] font-medium tracking-wide text-white uppercase shadow transition hover:bg-brand-light"
          >
            {data.cta.label}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded bg-white/95 text-ink shadow lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? "max-h-[420px]" : "max-h-0"}`}
      >
        <ul className="space-y-1 px-4 pb-5">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded px-3 py-3 text-white hover:bg-white/10 ${
                  active === l.href.slice(1) ? "bg-white/15 font-medium" : ""
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={data.cta.href}
              onClick={() => setOpen(false)}
              className="mt-2 block rounded bg-white px-3 py-3 text-center font-medium text-brand uppercase"
            >
              {data.cta.label}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
