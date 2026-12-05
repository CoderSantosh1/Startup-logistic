import Image from "next/image";
import { site, type SectionProps, type WhyChooseUsData } from "@/data";
import { Icon } from "../ui/icons";
import Reveal from "../ui/Reveal";
import SectionTitle from "../ui/SectionTitle";

export default function WhyChooseUs({ data = site.whyChooseUs }: SectionProps<WhyChooseUsData>) {
  return (
    <section id="why-choose-us" className="relative isolate overflow-hidden py-10 sm:py-14">
      <Image src={data.bgImage} alt="" fill sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-brand-dark/80" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow={data.badge} title={data.title} light />
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {data.reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.id}
              variant="zoom"
              delay={i * 110}
              className="group flex flex-col items-center gap-4 rounded-sm border border-white/15 bg-white/5 px-4 py-8 text-center backdrop-blur-sm transition-colors duration-500 hover:border-white/40 hover:bg-white/15 sm:py-10"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand transition duration-500 group-hover:scale-110 group-hover:rotate-[360deg] group-hover:bg-brand group-hover:text-white">
                <Icon name={r.icon} className="h-[30px] w-[30px] stroke-[1.8]" />
              </span>
              <h3 className="text-lg font-medium text-white sm:text-xl">{r.title}</h3>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
