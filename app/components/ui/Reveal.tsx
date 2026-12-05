"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

type Variant = "up" | "down" | "left" | "right" | "zoom" | "fade";

type Props = {
  children: ReactNode;
  as?: "div" | "li" | "span" | "p" | "h2" | "h3" | "dl";
  variant?: Variant;
  delay?: number;
  className?: string;
};

/** Animates its children into view the first time they scroll on screen. */
export default function Reveal({ children, as = "div", variant = "up", delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // All allowed tags are block-level HTML elements; typed as div for the ref.
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as RefObject<HTMLDivElement>}
      className={`reveal reveal-${variant} ${shown ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
