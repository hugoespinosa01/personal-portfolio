"use client";

import { animate } from "motion";
import { useEffect, useRef, useState } from "react";
import type { ExperienceItem } from "@/lib/content";

/** Year tabs over a card: pick a year (or use the arrows) to see that stage. */
export default function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  const [index, setIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  // Last index shown: on mount (and React's dev double-run) it equals index, so nothing moves.
  const shown = useRef(index);
  const item = items[index];

  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    const card = cardRef.current;
    const tabs = tabsRef.current;
    const tab = tabs?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    // Center the tab inside the tab row only; scrollIntoView would also scroll the page.
    if (tabs && tab) {
      tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = animate(card, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
    return () => anim.stop();
  }, [index]);

  const go = (next: number) => setIndex(Math.max(0, Math.min(items.length - 1, next)));

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <div>
      <div ref={tabsRef} role="tablist" aria-label="Años" onKeyDown={onKeyDown} className="relative -mx-[18px] flex gap-2 overflow-x-auto px-[18px] pb-2 [scrollbar-width:none] md:mx-0 md:px-0">
        {items.map((it, i) => (
          <button
            key={it.year + i}
            type="button"
            role="tab"
            data-index={i}
            id={`exp-tab-${i}`}
            aria-selected={i === index}
            aria-controls="exp-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => go(i)}
            className={`shrink-0 rounded-full border-[1.8px] px-6 py-3 font-serif text-[26px] leading-none transition-colors md:text-[34px] ${
              i === index ? "border-white bg-white text-ink" : "border-white/30 text-white/70 hover:border-white hover:text-white"
            }`}
          >
            {it.year}
          </button>
        ))}
      </div>

      <div className="relative mt-10 md:mt-14">
        <span aria-hidden className="pointer-events-none absolute -top-8 right-0 font-serif text-[clamp(120px,22vw,340px)] leading-[0.8] text-white/[0.06] select-none md:-top-20">
          {item.year}
        </span>

        <div ref={cardRef} id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${index}`} className="relative grid gap-8 bg-white p-6 text-ink md:grid-cols-[1fr_1.2fr] md:gap-14 md:p-12">
          <div>
            <p className="text-[16px] font-semibold tracking-[0.04em] text-accent uppercase md:text-[18px]">{item.period}</p>
            <h3 className="mt-4 text-[36px] leading-[0.97] font-semibold tracking-[-0.02em] md:text-[56px]">{item.role}</h3>
            <p className="mt-4 font-serif text-[22px] leading-tight md:text-[28px]">
              {item.company}
              <span className="text-muted"> · {item.location}</span>
            </p>
            <p className="mt-6 text-[16px] leading-[1.48] md:text-[18px]">{item.summary}</p>
          </div>
          <div className="flex flex-col">
            {item.details?.length ? (
              <dl className="border-t-[1.8px] border-ink">
                {item.details.map((d) => (
                  <div key={d.label} className="grid gap-1 border-b border-ink/10 py-4 sm:grid-cols-[160px_1fr] sm:gap-4">
                    <dt className="text-[14px] font-semibold tracking-[0.04em] text-accent uppercase">{d.label}</dt>
                    <dd className="text-[16px] leading-[1.4] md:text-[18px]">{d.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {item.achievements.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {item.achievements.map((a) => (
                  <li key={a} className="flex gap-4 border-b border-ink/10 pb-4 text-[16px] leading-[1.48] md:text-[18px]">
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-blue" />
                    {a}
                  </li>
                ))}
              </ul>
            ) : null}
            {item.stack.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.stack.map((s) => (
                  <li key={s} className="rounded-full bg-blue-soft px-3.5 py-1.5 text-sm font-medium text-blue-deep">
                    {s}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-auto flex items-center justify-end gap-3 pt-8">
              <span className="mr-auto text-sm text-muted tabular-nums">
                {index + 1} / {items.length}
              </span>
              <ArrowButton label="Anterior" disabled={index === 0} onClick={() => go(index - 1)} flip />
              <ArrowButton label="Siguiente" disabled={index === items.length - 1} onClick={() => go(index + 1)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowButton({ label, onClick, disabled, flip }: { label: string; onClick: () => void; disabled: boolean; flip?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border-[1.8px] border-ink text-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-25"
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${flip ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
