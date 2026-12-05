import Image from "next/image";
import { site, type BannerData, type SectionProps } from "@/data";
import Reveal from "../ui/Reveal";

export default function Banner({ data = site.banner }: SectionProps<BannerData>) {
  return (
    <section aria-label={data.title} className="relative isolate flex min-h-[420px] items-center overflow-hidden sm:min-h-[560px]">
      <Image src={data.bgImage.src} alt={data.bgImage.alt} fill sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/35" />
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <Reveal variant="zoom">
          <p className="text-4xl tracking-tight text-white sm:text-6xl">{data.title}</p>
        </Reveal>
        <Reveal variant="up" delay={250}>
          <a href={data.cta.href} className="mt-8 inline-block rounded-sm bg-white px-8 py-3.5 font-medium text-brand uppercase transition hover:-translate-y-1 hover:bg-cream hover:shadow-xl">
            {data.cta.label}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
