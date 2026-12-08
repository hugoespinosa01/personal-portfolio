import type { Metadata } from "next";
import { content } from "@/lib/content";
import { sortedPosts } from "@/content/posts";
import PageIntro from "@/components/ui/PageIntro";
import PostCard from "@/components/blog/PostCard";
import Reveal from "@/components/interactions/Reveal";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  const { blog } = content;
  const [featured, ...rest] = sortedPosts();
  return (
    <>
      <PageIntro kicker={blog.kicker} title={blog.pageTitle} intro={blog.pageIntro} />
      <section className="paper bg-mist">
        <div className="mx-auto max-w-content px-[18px] py-[60px] md:px-[25px] md:py-[120px] lg:px-[45px]">
          {featured ? (
            <div className="mb-5 md:w-2/3">
              <PostCard post={featured} large />
            </div>
          ) : null}
          <ul className="grid gap-5 md:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={(i % 3) * 0.1}>
                <PostCard post={post} index={i + 1} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
