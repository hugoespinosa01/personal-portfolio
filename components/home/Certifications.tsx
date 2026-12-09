import Image from "next/image";
import { content } from "@/lib/content";
import Kicker from "@/components/ui/Kicker";
import Reveal from "@/components/interactions/Reveal";

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2025-08" → "ago 2025" (plain string work: no Date during render). */
function formatMonth(value: string) {
  const [year, month] = value.split("-");
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : year;
}

/** Short issuer badge: "Amazon Web Services (AWS)" → "AWS", "Universidad ECOTEC" → "UE", "Microsoft" → "M", "IEEE" → "IEEE". */
function issuerMark(issuer: string) {
  const inParens = issuer.match(/\(([^)]+)\)/);
  if (inParens) return inParens[1].slice(0, 4);
  const words = issuer.split(/\s+/).filter((w) => /^[A-Z]/.test(w));
  if (words.length === 1) return words[0] === words[0].toUpperCase() ? words[0] : words[0][0];
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export default function Certifications() {
  const { certifications } = content;
  const { labels } = certifications;
  return (
    <section id="certificaciones" className="paper bg-sand text-ink">
      <div className="mx-auto max-w-content px-[18px] py-[75px] md:px-[25px] md:py-[170px] lg:px-[45px]">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2 md:items-end">
          <div>
            <Kicker className="text-accent">{certifications.kicker}</Kicker>
            <h2 className="font-serif text-[52px] leading-[1.04] md:text-[80px] md:leading-none">{certifications.title}</h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-[1.48] md:ml-auto md:text-[18px]">{certifications.intro}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.items.map((cert, i) => (
            <Reveal
              as="li"
              key={cert.name}
              delay={(i % 3) * 0.08}
              className={`flex flex-col rounded-[24px] p-7 ${cert.featured ? "bg-ink text-white" : "border-[1.8px] border-ink/10 bg-white"}`}
            >
              <div className="mb-6 flex items-center gap-4">
                <span
                  className={`relative flex h-14 w-[104px] shrink-0 items-center justify-center rounded-[14px] bg-white ${cert.featured ? "" : "border-[1.8px] border-ink/10"}`}
                >
                  {cert.logo ? (
                    <span className="absolute inset-2.5">
                      <Image src={cert.logo} alt={`Logo de ${cert.issuer}`} fill unoptimized sizes="84px" className="object-contain" />
                    </span>
                  ) : (
                    <span aria-hidden className="text-[15px] font-semibold tracking-[0.04em] text-blue-deep">
                      {issuerMark(cert.issuer)}
                    </span>
                  )}
                </span>
                <span className={`text-[14px] leading-[1.25] font-semibold tracking-[0.04em] uppercase ${cert.featured ? "text-white/70" : "text-muted"}`}>{cert.issuer}</span>
              </div>
              <h3 className="text-[22px] leading-[1.1] font-semibold tracking-[-0.01em] md:text-[24px]">{cert.name}</h3>
              <div className={`mt-auto space-y-1 pt-6 text-[15px] leading-[1.4] ${cert.featured ? "text-white/80" : "text-muted"}`}>
                {cert.issued ? (
                  <p>
                    {labels.issued} {formatMonth(cert.issued)}
                    {cert.expires ? ` · ${labels.expires} ${formatMonth(cert.expires)}` : ""}
                  </p>
                ) : null}
                {cert.credentialId ? (
                  <p className="break-all">
                    {labels.credential}: <span className="font-mono text-[13px]">{cert.credentialId}</span>
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
