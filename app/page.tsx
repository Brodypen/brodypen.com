import Image from "next/image";
import Link from "next/link";
import Clock from "@/components/Clock";
import Reel from "@/components/Reel";
import CopyEmail from "@/components/CopyEmail";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import {
  education,
  hackathons,
  moreProjects,
  site,
  work,
} from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";

const { github, linkedin, twitch, youtube, instagram, threads } = site.links;
export default async function Home() {
  const posts = (await getPosts()).filter((p) => !p.draft);
  return (
    <>
      <section className="hero" id="home">
        <Image
          className="orbit"
          src="/orbit.webp"
          width={1586}
          height={992}
          unoptimized
          preload
          alt=""
        />
        <div className="intro">
          <h1>
            Brody Pen<span>.</span>
          </h1>
          <p>
            I’m a software engineer from <a href="#education">H-Town</a>.<br />I
            work at Meta and code live on <a href={twitch}>Twitch</a>.
          </p>
          <div className="social">
            <a href={github}>
              <GitHubIcon />
              GitHub
            </a>
            <a href={linkedin}>
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="horizon">
          <a href="#work">
            <span>↓</span>Explore
          </a>
          <Clock />
        </div>
      </section>
      <div className="shell">
        <section id="work" className="split">
          <h2>Work</h2>
          <div>
            {work.map((job) => (
              <article key={job.company} className="row">
                <div>
                  <h3>{job.company}</h3>
                  <time>{job.dates}</time>
                </div>
                <p>{job.role}</p>
                <small>
                  {job.role.endsWith("Intern")
                    ? job.tags.join(" / ")
                    : job.blurb}
                </small>
              </article>
            ))}
          </div>
        </section>
        <section id="education" className="split">
          <h2>Education</h2>
          <div>
            <div className="school">
              <h3>{education.school}</h3>
              <p>{education.degree}</p>
              <small>{education.notes.join(" · ")}</small>
            </div>
            <h3 className="hacks">Hackathons</h3>
            {hackathons.map((h) => (
              <details key={h.project}>
                <summary>
                  <span>{h.project}</span>
                  <small>
                    {h.event} · {h.date}
                  </small>
                </summary>
                <p>{h.blurb}</p>
                {h.links
                  ?.filter((l) => l.label !== "Live")
                  .map((l) => (
                    <a className="inline-link" key={l.href} href={l.href}>
                      {l.label}
                      <ArrowIcon width={16} />
                    </a>
                  ))}
              </details>
            ))}
          </div>
        </section>
        <section id="projects">
          <Reel />
          <details>
            <summary>More projects</summary>
            {moreProjects.map(([title, desc, repo]) => (
              <a className="more" key={title} href={github + "/" + repo}>
                <strong>{title}</strong>
                <span>{desc}</span>
                <ArrowIcon />
              </a>
            ))}
          </details>
          <a className="inline-link" href={github + "?tab=repositories"}>
            All repositories <ArrowIcon />
          </a>
        </section>
        <section id="writing" className="split">
          <h2>Writing</h2>
          <div>
            {posts.slice(0, 3).map((post) => (
              <Link
                className="row postlink"
                key={post.slug}
                href={"/writing/" + post.slug}
              >
                <time>{formatDate(post.date)}</time>
                <h3>{post.title} ↗</h3>
                <p>{post.summary}</p>
              </Link>
            ))}
            <Link className="inline-link" href="/writing">
              All writing <ArrowIcon />
            </Link>
          </div>
        </section>
        <footer id="contact">
          <a href={"mailto:" + site.email} className="talk">
            Let’s talk ↗
          </a>
          <CopyEmail email={site.email} />
          <div>
            {Object.entries({
              GitHub: github,
              LinkedIn: linkedin,
              Twitch: twitch,
              YouTube: youtube,
              Instagram: instagram,
              Threads: threads,
            }).map(([name, url]) => (
              <a href={url} key={name}>
                {name}
              </a>
            ))}
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </>
  );
}
