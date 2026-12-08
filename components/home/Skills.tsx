import { content } from "@/lib/content";
import Kicker from "@/components/ui/Kicker";
import Reveal from "@/components/interactions/Reveal";

export default function Skills() {
  const { skills } = content;
  return (
    <section className="bg-white text-ink">
      <div className="mx-auto max-w-content px-[18px] py-[75px] md:px-[25px] md:py-[170px] lg:px-[45px]">
        <Kicker className="text-accent">{skills.kicker}</Kicker>
        <h2 className="mb-12 text-[44px] leading-[0.97] font-semibold tracking-[-0.02em] md:mb-20 md:text-[64px]">{skills.title}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {skills.groups.map((group, i) => (
            <Reveal key={group.name} delay={i * 0.1} className="rounded-[24px] bg-sand p-7 md:p-9">
              <h3 className="mb-6 font-serif text-[30px] leading-none md:text-[36px]">{group.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="rounded-full border-[1.8px] border-ink/80 px-4 py-2 text-[15px] font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
