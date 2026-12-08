import Months from "@/components/ui/Months";
import SwiperSection3Item3 from "@/components/ui/SwiperSection3Item3";
import SwiperSection3Item5 from "@/components/ui/SwiperSection3Item5";
import SwiperSection3Item4 from "@/components/ui/SwiperSection3Item4";
import SwiperSection3Item from "@/components/ui/SwiperSection3Item";
import SwiperSection3Item2 from "@/components/ui/SwiperSection3Item2";

export default function SwiperSection3() {
  return (
    <div className="swiper swiper-primary overflow-hidden p-0 w-full ml-auto mr-auto relative [list-style:none] z-[1] block">
      <div className="swiper-wrapper relative w-full h-full z-[1] flex [transition-property:transform] [transition-timing-function:var(--swiper-wrapper-transition-timing-function,_initial)] box-content [transform:translate3d(0px,_0,_0)]">
        <div
          className="swiper-slide swiper-slide-year shrink-0 w-full h-full relative [transition-property:transform] block"
          data-year="2021"
        >
          <Months />
          <div className="swiper swiper-secondary overflow-hidden p-0 w-full ml-auto mr-auto relative [list-style:none] z-[1] block">
            <div className="swiper-wrapper relative w-full h-full z-[1] flex [transition-property:transform] [transition-timing-function:var(--swiper-wrapper-transition-timing-function,_initial)] box-content [transform:translate3d(0px,_0,_0)]">
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="05"
                data-title="Respeto a libertad de expresión "
                data-date="25 de mayo de 2021"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      25 de mayo de 2021
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      {"Respeto a libertad de expresión "}
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Enviamos a la Asamblea Nacional un proyecto para reformar la Ley de Comunicación y derogamos el
                        reglamento de la ‘Ley mordaza’. El objetivo fue blindar la libertad de expresión.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="870"
                        height="1301"
                        src="/swiper-section3/leymordaza.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Gráfico de un cuaderno con la ley mrodaza"
                        loading="lazy"
                        srcSet="/swiper-section3/leymordaza.jpg 870w, /swiper-section3/leymordaza-201x300.jpg 201w, /swiper-section3/leymordaza-685x1024.jpg 685w, /swiper-section3/leymordaza-768x1148.jpg 768w"
                        sizes="auto, (max-width: 870px) 100vw, 870px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="07"
                data-title="El primer paso contra la DCI"
                data-date="9 de julio de 2021"
              >
                <SwiperSection3Item3
                  description="9 de julio de 2021"
                  title="El primer paso contra la DCI"
                  description2="Creamos la Estrategia Ecuador Crece sin Desnutrición Crónica Infantil y conformamos el Comité Intersectorial por nuestros niños. El objetivo fue reducir la desnutrición y librar a la niñez de este padecimiento."
                  image="/swiper-section3/dci.jpg"
                  imageAlt="Comité de la DCI con Guillermo Lasso presidiendo."
                  imageSrcSet="/swiper-section3/dci.jpg 1301w, /swiper-section3/swiper-section3-184.jpg 300w, /swiper-section3/swiper-section3-186.jpg 1024w, /swiper-section3/swiper-section3-187.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="07"
                data-title="Empezamos a reabrir escuelas"
                data-date="23 de julio de 2021"
              >
                <SwiperSection3Item3
                  description="23 de julio de 2021"
                  title="Empezamos a reabrir escuelas"
                  description2="Con la reapertura de la escuela rural Diego Noboa, en Balao (Guayas), empezamos la recuperación de las escuelas rurales del país. Abrimos un total de 237 durante 900 días de Gobierno."
                  image="/swiper-section3/escuelas.jpg"
                  imageAlt="Guillermo Lasso visitando una escuela y hablando con los alumnos."
                  imageSrcSet="/swiper-section3/escuelas.jpg 1301w, /swiper-section3/escuelas-300x201.jpg 300w, /swiper-section3/escuelas-1024x685.jpg 1024w, /swiper-section3/escuelas-768x514.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="08"
                data-title="Cielos abiertos para Ecuador"
                data-date="3 de agosto de 2021"
              >
                <SwiperSection3Item5
                  description="3 de agosto de 2021"
                  title="Cielos abiertos para Ecuador"
                  description2="Eliminamos el Impuesto a la Salida de Divisas (ISD) para las aerolíneas extranjeras con el fin tener pasajes más económicos. Ecuador impulsó la política de más Ecuador en el mundo."
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="09"
                data-title="9 millones en 100 días"
                data-date="1 de septiembre de 2021"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      1 de septiembre de 2021
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      9 millones en 100 días
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Para el 1 de septiembre de 2021, vacunamos a 9 millones de ecuatorianos, con dos dosis, contra
                        la Covid19. Ecuador se convirtió en el país que más vacunaba al día.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="425"
                        height="425"
                        src="/swiper-section3/vacuna.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Sanitario manipulando una vacuna."
                        loading="lazy"
                        srcSet="/swiper-section3/vacuna.jpg 425w, /swiper-section3/vacuna-300x300.jpg 300w, /swiper-section3/vacuna-150x150.jpg 150w"
                        sizes="auto, (max-width: 425px) 100vw, 425px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="09"
                data-title="Internet más barato"
                data-date="2 de septiembre de 2021"
              >
                <SwiperSection3Item3
                  description="2 de septiembre de 2021"
                  title="Internet más barato"
                  description2="Rebajamos al 50% las tarifas de telefonía e Internet para 1,3 millones de adultos mayores. El propósito fue que más ecuatorianos estén conectados."
                  image="/swiper-section3/internet.jpg"
                  imageAlt="Grupo de personas sosteniendo carteles con la disminución del internet."
                  imageSrcSet="/swiper-section3/internet.jpg 1301w, /swiper-section3/internet-300x201.jpg 300w, /swiper-section3/internet-1024x685.jpg 1024w, /swiper-section3/internet-768x514.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="09"
                data-title="Teatro para el barrio"
                data-date="4 de septiembre de 2021"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      4 de septiembre de 2021
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Teatro para el barrio
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        En Esmeraldas, inauguramos el proyecto cultural ‘Teatro del Barrio’ que tuvo una inversión 1,2
                        millones de dólares. Hubo varias intervenciones en el país para apoyar a los artistas.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="333"
                        height="499"
                        src="/swiper-section3/teatro.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Guillermo Lasso junto con los actores del teatro."
                        loading="lazy"
                        srcSet="/swiper-section3/teatro.jpg 333w, /swiper-section3/teatro-200x300.jpg 200w"
                        sizes="auto, (max-width: 333px) 100vw, 333px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="10"
                data-title="Tierra propia para las familias"
                data-date="8 de octubre de 2021"
              >
                <SwiperSection3Item3
                  description="8 de octubre de 2021"
                  title="Tierra propia para las familias"
                  description2="500 familias de Monte Sinaí, en Guayaquil, fueron las primeras en recibir títulos de propiedad en nuestro gobierno. Fue una política que promovió el derecho a la tierra propia."
                  image="/swiper-section3/tierra.jpg"
                  imageAlt="Lasso junto a familias de Monte Sinaí."
                  imageSrcSet="/swiper-section3/tierra.jpg 1301w, /swiper-section3/tierra-300x201.jpg 300w, /swiper-section3/tierra-1024x685.jpg 1024w, /swiper-section3/tierra-768x514.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="10"
                data-title="EE.UU., un socio estratégico"
                data-date="19 de octubre 2021"
              >
                <SwiperSection3Item4
                  description="19 de octubre 2021"
                  title="EE.UU., un socio estratégico"
                  description2="El secretario de Estado de EE.UU., Antony Blinken, estuvo en Quito para tratar temas de seguridad, ambiente, comercio, economía y migración. Esta fue la primera de varias reuniones con el Gobierno del presidente Joe Biden."
                  image="/swiper-section3/eeuu.jpg"
                  imageAlt="Lasso junto a el secretario de Estado de EE.UU. Antony Blinken."
                  imageSrcSet="/swiper-section3/eeuu.jpg 425w, /swiper-section3/eeuu-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="11"
                data-title="Ampliamos la reserva marina "
                data-date="1 de noviembre de 2021"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      1 de noviembre de 2021
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      {"Ampliamos la reserva marina "}
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        En Galápagos, sumamos 60 mil km2 a las reserva marina ya existente, pasando de 138 mil a 198 mil
                        km2 de protección. Lo anunciamos en Glasgow.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="275"
                        height="183"
                        src="/swiper-section3/marina.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Foca"
                        loading="lazy"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="11"
                data-title="Ecuador Open for Business"
                data-date="18 de noviembre de 2021"
              >
                <SwiperSection3Item3
                  description="18 de noviembre de 2021"
                  title="Ecuador Open for Business"
                  description2="El foro más importante de inversiones en América Latina se hizo en Quito. Más de 800 inversionistas nacionales y extranjeros participaron, y vieron a Ecuador como una opción para invertir."
                  image="/swiper-section3/bussiness.jpg"
                  imageAlt="Lasso durante una conferencia de Open for Business"
                  imageSrcSet="/swiper-section3/bussiness.jpg 1301w, /swiper-section3/bussiness-300x201.jpg 300w, /swiper-section3/bussiness-1024x685.jpg 1024w, /swiper-section3/bussiness-768x514.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="11"
                data-title="Por una 'Infancia con futuro”"
                data-date="30 de noviembre de 2021"
              >
                <SwiperSection3Item4
                  description="30 de noviembre de 2021"
                  title="Por una ‘Infancia con futuro”"
                  description2="Como parte de la estrategia de lucha contra la desnutrición crónica infantil, enviamos brigadas a los barrios para detectar a niños y niñas con desnutrición."
                  image="/swiper-section3/infancia.jpg"
                  imageAlt="Foto de grupo con los niños y sus familias."
                  imageSrcSet="/swiper-section3/infancia.jpg 425w, /swiper-section3/infancia-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="12"
                data-title="Alza de sueldo histórica"
                data-date="13 de diciembre de 2021"
              >
                <SwiperSection3Item4
                  description="13 de diciembre de 2021"
                  title="Alza de sueldo histórica"
                  description2="Como se prometió en la campaña presidencial, se incrementó en 25 dólares por año al salario de los ecuatorianos. Un alza sin precedentes."
                  image="/swiper-section3/trabajadores.jpg"
                  imageAlt="Guillermo Lasso junto a un grupo de trabajadores."
                  imageSrcSet="/swiper-section3/trabajadores.jpg 425w, /swiper-section3/trabajadores-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="12"
                data-title="Apoyo para Zaruma"
                data-date="16 de diciembre de 2021"
              >
                <SwiperSection3Item3
                  description="16 de diciembre de 2021"
                  title="Apoyo para Zaruma"
                  description2="Ante la emergencia de Zaruma, por la apertura de un socavón debido a la minería ilegal, creamos un bono de contingencia y lo entregamos a 93 familias."
                  image="/swiper-section3/socavon.jpg"
                  imageAlt="Socavón en Zaruma por minería ilegal."
                  imageSrcSet="/swiper-section3/socavon.jpg 1301w, /swiper-section3/socavon-300x201.jpg 300w, /swiper-section3/socavon-1024x685.jpg 1024w, /swiper-section3/socavon-768x514.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2021"
                data-month="12"
                data-title="Ecuador creció al 9,8%"
                data-date="31 de diciembre de 2021"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      31 de diciembre de 2021
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Ecuador creció al 9,8%
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        La pandemia por la Covid19 provocó un decrecimiento del 9,2% de la economía nacional. En el
                        2021, la recuperación llegó al 9,8% y el impulso de crecimiento se mantuvo.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="425"
                        height="319"
                        src="/swiper-section3/crecimiento.png"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Crecimientos anula del PIB entre 2014 y 2023"
                        loading="lazy"
                        srcSet="/swiper-section3/crecimiento.png 425w, /swiper-section3/crecimiento-300x225.png 300w"
                        sizes="auto, (max-width: 425px) 100vw, 425px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="swiper-slide swiper-slide-year shrink-0 w-full h-full relative [transition-property:transform] block"
          data-year="2022"
        >
          <Months />
          <div className="swiper swiper-secondary overflow-hidden p-0 w-full ml-auto mr-auto relative [list-style:none] z-[1] block">
            <div className="swiper-wrapper relative w-full h-full z-[1] flex [transition-property:transform] [transition-timing-function:var(--swiper-wrapper-transition-timing-function,_initial)] box-content [transform:translate3d(0px,_0,_0)]">
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="01"
                data-title="El crédito más barato del mundo"
                data-date="5 de enero de 2022"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      5 de enero de 2022
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      El crédito más barato del mundo
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Creación del Crédito de las Oportunidades, 1×30, una línea de préstamos al 1% de interés y hasta
                        30 años plazo. Entregamos 275,4 millones de dólares a 93,206 familias ecuatorianas.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="1304"
                        height="864"
                        src="/swiper-section3/credito.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Lasso junto una mujer ecuatoriana que acaba de recibir un prestamo."
                        loading="lazy"
                        srcSet="/swiper-section3/credito.jpg 1304w, /swiper-section3/credito-300x199.jpg 300w, /swiper-section3/credito-1024x678.jpg 1024w, /swiper-section3/credito-768x509.jpg 768w"
                        sizes="auto, (max-width: 1304px) 100vw, 1304px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="02"
                data-title="China fue un aliado"
                data-date="5 de febrero de 2022"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      5 de febrero de 2022
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      China fue un aliado
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Reunión con el presidente de China, Xi Jinping, y logro de un alivio de más de 1.400 millones de
                        dólares en la deuda. Compra de vacunas y negociación del TCL.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="765"
                        height="429"
                        src="/swiper-section3/china.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Reunión de los dirigentes de Ecuador con los de China."
                        loading="lazy"
                        srcSet="/swiper-section3/china.jpg 765w, /swiper-section3/china-300x168.jpg 300w"
                        sizes="auto, (max-width: 765px) 100vw, 765px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="02"
                data-title="Con el 'Hincha de Mi Barrio'"
                data-date="18 de febrero de 2022"
              >
                <SwiperSection3Item
                  description="18 de febrero de 2022"
                  title="Con el ‘Hincha de Mi Barrio’"
                  description2="Este proyecto promovió la salud mental y física en niños, niñas y jóvenes y así el combate al consumo de drogas. Llegamos a 9.000 ecuatorianos en Pichincha, Guayas, Esmeraldas, Manabí y Los Ríos."
                  image="/swiper-section2/hincha.jpg"
                  imageAlt="Niña jugando al futbol."
                  imageSrcSet="/swiper-section2/hincha.jpg 1304w, /swiper-section2/hincha-300x200.jpg 300w, /swiper-section2/hincha-1024x683.jpg 1024w, /swiper-section2/hincha-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="02"
                data-title="Rehabilitación social con DD.HH."
                data-date="21 de febrero de 2022"
              >
                <SwiperSection3Item
                  description="21 de febrero de 2022"
                  title="Rehabilitación social con DD.HH."
                  description2="Presentamos al país la política pública para el Sistema de Rehabilitación Social con enfoque de derechos humanos. Una estrategia integral para prevenir la violencia al interior de los centros."
                  image="/swiper-section3/derechos.jpg"
                  imageAlt="Lasso con otras personalidades durante la presentación de la rehabilitación de derechos humanos."
                  imageSrcSet="/swiper-section3/derechos.jpg 1304w, /swiper-section3/derechos-300x200.jpg 300w, /swiper-section3/derechos-1024x683.jpg 1024w, /swiper-section3/derechos-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="03"
                data-title="El deporte como política "
                data-date="18 de marzo de 2022"
              >
                <SwiperSection3Item
                  description="18 de marzo de 2022"
                  title="El deporte como política "
                  description2="Declaramos al deporte como una política pública para promover la salud, la seguridad, la integración comunitaria y la educación en la formación de los niños, niñas y adolescentes del país."
                  image="/swiper-section2/futbol.jpg"
                  imageAlt="Lasso haciendose un selfie con niños vestidos de futbol."
                  imageSrcSet="/swiper-section2/futbol.jpg 1304w, /swiper-section2/futbol-300x200.jpg 300w, /swiper-section2/futbol-1024x683.jpg 1024w, /swiper-section2/futbol-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="03"
                data-title="Un ministerio para la seguridad"
                data-date="30 de marzo de 2022"
              >
                <SwiperSection3Item
                  description="30 de marzo de 2022"
                  title="Un ministerio para la seguridad"
                  description2="Creamos un ministerio exclusivo para la seguridad ciudadana con el propósito de que pueda atenderse mejor la lucha contra el crimen organizado y la delincuencia común."
                  image="/swiper-section3/helicoptero.jpg"
                  imageAlt="Helicóptero cob banderas de ecuador."
                  imageSrcSet="/swiper-section3/helicoptero.jpg 1304w, /swiper-section3/helicoptero-300x200.jpg 300w, /swiper-section3/helicoptero-1024x683.jpg 1024w, /swiper-section3/helicoptero-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="03"
                data-title="Portoviejo reabrió el hospital"
                data-date="31 de marzo de 2022"
              >
                <SwiperSection3Item
                  description="31 de marzo de 2022"
                  title="Portoviejo reabrió el hospital"
                  description2="Después del incendio del 2021, empezó a funcionar al 100% el Hospital de Especialidades de Portoviejo, con 33 especialidades médicas, en beneficio de más de dos millones de habitantes."
                  image="/swiper-section3/hospital.jpg"
                  imageAlt="Habitación del hospital con trabajadores sanitarios."
                  imageSrcSet="/swiper-section3/hospital.jpg 1304w, /swiper-section3/hospital-300x200.jpg 300w, /swiper-section3/hospital-1024x683.jpg 1024w, /swiper-section3/hospital-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="04"
                data-title="Ecuador sin mascarillas"
                data-date="28 de abril de 2022"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      28 de abril de 2022
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Ecuador sin mascarillas
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Gracias al exitoso Plan de Vacunación 9/100, el uso de las mascarillas para prevenir el COVID19
                        llegó a su fin. Las familias ecuatorianas recuperaron la normalidad.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="1304"
                        height="867"
                        src="/swiper-section3/nina.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Niña posando feliz con una cartel detrás informando de la retirada de mascarillas."
                        loading="lazy"
                        srcSet="/swiper-section3/nina.jpg 1304w, /swiper-section3/nina-300x199.jpg 300w, /swiper-section3/nina-1024x681.jpg 1024w, /swiper-section3/nina-768x511.jpg 768w"
                        sizes="auto, (max-width: 1304px) 100vw, 1304px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="05"
                data-title="Reciclaje, una profesión digna"
                data-date="17 de mayo de 2022"
              >
                <SwiperSection3Item
                  description="17 de mayo de 2022"
                  title="Reciclaje, una profesión digna"
                  description2="Activamos la certificación del reciclaje en el Ecuador, para profesionalizar a los cuidadores del ambiente. Un proyecto para más de 20 mil familias."
                  image="/swiper-section3/reciclaje.jpg"
                  imageAlt="Lasso saludando junto a trabajadores de planta de reciclaje."
                  imageSrcSet="/swiper-section3/reciclaje.jpg 1304w, /swiper-section3/reciclaje-300x200.jpg 300w, /swiper-section3/reciclaje-1024x683.jpg 1024w, /swiper-section3/reciclaje-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="06"
                data-title="Más policías para la seguridad"
                data-date="6 de junio de 2022"
              >
                <SwiperSection3Item
                  description="6 de junio de 2022"
                  title="Más policías para la seguridad"
                  description2="Fortalecimos la Policía Nacional, a través del programa de incorporación de 30.000 nuevos policías hasta 2025, con la graduación de un primer grupo de 960 especialistas en Sangolquí."
                  image="/swiper-section3/militares.jpg"
                  imageAlt="Militares durante un desfile militar."
                  imageSrcSet="/swiper-section3/militares.jpg 1304w, /swiper-section3/militares-300x200.jpg 300w, /swiper-section3/militares-1024x683.jpg 1024w, /swiper-section3/militares-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="06"
                data-title="Bono de los mil días"
                data-date="1 de junio de 2022"
              >
                <SwiperSection3Item
                  description="1 de junio de 2022"
                  title="Bono de los mil días"
                  description2="En Riobamba, presentamos el bono para mujeres embarazadas con el fin de impactar en la reducción de la desnutrición crónica infantil, en los primeros mil días de vida del niño, desde el vientre de la madre."
                  image="/swiper-section3/riobamba.jpg"
                  imageAlt="Lasso con mujeres presentando el bono para mujeres embarazadas."
                  imageSrcSet="/swiper-section3/riobamba.jpg 1304w, /swiper-section3/riobamba-300x200.jpg 300w, /swiper-section3/riobamba-1024x683.jpg 1024w, /swiper-section3/riobamba-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="06"
                data-title="Ecuador en el Consejo de Seguridad "
                data-date="9 de junio"
              >
                <SwiperSection3Item
                  description="9 de junio"
                  title="Ecuador en el Consejo de Seguridad "
                  description2="Nuestro país fue elegido como miembro no permanente del Consejo de Seguridad de las Naciones Unidas (2023-2024), luego de más de 30 años de ausencia."
                  image="/swiper-section3/consejo.jpg"
                  imageAlt="Lasso exponiendo en la Consejo de Seguridad."
                  imageSrcSet="/swiper-section3/consejo.jpg 1304w, /swiper-section3/consejo-300x200.jpg 300w, /swiper-section3/consejo-1024x683.jpg 1024w, /swiper-section3/consejo-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="07"
                data-title="Educación superior para todos"
                data-date="14 de julio de 2022"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      14 de julio de 2022
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Educación superior para todos
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Eliminamos el examen de la Senescyt y dispusimos que el proceso de admisión de los estudiantes
                        lo haga cada universidad. Con ello garantizamos que los jóvenes elijan dónde y qué estudiar.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="1304"
                        height="889"
                        src="/swiper-section3/graduados.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Lasso junto a estudiantes graduados durante una graduación."
                        loading="lazy"
                        srcSet="/swiper-section3/graduados.jpg 1304w, /swiper-section3/graduados-300x205.jpg 300w, /swiper-section3/graduados-1024x698.jpg 1024w, /swiper-section3/graduados-768x524.jpg 768w"
                        sizes="auto, (max-width: 1304px) 100vw, 1304px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="08"
                data-title="798 soluciones habitacionales en un año"
                data-date="12 de agosto de 2022"
              >
                <SwiperSection3Item
                  description="12 de agosto de 2022"
                  title="798 soluciones habitacionales en un año"
                  description2="En El Oro, Orellana, Zamora, Loja, Cotopaxi y Cañar entregamos 798 soluciones habitacionales gratuitas, durante el 2022, para los habitantes de estas provincias."
                  image="/swiper-section3/casa.jpg"
                  imageAlt="Mujeres posando en la terraza de sus casas."
                  imageSrcSet="/swiper-section3/casa.jpg 1304w, /swiper-section3/casa-300x200.jpg 300w, /swiper-section3/casa-1024x683.jpg 1024w, /swiper-section3/casa-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="09"
                data-title="Internet 4G para la ruralidad"
                data-date="2 de septiembre de 2022"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      2 de septiembre de 2022
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Internet 4G para la ruralidad
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        332 mil personas, de 53 parroquias rurales, de 17 provincias de la Sierra, Costa y Amazonía,
                        cuentan –por primera vez- con conectividad 4G.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="293"
                        height="195"
                        src="/swiper-section3/internet.png"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Lasso visitando una sala de ordenadores con personas trabajando en ellos."
                        loading="lazy"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="10"
                data-title="El Hospital de Durán abre sus puertas"
                data-date="14 de octubre de 2022"
              >
                <SwiperSection3Item
                  description="14 de octubre de 2022"
                  title="El Hospital de Durán abre sus puertas"
                  description2="Entregamos el Hospital General Enrique Ortega Moreira, de Durán (Guayas), en beneficio de 500 mil personas de la ciudad y cantones vecinos. En este año contratamos a 125 profesionales de la salud."
                  image="/swiper-section3/inaguracion.jpg"
                  imageAlt="Inaguración del hospital. Guillermo Lasso hablando por un micrófono mientras los trabajadores ecuchan."
                  imageSrcSet="/swiper-section3/inaguracion.jpg 1304w, /swiper-section3/inaguracion-300x200.jpg 300w, /swiper-section3/inaguracion-1024x683.jpg 1024w, /swiper-section3/inaguracion-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="11"
                data-title="Fin a la ley mordaza "
                data-date="11 de noviembre de 2022"
              >
                <SwiperSection3Item
                  description="11 de noviembre de 2022"
                  title="Fin a la ley mordaza "
                  description2="Cumplimos con nuestra palabra de blindar al país para que, nunca más, vuelva a regir una ley mordaza que vulnere la libertad de expresión. La Corte Constitucional nos dio la razón."
                  image="/swiper-section3/fin-ley.jpg"
                  imageAlt="Guillermo Lasso arrojando la ley mordaza a un contenedor de basura."
                  imageSrcSet="/swiper-section3/fin-ley.jpg 1304w, /swiper-section3/fin-ley-300x200.jpg 300w, /swiper-section3/fin-ley-1024x683.jpg 1024w, /swiper-section3/fin-ley-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="11"
                data-title="Centro de monitoreo del SNAI"
                data-date="22 de noviembre de 2022"
              >
                <SwiperSection3Item
                  description="22 de noviembre de 2022"
                  title="Centro de monitoreo del SNAI"
                  description2="El Servicio Nacional de Atención a Privados de la Libertad (SNAI) cuenta con un sistema de control y monitoreo para 36 cárceles de Ecuador, después de varios años de abandono."
                  image="/swiper-section3/vigilante.jpg"
                  imageAlt="Guillermo Lasso en el centro del SINAI mirando las cámaras de seguridad."
                  imageSrcSet="/swiper-section3/vigilante.jpg 1304w, /swiper-section3/vigilante-300x200.jpg 300w, /swiper-section3/vigilante-1024x683.jpg 1024w, /swiper-section3/vigilante-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="11"
                data-title="Más agentes penitenciarios "
                data-date="28 de noviembre"
              >
                <SwiperSection3Item
                  description="28 de noviembre"
                  title="Más agentes penitenciarios "
                  description2="Incorporamos a 1.360 nuevos servidores de seguridad y vigilancia penitenciaria y a 100 inspectores educadores para el control de las 36 cárceles del país."
                  image="/swiper-section3/soldados.jpg"
                  imageAlt="Soldados durante una formación militar."
                  imageSrcSet="/swiper-section3/soldados.jpg 1304w, /swiper-section3/soldados-300x200.jpg 300w, /swiper-section3/soldados-1024x683.jpg 1024w, /swiper-section3/soldados-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="11"
                data-title="Aumento del salario básico"
                data-date="30 de noviembre de 2022"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      30 de noviembre de 2022
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Aumento del salario básico
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        ¡Cumplimos! Por segundo año consecutivo, incrementamos 25 dólares al salario de los
                        ecuatorianos. Ecuador está entre los países con los sueldos más altos.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="1663"
                        height="1003"
                        src="/swiper-section3/salario.png"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Gráfica de aumento de salario."
                        loading="lazy"
                        srcSet="/swiper-section3/salario.png 1663w, /swiper-section3/salario-300x181.png 300w, /swiper-section3/salario-1024x618.png 1024w, /swiper-section3/salario-768x463.png 768w, /swiper-section3/salario-1536x926.png 1536w"
                        sizes="auto, (max-width: 1663px) 100vw, 1663px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="11"
                data-title="Un ministerio contra la violencia de género"
                data-date="29 de noviembre"
              >
                <SwiperSection3Item
                  description="29 de noviembre"
                  title="Un ministerio contra la violencia de género"
                  description2="Desarrollamos el sistema informático e interconectado del Estado, RUV, que procesa la información sobre violencia hacia las mujeres de diferentes instituciones; y, creamos el Ministerio de la Mujer y DD.HH."
                  image="/swiper-section3/genero.jpg"
                  imageAlt="Celebración de la creación del Ministerio de la Mujer y DD.HH."
                  imageSrcSet="/swiper-section3/genero.jpg 1304w, /swiper-section3/genero-300x200.jpg 300w, /swiper-section3/genero-1024x683.jpg 1024w, /swiper-section3/genero-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="12"
                data-title="Nuevo Aeropuerto para Manta"
                data-date="5 de diciembre de 2022"
              >
                <SwiperSection3Item
                  description="5 de diciembre de 2022"
                  title="Nuevo Aeropuerto para Manta"
                  description2="Pusimos en funcionamiento del Aeropuerto Internacional General Eloy Alfaro, que resultó afectado por el terremoto de 2016. Con ello, Manta volvió a conectarse vía aérea con el país."
                  image="/swiper-section3/aeropuerto.jpg"
                  imageAlt=""
                  imageSrcSet="/swiper-section3/aeropuerto.jpg 1304w, /swiper-section3/aeropuerto-300x200.jpg 300w, /swiper-section3/aeropuerto-1024x683.jpg 1024w, /swiper-section3/aeropuerto-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2022"
                data-month="12"
                data-title="Bahía de Caráquez ya tiene su hospital"
                data-date="15 de diciembre de 2022"
              >
                <SwiperSection3Item
                  description="15 de diciembre de 2022"
                  title="Bahía de Caráquez ya tiene su hospital"
                  description2="El hospital Miguel Hilario Alcívar, en sus fases I y II, empezó a atender después de seis años de olvido. 162 mil habitantes se beneficiaron de forma directa."
                  image="/swiper-section3/bahia-caraquez.jpg"
                  imageAlt="Entrada del Hospital General Miguel H.Alcivar."
                  imageSrcSet="/swiper-section3/bahia-caraquez.jpg 1304w, /swiper-section3/bahia-caraquez-300x200.jpg 300w, /swiper-section3/bahia-caraquez-1024x683.jpg 1024w, /swiper-section3/bahia-caraquez-768x512.jpg 768w"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          className="swiper-slide swiper-slide-year shrink-0 w-full h-full relative [transition-property:transform] block"
          data-year="2023"
        >
          <Months />
          <div className="swiper swiper-secondary overflow-hidden p-0 w-full ml-auto mr-auto relative [list-style:none] z-[1] block">
            <div className="swiper-wrapper relative w-full h-full z-[1] flex [transition-property:transform] [transition-timing-function:var(--swiper-wrapper-transition-timing-function,_initial)] box-content [transform:translate3d(0px,_0,_0)]">
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="01"
                data-title="Vía de acceso al H. Monte Sinaí"
                data-date="5 de enero de 2023"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      5 de enero de 2023
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Vía de acceso al H. Monte Sinaí
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Construimos la vía de acceso al Hospital Monte Sinaí, en Guayaquil, de 4,5 km, para beneficio de
                        medio millón de habitantes. Los trabajos viales generaron aproximadamente 100 plazas de empleo
                        directo.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="425"
                        height="285"
                        src="/swiper-section3/sinai.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Mujeres andando por la via de acceso al H.Monte Sinai."
                        loading="lazy"
                        srcSet="/swiper-section3/sinai.jpg 425w, /swiper-section3/sinai-300x201.jpg 300w"
                        sizes="auto, (max-width: 425px) 100vw, 425px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="01"
                data-title="Menos impuestos, mejor economía"
                data-date="10 de enero de 2023"
              >
                <SwiperSection3Item5
                  description="10 de enero de 2023"
                  title="Menos impuestos, mejor economía"
                  description2="Para empezar el año, hicimos una importante reducción de impuestos al Valor Agregado (IVA) en los feriados nacionales, a Consumos Especiales (ICE) y a la Salida de Divisas (ISD) con el fin de alentar la economía nacional."
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="01"
                data-title="250 millones para viviendas"
                data-date="14 de enero de 2023"
              >
                <SwiperSection3Item
                  description="14 de enero de 2023"
                  title="250 millones para viviendas"
                  description2="Lanzamiento del Programa de Crédito Hipotecario ‘5-25-5’: 5% de interés, hasta 25 años plazo y 5% de entrada, que permite a las familias comprar su primera vivienda en condiciones preferenciales."
                  image="/swiper-section2/viviendas.jpg"
                  imageAlt="Lasso en la celebración del programa cinco veinticinco cinco."
                  imageSrcSet="/swiper-section2/viviendas.jpg 1304w, /swiper-section2/viviendas-300x200.jpg 300w, /swiper-section2/viviendas-1024x683.jpg 1024w, /swiper-section2/viviendas-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="01"
                data-title="Créditos para el turismo"
                data-date="26 de enero de 2023"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      26 de enero de 2023
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Créditos para el turismo
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Entrega del Crédito Reactiva Turismo desde cinco mil hasta 20 mil dólares, con una tasa de
                        interés del 5% hasta 10 años plazo, para pequeños empresarios turísticos.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="679"
                        height="458"
                        src="/swiper-section3/turismo.png"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Mujeres posando con su crecido para el turismo."
                        loading="lazy"
                        srcSet="/swiper-section3/turismo.png 679w, /swiper-section3/turismo-300x202.png 300w"
                        sizes="auto, (max-width: 679px) 100vw, 679px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="01"
                data-title="El H. Rodríguez Zambrano listo"
                data-date="26 de enero de 2023"
              >
                <SwiperSection3Item2
                  description="26 de enero de 2023"
                  title="El H. Rodríguez Zambrano listo"
                  description2="El nuevo hospital cuenta con más de 35 especialidades, UCI, emergencia, consulta externa, entre otras. Una inversión de 44,5 millones de dólares."
                  image="/swiper-section3/zambrano.jpg"
                  imageAlt="Instalaciones del Hospital General Rodriguez Zambrano."
                  imageSrcSet="/swiper-section3/zambrano.jpg 425w, /swiper-section3/zambrano-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="02"
                data-title="Yavirac abre sus puertas "
                data-date="1 de febrero de 2023"
              >
                <SwiperSection3Item
                  description="1 de febrero de 2023"
                  title="Yavirac abre sus puertas "
                  description2="Inauguración de la segunda etapa del moderno Instituto Superior de Turismo y Patrimonio Yavirac, ubicado en el Centro Histórico de Quito."
                  image="/swiper-section3/instituto.jpg"
                  imageAlt="Instalaciones del instituto Superior de Turismo y Patrimonio Yavirac."
                  imageSrcSet="/swiper-section3/instituto.jpg 1304w, /swiper-section3/instituto-300x200.jpg 300w, /swiper-section3/instituto-1024x683.jpg 1024w, /swiper-section3/instituto-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="03"
                data-title="Acuerdo comercial con Costa Rica"
                data-date="1 de marzo"
              >
                <SwiperSection3Item2
                  description="1 de marzo"
                  title="Acuerdo comercial con Costa Rica"
                  description2="Oficialización del Acuerdo de Asociación Comercial entre Ecuador y Costa Rica, como parte de la política de acceso a nuevos mercados internacionales."
                  image="/swiper-section3/costarica.jpg"
                  imageAlt="Lasso con el dirigente de Costa Rica."
                  imageSrcSet="/swiper-section3/costarica.jpg 425w, /swiper-section3/costarica-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="03"
                data-title="Hospital Monte Sinaí con más servicios"
                data-date="11 de marzo de 2023"
              >
                <SwiperSection3Item
                  description="11 de marzo de 2023"
                  title="Hospital Monte Sinaí con más servicios"
                  description2="Incremento de los servicios de salud en el Hospital Monte Sinaí de Guayaquil. Además, duplicamos el número de camas y contratamos a 765 profesionales."
                  image="/swiper-section3/sanitarios.jpg"
                  imageAlt="Lasso y los sanitarios del Hospital Monte Sinai saludando a la cámara."
                  imageSrcSet="/swiper-section3/sanitarios.jpg 1304w, /swiper-section3/sanitarios-300x200.jpg 300w, /swiper-section3/sanitarios-1024x683.jpg 1024w, /swiper-section3/sanitarios-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="04"
                data-title="Becas para 20 mil jóvenes"
                data-date="27 de abril"
              >
                <SwiperSection3Item
                  description="27 de abril"
                  title="Becas para 20 mil jóvenes"
                  description2="Inversión de 12 millones de dólares para 20 mil Becas TEC 2023 en beneficio de los jóvenes del país, que pueden estudiar en 27 institutos técnicos y tecnológicos privados."
                  image="/swiper-section3/becarios.jpg"
                  imageAlt="Jóvenes posando con un cartel del programa de becas."
                  imageSrcSet="/swiper-section3/becarios.jpg 1304w, /swiper-section3/becarios-300x200.jpg 300w, /swiper-section3/becarios-1024x683.jpg 1024w, /swiper-section3/becarios-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="05"
                data-title="Canje de deuda por naturaleza"
                data-date="9 de mayo de 2023"
              >
                <SwiperSection3Item4
                  description="9 de mayo de 2023"
                  title="Canje de deuda por naturaleza"
                  description2="Anuncio del canje de deuda por conservación de la naturaleza más grande del mundo. Es un ahorro de 1.100 millones en deuda y una inversión 450 millones en el Galapagos Life Fund."
                  image="/swiper-section3/lagarto.jpg"
                  imageAlt="Dos galápagos frente al mar."
                  imageSrcSet="/swiper-section3/lagarto.jpg 425w, /swiper-section3/lagarto-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="05"
                data-title="Acuerdo comercial con China"
                data-date="10 de mayo de 2023"
              >
                <SwiperSection3Item
                  description="10 de mayo de 2023"
                  title="Acuerdo comercial con China"
                  description2="Negociación de un Tratado de Libre Comercio con el gigante asiático que abre al Ecuador un mercado de 1.400 millones de consumidores en condiciones preferenciales para nuestros productos."
                  image="/swiper-section3/china-comercio.jpg"
                  imageAlt="Lasso y otros dirigente durante la celebración del tratado del comercio China-Ecuador."
                  imageSrcSet="/swiper-section3/china-comercio.jpg 1304w, /swiper-section3/china-comercio-300x200.jpg 300w, /swiper-section3/china-comercio-1024x683.jpg 1024w, /swiper-section3/china-comercio-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="06"
                data-title="Más de 8.000 nuevos policías "
                data-date="6 de junio 2023"
              >
                <SwiperSection3Item
                  description="6 de junio 2023"
                  title="Más de 8.000 nuevos policías "
                  description2="Graduación a más de 8.000 policías en el marco de nuestra política de fortalecimiento a la Policía Nacional. Dejamos una institución con casi 60.000 efectivos."
                  image="/swiper-section3/policias.jpg"
                  imageAlt="Policias de Ecuador durante un acto de graduación."
                  imageSrcSet="/swiper-section3/policias.jpg 1304w, /swiper-section3/policias-300x200.jpg 300w, /swiper-section3/policias-1024x683.jpg 1024w, /swiper-section3/policias-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="06"
                data-title="Dotación de municiones "
                data-date="21 de junio de 2023"
              >
                <SwiperSection3Item
                  description="21 de junio de 2023"
                  title="Dotación de municiones "
                  description2="La Policía Nacional recibió un importante lote de municiones. Compramos 24 millones de municiones para entrenamiento y uso de sus armas de dotación. Las entregas fueron en junio y julio de 2023."
                  image="/swiper-section3/municion.jpg"
                  imageAlt="Policia con munición"
                  imageSrcSet="/swiper-section3/municion.jpg 1304w, /swiper-section3/municion-300x200.jpg 300w, /swiper-section3/municion-1024x683.jpg 1024w, /swiper-section3/municion-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="06"
                data-title="Pioneros en destrucción de droga"
                data-date="23 de junio de 2023"
              >
                <SwiperSection3Item
                  description="23 de junio de 2023"
                  title="Pioneros en destrucción de droga"
                  description2="En dos años, se incautaron 579 toneladas de droga y destruimos 462 a través de un novedoso procedimiento denominado encapsulamiento, amigable con la naturaleza y reconocido por NNUU."
                  image="/swiper-section3/droga.jpg"
                  imageAlt="Trabajadores realizando la destrucción de droga."
                  imageSrcSet="/swiper-section3/droga.jpg 1304w, /swiper-section3/droga-300x200.jpg 300w, /swiper-section3/droga-1024x683.jpg 1024w, /swiper-section3/droga-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="07"
                data-title="Transformación digital y audiovisual"
                data-date="5 de julio de 2023"
              >
                <SwiperSection3Item
                  description="5 de julio de 2023"
                  title="Transformación digital y audiovisual"
                  description2="Restitución del Instituto de Cine y Creación Audiovisual (ICCA) y aprobamos el reglamento de la Ley de Transformación Digital y Audiovisual."
                  image="/swiper-section3/cine.jpg"
                  imageAlt="Guillermo Lasso en la restitución del ICCA."
                  imageSrcSet="/swiper-section3/cine.jpg 1304w, /swiper-section3/cine-300x200.jpg 300w, /swiper-section3/cine-1024x683.jpg 1024w, /swiper-section3/cine-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="07"
                data-title="Indulto a 130 mujeres"
                data-date="10 de julio de 2023"
              >
                <SwiperSection3Item
                  description="10 de julio de 2023"
                  title="Indulto a 130 mujeres"
                  description2="Indulto a 130 mujeres privadas de la libertad en condiciones de vulnerabilidad. Son mujeres que vivían con sus hijos en prisión por delitos menores."
                  image="/swiper-section3/mascarillas.jpg"
                  imageAlt="Mujeres emocionadas aplaudiendo."
                  imageSrcSet="/swiper-section3/mascarillas.jpg 1304w, /swiper-section3/mascarillas-300x200.jpg 300w, /swiper-section3/mascarillas-1024x683.jpg 1024w, /swiper-section3/mascarillas-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="07"
                data-title="Becas para cuarto nivel"
                data-date="11 de julio"
              >
                <SwiperSection3Item
                  description="11 de julio"
                  title="Becas para cuarto nivel"
                  description2="Con el programa ‘Fortalécete 2023’ se entregaron 1.000 becas hasta por 11.000 dólares para maestrías en instituciones de educación superior. Una inversión de 6,3 millones de dólares."
                  image="/swiper-section3/fortalece.jpg"
                  imageAlt="Celebración del programa fortalece."
                  imageSrcSet="/swiper-section3/fortalece.jpg 1304w, /swiper-section3/fortalece-300x200.jpg 300w, /swiper-section3/fortalece-1024x683.jpg 1024w, /swiper-section3/fortalece-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="07"
                data-title="588 centros de salud, recuperados"
                data-date="11 de julio de 2023"
              >
                <SwiperSection3Item
                  description="11 de julio de 2023"
                  title="588 centros de salud, recuperados"
                  description2="Recuperación de más 588 centros de salud pública: reconstrucción, reparación, ampliación y dotación de equipos médicos para atender a la población."
                  image="/swiper-section3/centros.jpg"
                  imageAlt="Guillermo Lasso durante la celebración de la recuperación de 588 centro de salud."
                  imageSrcSet="/swiper-section3/centros.jpg 1304w, /swiper-section3/centros-300x200.jpg 300w, /swiper-section3/centros-1024x683.jpg 1024w, /swiper-section3/centros-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="07"
                data-title="Cooperación con EE.UU."
                data-date="19 de julio de 2023"
              >
                <SwiperSection3Item
                  description="19 de julio de 2023"
                  title="Cooperación con EE.UU."
                  description2="Se suscribe el Memorando de Entendimiento (MOU) para fortalecer las capacidades de las Fuerzas Armadas, en su lucha contra el crimen organizado."
                  image="/swiper-section3/cooperacion.jpg"
                  imageAlt="Soldado armado y en filas."
                  imageSrcSet="/swiper-section3/cooperacion.jpg 1304w, /swiper-section3/cooperacion-300x200.jpg 300w, /swiper-section3/cooperacion-1024x683.jpg 1024w, /swiper-section3/cooperacion-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="08"
                data-title="27 unidades educativas nuevas"
                data-date="16 de agosto de 2023"
              >
                <SwiperSection3Item
                  description="16 de agosto de 2023"
                  title="27 unidades educativas nuevas"
                  description2="Puesta en funcionamiento de la Unidad Educativa Fiscal Juan Larrea Holguín en Quito. Fue una de las 27 instituciones que construimos en el país, de las cuales inauguramos 16."
                  image="/swiper-section3/colegio.jpg"
                  imageAlt="Guillermo Lasso con unos estudiantes inaugurando el periodo lectivo."
                  imageSrcSet="/swiper-section3/colegio.jpg 1304w, /swiper-section3/colegio-300x200.jpg 300w, /swiper-section3/colegio-1024x683.jpg 1024w, /swiper-section3/colegio-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="08"
                data-title="Protección a los periodistas"
                data-date="23 de agosto de 2023"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      23 de agosto de 2023
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Protección a los periodistas
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Publicación del Reglamento a la Ley de Comunicación que contiene el mecanismo de protección a
                        los periodistas. Una responsabilidad compartida con los medios.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="1304"
                        height="907"
                        src="/swiper-section3/periodistas.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Lasso saludando a unos periodistas."
                        loading="lazy"
                        srcSet="/swiper-section3/periodistas.jpg 1304w, /swiper-section3/periodistas-300x209.jpg 300w, /swiper-section3/periodistas-1024x712.jpg 1024w, /swiper-section3/periodistas-768x534.jpg 768w"
                        sizes="auto, (max-width: 1304px) 100vw, 1304px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="La DCI se redujo 3,5%"
                data-date="5 de septiembre de 2023"
              >
                <SwiperSection3Item
                  description="5 de septiembre de 2023"
                  title="La DCI se redujo 3,5%"
                  description2="En 28 meses, se redujo la desnutrición crónica infantil en 3,5 puntos. Ecuador pasó de una tasa 23,6 a 20,1%, con ello, 20.000 niños quedaron libres de este padecimiento."
                  image="/swiper-section3/futuro.jpg"
                  imageAlt="Lasso y participantes del programa Infancia con Futuro."
                  imageSrcSet="/swiper-section3/futuro.jpg 1304w, /swiper-section3/futuro-300x200.jpg 300w, /swiper-section3/futuro-1024x683.jpg 1024w, /swiper-section3/futuro-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="Creamos el Biocorredor Amazónico"
                data-date="5 de septiembre de 2023"
              >
                <SwiperSection3Item2
                  description="5 de septiembre de 2023"
                  title="Creamos el Biocorredor Amazónico"
                  description2="Creación de un área de protección de dos millones de hectáreas de territorio -agua y bosque- que implican nuevos esquemas de conservación en la Amazonía."
                  image="/swiper-section2/amazonas.jpg"
                  imageAlt="Mujer plantando planta en la Amazonía."
                  imageSrcSet="/swiper-section2/amazonas.jpg 425w, /swiper-section2/amazonas-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="Centros violeta para las mujeres"
                data-date="7 de septiembre"
              >
                <SwiperSection3Item
                  description="7 de septiembre"
                  title="Centros violeta para las mujeres"
                  description2="Inauguración del primero de ocho centros violeta en Lago Agrio, Sucumbíos, para atender a las mujeres víctimas de violencia de género y a sus hijos."
                  image="/swiper-section2/violeta.jpg"
                  imageAlt="Lasso y mujeres inaugurando un centro violeta."
                  imageSrcSet="/swiper-section2/violeta.jpg 1304w, /swiper-section2/violeta-300x200.jpg 300w, /swiper-section2/violeta-1024x683.jpg 1024w, /swiper-section2/violeta-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="Nuevos vehículos blindados"
                data-date="11 de septiembre de 2023"
              >
                <SwiperSection3Item2
                  description="11 de septiembre de 2023"
                  title="Nuevos vehículos blindados"
                  description2="Dotación de 20 vehículos Cobra II de fabricación turca a las FF.AA. Además, 15 vehículos tácticos, tipo Ural, que se suman a los 20 blindados multipropósito y 42 camionetas todo terreno ya entregadas."
                  image="/swiper-section3/blindados.jpg"
                  imageAlt="Soldado subido en un vehículo blindado con la bandera de Ecuador."
                  imageSrcSet="/swiper-section3/blindados.jpg 425w, /swiper-section3/blindados-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="Fortalecimiento de la economía familiar"
                data-date="15 de septiembre"
              >
                <SwiperSection3Item2
                  description="15 de septiembre"
                  title="Fortalecimiento de la economía familiar"
                  description2="Por segunda vez, se redujeron impuestos y se benefició a más de 460 mil hogares, con la firma del Reglamento para la Aplicación de la Ley Orgánica para el Fortalecimiento de la Economía Familiar."
                  image="/swiper-section3/economia.jpg"
                  imageAlt="Guillermo Lasso firmando el Reglamento para la Aplicación de la Ley Orgánica para el Fortalecimiento de la Economía Familiar."
                  imageSrcSet="/swiper-section3/economia.jpg 425w, /swiper-section3/economia-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="Una política urbana nacional"
                data-date="28 de septiembre de 2023"
              >
                <SwiperSection3Item2
                  description="28 de septiembre de 2023"
                  title="Una política urbana nacional"
                  description2="Activación de la Política Urbana Nacional con una visión orientada al año 2036. Una visión sostenible y sustentable para cuidar la naturaleza."
                  image="/swiper-section3/urbana.jpg"
                  imageAlt="Mujer saludando por la ventana de su vivienda."
                  imageSrcSet="/swiper-section3/urbana.jpg 425w, /swiper-section3/urbana-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="09"
                data-title="Conectividad aérea al 96%"
                data-date="30 de septiembre de 2023"
              >
                <SwiperSection3Item5
                  description="30 de septiembre de 2023"
                  title="Conectividad aérea al 96%"
                  description2="Alcance de una recuperación del 96 % de la conectividad aérea internacional frente a marzo de 2020, con 330 frecuencias directas semanales, 29 rutas y 18 destinos internacionales."
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="10"
                data-title="2.000 casas en un día"
                data-date="4 de octubre de 2023"
              >
                <SwiperSection3Item
                  description="4 de octubre de 2023"
                  title="2.000 casas en un día"
                  description2="En un solo día, se entregaron 2.000 viviendas gratuitas en los terrenos propios de los beneficiarios. Todo en 17 provincias y en favor de 9.000 personas."
                  image="/swiper-section3/casas.jpg"
                  imageAlt="Pareja paseando a las afueras de una casa."
                  imageSrcSet="/swiper-section3/casas.jpg 1304w, /swiper-section3/casas-300x200.jpg 300w, /swiper-section3/casas-1024x683.jpg 1024w, /swiper-section3/casas-768x512.jpg 768w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="10"
                data-title="Hospital para Pedernales "
                data-date="4 de octubre"
              >
                <SwiperSection3Item2
                  description="4 de octubre"
                  title="Hospital para Pedernales "
                  description2="Tras siete años de espera, tuvo lugar la inauguración el Hospital Básico Francisco Vázquez Balda de Pedernales, para servir a 80 mil beneficiarios directos y a 400 mil ciudadanos de Manabí."
                  image="/swiper-section3/pedernales.jpg"
                  imageAlt="Instalaciones del Hospital de Pedernales."
                  imageSrcSet="/swiper-section3/pedernales.jpg 425w, /swiper-section3/pedernales-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="10"
                data-title="Un censo penitenciario"
                data-date="7 de octubre de 2023"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      7 de octubre de 2023
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Un censo penitenciario
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        El censo penitenciario se convirtió en una radiografía sobre la situación de las personas que se
                        encuentran en prisión. Datos necesarios para la política pública de rehabilitación social.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="800"
                        height="421"
                        src="/swiper-section3/penitenciario-e1722273590889.png"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Cartel del programa de Censo Penitenciario."
                        loading="lazy"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="10"
                data-title="Acuerdo comercial con Corea"
                data-date="10 de octubre de 2023"
              >
                <SwiperSection3Item2
                  description="10 de octubre de 2023"
                  title="Acuerdo comercial con Corea"
                  description2="Un TLC con Corea y el tercero firmado en dos años y medio. Es un Acuerdo Estratégico de Cooperación Económica (SECA), el más amplio y moderno que el país haya negociado."
                  image="/swiper-section3/corea.jpg"
                  imageAlt="Lasso junto al dirigente de Corea estrechando las manos."
                  imageSrcSet="/swiper-section3/corea.jpg 425w, /swiper-section3/corea-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="10"
                data-title="Recompensas contra el terrorismo"
                data-date="17 de octubre de 2023"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      17 de octubre de 2023
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Recompensas contra el terrorismo
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Anuncio de la implementación del Programa de Recompensas en Ecuador, financiado por el Comando
                        Sur de EE.UU., para lograr la captura de peligrosos criminales.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="436"
                        height="290"
                        src="/swiper-section3/terrorismo.jpg"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Lasso en una reunión para la recompensa contra el terrorismo."
                        loading="lazy"
                        srcSet="/swiper-section3/terrorismo.jpg 436w, /swiper-section3/terrorismo-300x200.jpg 300w"
                        sizes="auto, (max-width: 436px) 100vw, 436px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="10"
                data-title="Nuevas ambulancias para Salud"
                data-date="19 de octubre de 2023"
              >
                <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
                  <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
                    <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
                      19 de octubre de 2023
                    </p>
                    <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
                      Nuevas ambulancias para Salud
                    </h3>
                    <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
                      <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
                        Compra de 186 ambulancias en un proceso transparente, con el apoyo de Naciones Unidas, logrando
                        un ahorro del 16% del dinero público. Invertimos 26,4 millones de dólares en estos vehículos
                        totalmente equipados.
                      </p>
                    </div>
                  </div>
                  <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
                    <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
                      <img
                        decoding="async"
                        width="681"
                        height="406"
                        src="/swiper-section3/ambulancias.png"
                        className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
                        alt="Fila de ambulancias aparcadas."
                        loading="lazy"
                        srcSet="/swiper-section3/ambulancias.png 681w, /swiper-section3/ambulancias-300x179.png 300w"
                        sizes="auto, (max-width: 681px) 100vw, 681px"
                      />{" "}
                    </figure>
                  </div>
                </div>
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="11"
                data-title="Sistema Nacional de Inventarios de Medicamentos "
                data-date="20 de noviembre de 2023"
              >
                <SwiperSection3Item2
                  description="20 de noviembre de 2023"
                  title="Sistema Nacional de Inventarios de Medicamentos "
                  description2="Con una inversión de casi dos millones de dólares, Ecuador cuenta con el Sistema Nacional de Inventarios de Medicamentos, Dispositivos e Insumos Médicos para prevenir la corrupción y agilitar los procesos."
                  image="/swiper-section3/medicajpg.jpg"
                  imageAlt="Sanitaria frente a un ordenador comprobando información."
                  imageSrcSet="/swiper-section3/medicajpg.jpg 425w, /swiper-section3/medicajpg-300x200.jpg 300w"
                />
              </div>
              <div
                className="swiper-slide swiper-slide-event shrink-0 w-full h-full relative [transition-property:transform] block"
                data-year="2023"
                data-month="11"
                data-title="10 mil nuevos chalecos para la Policía "
                data-date="22 de noviembre de 2023"
              >
                <SwiperSection3Item2
                  description="22 de noviembre de 2023"
                  title="10 mil nuevos chalecos para la Policía "
                  description2="Entrega de los primeros 10 mil chalecos de protección balística, de los 52 mil que compramos, así como 10 camiones para el trabajo de los policías en pro de la seguridad ciudadana."
                  image="/swiper-section3/chalecos.jpg"
                  imageAlt="Uniformes de policias."
                  imageSrcSet="/swiper-section3/chalecos.jpg 425w, /swiper-section3/chalecos-300x200.jpg 300w"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
