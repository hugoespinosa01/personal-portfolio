import SwiperSection2 from "@/components/home/SwiperSection2";

export default function CtagallerySection() {
  return (
    <section
      id="ctagallery-block_4c5a05340d81f30371855c12f2f662e9"
      className="ctagallery [background-repeat:no-repeat] [background-position:center] [background-size:cover]"
    >
      <div
        className={
          'container py-[75px] px-4.5 w-full max-w-[var(--layout)] ml-auto mr-auto flex flex-wrap relative z-[1] min-[1024px]:pl-[25px] min-[1024px]:pr-[25px] min-[1024px]:max-w-[1729px] min-[1024px]:pt-42.5 min-[1024px]:pb-0 min-[1024px]:relative min-[1024px]:flex-nowrap min-[1376px]:pl-20 min-[1376px]:pr-20 after:content-[""] after:block after:w-[100vw] after:h-full after:[background:linear-gradient(180deg,_rgba(9,_12,_20,_0)_72.66%,_#0B0D16_98.71%)] after:absolute after:top-0 after:left-[50%] after:[transform:translateX(-50%)] after:z-[2]'
        }
      >
        <div className="inner flex flex-col w-full max-w-197.5 mr-auto relative z-[3] min-[1024px]:w-[calc(100%_-_505px)] min-[1024px]:mt-0 min-[1024px]:mr-auto min-[1024px]:mb-auto min-[1024px]:ml-auto min-[1024px]:pb-42.5">
          <h3 className="title text-[color:var(--white)] text-[length:44px] leading-[0.97] tracking-[-0.28px] not-italic font-[600] text-left [text-wrap:balance] w-full max-w-150 ml-auto mr-auto mb-10 min-[1024px]:text-[length:64px] min-[1024px]:leading-[0.97] min-[1024px]:tracking-[-1.28px] min-[1024px]:max-w-197.5 min-[1024px]:mb-16">
            Las libertades públicas y los derechos humanos, dos pilares del Gobierno
          </h3>
          <div className="text w-full max-w-150 ml-auto mr-auto mb-10 min-[1024px]:mr-0 min-[1024px]:mb-16">
            <p className="text-[color:var(--white)] not-italic font-[400] text-left text-[length:14px] leading-[1.48] mb-0 min-[1024px]:text-[length:18px] min-[1024px]:leading-[1.48]">
              {"El mandato de "}
              <strong>Guillermo Lasso</strong> <strong>Mendoza</strong>
              {
                " se destaca, sobre todo, por la defensa inclaudicable de la democracia ecuatoriana, por sacar al Ecuador de la profunda crisis que provocó la pandemia por la Covid19, por reducir la desnutrición crónica infantil y proteger el ambiente."
              }
            </p>
          </div>
          <div className="actions flex flex-col w-full max-w-150 ml-auto mr-auto min-[1024px]:mr-0">
            <a
              className={
                'button overflow-hidden [border:1.8px_solid_var(--orange)] bg-[color:transparent] no-underline relative pt-4.5 pr-[61px] pb-4.5 pl-[23px] rounded-[40px] [background:rgba(255,_255,_255,_0.01)] [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)] flex items-center ml-0 w-auto min-h-[59px] whitespace-nowrap max-w-full cursor-pointer border-[color:var(--orange-medium)] mr-auto after:content-[""] after:block after:w-2.5 after:h-2.5 after:rounded-[100%] after:bg-[color:var(--orange-medium)] after:absolute after:top-[50%] after:right-6 after:[transform:translateY(-50%)] after:[transition:all_0.25s_ease-in-out] before:content-[""] before:block before:w-[17px] before:h-[17px] before:[background-repeat:no-repeat] before:[background-position:center] before:[background-size:contain] before:absolute before:top-[80%] before:right-6 before:[transform:translateY(-50%)] before:[transition:opacity_0.2s,_top_0.2s_ease-in-out,_right_0.2s_ease-in-out] before:z-[1] before:opacity-[0] min-[1024px]:hover:after:w-10.5 min-[1024px]:hover:after:h-10.5 min-[1024px]:hover:after:right-2.5 min-[1024px]:hover:before:top-[50%] min-[1024px]:hover:before:right-5.5 min-[1024px]:hover:before:[transform:translateY(-50%)] min-[1024px]:hover:before:opacity-[1]'
              }
              href="https://guillermolasso.ec/grandes-logros/"
            >
              <span className="block relative text-[color:var(--orange-medium)] text-[length:20px] leading-[1] not-italic font-[500] uppercase [transform:translateY(2px)] [text-wrap:nowrap]">
                Ver Grandes Logros
              </span>
            </a>
          </div>
        </div>
        <div className="swiper-pagination flex items-center justify-center [transition:300ms_opacity] [transform:translate3d(0,_0,_0)] z-[3] w-full max-w-95 relative mt-11 ml-auto mr-auto min-[1024px]:m-0 min-[1024px]:absolute min-[1024px]:top-30 min-[1024px]:right-[25px] min-[1024px]:left-auto min-[1024px]:bottom-auto min-[1376px]:right-20" />
        <SwiperSection2 />
      </div>
    </section>
  );
}
