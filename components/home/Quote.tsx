import { content } from "@/lib/content";
import Reveal from "@/components/interactions/Reveal";

export default function Quote() {
  const { quote } = content;
  return (
    <blockquote className="bg-ink px-[18px] text-white md:px-[25px] lg:px-20">
      <Reveal className="mx-auto flex max-w-content flex-col border-b-[1.8px] border-white/80 py-[75px] md:py-[170px]">
        <div className="relative pl-[49px] md:pl-[99px]">
          <svg aria-hidden viewBox="0 0 64 52" className="absolute -top-2 left-0 w-9 text-accent md:w-[72px]" fill="currentColor">
            <path d="M0 52V31C0 13 9 3 27 0l3 7C20 10 15 16 15 25h13v27H0Zm34 0V31C34 13 43 3 61 0l3 7c-10 3-15 9-15 18h13v27H34Z" />
          </svg>
          <p className="display font-serif text-[36px] leading-none md:text-[64px] lg:text-[80px]">
            {quote.before}
            <strong>{quote.strong}</strong>
            {quote.after}
          </p>
        </div>
        <cite className="mt-8 text-right text-[18px] leading-[1.33] font-semibold not-italic md:text-[24px]">{quote.author}</cite>
      </Reveal>
    </blockquote>
  );
}
