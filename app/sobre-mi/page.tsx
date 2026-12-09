import type { Metadata } from "next";
import { content } from "@/lib/content";
import PageIntro from "@/components/ui/PageIntro";
import Portrait from "@/components/ui/Portrait";
import RichTitle from "@/components/ui/RichTitle";
import Experience from "@/components/home/Experience";
import Certifications from "@/components/home/Certifications";
import Skills from "@/components/home/Skills";
import Contact from "@/components/home/Contact";
import Reveal from "@/components/interactions/Reveal";

export const metadata: Metadata = { title: "Sobre mí" };

export default function AboutPage() {
  const { about, person } = content;
  return (
    <>
      <PageIntro kicker={about.kicker} title={<RichTitle parts={about.title} />} />

      <section className="bg-white text-ink">
        <div className="mx-auto grid max-w-content gap-12 px-[18px] py-[75px] md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-[25px] md:py-[140px] lg:px-[45px]">
          <div className="mx-auto w-full max-w-[440px] md:sticky md:top-[120px] md:self-start">
            <Portrait tilt="left" caption={`${person.name} · ${person.location}`} />
          </div>
          <div>
            <div className="space-y-6">
              {about.paragraphs.map((p) => (
                <p key={p} className="text-[18px] leading-[1.6] md:text-[22px]">
                  {p}
                </p>
              ))}
            </div>

            <h2 className="mt-20 mb-8 font-serif text-[40px] leading-none md:text-[56px]">{about.valuesTitle}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {about.values.map((v, i) => (
                <Reveal as="li" key={v.title} delay={(i % 2) * 0.1} className="rounded-[24px] bg-sand p-7">
                  <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-blue font-serif text-[20px] text-white">{i + 1}</span>
                  <h3 className="mb-3 text-[24px] leading-tight font-semibold tracking-[-0.01em]">{v.title}</h3>
                  <p className="text-[16px] leading-[1.48]">{v.text}</p>
                </Reveal>
              ))}
            </ul>

            <h2 className="mt-20 mb-8 font-serif text-[40px] leading-none md:text-[56px]">{about.personalTitle}</h2>
            <dl className="border-t-[1.8px] border-ink">
              {about.personal.map((item) => (
                <div key={item.label} className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[200px_1fr]">
                  <dt className="text-[15px] font-semibold tracking-[0.04em] text-accent uppercase">{item.label}</dt>
                  <dd className="text-[18px] leading-[1.48]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Experience />
      <Certifications />
      <Skills />
      <Contact />
    </>
  );
}
