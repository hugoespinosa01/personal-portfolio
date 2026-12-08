import PointerEventsAutoIcon from "@/components/icons/PointerEventsAutoIcon";

export default function CmplzCategoryHeader() {
  return (
    <div className="cmplz-category-header p-2.5 pointer-events-auto! select-auto! grid grid-cols-[1fr_auto_15px] grid-rows-[minmax(0,_1fr)] items-center [grid-gap:10px] max-[426px]:grid-cols-[1fr]!">
      <span
        className={
          "cmplz-category-title m-0 pointer-events-auto! select-auto! font-[500] [grid-column-start:1] [justify-self:start] text-[length:var(--cmplz\\_category\\_header\\_title\\_font\\_size)] text-[color:var(--cmplz\\_text\\_color)]"
        }
        id="cmplz-title-functional-1-optin"
      >
        Funcional
      </span>
      <span
        className={
          "cmplz-always-active pointer-events-auto! select-auto! text-[length:var(--cmplz\\_category\\_header\\_active\\_font\\_size)] font-[500] text-[color:var(--cmplz\\_category\\_header\\_always\\_active\\_color)]"
        }
      >
        <span className="cmplz-banner-checkbox m-0 pointer-events-auto! select-auto! flex items-center relative">
          <input
            type="checkbox"
            id="cmplz-functional-optin"
            data-category="cmplz_functional"
            className={
              'cmplz-consent-checkbox pointer-events-auto! select-auto! opacity-[0] -mt-2.5 mr-0 mb-0 ml-0 cursor-pointer [-ms-filter:"progid:DXImageTransform.Microsoft.Alpha(Opacity=0)"] [filter:alpha(opacity=0)] [-moz-opacity:0] [-khtml-opacity:0] absolute z-[1] top-0 left-0 w-10 h-5'
            }
            size={40}
            defaultValue="1"
          />
          <label
            className={
              'cmplz-label m-0 pointer-events-auto! select-auto! hidden relative pl-7.5 before:box-border before:absolute before:[-webkit-border-radius:10px] before:[-moz-border-radius:10px] before:rounded-[10px] before:[transition:background-color_0.3s,_left_0.3s] before:block before:content-[""] before:text-[color:#fff] before:[font-family:\'FontAwesome\',_sans-serif] before:pl-[23px] before:text-[length:12px] before:leading-[20px] before:bg-[color:var(--cmplz\\_slider\\_inactive\\_color)] before:left-0 before:top-[-7px] before:h-[15px] before:w-7 after:box-border after:absolute after:[-webkit-border-radius:10px] after:[-moz-border-radius:10px] after:rounded-[10px] after:[transition:background-color_0.3s,_left_0.3s] after:block after:content-[""] after:tracking-[20px] after:[background:var(--cmplz\\_slider\\_bullet\\_color)] after:left-1 after:top-[-5px] after:h-[11px] after:w-[11px]'
            }
            htmlFor="cmplz-functional-optin"
          >
            <span className="screen-reader-text overflow-hidden p-0 m-[-1px] [border:0] [clip:rect(1px,_1px,_1px,_1px)] [clip-path:inset(50%)] h-[1px] absolute! w-[1px] [word-wrap:normal]! pointer-events-auto! select-auto! [word-break:normal]! focus:bg-[color:#ddd] focus:rounded-[3px] focus:shadow-[0_0_2px_2px_rgba(0,_0,_0,_0.6)] focus:[clip:auto]! focus:[clip-path:none] focus:text-[color:#444] focus:block focus:text-[length:1em] focus:font-[700] focus:h-auto focus:left-[5px] focus:leading-[normal] focus:pt-[15px] focus:pr-[23px] focus:pb-3.5 focus:pl-[23px] focus:no-underline focus:top-[5px] focus:w-auto focus:z-[100000]">
              Funcional
            </span>
          </label>
        </span>
        {" Siempre activo "}
      </span>
      <button
        className="cmplz-category-toggle p-0 m-0 pointer-events-auto! select-auto! [background:none] [border:none] cursor-pointer [grid-column-start:3] flex items-center justify-center text-[color:inherit]"
        aria-expanded="false"
        aria-controls="cmplz-desc-functional-1-optin"
        aria-labelledby="cmplz-title-functional-1-optin"
      >
        <span className="cmplz-icon pointer-events-auto! select-auto! cursor-pointer content-[''] [transform:rotate(0deg)] [-webkit-transition:all_0.5s_ease] [-moz-transition:all_0.5s_ease] [-o-transition:all_0.5s_ease] [transition:all_0.5s_ease] [background-size:cover] h-4.5 w-4.5">
          <PointerEventsAutoIcon />
        </span>
      </button>
    </div>
  );
}
