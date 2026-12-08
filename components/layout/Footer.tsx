import Link from "next/link";
import { content } from "@/lib/content";

export default function Footer() {
  const { person, nav, footer } = content;
  return (
    <footer className="paper bg-white text-ink">
      <div className="mx-auto max-w-layout px-[18px] pt-20 pb-8 md:px-[25px] md:pt-28 lg:px-[45px] xl:px-[81px]">
        <Link href="/" className="block w-fit leading-[0.95]" aria-label={`${person.name}, inicio`}>
          <span className="block font-serif text-[clamp(72px,13vw,220px)]">{person.firstName}</span>
          <span className="block font-sans text-[clamp(72px,13vw,220px)] font-semibold tracking-[-0.05em]">
            {person.lastName}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <div className="mt-16 grid gap-10 border-t-[1.8px] border-ink pt-8 md:grid-cols-[1fr_auto_auto] md:gap-20">
          <p className="max-w-sm text-[18px] leading-[1.48]">
            {person.name} — {footer.tagline}
            <br />
            <span className="text-muted">{person.location}</span>
          </p>
          <nav aria-label="Pie de página">
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[18px] font-medium uppercase hover:text-blue">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-3">
            {person.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-[18px] font-medium uppercase hover:text-blue">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-16 text-sm text-muted">
          © {new Date().getFullYear()} {person.name}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
