import InlineFaIcon from "@/components/icons/InlineFaIcon";

export default function CmplzHeader() {
  return (
    <div className="cmplz-header mt-5! flex! pointer-events-auto! select-auto! grid-cols-[100px_1fr_100px] items-center col-[span_3] min-[600px]:text-left! min-[600px]:mt-0! min-[600px]:mb-12.5! max-[400px]:grid-cols-[auto_1fr_auto]">
      <div className="cmplz-logo hidden! pointer-events-auto! select-auto!" />
      <div
        className="cmplz-title text-[color:var(--blue-dark)]! [font-family:var(--font-secondary)]! text-[length:20px]! leading-[1.2]! not-italic! font-[400]! text-left! ml-0! w-[calc(100%_-_20px)]! pointer-events-auto! select-auto! [justify-self:center] [grid-column-start:2] max-[426px]:hidden"
        id="cmplz-header-1-optin"
      >
        Gestionar consentimiento
      </div>
      <div
        className={
          "cmplz-close ml-auto! pointer-events-auto! select-auto! leading-[20px] [justify-self:end] [grid-column-start:3] text-[length:20px] cursor-pointer w-5 h-5 text-[color:var(--cmplz\\_text\\_color)] hover:no-underline hover:leading-[initial] hover:text-[length:18px]"
        }
        tabIndex={0}
        role="button"
        aria-label="Cerrar ventana"
      >
        <InlineFaIcon />
      </div>
    </div>
  );
}
