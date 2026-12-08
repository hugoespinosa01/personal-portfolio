import Kicker from "@/components/ui/Kicker";

/** The light heading block at the top of inner pages. */
export default function PageIntro({ kicker, title, intro }: { kicker: string; title: React.ReactNode; intro?: string }) {
  return (
    <section className="paper bg-sand text-ink">
      <div className="mx-auto max-w-content px-[18px] pt-[140px] pb-[60px] md:px-[25px] md:pt-[200px] md:pb-[100px] lg:px-[45px]">
        <Kicker className="text-accent">{kicker}</Kicker>
        <h1 className="display max-w-[1000px] font-serif text-[48px] leading-[1] text-blue md:text-[80px] lg:text-[96px]">{title}</h1>
        {intro ? <p className="mt-8 max-w-[620px] text-[17px] leading-[1.48] md:text-[20px]">{intro}</p> : null}
      </div>
    </section>
  );
}
