export type SwiperSection3Item3Props = {
  description: string;
  title: string;
  description2: string;
  image: string;
  imageAlt: string;
  imageSrcSet: string;
};

export default function SwiperSection3Item3({
  description,
  title,
  description2,
  image,
  imageAlt,
  imageSrcSet,
}: SwiperSection3Item3Props) {
  return (
    <div className="content flex w-full ml-auto mr-auto max-w-320.5 max-[1024px]:max-w-150 max-[1024px]:flex-col">
      <div className="inner m-auto flex flex-col w-full max-w-179.5 min-[1024px]:max-w-full min-[1024px]:pt-0 min-[1024px]:pr-10 min-[1024px]:pb-0 min-[1024px]:pl-0">
        <p className="date text-[color:var(--orange)] [font-family:var(--font-secondary)] text-[length:32px] leading-[1.43] not-italic font-[400] text-left block w-full mb-5 max-[1024px]:hidden">
          {description}
        </p>
        <h3 className="title text-[color:var(--black)] text-[length:40px] leading-[0.97] tracking-[-0.111px] not-italic font-[600] text-left block w-full max-w-134 mb-20 max-[1024px]:text-[length:32px] max-[1024px]:leading-[0.97] max-[1024px]:tracking-[-0.64px] max-[1024px]:mb-5">
          {title}
        </h3>
        <div className="text w-full max-w-[529px] ml-auto [border-left:1.8px_solid_var(--black)] pl-12 max-[1024px]:pl-0 max-[1024px]:[border-left:none] max-[1024px]:max-w-full">
          <p className="text-[color:var(--black)] text-[length:18px] leading-[1.48] not-italic font-[400] text-left">
            {description2}
          </p>
        </div>
      </div>
      <div className="pictures py-5 px-10 flex flex-col relative mt-auto -mr-7.5 mb-auto ml-auto w-full max-w-76 min-h-71 min-[1024px]:pt-10 min-[1024px]:pr-10 min-[1024px]:pb-10 min-[1024px]:pl-0 min-[1024px]:max-w-87 min-[1024px]:min-h-118.5 min-[1024px]:mr-auto min-[1376px]:ml-50">
        <figure className="picture block pt-1 pr-1 pb-6 pl-1 [background:var(--white)] shadow-[0px_4px_4px_0px_rgba(0,_0,_0,_0.25)] max-w-56 [transform:rotate(3deg)] min-[1024px]:max-w-77 min-[1024px]:pt-2 min-[1024px]:pr-2 min-[1024px]:pb-13.5 min-[1024px]:pl-2">
          <img
            decoding="async"
            width="1301"
            height="870"
            src={image}
            className="image block w-full h-54 [-o-object-fit:cover] object-cover [-o-object-position:center] object-[center] min-[1024px]:h-[311px]"
            alt={imageAlt}
            loading="lazy"
            srcSet={imageSrcSet}
            sizes="auto, (max-width: 1301px) 100vw, 1301px"
          />{" "}
        </figure>
      </div>
    </div>
  );
}
