export default function BannerSection() {
  return (
    <section
      id="banner-block_432b88351bce5386ba8599f444ad7ff9"
      className="banner overflow-hidden bg-[color:var(--black)] [background-position:right_bottom] [background-size:100%_auto] [background-repeat:no-repeat] relative"
    >
      <div className="container py-[75px] px-4.5 w-full max-w-159 ml-auto mr-auto flex flex-wrap relative z-[1] flex-row min-[1024px]:py-37.5 min-[1024px]:px-[25px] min-[1024px]:max-w-322.5 min-[1376px]:pl-20 min-[1376px]:pr-20">
        <h3 className="title text-[color:var(--white)] [font-family:var(--font-secondary)] not-italic font-[400] text-left max-w-155 text-[length:52px] leading-[1.04] w-full min-w-full mb-10 min-[1024px]:text-[length:64px] min-[1024px]:leading-[1]">
          <span className="w-full block max-w-128.5 min-[1024px]:max-w-178.5">Empresario y Presidente de Ecuador</span>
        </h3>
        <a
          className={
            'button overflow-hidden [border:1.8px_solid_var(--orange)] bg-[color:transparent] no-underline relative pt-4.5 pr-[61px] pb-4.5 pl-[23px] rounded-[40px] [background:rgba(255,_255,_255,_0.01)] [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)] flex items-center ml-0 w-auto min-h-[59px] whitespace-nowrap max-w-full cursor-pointer mr-auto mb-10 border-[color:var(--orange-medium)] after:content-[""] after:block after:w-2.5 after:h-2.5 after:rounded-[100%] after:bg-[color:var(--orange-medium)] after:absolute after:top-[50%] after:right-6 after:[transform:translateY(-50%)] after:[transition:all_0.25s_ease-in-out] before:content-[""] before:block before:w-[17px] before:h-[17px] before:[background-repeat:no-repeat] before:[background-position:center] before:[background-size:contain] before:absolute before:top-[80%] before:right-6 before:[transform:translateY(-50%)] before:[transition:opacity_0.2s,_top_0.2s_ease-in-out,_right_0.2s_ease-in-out] before:z-[1] before:opacity-[0] min-[1024px]:hover:after:w-10.5 min-[1024px]:hover:after:h-10.5 min-[1024px]:hover:after:right-2.5 min-[1024px]:hover:before:top-[50%] min-[1024px]:hover:before:right-5.5 min-[1024px]:hover:before:[transform:translateY(-50%)] min-[1024px]:hover:before:opacity-[1] min-[1024px]:mb-auto'
          }
          href="https://guillermolasso.ec/biografia/"
        >
          <span className="block relative text-[color:var(--orange-medium)] text-[length:20px] leading-[1] not-italic font-[500] uppercase [transform:translateY(2px)]">
            Ver biografía
          </span>
        </a>
        <figure className="media p-2.5 flex w-full max-w-180 [background:var(--white)] shadow-[0px_2.928px_2.928px_0px_rgba(0,_0,_0,_0.25)] ml-auto [align-content:center] justify-center">
          <img
            decoding="async"
            width="702"
            height="492"
            src="/banner/de-empresario-a-presidente.webp"
            className="w-full block max-h-122.5 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center]"
            alt="Guillermo Lasso acompañado"
            loading="lazy"
            srcSet="/banner/de-empresario-a-presidente.webp 702w, /banner/de-empresario-a-presidente-300x210.webp 300w"
            sizes="auto, (max-width: 702px) 100vw, 702px"
          />{" "}
        </figure>
      </div>
    </section>
  );
}
