import Image from "next/image";
import { site, type SectionProps, type ServicesData } from "@/data";
import Reveal from "../ui/Reveal";
import SectionTitle from "../ui/SectionTitle";

export default function Services({ data = site.services }: SectionProps<ServicesData>) {
  return (
    <section id="services" className="bg-cream py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow={data.badge} title={data.title} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.services.map((s, i) => (
            <Reveal
              as="li"
              key={s.id}
              variant={i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up"}
              delay={(i % 3) * 140}
              className="group relative aspect-[4/5] overflow-hidden rounded-sm shadow-md transition-shadow duration-500 hover:shadow-2xl sm:aspect-[4/4.6]"
            >
              <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-6 transition duration-500 lg:translate-y-6 lg:group-hover:translate-y-0">
                <h3 className="text-2xl font-medium text-white">{s.title}</h3>
                <p className="mt-1 text-white/80">{s.text}</p>
                <a href={data.cta.href} className="mt-4 inline-block border-b border-white/70 pb-0.5 text-sm tracking-wider text-white uppercase transition duration-500 focus:opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                  {data.cta.label}
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
