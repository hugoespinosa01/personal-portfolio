import { content } from "@/lib/content";
import ExperienceTimeline from "@/components/interactions/ExperienceTimeline";
import Kicker from "@/components/ui/Kicker";

export default function Experience() {
  const { experience } = content;
  return (
    <section id="experiencia" className="paper paper-dark overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-content px-[18px] py-[75px] md:px-[25px] md:py-[170px] lg:px-[45px]">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2 md:items-end">
          <div>
            <Kicker className="text-accent-soft">{experience.kicker}</Kicker>
            <h2 className="font-serif text-[52px] leading-[1.04] md:text-[80px] md:leading-none">{experience.title}</h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-[1.48] text-white/80 md:ml-auto md:text-[18px]">{experience.intro}</p>
        </div>
        <ExperienceTimeline items={experience.items} />
      </div>
    </section>
  );
}
