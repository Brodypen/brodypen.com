import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return [
      { source: "/resume", destination: "/Brody_Pen_Resume.pdf", permanent: false },
      { source: "/valentine", destination: "/", permanent: false },
    ];
  },
};

// Plugins are passed by name so they work with Turbopack.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [["rehype-pretty-code", { theme: "github-dark-dimmed", keepBackground: false }]],
  },
});

export default withMDX(nextConfig);
