import PageIntro from "@/components/ui/PageIntro";
import PillLink from "@/components/ui/PillLink";

export default function NotFound() {
  return (
    <>
      <PageIntro kicker="Error 404" title="Esta página no existe" intro="Puede que el enlace esté roto o que la página se haya movido." />
      <div className="bg-sand px-[18px] pb-[120px] md:px-[25px] lg:px-[45px]">
        <div className="mx-auto max-w-content">
          <PillLink href="/">Volver al inicio</PillLink>
        </div>
      </div>
    </>
  );
}
