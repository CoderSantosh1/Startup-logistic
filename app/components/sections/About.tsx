import Image from "next/image";
import CountUp from "../ui/CountUp";
import Reveal from "../ui/Reveal";

const aboutPoints = ["Since 2008", "500+ trucks", "40 hubs"];

export default function About() {
  return (
    <section id="about" className="overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <Reveal variant="left" className="relative lg:col-span-7">
          <div className="group relative aspect-[16/11] overflow-hidden rounded-sm shadow-xl">
            <Image src="/image/about.svg" alt="Vector Transit container yard" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition duration-[1500ms] group-hover:scale-105" />
          </div>
          <div className="animate-float absolute -right-3 -bottom-6 rounded-sm bg-brand px-6 py-5 text-white shadow-2xl sm:-right-6">
            <p className="text-4xl font-medium">
              <CountUp value="18+" />
            </p>
            <p className="text-sm tracking-wider text-white/80 uppercase">Years moving</p>
          </div>
        </Reveal>
        <div className="lg:col-span-5">
          <Reveal variant="right">
            <p className="text-sm font-medium tracking-[0.25em] text-brand uppercase">About us</p>
            <h2 className="mt-3 text-4xl tracking-tight sm:text-5xl">Built to move the world.</h2>
            <p className="mt-5 text-lg text-ink/70">One partner for road, sea, air and storage.</p>
          </Reveal>
          <ul className="mt-6 flex flex-wrap gap-2">
            {aboutPoints.map((p, i) => (
              <Reveal as="li" key={p} variant="up" delay={200 + i * 120} className="rounded-full border border-brand/20 bg-cream px-4 py-1.5 text-sm font-medium text-brand">
                {p}
              </Reveal>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { src: "/image/service-warehouse.svg", alt: "Distribution hub" },
              { src: "/image/service-ocean.svg", alt: "Port operations" },
            ].map((img, i) => (
              <Reveal key={img.src} variant="zoom" delay={300 + i * 180} className="group relative aspect-square overflow-hidden rounded-sm shadow-md">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
