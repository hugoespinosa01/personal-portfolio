import { content } from "@/lib/content";
import Reveal from "@/components/interactions/Reveal";

export default function Stats() {
  return (
    <section className="bg-blue text-white">
      <ul className="mx-auto grid max-w-layout px-[18px] md:grid-cols-3 md:px-[25px] lg:px-[45px]">
        {content.stats.map((stat, i) => (
          <Reveal as="li" key={stat.label} delay={i * 0.1} className="flex items-baseline gap-5 border-b border-white/25 py-8 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:py-14 md:first:border-l-0 md:first:pl-0">
            <span className="font-serif text-[64px] leading-none md:text-[88px]">{stat.value}</span>
            <span className="max-w-[180px] text-[16px] leading-[1.3] font-medium uppercase md:text-[18px]">{stat.label}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
