import Image from "next/image";
import Reveal from "../ui/Reveal";

export default function Banner() {
  return (
    <section aria-label="Always moving" className="relative isolate flex min-h-[420px] items-center overflow-hidden sm:min-h-[560px]">
      <Image src="/image/banner-night.svg" alt="Trucks on the highway at night" fill sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/35" />
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <Reveal variant="zoom">
          <p className="text-4xl tracking-tight text-white sm:text-6xl">Day or night, we keep moving.</p>
        </Reveal>
        <Reveal variant="up" delay={250}>
          <a href="#quote" className="mt-8 inline-block rounded-sm bg-white px-8 py-3.5 font-medium text-brand uppercase transition hover:-translate-y-1 hover:bg-cream hover:shadow-xl">
            Ship with us
          </a>
        </Reveal>
      </div>
    </section>
  );
}
