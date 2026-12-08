import MenuPrincipalPie from "@/components/layout/MenuPrincipalPie";
import MenuSecundarioPie from "@/components/layout/MenuSecundarioPie";

export default function Colophon() {
  return (
    <footer id="colophon" className="site-footer bg-[color:var(--white)] relative [transition:all_0s_0s] z-[0]">
      <div className="container w-full max-w-[var(--layout)] ml-auto mr-auto flex flex-wrap relative z-[1] pl-4.5 pr-4.5 pt-[327px] pb-[27px] min-[1024px]:pl-[25px] min-[1024px]:pr-[25px] min-[1024px]:pt-26 min-[1024px]:pb-20 min-[1376px]:pl-[45px] min-[1376px]:pr-[45px] min-[1728px]:pl-[81px] min-[1728px]:pr-[81px]">
        <a
          className="site-title overflow-hidden block w-[389px] h-77 [background-position:center] [background-size:contain] [background-repeat:no-repeat] [text-indent:-9999px] max-[1024px]:absolute max-[1024px]:left-[-21px] max-[1024px]:top-[49px] min-[1024px]:w-[495.87px] min-[1024px]:h-[393.08px] min-[1024px]:mb-23.5"
          href="/"
          rel="home"
        >
          Guillermo Lasso
        </a>
        <MenuPrincipalPie />
        <MenuSecundarioPie />{" "}
      </div>
    </footer>
  );
}
