export default function SwiperControlsSection() {
  return (
    <div className="swiper-controls w-full flex relative min-[600px]:w-[calc(55%_+_37px)] min-[600px]:ml-auto min-[600px]:mr-0">
      <div className="swiper-button-prev overflow-hidden cursor-pointer block w-[59px] h-[59px] [background-repeat:no-repeat] [background-position:center] [background-size:contain] [-webkit-backdrop-filter:blur(11px)] [backdrop-filter:blur(11px)] rounded-[100%] ml-[15px] mr-auto min-[1024px]:w-[59px] min-[1024px]:min-w-[59px] min-[1024px]:h-[59px] max-[1024px]:w-11.5 max-[1024px]:h-11.5 min-[1376px]:ml-1.5" />
      <div className="swiper-pagination hidden items-center justify-center [transition:300ms_opacity] [transform:translate3d(0,_0,_0)] z-[10]" />
      <div className="swiper-button-next overflow-hidden cursor-pointer block w-[59px] h-[59px] [background-repeat:no-repeat] [background-position:center] [background-size:contain] ml-auto [-webkit-backdrop-filter:blur(11px)] [backdrop-filter:blur(11px)] rounded-[100%] mr-[15px] min-[1024px]:w-[59px] min-[1024px]:min-w-[59px] min-[1024px]:h-[59px] min-[1024px]:mr-[125px] max-[1024px]:w-11.5 max-[1024px]:h-11.5" />
    </div>
  );
}
