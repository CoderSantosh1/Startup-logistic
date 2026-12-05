import CountUp from "../ui/CountUp";
import Reveal from "../ui/Reveal";

const stats = [
  { value: "25K+", label: "Deliveries" },
  { value: "120+", label: "Countries" },
  { value: "98%", label: "On time" },
  { value: "24/7", label: "Support" },
];

export default function Stats() {
  return (
    <div className="bg-brand text-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} variant="up" delay={i * 120} className="flex flex-col text-center">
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
