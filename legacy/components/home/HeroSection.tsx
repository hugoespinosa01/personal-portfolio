import SwiperSection from "@/components/home/SwiperSection";
import SwiperControlsSection from "@/components/home/SwiperControlsSection";

export default function HeroSection() {
  return (
    <section
      id="hero-block_ec6cf6514f7c43105f988ac77f4c7b45"
      className="hero overflow-hidden pt-[177px] pb-4.5 [background-repeat:no-repeat] [background-position:left_top] [background-size:cover] relative pl-0 pr-0 max-[1024px]:flex max-[1024px]:flex-col max-[1024px]:[background-position:-290px_0] max-[1024px]:[background-size:auto_100%] max-[1024px]:min-h-[803px] max-[1024px]:pt-[117px] min-[1024px]:pl-[25px] min-[1024px]:pt-42.5 min-[1024px]:pb-[169px] min-[1376px]:pt-57.5 min-[1376px]:pl-[45px]"
    >
      <div className="main-title mb-7.5 pr-4.5 relative z-[1] max-[1024px]:ml-4.5 min-[600px]:w-[55%] min-[600px]:ml-auto min-[1024px]:w-[calc(55%_+_35px)] min-[1024px]:pr-[25px] min-[1376px]:pr-7">
        <h1 className="text-[color:var(--blue)] text-[length:42px] not-italic [font-family:var(--font-secondary)] leading-[1] font-[400] text-left min-[600px]:text-[length:54px] min-[600px]:leading-[1] min-[600px]:max-w-[783px] min-[1024px]:text-[length:64px] min-[1024px]:leading-[1] min-[1024px]:max-w-[783px] min-[1376px]:text-[length:88px] min-[1376px]:leading-[1]">
          {"Defender la "}
          <strong className="text-[color:var(--blue)] text-[length:42px] not-italic [font-family:var(--font-primary)] leading-[1] font-[600] text-left tracking-[-1.12px] min-[600px]:text-[length:54px] min-[600px]:leading-[1] min-[600px]:max-w-[783px] min-[600px]:tracking-[-1.72px] min-[1024px]:text-[length:64px] min-[1024px]:leading-[1] min-[1024px]:max-w-[783px] min-[1024px]:tracking-[-2.12px] min-[1376px]:text-[length:88px] min-[1376px]:leading-[1] min-[1376px]:tracking-[-2.64px]">
            democracia
          </strong>
          {" fue la principal "}
          <strong className="text-[color:var(--blue)] text-[length:42px] not-italic [font-family:var(--font-primary)] leading-[1] font-[600] text-left tracking-[-1.12px] min-[600px]:text-[length:54px] min-[600px]:leading-[1] min-[600px]:max-w-[783px] min-[600px]:tracking-[-1.72px] min-[1024px]:text-[length:64px] min-[1024px]:leading-[1] min-[1024px]:max-w-[783px] min-[1024px]:tracking-[-2.12px] min-[1376px]:text-[length:88px] min-[1376px]:leading-[1] min-[1376px]:tracking-[-2.64px]">
            tarea
          </strong>
        </h1>
      </div>
      <div className="items relative z-[1] max-[1024px]:mt-auto max-[1024px]:[background:linear-gradient(transparent,_rgba(0,_0,_0,_0.8))] max-[1024px]:-mb-4.5 max-[1024px]:pb-5">
        <SwiperSection />
        <SwiperControlsSection />
      </div>
      <figure className="media w-[150%] max-w-140.5 absolute bottom-0 -left-25 min-[1024px]:w-[47%] min-[1024px]:left-auto min-[1024px]:right-[57%] min-[1024px]:max-w-177.5">
        <img
          decoding="async"
          width="1000"
          height="972"
          src="/hero/guillermo-lasso-e1722273514882.webp"
          className="block"
          alt="Guillermo Lasso"
          loading="lazy"
        />{" "}
      </figure>
      <span
        className={
          'scroll overflow-hidden hidden absolute bottom-[25px] left-[50%] [transform:translateX(-50%)] text-[color:var(--blue-dark)] text-[length:18px] leading-[1] not-italic font-[500] uppercase text-left pr-[25px] [text-indent:-9999px] w-13 h-18 before:content-[""] before:block before:w-13 before:h-13 before:[background-size:contain] before:[background-position:right_center] before:[background-repeat:no-repeat] before:absolute before:top-[-3px] before:right-0 before:mt-2.5 before:[animation:bounce_1.5s_infinite]'
        }
      >
        scroll para continuar
      </span>
    </section>
  );
}
