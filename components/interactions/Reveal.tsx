"use client";

import { animate, inView } from "motion";
import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Fades and lifts its content in the first time it scrolls into view.
 * Content already on screen at load is left alone, so nothing flashes.
 */
export default function Reveal({ children, className, delay = 0, as: Tag = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    let anim: ReturnType<typeof animate> | undefined;
    const stop = inView(
      el,
      () => {
        anim = animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] });
      },
      { amount: 0.15 },
    );
    return () => {
      stop();
      anim?.stop();
      el.style.opacity = "";
      el.style.transform = "";
    };
  }, [delay]);

  return (
    // @ts-expect-error: ref type differs per tag, all are HTMLElements
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
