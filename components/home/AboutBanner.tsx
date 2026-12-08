import { content } from "@/lib/content";
import PillLink from "@/components/ui/PillLink";
import Portrait from "@/components/ui/Portrait";
import Reveal from "@/components/interactions/Reveal";

export default function AboutBanner() {
  const { aboutBanner, about } = content;
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-content gap-12 px-[18px] py-[75px] md:grid-cols-2 md:items-center md:px-[25px] md:py-[150px] lg:px-20">
        <Reveal>
          <h2 className="mb-8 font-serif text-[52px] leading-[1.04] md:text-[64px] md:leading-none">{aboutBanner.title}</h2>
          <p className="mb-10 max-w-[520px] text-[16px] leading-[1.48] text-white/80 md:text-[18px]">{about.paragraphs[0]}</p>
          <PillLink href={aboutBanner.button.href} tone="accent-soft">
            {aboutBanner.button.label}
          </PillLink>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto w-full max-w-[460px] md:mr-0">
          <Portrait tilt="right" caption={aboutBanner.caption} src={aboutBanner.photo} />
        </Reveal>
      </div>
    </section>
  );
}
