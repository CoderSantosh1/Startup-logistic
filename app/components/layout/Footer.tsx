"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, navLinks, services } from "../../lib/site";
import { isEmail, mailHref, mapHref, telHref } from "../../lib/validation";
import Reveal from "../ui/Reveal";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return setError("Email is required.");
    if (!isEmail(email)) return setError("Enter a valid email address.");
    setError("");
    setDone(true);
    setEmail("");
  };

  if (done) return <p role="status" className="text-sm text-white/80">Thanks — you&apos;re subscribed.</p>;

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Newsletter">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : undefined}
          className={`min-w-0 flex-1 rounded-l-sm border bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:bg-white/10 ${
            error ? "border-red-400" : "border-white/20"
          }`}
        />
        <button type="submit" className="rounded-r-sm bg-white px-5 font-medium text-brand hover:bg-cream">
          Join
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}

const socials = [
  { label: "Facebook", d: "M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v6h4v-6h3l1-4h-4V8z" },
  { label: "Instagram", d: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01" },
  { label: "LinkedIn", d: "M4 9h4v11H4zM6 3a2 2 0 110 4 2 2 0 010-4zm4 6h4v1.6c.6-1 1.9-1.8 3.5-1.8 3 0 3.5 2 3.5 4.6V20h-4v-5.6c0-1.3 0-3-1.8-3s-2.2 1.4-2.2 2.9V20h-4z" },
  { label: "X", d: "M4 4l16 16M20 4L4 20" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <Reveal variant="up" delay={0}>
        <div>
          <Image src="/image/logo.svg" alt="Vector Transit" width={140} height={51} />
          <p className="mt-5 text-white/60">Logistics, redefined.</p>
          <ul className="mt-6 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href="#home" aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:bg-white hover:text-brand">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={s.d} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>

        <Reveal variant="up" delay={120}>
        <nav aria-label="Footer">
          <h3 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase">Explore</h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-white/80 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#quote" className="text-white/80 transition hover:text-white">
                Get a Quote
              </a>
            </li>
          </ul>
        </nav>
        </Reveal>

        <Reveal variant="up" delay={240}>
        <div>
          <h3 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase">Services</h3>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="text-white/80 transition hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>

        <Reveal variant="up" delay={360}>
        <div>
          <h3 className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase">Contact us</h3>

          <address className="mt-5 space-y-4 text-sm text-white/70 not-italic">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" aria-hidden />
              <a href={mapHref(contact.address)} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                {contact.address}
              </a>
            </p>

            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-white" aria-hidden />
              <a href={mailHref(contact.email)} className="transition hover:text-white">
                {contact.email}
              </a>
            </p>

            <p className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-white" aria-hidden />
              <a href={telHref(contact.phone)} className="transition hover:text-white">
                {contact.phone}
              </a>
            </p>
          </address>

          <h3 className="mt-8 text-sm font-medium tracking-[0.2em] text-white/50 uppercase">Stay updated</h3>
          <div className="mt-4">
            <Newsletter />
          </div>
        </div>
        </Reveal>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-white/50 sm:flex-row sm:px-6">
          <p>© 2026 Vector Transit. All rights reserved. Powered by <a href="https://lestow.com" className="hover:text-white" target="_blank" rel="noopener noreferrer">Lestow</a></p>
          <a href="#home" className="hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
