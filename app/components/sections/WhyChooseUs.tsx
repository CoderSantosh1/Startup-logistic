import Image from "next/image";
import Reveal from "../ui/Reveal";
import SectionTitle from "../ui/SectionTitle";

const reasons = [
  { title: "On-time delivery", icon: "M12 8v4l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" },
  { title: "Live tracking", icon: "M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11zm0-8a3 3 0 100-6 3 3 0 000 6z" },
  { title: "Fully insured", icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zm-3 9l2 2 4-4" },
  { title: "Global network", icon: "M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18M12 3a9 9 0 100 18 9 9 0 000-18z" },
  { title: "Fair pricing", icon: "M12 3v18M16 7H10a3 3 0 000 6h4a3 3 0 010 6H7" },
  { title: "24/7 support", icon: "M4 13a8 8 0 0116 0v4a2 2 0 01-2 2h-1v-6h3M4 13v4a2 2 0 002 2h1v-6H4" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative isolate overflow-hidden py-10 sm:py-14">
      <Image src="/image/why-choose.svg" alt="" fill sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-brand-dark/80" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="The Vector difference" title="Why Choose Us" light />
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              variant="zoom"
              delay={i * 110}
              className="group flex flex-col items-center gap-4 rounded-sm border border-white/15 bg-white/5 px-4 py-8 text-center backdrop-blur-sm transition-colors duration-500 hover:border-white/40 hover:bg-white/15 sm:py-10"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand transition duration-500 group-hover:scale-110 group-hover:rotate-[360deg] group-hover:bg-brand group-hover:text-white">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={r.icon} />
                </svg>
              </span>
              <h3 className="text-lg font-medium text-white sm:text-xl">{r.title}</h3>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
