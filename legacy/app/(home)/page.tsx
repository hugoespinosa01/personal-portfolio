import MastheadSection from "@/components/home/MastheadSection";
import Post20Section from "@/components/home/Post20Section";
import Colophon from "@/components/layout/Colophon";
import CmplzCookiebanner1OptinSection from "@/components/home/CmplzCookiebanner1OptinSection";

export default function Home() {
  return (
    <>
      <div id="page" className="site">
        <a
          className="skip-link overflow-hidden p-0 m-[-1px] [border:0] [clip:rect(1px,_1px,_1px,_1px)] [clip-path:inset(50%)] h-[1px] absolute! w-[1px] [word-wrap:normal]! [word-break:normal]! focus:bg-[color:#ddd] focus:rounded-[3px] focus:shadow-[0_0_2px_2px_rgba(0,_0,_0,_0.6)] focus:[clip:auto]! focus:[clip-path:none] focus:text-[color:#444] focus:block focus:text-[length:1em] focus:font-[700] focus:h-auto focus:left-[5px] focus:leading-[normal] focus:pt-[15px] focus:pr-[23px] focus:pb-3.5 focus:pl-[23px] focus:no-underline focus:top-[5px] focus:w-auto focus:z-[100000]"
          href="#primary"
        >
          Skip to content
        </a>
        <span
          id="blur"
          className="blur hidden min-[1024px]:overflow-hidden min-[1024px]:block min-[1024px]:[-webkit-backdrop-filter:blur(47px)] min-[1024px]:[backdrop-filter:blur(47px)] min-[1024px]:[background:rgba(255,_255,_255,_0.01)] min-[1024px]:fixed min-[1024px]:top-[69px] min-[1024px]:left-[50vw] min-[1024px]:w-[1025px] min-[1024px]:h-[63px] min-[1024px]:z-[99] min-[1024px]:rounded-[30px]"
        />
        <MastheadSection />
        <main id="primary" className="site-main">
          <Post20Section />
        </main>
        <aside id="secondary" className="widget-area" />
        <Colophon />
      </div>
      <div id="cmplz-cookiebanner-container">
        <CmplzCookiebanner1OptinSection />
      </div>
      <div id="cmplz-manage-consent" data-nosnippet="true">
        <button
          className={
            "cmplz-btn cmplz-hidden cmplz-manage-consent p-[15px] m-[unset] z-[9998] text-[color:var(--cmplz\\_text\\_color)] bg-[color:var(--cmplz\\_banner\\_background\\_color)] border-solid border-[color:var(--cmplz\\_banner\\_border\\_color)] border-[length:var(--cmplz\\_banner\\_border\\_width)] rounded-[var(--cmplz\\_banner\\_border\\_radius)] [border-bottom-left-radius:0] [border-bottom-right-radius:0] leading-[initial] fixed bottom-[var(--cmplz-manage-consent-offset)] min-w-25 h-[var(--cmplz-manage-consent-height)] right-10 cursor-pointer [animation:mc\\_slideOut_0.5s_forwards] shadow-[rgba(0,_0,_0,_0.19)_0px_10px_20px,_rgba(0,_0,_0,_0.23)_0px_6px_6px] active:[outline:none] active:[border:none] hover:[animation:mc\\_slideIn_0.5s_forwards] hover:[animation-delay:0] focus:[animation:mc\\_slideIn_0.5s_forwards] focus:[animation-delay:0] max-[769px]:hidden"
          }
          aria-haspopup="dialog"
          aria-controls="cmplz-cookiebanner-1-optin"
        >
          Gestionar consentimiento
        </button>
      </div>
    </>
  );
}
