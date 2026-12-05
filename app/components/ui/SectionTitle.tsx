import Reveal from "./Reveal";

export default function SectionTitle({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <Reveal variant="up" className="mb-10 text-center sm:mb-14">
      <p className={`text-sm font-medium tracking-[0.25em] uppercase ${light ? "text-white/70" : "text-brand"}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-4xl tracking-tight sm:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      <span className={`title-line ${light ? "text-white" : "text-brand"}`} aria-hidden />
    </Reveal>
  );
}
