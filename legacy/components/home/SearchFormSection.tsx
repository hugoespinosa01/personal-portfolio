export default function SearchFormSection() {
  return (
    <form
      role="search"
      method="get"
      className="search-form flex max-[1024px]:rounded-[30px] max-[1024px]:[border:1px_solid_var(--white)] max-[1024px]:[background:rgba(255,_255,_255,_0.01)] max-[1024px]:[-webkit-backdrop-filter:blur(20px)] max-[1024px]:[backdrop-filter:blur(20px)] max-[1024px]:pt-3.5 max-[1024px]:pr-3.5 max-[1024px]:pb-3.5 max-[1024px]:pl-6.5 max-[1024px]:ml-[19px] max-[1024px]:mr-[19px] max-[1024px]:mt-[5px] max-[1024px]:relative min-[1024px]:py-[57px] min-[1024px]:px-10 min-[1024px]:flex-col min-[1024px]:fixed min-[1024px]:top-[-607px] min-[1024px]:left-0 min-[1024px]:w-full min-[1024px]:h-[597px] min-[1024px]:[background-position:center] min-[1024px]:[background-size:cover] min-[1024px]:[background-repeat:no-repeat] min-[1024px]:[background-blend-mode:luminosity,_normal] min-[1024px]:shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] min-[1024px]:[transition:all_0.5s_ease-in-out] min-[1376px]:pl-56.5 min-[1376px]:pr-56.5"
      action="https://guillermolasso.ec/"
    >
      <span
        id="searchClose"
        className="search-close hidden min-[1024px]:overflow-hidden min-[1024px]:block min-[1024px]:w-20.5 min-[1024px]:h-20.5 min-[1024px]:ml-auto min-[1024px]:rounded-[100%] min-[1024px]:bg-[color:var(--beige)] min-[1024px]:[background-repeat:no-repeat] min-[1024px]:[background-size:contain] min-[1024px]:cursor-pointer min-[1376px]:-mr-47.5"
      />
      <label className="max-[1024px]:flex max-[1024px]:w-[calc(100%_-_35px)] min-[1024px]:w-full min-[1024px]:ml-auto min-[1024px]:mr-auto min-[1024px]:mt-auto min-[1024px]:mb-0">
        <span className="screen-reader-text overflow-hidden p-0 m-[-1px] [border:0] [clip:rect(1px,_1px,_1px,_1px)] [clip-path:inset(50%)] h-[1px] absolute! w-[1px] [word-wrap:normal]! [word-break:normal]! focus:bg-[color:#ddd] focus:rounded-[3px] focus:shadow-[0_0_2px_2px_rgba(0,_0,_0,_0.6)] focus:[clip:auto]! focus:[clip-path:none] focus:text-[color:#444] focus:block focus:text-[length:1em] focus:font-[700] focus:h-auto focus:left-[5px] focus:leading-[normal] focus:pt-[15px] focus:pr-[23px] focus:pb-3.5 focus:pl-[23px] focus:no-underline focus:top-[5px] focus:w-auto focus:z-[100000]">
          Search for:
        </span>
        <textarea
          className="search-field overflow-hidden p-0 text-[color:var(--white)] text-[length:22px] leading-[1.2] not-italic font-[300] [font-family:var(--font-primary)] text-left [border:none] rounded-[0] bg-[color:transparent] [appearance:none] [-moz-appearance:none] [-webkit-appearance:none] w-full [outline:none] [resize:none] h-6.5 min-[1024px]:text-[color:var(--black)] min-[1024px]:text-[length:64px] min-[1024px]:leading-[1.1] min-[1024px]:font-[250] min-[1024px]:h-25 min-[1024px]:pb-8 min-[1024px]:[border-bottom:1.8px_solid_var(--black)] min-[1024px]:hidden min-[1024px]:placeholder:text-[color:var(--black)]"
          value=""
          name="st"
          id="st"
          placeholder="¿Qué quieres buscar?"
        />
        <input
          type="text"
          className="search-field overflow-hidden p-0 text-[color:var(--white)] text-[length:22px] leading-[1.2] not-italic font-[300] [font-family:var(--font-primary)] text-left [border:none] rounded-[0] bg-[color:transparent] [appearance:none] [-moz-appearance:none] [-webkit-appearance:none] w-full [outline:none] [resize:none] h-6.5 min-[1024px]:text-[color:var(--black)] min-[1024px]:text-[length:64px] min-[1024px]:leading-[1.1] min-[1024px]:font-[250] min-[1024px]:h-25 min-[1024px]:pb-8 min-[1024px]:[border-bottom:1.8px_solid_var(--black)] min-[1024px]:placeholder:text-[color:var(--black)] max-[1024px]:hidden"
          defaultValue=""
          name="s"
          id="s"
          placeholder="¿Qué quieres buscar?"
        />
        <span
          id="searchEmpty"
          className="search-empty hidden max-[1024px]:h-4 max-[1024px]:w-4 max-[1024px]:bg-[color:transparent] max-[1024px]:[background-repeat:no-repeat] max-[1024px]:[background-size:contain] max-[1024px]:absolute max-[1024px]:bottom-6 max-[1024px]:right-6"
        />
      </label>
      <input
        type="submit"
        className="search-submit overflow-hidden w-[25px] h-[25px] [border:none] [background-repeat:no-repeat] [background-size:22px_auto] [background-position:center] bg-[color:transparent] [text-indent:-9999px] block max-[1024px]:mt-auto max-[1024px]:mr-0 max-[1024px]:mb-auto max-[1024px]:ml-auto min-[1024px]:w-16 min-[1024px]:h-16 min-[1024px]:[background-size:contain] min-[1024px]:[background-position:right_center] min-[1024px]:ml-auto min-[1024px]:mb-auto min-[1024px]:-mt-26 min-[1024px]:cursor-pointer"
        defaultValue="Buscar"
      />
    </form>
  );
}
