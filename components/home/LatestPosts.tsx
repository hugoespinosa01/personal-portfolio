import { content } from "@/lib/content";
import { sortedPosts } from "@/content/posts";
import PostCard from "@/components/blog/PostCard";
import PillLink from "@/components/ui/PillLink";
import Kicker from "@/components/ui/Kicker";
import Reveal from "@/components/interactions/Reveal";

export default function LatestPosts() {
  const { blog } = content;
  const posts = sortedPosts().slice(0, 3);
  return (
    <section className="paper bg-mist text-ink">
      <div className="mx-auto max-w-content px-[18px] py-[75px] md:px-[25px] md:py-[170px] lg:px-[45px]">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker className="text-accent">{blog.kicker}</Kicker>
            <h2 className="font-serif text-[52px] leading-[1.04] md:text-[80px] md:leading-none">{blog.title}</h2>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.48] md:text-[18px]">{blog.intro}</p>
          </div>
          <PillLink href={blog.button.href} tone="accent" className="w-fit shrink-0">
            {blog.button.label}
          </PillLink>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.1}>
              <PostCard post={post} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
