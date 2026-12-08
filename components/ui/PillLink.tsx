import Link from "next/link";
import { isExternal } from "@/lib/content";

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: "accent" | "accent-soft" | "blue" | "ink" | "white";
  className?: string;
};

const tones = {
  accent: "text-accent",
  "accent-soft": "text-accent-soft",
  blue: "text-blue",
  ink: "text-ink",
  white: "text-white",
};

export default function PillLink({ href, children, tone = "accent", className = "" }: Props) {
  const cls = `pill ${tones[tone]} ${className}`;
  if (isExternal(href)) {
    return (
      <a className={cls} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        <span>{children}</span>
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      <span>{children}</span>
    </Link>
  );
}
