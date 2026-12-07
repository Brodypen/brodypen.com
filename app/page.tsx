import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import DonutPlanet from "@/components/DonutPlanet";
import Clock from "@/components/Clock";
import CopyEmail from "@/components/CopyEmail";
import { ArrowIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon, Sparkle } from "@/components/icons";
import { community, education, hackathons, projects, site, work } from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";

const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.contact.subject)}`;

function SectionHeader({ n, kicker, title }: { n: string; kicker: string; title: ReactNode }) {
  return (
    <header className="reveal mb-10">
      <p className="kicker">
        <span className="text-[var(--accent)]">{n}</span> / {kicker}
      </p>
      <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
    </header>
  );
}

export default async function Home() {
  const posts = (await getPosts()).slice(0, 3);

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section id="home" className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-6 px-6 pb-24 pt-16 md:grid-cols-[1.15fr_1fr] md:gap-4">
        <div className="relative z-10">
          <div className="animate-pop flex flex-wrap gap-2" style={{ animationDelay: "0.05s" }}>
            <span className="chip">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent-3)] opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-[var(--accent-3)]" />
              </span>
              {site.hero.status}
            </span>
            <Clock timeZone={site.timeZone} />
          </div>

          <h1 className="animate-pop mt-7 font-display text-[clamp(3.4rem,9vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.04em]" style={{ animationDelay: "0.15s" }}>
            Hi, I&apos;m <span className="squiggle-under">Brody</span>.
            <Sparkle className="animate-twinkle ml-3 hidden size-9 align-top text-[var(--accent-2)] md:inline-block" />
          </h1>

          <p className="animate-pop mt-7 max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl" style={{ animationDelay: "0.25s" }}>
            {site.hero.intro.map((s, i) => (
              <span key={i} className={i === 0 ? "text-[var(--ink)]" : ""}>
                {s}{" "}
              </span>
            ))}
          </p>

          <div className="animate-pop mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.35s" }}>
            <a href="#contact" className="btn btn-primary">
              Let&apos;s build yours <ArrowIcon width={18} height={18} />
            </a>
            <a href={site.resume} className="btn btn-ghost" target="_blank" rel="noreferrer">
              <FileIcon width={18} height={18} /> Resume
            </a>
            <a href={site.links.github} className="btn btn-ghost !px-3" aria-label="GitHub" target="_blank" rel="noreferrer">
              <GitHubIcon />
            </a>
            <a href={site.links.linkedin} className="btn btn-ghost !px-3" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="relative order-first mx-auto w-[78%] max-w-[300px] md:order-none md:w-full md:max-w-[520px]">
          <DonutPlanet />
        </div>

        <a href="#work" className="kicker animate-nudge absolute bottom-24 left-1/2 hidden -translate-x-1/2 md:block">
          scroll ↓
        </a>
      </section>

      <div className="mx-auto max-w-4xl space-y-36 px-6 pb-40">
        {/* ───────────── Work ───────────── */}
        <section id="work" className="scroll-mt-16">
          <SectionHeader n="01" kicker="mission log" title="Where I've worked" />
          <ol className="relative space-y-5 border-l-2 border-dashed border-[var(--line)] pl-8">
            {work.map((job) => (
              <li key={job.company} className="reveal relative">
                <span
                  aria-hidden
                  className="absolute -left-[45px] top-6 size-5 rounded-full ring-4 ring-[var(--bg)]"
                  style={{ background: `radial-gradient(circle at 30% 30%, #fff8, var(--${job.color}) 55%)` }}
                />
                <article className="card card-hover p-6" style={{ "--hover-color": `var(--${job.color})` } as CSSProperties}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-2xl font-bold tracking-tight">{job.company}</h3>
                    <span className="kicker">{job.dates}</span>
                  </div>
                  <p className="mt-0.5 font-medium text-[var(--muted)]">{job.role}</p>
                  <p className="mt-3">{job.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────────── School + hackathons ───────────── */}
        <section id="launchpad" className="scroll-mt-16">
          <SectionHeader n="02" kicker="launchpad" title="School & hackathons" />

          <div className="reveal card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[var(--accent)]/15 text-3xl">🎓</span>
              <div>
                <h3 className="font-display text-xl font-bold">{education.school}</h3>
                <p className="text-[var(--muted)]">{education.degree}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {education.notes.map((n) => (
                <span key={n} className="chip">{n}</span>
              ))}
            </div>
          </div>

          <h3 className="kicker mb-4 mt-10">hackathons · sleep deprivation, but productive</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {hackathons.map((h, i) => (
              <article
                key={h.project}
                className="reveal card card-hover flex flex-col p-5"
                style={{ "--hover-color": `var(--accent-${[2, 3, 4][i % 3]})`, rotate: `${[-0.6, 0.5, -0.3][i % 3]}deg` } as CSSProperties}
              >
                <p className="kicker">
                  {h.event} · {h.date}
                </p>
                <h4 className="mt-2 font-display text-xl font-bold">{h.project}</h4>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-[var(--muted)]">{h.blurb}</p>
                {h.links && (
                  <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                    {h.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
                        {l.label} <ArrowIcon width={14} height={14} />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <p className="reveal mt-8 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
            <span className="kicker">also around campus →</span>
            {community.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </p>
        </section>

        {/* ───────────── Projects ───────────── */}
        <section id="projects" className="scroll-mt-16">
          <SectionHeader n="03" kicker="the hangar" title="Things I've made" />
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => {
              const Wrapper = p.href ? "a" : "div";
              return (
                <Wrapper
                  key={p.name}
                  {...(p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})}
                  className="reveal card card-hover group flex flex-col p-6"
                  style={{ "--hover-color": p.planet[0] } as CSSProperties}
                >
                  <div className="flex items-start justify-between">
                    <span aria-hidden className="relative grid size-16 place-items-center">
                      <span className="size-12 rounded-full transition-transform duration-500 group-hover:rotate-[200deg]" style={{ background: `radial-gradient(circle at 32% 30%, ${p.planet[0]}, ${p.planet[1]} 75%)` }} />
                      {p.ringed && <span className="absolute h-4 w-[4.5rem] -rotate-[18deg] rounded-[50%] border-2" style={{ borderColor: p.planet[0] }} />}
                    </span>
                    {p.href && <ArrowIcon className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" />}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">{p.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-[var(--muted)]">{p.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </Wrapper>
              );
            })}
            <a href="#contact" className="reveal card group flex flex-col items-start justify-center border-dashed p-6 transition-colors hover:border-[var(--accent)]">
              <span className="text-3xl" aria-hidden>🛸</span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">Your website?</h3>
              <p className="mt-2 leading-relaxed text-[var(--muted)]">This spot&apos;s open. If you want a site that feels like you, let&apos;s talk.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]">
                Start a project <ArrowIcon width={15} height={15} />
              </span>
            </a>
          </div>
        </section>

        {/* ───────────── Writing ───────────── */}
        <section id="writing" className="scroll-mt-16">
          <SectionHeader n="04" kicker="transmissions" title="Writing" />
          {posts.length ? (
            <ul className="reveal card divide-y divide-[var(--line)] overflow-hidden">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/writing/${post.slug}`} className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-[var(--ink)]/[0.04]">
                    <span className="kicker w-28 shrink-0">{formatDate(post.date)}</span>
                    <span className="flex-1">
                      <span className="font-display text-lg font-bold">{post.title}</span>
                      {post.draft && <span className="tag ml-2">draft</span>}
                      <span className="block text-sm text-[var(--muted)]">{post.summary}</span>
                    </span>
                    <ArrowIcon className="shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="reveal card px-6 py-8 text-center text-[var(--muted)]">📡 First transmission incoming. Check back soon.</p>
          )}
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/writing" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
              All writing <ArrowIcon width={15} height={15} />
            </Link>
            {site.links.substack && (
              <a href={site.links.substack} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
                Also on Substack <ArrowIcon width={15} height={15} />
              </a>
            )}
          </div>
        </section>

        {/* ───────────── Contact ───────────── */}
        <section id="contact" className="scroll-mt-16">
          <div className="reveal card relative overflow-hidden px-7 py-14 text-center md:px-14 md:py-20">
            <span aria-hidden className="absolute -right-6 -top-6 rotate-12 text-[7rem] opacity-90 md:text-[9rem]">🍩</span>
            <Sparkle aria-hidden className="animate-twinkle absolute left-10 top-10 size-6 text-[var(--accent-3)]" />
            <Sparkle aria-hidden className="animate-twinkle absolute bottom-12 left-1/4 size-4 text-[var(--accent-2)]" style={{ animationDelay: "1s" }} />
            <p className="kicker">
              <span className="text-[var(--accent)]">05</span> / open channel
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-[clamp(2.8rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              {site.contact.heading}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">{site.contact.body}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href={mailto} className="btn btn-primary">
                <MailIcon width={18} height={18} /> Start a project
              </a>
              <CopyEmail email={site.email} />
            </div>
          </div>

          <footer className="mt-16 flex flex-col items-center gap-2 text-center text-sm text-[var(--muted)]">
            <p>
              Made with <span className="text-[var(--accent)]">❤</span> and sugar by Brody Pen · © {new Date().getFullYear()}
            </p>
            <p className="kicker opacity-70">psst… try typing &ldquo;donut&rdquo;</p>
          </footer>
        </section>
      </div>
    </>
  );
}
