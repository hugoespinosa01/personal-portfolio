import type { RichText } from "@/lib/content";

/** Serif text with bold sans words, the site's display style. */
export default function RichTitle({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, i) => (part.strong ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>))}
    </>
  );
}
