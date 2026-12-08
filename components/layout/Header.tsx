"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";

export default function Header() {
  const { person, nav } = content;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation and with Escape; lock page scroll while it's open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-white shadow-[0_1px_12px_rgba(33,36,46,0.1)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-layout items-center justify-between px-[18px] py-4 md:px-[25px] lg:px-[45px]">
        <Link href="/" className="group flex items-baseline gap-1.5 text-ink" aria-label={`${person.name}, inicio`}>
          <span className="font-serif text-[26px] leading-none md:text-[30px]">{person.firstName}</span>
          <span className="font-sans text-[26px] leading-none font-semibold tracking-[-0.04em] md:text-[30px]">{person.lastName}</span>
          <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full bg-white/60 p-1.5 backdrop-blur-md">
            {nav.map((item) => {
              const active = item.href === pathname || (item.href !== "/" && !item.href.includes("#") && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-full px-5 py-3 text-[16px] leading-none font-medium uppercase transition-colors ${
                      active ? "bg-ink text-white" : "text-ink hover:bg-blue-soft hover:text-blue-deep"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="relative flex h-12 w-12 items-center justify-center rounded-full border-[1.8px] border-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <span className={`absolute h-[2px] w-5 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-[2px] w-5 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute h-[2px] w-5 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`paper fixed inset-x-0 top-[80px] bottom-0 bg-sand px-[18px] pt-8 transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-ink/15">
              <Link href={item.href} onClick={() => setOpen(false)} className="block py-5 font-serif text-[40px] leading-none text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap gap-3">
          {person.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="block rounded-full border-[1.8px] border-ink px-4 py-2.5 text-sm font-medium uppercase text-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
