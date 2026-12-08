import SiteNavigation from "@/components/layout/SiteNavigation";

export default function MastheadSection() {
  return (
    <header
      id="masthead"
      className="site-header fixed [background:var(--white)] shadow-[0px_1px_12px_0px_rgba(33,_36,_46,_0.1)] [background-repeat:no-repeat] [background-position:center_top] [background-size:cover] top-0 left-0 w-full z-[100000] [-webkit-font-smoothing:antialiased]"
    >
      <div className="container p-5 w-full max-w-[var(--layout)] ml-auto mr-auto flex flex-wrap relative z-[1]">
        <div className="site-branding">
          <a
            href="/"
            className="custom-logo-link flex w-full max-w-59 items-center min-[1024px]:mt-6.5 min-[1376px]:min-w-83.5 min-[1376px]:max-w-83.5 min-[1376px]:mt-4"
            rel="home"
            aria-current="page"
          >
            <img
              src="/masthead/guillermo-lasso-mendoza.svg"
              className="custom-logo w-full"
              alt="Guillermo Lasso Mendoza"
              decoding="async"
            />
          </a>{" "}
        </div>
        <SiteNavigation />
      </div>
    </header>
  );
}
