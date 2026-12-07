"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, type FooterData, type SectionProps } from "@/data";
import { isEmail, mailHref, mapHref, telHref } from "../../lib/validation";
import { SocialIcon } from "../ui/icons";
import Reveal from "../ui/Reveal";

function Newsletter({ text }: { text: FooterData["newsletter"] }) {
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

  if (done) return <p role="status" className="text-sm text-white/80">{text.success}</p>;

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
          placeholder={text.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : undefined}
          className={`min-w-0 flex-1 rounded-l-sm border bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40 focus:bg-white/10 ${
            error ? "border-red-400" : "border-white/20"
          }`}
        />
        <button type="submit" className="rounded-r-sm bg-white px-4 py-2 text-sm font-medium text-brand hover:bg-cream">
          {text.buttonLabel}
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className="mt-1 text-xs text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}

export default function Footer({ data = site.footer }: SectionProps<FooterData>) {
  const { contact } = data;
  const navLinks = site.header.navItems;
  const services = site.services.services;
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:py-10">
        <Reveal variant="up" delay={0}>
        <div>
          <Image src={data.logo.src} alt={data.logo.alt} width={data.logo.width} height={data.logo.height} />
          <p className="mt-3 text-sm text-white/60">{data.tagline}</p>
          <ul className="mt-4 flex gap-2.5">
            {data.socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:bg-white hover:text-brand">
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>

        <Reveal variant="up" delay={120}>
        <nav aria-label="Footer">
          <h3 className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase">{data.exploreTitle}</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="text-white/80 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.header.cta.href} className="text-white/80 transition hover:text-white">
                {site.header.cta.label}
              </a>
            </li>
          </ul>
        </nav>
        </Reveal>

        <Reveal variant="up" delay={240}>
        <div>
          <h3 className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase">{data.servicesTitle}</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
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
          <h3 className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase">{data.contactTitle}</h3>

          <address className="mt-3 space-y-2 text-sm text-white/70 not-italic">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden />
              <a href={mapHref(contact.address)} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                {contact.address}
              </a>
            </p>

            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-white" aria-hidden />
              <a href={mailHref(contact.email)} className="transition hover:text-white">
                {contact.email}
              </a>
            </p>

            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden />
              <a href={telHref(contact.phone)} className="transition hover:text-white">
                {contact.phone}
              </a>
            </p>
          </address>

          <h3 className="mt-5 text-xs font-medium tracking-[0.2em] text-white/50 uppercase">{data.newsletter.title}</h3>
          <div className="mt-2.5">
            <Newsletter text={data.newsletter} />
          </div>
        </div>
        </Reveal>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3.5 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>
            {data.copyright} Powered by{" "}
            <a href={data.poweredBy.href} className="hover:text-white" target="_blank" rel="noopener noreferrer">
              {data.poweredBy.label}
            </a>
          </p>
          <a href={data.backToTop.href} className="hover:text-white">
            {data.backToTop.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
