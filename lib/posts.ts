import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

export type PostMeta = {
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  tags?: string[];
  draft?: boolean;
  /** Set if the post is also published on Substack. */
  substack?: string;
};

export type Post = PostMeta & { slug: string; readingMinutes: number };

const DIR = path.join(process.cwd(), "content/writing");
const showDrafts = process.env.NODE_ENV !== "production";

export async function getPost(slug: string): Promise<(Post & { Content: ComponentType }) | null> {
  const file = path.join(DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const mod = await import(`@/content/writing/${slug}.mdx`);
  const meta = mod.metadata as PostMeta;
  if (meta.draft && !showDrafts) return null;
  const words = fs.readFileSync(file, "utf8").split(/\s+/).length;
  return { ...meta, slug, readingMinutes: Math.max(1, Math.round(words / 230)), Content: mod.default };
}

export async function getPosts(): Promise<Post[]> {
  if (!fs.existsSync(DIR)) return [];
  const slugs = fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""));
  const posts = await Promise.all(slugs.map(getPost));
  return posts
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .map(({ Content: _c, ...p }) => p)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const formatDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
