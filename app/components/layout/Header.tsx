"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks } from "../../lib/site";

export default function Header() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "quote"];
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const line = window.innerHeight * 0.35;
      let current = "home";
      for (const id of ids) {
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
  }, []);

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
        <a href="#home" aria-label="Vector Transit home" className="shrink-0">
          <Image src="/image/logo.svg" alt="Vector Transit" width={132} height={48} preload />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-3 lg:flex">
          <ul className="flex items-center gap-1 rounded-sm bg-white/95 px-3 py-2 shadow">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`block rounded px-3 py-1.5 text-[15px] text-ink transition hover:text-brand ${
                    active === l.id ? "font-medium text-brand underline underline-offset-4" : ""
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#quote"
            className="rounded-sm bg-brand px-7 py-3 text-[15px] font-medium tracking-wide text-white uppercase shadow transition hover:bg-brand-light"
          >
            Get a Quote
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
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded px-3 py-3 text-white hover:bg-white/10 ${
                  active === l.id ? "bg-white/15 font-medium" : ""
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded bg-white px-3 py-3 text-center font-medium text-brand uppercase"
            >
              Get a Quote
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
