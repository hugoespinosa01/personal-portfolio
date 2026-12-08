import CmplzHeader from "@/components/layout/CmplzHeader";
import CmplzCategoryHeader from "@/components/layout/CmplzCategoryHeader";
import CmplzCategoryHeader2 from "@/components/layout/CmplzCategoryHeader2";
import CmplzCategoryHeader3 from "@/components/layout/CmplzCategoryHeader3";
import CmplzCategoryHeader4 from "@/components/layout/CmplzCategoryHeader4";

export default function CmplzCookiebanner1OptinSection() {
  return (
    <div
      id="cmplz-cookiebanner-1-optin"
      className={
        "cmplz-cookiebanner cmplz-hidden py-[15px] px-5 w-full! max-w-312.5! [background-repeat:no-repeat]! [background-position:center]! [background-size:cover]! rounded-[0]! left-[50%]! [transform:translateX(-50%)]! box-border max-h-[calc(100vh_-_20px)] overflow-y-auto fixed h-auto top-[50%] [-ms-transform:translateX(-50%)_translateY(-50%)] grid-rows-[minmax(0,_1fr)] z-[99999] [background:var(--cmplz\\_banner\\_background\\_color)] border-solid border-[color:var(--cmplz\\_banner\\_border\\_color)] border-[length:var(--cmplz\\_banner\\_border\\_width)] grid [grid-gap:10px] shadow-[rgba(0,_0,_0,_0.19)_0px_10px_20px,_rgba(0,_0,_0,_0.23)_0px_6px_6px] min-[1024px]:py-[67px]! min-[1024px]:px-[107px]! min-[1024px]:m-0! min-[1024px]:w-full! min-[1024px]:[grid-column-gap:10px] min-[1024px]:grid min-[1024px]:grid-cols-[1fr_1fr] min-[1024px]:bottom-0 min-[1024px]:top-[initial] max-[1024px]:bottom-0 max-[1024px]:top-[initial]"
      }
      aria-modal="true"
      data-nosnippet="true"
      role="dialog"
      aria-live="polite"
      aria-labelledby="cmplz-header-1-optin"
      aria-describedby="cmplz-message-1-optin"
    >
      <CmplzHeader />
      <div className="cmplz-divider pointer-events-auto! select-auto! -ml-5 -mr-5 col-[span_3]" />
      <div className="cmplz-body min-[1024px]:gap-2.5 min-[1024px]:min-w-[503px]! min-[1024px]:max-w-[503px]! min-[1024px]:mr-auto! min-[1024px]:col-[span_2] min-[1024px]:flex pointer-events-auto! select-auto! w-full col-[span_3] overflow-y-auto overflow-x-hidden max-h-[55vh] min-[350px]:min-w-75">
        <div
          className={
            "cmplz-message text-[length:16px]! leading-[1.54]! [font-family:var(--font-primary)]! pointer-events-auto! select-auto! [word-wrap:break-word] text-[color:var(--cmplz\\_text\\_color)] mb-[5px] col-[span_3] max-[426px]:mr-[5px] min-[1024px]:col-[inherit]"
          }
          id="cmplz-message-1-optin"
        >
          Para ofrecer las mejores experiencias, utilizamos tecnologías como las cookies para almacenar y/o acceder a la
          información del dispositivo. El consentimiento de estas tecnologías nos permitirá procesar datos como el
          comportamiento de navegación o las identificaciones únicas en este sitio. No consentir o retirar el
          consentimiento, puede afectar negativamente a ciertas características y funciones.
        </div>
        <div className="cmplz-categories pointer-events-auto! select-auto! col-[span_3] hidden min-[1024px]:col-[inherit] min-[1024px]:w-[85vw] min-[1024px]:[grid-column-start:2]">
          <div className="cmplz-category pointer-events-auto! select-auto! bg-[color:rgba(239,_239,_239,_0.5)] mb-2.5">
            <CmplzCategoryHeader />
            <div
              className={
                "cmplz-description p-2.5 m-0 pointer-events-auto! select-auto! text-[length:var(--cmplz\\_category\\_body\\_font\\_size)] text-[color:var(--cmplz\\_text\\_color)] max-w-full min-[1024px]:[grid-column-start:1]"
              }
              id="cmplz-desc-functional-1-optin"
              hidden
            >
              <span className="cmplz-description-functional pointer-events-auto! select-auto!">
                El almacenamiento o acceso técnico es estrictamente necesario para el propósito legítimo de permitir el
                uso de un servicio específico explícitamente solicitado por el abonado o usuario, o con el único
                propósito de llevar a cabo la transmisión de una comunicación a través de una red de comunicaciones
                electrónicas.
              </span>
            </div>
          </div>
          <div className="cmplz-category cmplz-preferences pointer-events-auto! select-auto! bg-[color:rgba(239,_239,_239,_0.5)] mb-2.5 hidden">
            <CmplzCategoryHeader2 />
            <div
              className={
                "cmplz-description p-2.5 m-0 pointer-events-auto! select-auto! text-[length:var(--cmplz\\_category\\_body\\_font\\_size)] text-[color:var(--cmplz\\_text\\_color)] max-w-full min-[1024px]:[grid-column-start:1]"
              }
              id="cmplz-desc-preferences-1-optin"
              hidden
            >
              <span className="cmplz-description-preferences pointer-events-auto! select-auto!">
                El almacenamiento o acceso técnico es necesario para la finalidad legítima de almacenar preferencias no
                solicitadas por el abonado o usuario.
              </span>
            </div>
          </div>
          <div className="cmplz-category pointer-events-auto! select-auto! bg-[color:rgba(239,_239,_239,_0.5)] mb-2.5">
            <CmplzCategoryHeader3 />
            <div
              className={
                "cmplz-description p-2.5 m-0 pointer-events-auto! select-auto! text-[length:var(--cmplz\\_category\\_body\\_font\\_size)] text-[color:var(--cmplz\\_text\\_color)] max-w-full min-[1024px]:[grid-column-start:1]"
              }
              id="cmplz-desc-statistics-1-optin"
              hidden
            >
              <span className="cmplz-description-statistics pointer-events-auto! select-auto! block">
                El almacenamiento o acceso técnico que es utilizado exclusivamente con fines estadísticos.
              </span>
              <span className="cmplz-description-statistics-anonymous pointer-events-auto! select-auto! hidden">
                El almacenamiento o acceso técnico que se utiliza exclusivamente con fines estadísticos anónimos. Sin un
                requerimiento, el cumplimiento voluntario por parte de tu proveedor de servicios de Internet, o los
                registros adicionales de un tercero, la información almacenada o recuperada sólo para este propósito no
                se puede utilizar para identificarte.
              </span>
            </div>
          </div>
          <div className="cmplz-category pointer-events-auto! select-auto! bg-[color:rgba(239,_239,_239,_0.5)]">
            <CmplzCategoryHeader4 />
            <div
              className={
                "cmplz-description p-2.5 m-0 pointer-events-auto! select-auto! text-[length:var(--cmplz\\_category\\_body\\_font\\_size)] text-[color:var(--cmplz\\_text\\_color)] max-w-full min-[1024px]:[grid-column-start:1]"
              }
              id="cmplz-desc-marketing-1-optin"
              hidden
            >
              <span className="cmplz-description-marketing pointer-events-auto! select-auto!">
                El almacenamiento o acceso técnico es necesario para crear perfiles de usuario para enviar publicidad, o
                para rastrear al usuario en una web o en varias web con fines de marketing similares.
              </span>
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          "cmplz-links cmplz-information pointer-events-auto! select-auto! col-[span_3] hidden gap-[var(--cmplz\\_banner\\_margin)] justify-between max-[426px]:text-center min-[1024px]:col-[inherit] min-[1024px]:[grid-column-start:3] min-[1024px]:[grid-column-end:4] min-[1024px]:[grid-row-start:5] min-[1024px]:justify-end"
        }
      >
        <ul
          className={
            "p-0 m-0 pointer-events-auto! select-auto! [list-style:none] flex gap-[var(--cmplz\\_banner\\_margin)] justify-center"
          }
        >
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline hidden"
              }
              href="#"
              data-relative_url="#cmplz-manage-consent-container"
            >
              Administrar opciones
            </a>
          </li>
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline"
              }
              href="#"
              data-relative_url="#cmplz-cookies-overview"
            >
              Gestionar los servicios
            </a>
          </li>
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline hidden"
              }
              href="#"
              data-relative_url="#cmplz-tcf-wrapper"
            >
              {"Gestionar {vendor_count} proveedores"}
            </a>
          </li>
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link cmplz-external m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline hidden"
              }
              target="_blank"
              rel="noopener noreferrer nofollow"
              href="https://cookiedatabase.org/tcf/purposes/"
              aria-label="Lee más acerca de los fines de TCF en la base de datos de cookies"
            >
              Leer más sobre estos propósitos
            </a>
          </li>
        </ul>
      </div>
      <div className="cmplz-divider pointer-events-auto! select-auto! -ml-5 -mr-5 col-[span_3]" />
      <div
        className={
          "cmplz-buttons min-[1024px]:gap-7! min-[1024px]:flex! min-[1024px]:flex-col! min-[1024px]:col-[inherit] min-[1024px]:[grid-column-start:3] min-[1024px]:[grid-row-start:3] pointer-events-auto! select-auto! col-[span_3] flex gap-[var(--cmplz\\_banner\\_margin)] max-[769px]:flex-col"
        }
      >
        <button className="cmplz-btn cmplz-accept py-5! px-6! m-[initial] relative! text-[length:20px]! leading-[1]! not-italic! font-[500]! uppercase! whitespace-nowrap! [border:1.8px_solid_var(--orange)]! bg-[color:transparent]! no-underline! rounded-[40px]! text-[color:var(--orange)]! [background:rgba(255,_255,_255,_0.01)]! [-webkit-backdrop-filter:blur(20px)]! [backdrop-filter:blur(20px)]! h-auto! items-center! pointer-events-auto! select-auto! min-h-[45px] w-full cursor-pointer text-center grow-0 shrink basis-auto min-[1024px]:min-w-62.5 min-[1024px]:w-full">
          Aceptar
        </button>
        <button className="cmplz-btn cmplz-deny py-5! px-6! m-[initial] relative! text-[length:20px]! leading-[1]! not-italic! font-[500]! uppercase! whitespace-nowrap! [border:1.8px_solid_var(--blue-dark)]! bg-[color:transparent]! no-underline! rounded-[40px]! text-[color:var(--blue-dark)]! [background:rgba(255,_255,_255,_0.01)]! [-webkit-backdrop-filter:blur(20px)]! [backdrop-filter:blur(20px)]! h-auto! items-center! pointer-events-auto! select-auto! min-h-[45px] w-full cursor-pointer text-center grow-0 shrink basis-auto min-[1024px]:min-w-62.5 min-[1024px]:w-full">
          Denegar
        </button>
        <button className="cmplz-btn cmplz-view-preferences py-5! px-6! m-[initial] relative! text-[length:20px]! leading-[1]! not-italic! font-[500]! uppercase! whitespace-nowrap! [border:1.8px_solid_var(--blue-dark)]! bg-[color:transparent]! no-underline! rounded-[40px]! text-[color:var(--blue-dark)]! [background:rgba(255,_255,_255,_0.01)]! [-webkit-backdrop-filter:blur(20px)]! [backdrop-filter:blur(20px)]! h-auto! items-center! pointer-events-auto! select-auto! min-h-[45px] w-full cursor-pointer text-center grow-0 shrink basis-auto min-[1024px]:min-w-62.5 min-[1024px]:w-full">
          Ver preferencias
        </button>
        <button className="cmplz-btn cmplz-save-preferences py-5! px-6! m-[initial] relative! text-[length:20px]! leading-[1]! not-italic! font-[500]! uppercase! whitespace-nowrap! [border:1.8px_solid_var(--blue-dark)]! bg-[color:transparent]! no-underline! rounded-[40px]! text-[color:var(--blue-dark)]! [background:rgba(255,_255,_255,_0.01)]! [-webkit-backdrop-filter:blur(20px)]! [backdrop-filter:blur(20px)]! h-auto! items-center! pointer-events-auto! select-auto! min-h-[45px] w-full cursor-pointer text-center grow-0 shrink basis-auto hidden min-[1024px]:min-w-62.5 min-[1024px]:w-full">
          Guardar preferencias
        </button>
        <a
          className="cmplz-btn py-5! px-6! m-[initial] relative! text-[length:20px]! leading-[1]! not-italic! font-[500]! uppercase! whitespace-nowrap! [border:1.8px_solid_var(--blue-dark)]! bg-[color:transparent]! no-underline! rounded-[40px]! text-[color:var(--blue-dark)]! [background:rgba(255,_255,_255,_0.01)]! [-webkit-backdrop-filter:blur(20px)]! [backdrop-filter:blur(20px)]! h-auto! items-center! pointer-events-auto! select-auto! [transition:initial] hidden min-h-[45px] w-full cursor-pointer text-center grow-0 shrink basis-auto justify-center min-[1024px]:min-w-62.5 min-[1024px]:w-full"
          href="#"
          data-relative_url="#cmplz-manage-consent-container"
        >
          Ver preferencias
        </a>
      </div>
      <div
        className={
          "cmplz-documents cmplz-links pointer-events-auto! select-auto! col-[span_3] flex gap-[var(--cmplz\\_banner\\_margin)] justify-center min-[1024px]:col-[inherit] min-[1024px]:[grid-column-end:3] min-[1024px]:[grid-column-start:1] min-[1024px]:[grid-row-start:5] min-[1024px]:flex min-[1024px]:justify-start"
        }
      >
        <ul
          className={
            "p-0 m-0 pointer-events-auto! select-auto! [list-style:none] flex gap-[var(--cmplz\\_banner\\_margin)] justify-center"
          }
        >
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline"
              }
              href="#"
              data-relative_url=""
            >
              {"{title}"}
            </a>
          </li>
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline"
              }
              href="#"
              data-relative_url=""
            >
              {"{title}"}
            </a>
          </li>
          <li className="pointer-events-auto! select-auto!">
            <a
              className={
                "cmplz-link m-0 text-[color:var(--blue-dark)]! pointer-events-auto! select-auto! [transition:initial] text-[length:var(--cmplz\\_link\\_font\\_size)] underline"
              }
              href="#"
              data-relative_url=""
            >
              {"{title}"}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
