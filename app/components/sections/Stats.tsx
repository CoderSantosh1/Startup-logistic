import { site, type SectionProps, type StatsData } from "@/data";
import CountUp from "../ui/CountUp";
import Reveal from "../ui/Reveal";

export default function Stats({ data = site.stats }: SectionProps<StatsData>) {
  return (
    <div className="bg-brand text-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
        {data.stats.map((s, i) => (
          <Reveal key={s.id} variant="up" delay={i * 120} className="flex flex-col text-center">
            <dt className="order-2 text-sm tracking-widest text-white/70 uppercase">{s.label}</dt>
            <dd className="text-4xl font-medium tabular-nums sm:text-5xl">
              <CountUp value={s.value} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
