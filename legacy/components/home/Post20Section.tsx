import HeroSection from "@/components/home/HeroSection";
import CtagallerySection from "@/components/home/CtagallerySection";
import MilestonesSection from "@/components/home/MilestonesSection";
import BannerSection from "@/components/home/BannerSection";
import HighpublicationSection from "@/components/home/HighpublicationSection";
import LastpostsSection from "@/components/home/LastpostsSection";
import FoundationSection from "@/components/home/FoundationSection";
import CtaSection from "@/components/home/CtaSection";

export default function Post20Section() {
  return (
    <article id="post-20" className="post-20 p-0 m-0">
      <div className="entry-content p-0 m-0">
        <HeroSection />
        <CtagallerySection />
        <MilestonesSection />
        <blockquote
          id="quote-block_8fc5e003156f2969ade5663734853590"
          className="quote py-0 px-4.5 bg-[color:var(--black)] w-full relative z-[1] min-[1024px]:pl-[25px] min-[1024px]:pr-[25px] min-[1376px]:pl-20 min-[1376px]:pr-20"
        >
          <div className="container py-[75px] px-0 w-full max-w-150 ml-auto mr-auto flex flex-wrap relative z-[1] [border-bottom:1.8px_solid_var(--white)] flex-col min-[1024px]:max-w-[1729px] min-[1024px]:pt-42.5 min-[1024px]:pb-42.5">
            <div
              className={
                'text w-full mt-0 mr-auto mb-[23px] ml-auto relative pl-[49px] z-[1] min-[1024px]:max-w-322.5 min-[1024px]:mb-[37px] min-[1024px]:pl-[99px] before:content-[""] before:block before:[background-repeat:no-repeat] before:[background-position:left_top] before:[background-size:contain] before:absolute before:w-17.5 before:h-20 before:top-[-39px] before:left-[-3px] before:z-[-1] min-[1024px]:before:w-38 min-[1024px]:before:h-31 min-[1024px]:before:-top-23 min-[1024px]:before:left-[-11px] min-[1376px]:before:w-48 min-[1376px]:before:h-[157px] min-[1376px]:before:top-[-121px] min-[1376px]:before:-left-11.5'
              }
            >
              <p className="text-[color:var(--white)] [font-family:var(--font-secondary)] text-[length:36px] leading-[1] not-italic font-[400] text-left min-[600px]:text-[length:64px] min-[600px]:leading-[1] min-[1376px]:text-[length:80px] min-[1376px]:leading-[1]">
                {"Los problemas de la democracia se resuelven con más "}
                <strong className="text-[color:var(--white)] [font-family:var(--font-secondary)] text-[length:36px] leading-[1] not-italic font-[700] text-left min-[600px]:text-[length:64px] min-[600px]:leading-[1] min-[1376px]:text-[length:80px] min-[1376px]:leading-[1]">
                  democracia
                </strong>
                ”
              </p>
            </div>
            <cite className="author text-right text-[color:var(--white)] text-[length:18px] leading-[1.33] not-italic font-[600] relative z-[1] w-full min-[1024px]:my-0 min-[1024px]:mx-auto min-[1024px]:max-w-322.5 min-[1024px]:text-[length:20px] min-[1376px]:text-[length:24px]">
              Guillermo Lasso Mendoza.
            </cite>
          </div>
        </blockquote>
        <BannerSection />
        <HighpublicationSection />
        <LastpostsSection />
        <FoundationSection />
        <CtaSection />
      </div>
    </article>
  );
}
