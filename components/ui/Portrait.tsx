import Image from "next/image";
import { content } from "@/lib/content";

type Props = { className?: string; caption?: string; tilt?: "left" | "right" | "none"; priority?: boolean; src?: string };

/**
 * A framed photo, like a print on a table. Until a photo is set in
 * content/site.json (person.photo, e.g. "/me/retrato.jpg"), shows a monogram.
 */
export default function Portrait({ className = "", caption, tilt = "none", priority, src }: Props) {
  const { photoAlt, firstName, lastName } = content.person;
  const photo = src || content.person.photo;
  const rotate = tilt === "left" ? "-rotate-2" : tilt === "right" ? "rotate-2" : "";
  return (
    <figure className={`bg-white p-2.5 pb-3 shadow-[0_3px_3px_rgba(0,0,0,0.25)] ${rotate} ${className}`}>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-blue">
        {photo ? (
          <Image src={photo} alt={photoAlt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" priority={priority} />
        ) : (
          <div className="paper paper-dark flex h-full w-full flex-col justify-between p-6 text-white" role="img" aria-label={photoAlt}>
            <span className="text-sm font-semibold tracking-[0.2em] uppercase opacity-80">Retrato</span>
            <span className="font-serif text-[clamp(96px,14vw,200px)] leading-[0.8]">
              {firstName[0]}
              <span className="font-sans font-semibold">{lastName[0]}</span>
            </span>
          </div>
        )}
      </div>
      {caption ? <figcaption className="pt-3 font-serif text-[18px] text-ink">{caption}</figcaption> : null}
    </figure>
  );
}
