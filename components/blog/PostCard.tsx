import Link from "next/link";
import { formatDate, type Post } from "@/content/posts";
import { content } from "@/lib/content";

const accents = ["bg-blue", "bg-accent", "bg-ink"];

export default function PostCard({ post, index = 0, large }: { post: Post; index?: number; large?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col bg-white p-2.5 shadow-[0_3px_3px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1">
      <div className={`paper paper-dark relative flex ${large ? "aspect-[16/10]" : "aspect-[4/3]"} flex-col justify-between overflow-hidden p-6 text-white ${accents[index % accents.length]}`}>
        <span className="w-fit rounded-full border border-white/60 px-3 py-1 text-[13px] font-semibold tracking-[0.04em] uppercase">{post.category}</span>
        <span className="font-serif text-[30px] leading-[1.05] md:text-[34px]">{post.title}</span>
      </div>
      <div className="flex flex-1 flex-col p-4 pt-5 text-ink">
        <p className="text-[13px] font-semibold tracking-[0.04em] text-muted uppercase">
          {formatDate(post.date)} · {post.minutes} {content.blog.minutes}
        </p>
        <p className="mt-3 text-[16px] leading-[1.48]">{post.excerpt}</p>
        <span className="mt-auto flex items-center gap-2 pt-5 text-[15px] font-semibold text-blue uppercase">
          {content.blog.readMore}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
