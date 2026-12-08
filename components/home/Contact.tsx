import { content } from "@/lib/content";
import PillLink from "@/components/ui/PillLink";
import Reveal from "@/components/interactions/Reveal";

export default function Contact() {
  const { contact } = content;
  return (
    <section id="contacto" className="paper paper-dark bg-blue-deep px-[18px] text-white md:px-[25px] lg:px-20">
      <Reveal className="mx-auto flex max-w-content flex-col py-[100px] md:flex-row md:gap-16 md:py-[170px]">
        <h2 className="mb-10 max-w-[480px] font-serif text-[52px] leading-[1.04] text-balance md:mb-0 md:text-[80px] md:leading-none">{contact.title}</h2>
        <div className="flex flex-col md:ml-auto md:max-w-[640px] md:pt-4">
          <p className="mb-4 text-[16px] leading-[1.48] md:mb-8 md:text-[20px]">{contact.text}</p>
          <p className="mb-10 text-[16px] leading-[1.48] font-medium md:text-[20px]">{contact.strong}</p>
          <PillLink href={contact.button.href} tone="white" className="w-fit">
            {contact.button.label}
          </PillLink>
        </div>
      </Reveal>
    </section>
  );
}
