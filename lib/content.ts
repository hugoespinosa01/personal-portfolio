import site from "@/content/site.json";

export type RichText = { text: string; strong?: boolean }[];
export type LinkItem = { label: string; href: string };

export type ExperienceItem = {
  year: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  details?: { label: string; value: string }[];
  achievements: string[];
  stack: string[];
};

export type SiteContent = typeof site;

export const content: SiteContent = site;

export function isExternal(href: string) {
  return /^(https?:|mailto:)/.test(href);
}
