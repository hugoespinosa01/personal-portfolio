import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { formatDate, getPost, posts, sortedPosts } from "@/content/posts";
import PostBody from "@/components/blog/PostBody";
import PostCard from "@/components/blog/PostCard";
import Contact from "@/components/home/Contact";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { blog, person } = content;
  const more = sortedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <article>
        <header className="paper bg-sand text-ink">
          <div className="mx-auto max-w-[900px] px-[18px] pt-[140px] pb-[60px] md:px-[25px] md:pt-[200px] md:pb-[90px]">
            <Link href="/blog" className="mb-10 inline-flex items-center gap-2 text-[15px] font-semibold text-blue uppercase hover:text-blue-deep">
              ← {blog.back}
            </Link>
            <p className="mb-6 text-[15px] font-semibold tracking-[0.04em] text-accent uppercase">
              {post.category} · {formatDate(post.date)} · {post.minutes} {blog.minutes}
            </p>
            <h1 className="font-serif text-[44px] leading-[1.02] text-ink md:text-[72px]">{post.title}</h1>
            <p className="mt-8 text-[19px] leading-[1.5] text-ink/80 md:text-[22px]">{post.excerpt}</p>
            <p className="mt-10 flex items-center gap-3 text-[15px] font-medium">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue font-serif text-white">{person.firstName[0]}</span>
              {person.name}
            </p>
          </div>
        </header>
        <div className="bg-white">
          <div className="mx-auto max-w-[760px] px-[18px] py-[60px] md:px-[25px] md:py-[100px]">
            <PostBody blocks={post.body} />
          </div>
        </div>
      </article>

      {more.length > 0 ? (
        <section className="paper bg-mist">
          <div className="mx-auto max-w-[1000px] px-[18px] py-[75px] md:px-[25px] md:py-[120px]">
            <h2 className="mb-10 font-serif text-[40px] leading-none text-ink md:text-[56px]">Seguir leyendo</h2>
            <ul className="grid gap-5 md:grid-cols-2">
              {more.map((p, i) => (
                <li key={p.slug}>
                  <PostCard post={p} index={i + 1} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <Contact />
    </>
  );
}
