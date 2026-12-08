import SearchFormSection from "@/components/home/SearchFormSection";

export default function SiteNavigation() {
  return (
    <nav
      id="site-navigation"
      className="main-navigation block w-auto ml-auto max-[1024px]:max-w-11.5 min-[1024px]:max-w-[calc(100%_-_256px)] min-[1376px]:max-w-[calc(100%_-_409px)]"
    >
      <button
        id="btnMenuMobile"
        className="menu-toggle hidden max-[1024px]:overflow-hidden max-[1024px]:w-[29px] max-[1024px]:h-6.5 max-[1024px]:[background-repeat:no-repeat] max-[1024px]:[background-position:center] max-[1024px]:[background-size:contain] max-[1024px]:bg-[color:transparent] max-[1024px]:[text-indent:-9999px] max-[1024px]:block max-[1024px]:[border:none] max-[1024px]:relative max-[1024px]:z-[1] max-[1024px]:rounded-[0]"
        aria-controls="primary-menu"
        aria-expanded="false"
      >
        Primary Menu
      </button>
      <div
        className={
          'main-navigation-inner flex flex-col max-[1024px]:overflow-x-hidden max-[1024px]:overflow-y-auto max-[1024px]:fixed max-[1024px]:top-0 max-[1024px]:right-[-110%] max-[1024px]:w-full max-[1024px]:h-[100vh] max-[1024px]:[background-repeat:no-repeat] max-[1024px]:[background-position:center] max-[1024px]:[background-size:cover] max-[1024px]:bg-[color:transparent] max-[1024px]:[transition:right_0.5s_ease-in-out] max-[1024px]:pt-58 max-[1024px]:before:content-[""] max-[1024px]:before:block max-[1024px]:before:absolute max-[1024px]:before:top-8 max-[1024px]:before:-left-67 max-[1024px]:before:w-[259px] max-[1024px]:before:h-51.5 max-[1024px]:before:[background-repeat:no-repeat] max-[1024px]:before:[background-position:center] max-[1024px]:before:[background-size:contain] max-[1024px]:before:bg-[color:transparent] max-[1024px]:before:[filter:brightness(0)_invert(1)] max-[1024px]:before:[transition:all_0.5s_ease-in-out]'
        }
      >
        <div className="main-navigation-top max-[1024px]:order-[1]">
          <div className="menu-secundario-cabecera-container max-[1024px]:[border-top:1px_solid_var(--white)] max-[1024px]:pt-3 max-[1024px]:pb-5.5 max-[1024px]:mt-8 min-[1024px]:mb-1.5">
            <ul
              id="menu-header-secondary"
              className="menu m-0 flex [list-style:none] pl-0 flex-col min-[1024px]:flex-row min-[1024px]:justify-end min-[1024px]:mr-5 max-[1024px]:pl-[19px] max-[1024px]:pr-[19px] max-[1024px]:flex-row max-[1024px]:flex-wrap"
            >
              <li
                id="menu-item-38"
                className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:pb-1.5 min-[1376px]:text-[length:16px] max-[1024px]:text-[length:18px] max-[1024px]:leading-[1.2] max-[1024px]:font-[400] max-[1024px]:w-[50%] max-[1024px]:flex max-[1024px]:mt-3 max-[1024px]:text-left max-[1024px]:mr-auto max-[1024px]:justify-start"
              >
                <a
                  target="_blank"
                  href="https://ecuadorcrececontigo.org/"
                  className={
                    'block no-underline max-w-full text-[color:var(--white)] pr-6 [background-repeat:no-repeat] [background-size:14px_auto] [background-position:right_center] pb-0 relative min-[1024px]:text-[color:var(--blue)] min-[1024px]:[background-size:13px_auto] min-[1024px]:[background-position:right_1px] min-[1728px]:pr-[29px] min-[1728px]:[background-size:15px_auto] min-[1728px]:[background-position:right_2px] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full max-[1024px]:mt-3'
                  }
                >
                  Fundación
                </a>
              </li>
              <li
                id="menu-item-39"
                className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1024px]:pb-1.5 min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:18px] max-[1024px]:leading-[1.2] max-[1024px]:font-[400] max-[1024px]:w-[50%] max-[1024px]:flex max-[1024px]:mt-3 max-[1024px]:text-right max-[1024px]:justify-end"
              >
                <a
                  href="https://guillermolasso.ec/contacto/"
                  className={
                    'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full max-[1024px]:mt-3'
                  }
                >
                  Contacto
                </a>
              </li>
              <li
                id="menu-item-49"
                className="sharer menu-item menu-item-has-children relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1024px]:pb-1.5 min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:18px] max-[1024px]:leading-[1.2] max-[1024px]:font-[400] max-[1024px]:w-[50%] max-[1024px]:flex max-[1024px]:mt-3 max-[1024px]:text-left max-[1024px]:mr-auto max-[1024px]:justify-start"
              >
                <a
                  href="#"
                  className={
                    'block no-underline max-w-full text-[color:var(--white)] pr-[27px] relative min-[1024px]:text-[color:var(--blue)] min-[1024px]:pr-7.5 before:content-[""] before:block before:w-[19px] before:h-4 before:[background-repeat:no-repeat] before:[background-size:contain] before:[background-position:center] before:absolute before:top-[50%] before:right-0 before:[transform:translateY(-50%)] before:[transition:all_0.25s] max-[1024px]:before:[transform:translateY(-50%)_rotate(180deg)] min-[1024px]:before:w-[21px] max-[1024px]:mt-3'
                  }
                >
                  Redes Sociales
                </a>
                <ul className="sub-menu py-[27px] px-8 m-0 flex [list-style:none] shadow-[0px_12px_20px_0px_rgba(16,_19,_29,_0.7)] [float:left] absolute top-full left-[-999em] z-[99999] flex-col w-45 [background:var(--black)] right-0 max-[1024px]:[border-bottom:1.5px_solid_var(--white)] max-[1024px]:top-auto max-[1024px]:bottom-full min-[1024px]:[border-top:1.5px_solid_var(--white)]">
                  <li
                    id="menu-item-50"
                    className="menu-item relative text-[color:var(--white)] not-italic font-[300] text-left flex flex-col min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1376px]:text-[length:16px] max-[1024px]:text-[length:18px] max-[1024px]:leading-[1.2] max-[1024px]:font-[400]"
                  >
                    <a
                      target="_blank"
                      href="https://www.instagram.com/guillermolasso/?hl=es"
                      className="w-auto block no-underline max-w-full text-[color:var(--white)] pr-6 [background-repeat:no-repeat] [background-size:14px_auto] [background-position:right_center] mr-auto min-[1024px]:text-[color:var(--white)] min-[1024px]:[background-size:13px_auto] min-[1024px]:[background-position:right_1px] min-[1728px]:pr-[29px] min-[1728px]:[background-size:15px_auto] min-[1728px]:[background-position:right_2px] min-[1024px]:hover:text-[color:var(--blue)]"
                    >
                      Instagram
                    </a>
                  </li>
                  <li
                    id="menu-item-51"
                    className="menu-item relative text-[color:var(--white)] not-italic font-[300] text-left flex flex-col [border-top:1px_solid_var(--white)] pt-5 mt-4 min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1376px]:text-[length:16px] max-[1024px]:text-[length:18px] max-[1024px]:leading-[1.2] max-[1024px]:font-[400]"
                  >
                    <a
                      target="_blank"
                      href="https://x.com/lassoguillermo?lang=es"
                      className="w-auto block no-underline max-w-full text-[color:var(--white)] pr-6 [background-repeat:no-repeat] [background-size:14px_auto] [background-position:right_center] mr-auto min-[1024px]:text-[color:var(--white)] min-[1024px]:[background-size:13px_auto] min-[1024px]:[background-position:right_1px] min-[1728px]:pr-[29px] min-[1728px]:[background-size:15px_auto] min-[1728px]:[background-position:right_2px] min-[1024px]:hover:text-[color:var(--blue)]"
                    >
                      Twitter
                    </a>
                  </li>
                  <li
                    id="menu-item-52"
                    className="menu-item relative text-[color:var(--white)] not-italic font-[300] text-left flex flex-col [border-top:1px_solid_var(--white)] pt-5 mt-4 min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1376px]:text-[length:16px] max-[1024px]:text-[length:18px] max-[1024px]:leading-[1.2] max-[1024px]:font-[400]"
                  >
                    <a
                      target="_blank"
                      href="https://www.facebook.com/LassoGuillermo/?locale=es_ES"
                      className="w-auto block no-underline max-w-full text-[color:var(--white)] pr-6 [background-repeat:no-repeat] [background-size:14px_auto] [background-position:right_center] mr-auto min-[1024px]:text-[color:var(--white)] min-[1024px]:[background-size:13px_auto] min-[1024px]:[background-position:right_1px] min-[1728px]:pr-[29px] min-[1728px]:[background-size:15px_auto] min-[1728px]:[background-position:right_2px] min-[1024px]:hover:text-[color:var(--blue)]"
                    >
                      Facebook
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>{" "}
        </div>
        <div className="menu-principal-cabecera-container">
          <ul
            id="menu-header-primary"
            className="menu m-0 flex [list-style:none] pl-0 flex-col min-[1024px]:flex-row min-[1024px]:justify-end min-[1024px]:rounded-[100px] min-[1024px]:[border:1.5px_solid_var(--blue)] min-[1024px]:pt-0 min-[1024px]:pr-[13px] min-[1024px]:pb-0 min-[1024px]:pl-0 min-[1024px]:items-center max-[1024px]:pl-[19px] max-[1024px]:pr-[19px]"
          >
            <li
              id="menu-item-773"
              className="hide-in-desktop menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:hidden min-[1376px]:text-[length:16px] max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="/"
                aria-current="page"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-full before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Portada
              </a>
            </li>
            <li
              id="menu-item-35"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/biografia/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Biografía
              </a>
            </li>
            <li
              id="menu-item-34"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/grandes-logros/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Grandes logros
              </a>
            </li>
            <li
              id="menu-item-36"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/actualidad/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Actualidad
              </a>
            </li>
            <li
              id="menu-item-32"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/publicaciones/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Publicaciones
              </a>
            </li>
            <li
              id="menu-item-33"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/cartas-de-personalidades/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Cartas
              </a>
            </li>
            <li
              id="menu-item-2071"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/discursos/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Discursos
              </a>
            </li>
            <li
              id="menu-item-2876"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/becas/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Becas agosto 2026
              </a>
            </li>
            <li
              id="menu-item-2744"
              className="menu-item relative text-[color:var(--white)] not-italic font-[300] min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="https://guillermolasso.ec/museo/"
                className={
                  'block no-underline max-w-full text-[color:var(--white)] pb-0 relative min-[1024px]:text-[color:var(--blue)] before:content-[""] before:block before:w-0 before:h-[1px] before:bg-[color:var(--white)] before:absolute before:bottom-0 before:left-0 before:[transition:all_0.25s_ease-in-out] min-[1024px]:before:bg-[color:var(--blue)] min-[1024px]:hover:before:w-full'
                }
              >
                Museo
              </a>
            </li>
            <li
              id="menu-item-53"
              className="searcher menu-item overflow-hidden relative text-[color:var(--white)] not-italic font-[300] w-9.5 h-9.5 [background-repeat:no-repeat] [background-size:23px_auto] [background-position:center_7px] bg-[color:transparent] [text-indent:-9999px] block cursor-pointer min-[1024px]:text-[color:var(--blue)] min-[1024px]:text-[length:14px] min-[1024px]:leading-[1.2] min-[1024px]:font-[600] min-[1024px]:ml-[15px] min-[1376px]:text-[length:16px] min-[1376px]:ml-6 max-[1024px]:hidden max-[1024px]:text-[length:22px] max-[1024px]:leading-[1.2] max-[1024px]:max-w-[249px] max-[1024px]:ml-auto max-[1024px]:text-right max-[1024px]:mb-[45px]"
            >
              <a
                href="#"
                className="block no-underline max-w-full text-[color:var(--white)] min-[1024px]:text-[color:var(--blue)]"
              >
                Buscador
              </a>
            </li>
          </ul>
        </div>
        <SearchFormSection />{" "}
      </div>
    </nav>
  );
}
