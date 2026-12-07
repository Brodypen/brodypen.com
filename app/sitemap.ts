import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: site.url, lastModified: new Date() },
    { url: `${site.url}/writing` },
    ...posts.map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
