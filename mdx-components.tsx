import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

/** Drop these into any .mdx post without importing them. */
function Callout({ emoji = "✦", children }: { emoji?: string; children: ReactNode }) {
  return (
    <div className="card not-prose flex gap-3 px-5 py-4 text-[0.98rem]">
      <span aria-hidden className="text-xl leading-7">{emoji}</span>
      <div className="[&>p]:m-0">{children}</div>
    </div>
  );
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full rounded-[20px] border border-[var(--line)]" />
      {caption && <figcaption className="kicker mt-2 text-center">{caption}</figcaption>}
    </figure>
  );
}

function Video({ src, caption }: { src: string; caption?: string }) {
  return (
    <figure>
      <video src={src} autoPlay muted loop playsInline className="w-full rounded-[20px] border border-[var(--line)]" />
      {caption && <figcaption className="kicker mt-2 text-center">{caption}</figcaption>}
    </figure>
  );
}

const components: MDXComponents = {
  Callout,
  Figure,
  Video,
  a: (props) => {
    const external = props.href?.startsWith("http");
    return <a {...props} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} />;
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
