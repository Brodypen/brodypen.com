import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { Content } = post;

  return (
    <article className="mx-auto max-w-2xl px-6 pb-40 pt-24">
      <Link href="/writing" className="kicker hover:text-[var(--ink)]">← all writing</Link>
      <header className="mt-6">
        <p className="kicker">
          {formatDate(post.date)} · {post.readingMinutes} min read
          {post.draft && <span className="tag ml-2">draft</span>}
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-lg text-[var(--muted)]">{post.summary}</p>
      </header>
      <div className="post mt-12">
        <Content />
      </div>
      {post.substack && (
        <p className="card mt-14 px-6 py-5 text-sm">
          📬 This post is also on <a href={post.substack} className="font-semibold underline decoration-[var(--accent)] underline-offset-4">Substack</a>. Subscribe there to get new ones by email.
        </p>
      )}
    </article>
  );
}
