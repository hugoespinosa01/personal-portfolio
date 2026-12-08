import Link from "next/link";
import { content } from "@/lib/content";
import Portrait from "@/components/ui/Portrait";
import RichTitle from "@/components/ui/RichTitle";

export default function Hero() {
  const { hero, person } = content;
  return (
    <section className="paper overflow-hidden bg-sand pt-[120px] md:pt-[170px] lg:pt-[200px]">
      <div className="mx-auto grid max-w-layout gap-12 px-[18px] md:grid-cols-[0.85fr_1.15fr] md:items-end md:gap-10 md:px-[25px] lg:px-[45px]">
        <div className="order-2 mx-auto w-full max-w-[420px] md:order-1 md:max-w-[560px] md:pb-[72px]">
          <Portrait tilt="left" priority caption={`${person.name} — ${person.role}`} />
        </div>

        <div className="order-1 md:order-2 md:pb-[72px]">
          <p className="mb-6 text-[16px] font-semibold tracking-[0.04em] text-accent uppercase md:text-[18px]">{hero.kicker}</p>
          <h1 className="display max-w-[900px] font-serif text-[42px] leading-[1] text-blue sm:text-[54px] md:text-[64px] lg:text-[88px]">
            <RichTitle parts={hero.title} />
          </h1>
          <p className="mt-8 max-w-[560px] text-[17px] leading-[1.48] text-ink md:text-[20px]">{hero.intro}</p>

          <ul className="mt-12 grid gap-3 sm:grid-cols-3">
            {hero.cards.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="group flex h-full min-h-[132px] flex-col justify-between rounded-[20px] border-[1.8px] border-ink/15 bg-white/60 p-5 backdrop-blur-md transition-colors hover:border-blue hover:bg-white"
                >
                  <span className="text-[13px] font-semibold tracking-[0.06em] text-muted uppercase">{card.kicker}</span>
                  <span className="flex items-end justify-between gap-3 text-[22px] leading-[1.05] font-semibold tracking-[-0.02em] text-ink">
                    {card.title}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-[transform,background-color] duration-300 group-hover:-rotate-45 group-hover:bg-blue">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
