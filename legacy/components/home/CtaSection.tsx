export default function CtaSection() {
  return (
    <section
      id="cta-block_2d92e92294256292abd0339d82417cc4"
      className="cta [background-repeat:no-repeat] [background-position:center] [background-size:cover] pl-4.5 pr-4.5 min-[1024px]:pl-[25px] min-[1024px]:pr-[25px] min-[1376px]:pl-20 min-[1376px]:pr-20"
    >
      <div className="container w-full max-w-150 ml-auto mr-auto flex flex-wrap relative z-[1] pl-0 pr-0 pt-[125px] pb-[75px] min-[1024px]:max-w-319.5 min-[1024px]:pt-50 min-[1024px]:pb-42.5 min-[1024px]:flex-col">
        <h3 className="title text-[color:var(--white)] [font-family:var(--font-secondary)] not-italic font-[400] text-left max-w-155 text-[length:52px] leading-[1.04] [text-wrap:balance] mb-10 min-[1024px]:text-[length:64px] min-[1024px]:leading-[1] min-[1024px]:max-w-99.5 min-[1024px]:mb-20">
          ¿Tienes alguna duda?
        </h3>
        <div className="inner flex flex-col min-[1024px]:w-full min-[1024px]:max-w-[715px] min-[1024px]:ml-auto">
          <div className="text mb-10">
            <p className="text-[color:var(--white)] not-italic font-[400] text-left text-[length:14px] leading-[1.48] mb-4 min-[1024px]:text-[length:18px] min-[1024px]:leading-[1.48] min-[1024px]:mb-8">
              ¿Tienes alguna pregunta o comentario? Estamos aquí para escucharte. Completa el formulario y nos pondremos
              en contacto contigo lo antes posible.
            </p>
            <p className="text-[color:var(--white)] not-italic font-[400] text-left text-[length:14px] leading-[1.48] mb-0 min-[1024px]:text-[length:18px] min-[1024px]:leading-[1.48]">
              <strong className="font-[500]">Tu opinión es importante para nosotros.</strong>
            </p>
          </div>
          <a
            className={
              'button overflow-hidden [border:1.8px_solid_var(--orange)] bg-[color:transparent] no-underline relative pt-4.5 pr-[61px] pb-4.5 pl-[23px] rounded-[40px] [background:rgba(255,_255,_255,_0.01)] [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)] flex items-center ml-0 w-auto min-h-[59px] whitespace-nowrap max-w-full cursor-pointer border-[color:var(--orange-medium)] mr-auto after:content-[""] after:block after:w-2.5 after:h-2.5 after:rounded-[100%] after:bg-[color:var(--orange-medium)] after:absolute after:top-[50%] after:right-6 after:[transform:translateY(-50%)] after:[transition:all_0.25s_ease-in-out] before:content-[""] before:block before:w-[17px] before:h-[17px] before:[background-repeat:no-repeat] before:[background-position:center] before:[background-size:contain] before:absolute before:top-[80%] before:right-6 before:[transform:translateY(-50%)] before:[transition:opacity_0.2s,_top_0.2s_ease-in-out,_right_0.2s_ease-in-out] before:z-[1] before:opacity-[0] min-[1024px]:hover:after:w-10.5 min-[1024px]:hover:after:h-10.5 min-[1024px]:hover:after:right-2.5 min-[1024px]:hover:before:top-[50%] min-[1024px]:hover:before:right-5.5 min-[1024px]:hover:before:[transform:translateY(-50%)] min-[1024px]:hover:before:opacity-[1]'
            }
            href="https://guillermolasso.ec/contacto/"
          >
            <span className="block relative text-[color:var(--orange-medium)] text-[length:20px] leading-[1] not-italic font-[500] uppercase [transform:translateY(2px)]">
              Contáctanos
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
