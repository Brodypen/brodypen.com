import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Engineering notes by Brody Pen.",
};

export default async function WritingIndex() {
  const posts = await getPosts();
  return (
    <div className="mx-auto max-w-3xl px-6 pb-40 pt-24">
      <Link href="/" className="kicker hover:text-[var(--ink)]">
        ← brodypen.com
      </Link>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight md:text-6xl">
        Writing
      </h1>
      <p className="mt-4 text-lg text-[var(--muted)]">
        Notes on what I build and what breaks.
        {site.links.substack && (
          <>
            {" "}
            Some of these also live on{" "}
            <a
              href={site.links.substack}
              className="underline decoration-[var(--accent)] underline-offset-4"
            >
              Substack
            </a>
            .
          </>
        )}
      </p>
      {posts.length ? (
        <ul className="card mt-10 divide-y divide-[var(--line)] overflow-hidden">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/writing/${p.slug}`}
                className="group flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4 px-6 py-5 transition-colors hover:bg-[var(--ink)]/[0.04]"
              >
                <span className="kicker w-28 shrink-0">
                  {formatDate(p.date)}
                </span>
                <span className="flex-1">
                  <span className="font-display text-lg font-bold">
                    {p.title}
                  </span>
                  {p.draft && <span className="tag ml-2">draft</span>}
                  <span className="block text-sm text-[var(--muted)]">
                    {p.summary}
                  </span>
                </span>
                <ArrowIcon className="shrink-0 text-[var(--muted)] group-hover:text-[var(--accent)]" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="card mt-10 px-6 py-8 text-center text-[var(--muted)]">
          📡 First transmission incoming.
        </p>
      )}
    </div>
  );
}
