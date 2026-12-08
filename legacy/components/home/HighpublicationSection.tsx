export default function HighpublicationSection() {
  return (
    <section
      id="highpublication-block_837c09eec63c47b9e5ac1294679e4bb5"
      className="highpublication overflow-hidden bg-[color:var(--white)] relative"
    >
      <div className="container w-full max-w-159 ml-auto mr-auto flex flex-wrap relative z-[1] pl-4.5 pr-4.5 min-[1024px]:pl-[25px] min-[1024px]:pr-[25px] min-[1024px]:max-w-322.5 min-[1376px]:pl-[45px] min-[1376px]:pr-[45px]">
        <figure className="media flex w-full max-w-[451px] ml-auto mr-auto mb-6.5 min-[1024px]:w-[52%] min-[1024px]:max-w-[851px] min-[1024px]:mt-auto min-[1024px]:mb-auto min-[1024px]:mr-auto min-[1024px]:ml-0">
          <img
            decoding="async"
            width="919"
            height="848"
            src="/highpublication/publicacion-destacada.webp"
            className="block"
            alt="Porta del libro 900 días"
            loading="lazy"
            srcSet="/highpublication/publicacion-destacada.webp 919w, /highpublication/publicacion-destacada-300x277.webp 300w, /highpublication/publicacion-destacada-768x709.webp 768w"
            sizes="auto, (max-width: 919px) 100vw, 919px"
          />{" "}
        </figure>
        <div className="inner w-full flex flex-col pb-[75px] min-[1024px]:w-[calc(48%_-_26px)] min-[1024px]:max-w-170 min-[1024px]:ml-auto min-[1024px]:pt-42.5 min-[1024px]:pb-42.5 min-[1024px]:flex-row min-[1024px]:flex-wrap min-[1024px]:items-start min-[1024px]:justify-start min-[1024px]:mb-auto">
          <h3 className="title text-[color:var(--black)] text-[length:44px] leading-[0.97] tracking-[-0.28px] not-italic font-[600] text-left w-full max-w-106.5 mr-auto mb-10 min-[1024px]:text-[length:64px] min-[1024px]:leading-[0.97] min-[1024px]:tracking-[-1.28px]">
            900 Días. Democracia y Resultados
          </h3>
          <a
            className={
              'button overflow-hidden [border:1.8px_solid_var(--orange)] bg-[color:transparent] no-underline relative pt-4.5 pr-[61px] pb-4.5 pl-[23px] rounded-[40px] [background:rgba(255,_255,_255,_0.01)] [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)] flex items-center ml-0 w-auto min-h-[59px] whitespace-nowrap max-w-full cursor-pointer mr-6 after:content-[""] after:block after:w-2.5 after:h-2.5 after:rounded-[100%] after:bg-[color:var(--orange)] after:absolute after:top-[50%] after:right-6 after:[transform:translateY(-50%)] after:[transition:all_0.25s_ease-in-out] before:content-[""] before:block before:w-[17px] before:h-[17px] before:[background-repeat:no-repeat] before:[background-position:center] before:[background-size:contain] before:absolute before:top-[80%] before:right-6 before:[transform:translateY(-50%)] before:[transition:opacity_0.2s,_top_0.2s_ease-in-out,_right_0.2s_ease-in-out] before:z-[1] before:opacity-[0] min-[1024px]:hover:after:w-10.5 min-[1024px]:hover:after:h-10.5 min-[1024px]:hover:after:right-2.5 min-[1024px]:hover:before:top-[50%] min-[1024px]:hover:before:right-5.5 min-[1024px]:hover:before:[transform:translateY(-50%)] min-[1024px]:hover:before:opacity-[1]'
            }
            href="https://guillermolasso.ec/publicaciones/"
          >
            <span className="block relative text-[color:var(--orange)] text-[length:20px] leading-[1] not-italic font-[500] uppercase [transform:translateY(2px)]">
              Ver publicaciones
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
