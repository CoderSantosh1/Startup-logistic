"use client";

import { useEffect, useRef, useState } from "react";

/** Counts the leading number of `value` (e.g. "25K+") up from 0 when it scrolls into view. */
export default function CountUp({ value, duration = 1800 }: { value: string; duration?: number }) {
  // Values like "24/7" are not counts, so they render as-is.
  const match = value.match(/^(\d+)([^/\d]*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const hasNumber = match !== null;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(match ? 0 : target);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasNumber) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [hasNumber, target, duration]);

  return (
    <span ref={ref}>
      {match ? n : ""}
      {suffix}
    </span>
  );
}
