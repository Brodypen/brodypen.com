"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { projects } from "@/content/site";
import { ArrowIcon } from "./icons";

function Demo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <button
      type="button"
      className="media"
      aria-label={playing ? "Pause overlay demo" : "Play overlay demo"}
      onClick={() => {
        const player = video.current;
        if (player?.paused)
          void player.play().catch(() => window.open("/overlay.mp4", "_self"));
        else player?.pause();
      }}
    >
      <video
        ref={video}
        muted
        playsInline
        preload="none"
        poster="/overlay.webp"
        src="/overlay.mp4"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span>{playing ? "Ⅱ Pause" : "▶ Play demo"}</span>
    </button>
  );
}

export default function Reel() {
  const strip = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [ends, setEnds] = useState([true, false]);
  function move(dir: number) {
    const row = strip.current;
    if (!row) return;
    row.scrollBy({
      left:
        dir *
        (row.children[1].getBoundingClientRect().left -
          row.children[0].getBoundingClientRect().left),
    });
  }
  return (
    <>
      <div className="heading">
        <h2>Projects</h2>
        <div className="controls">
          {[-1, 1].map((d, i) => (
            <button
              key={d}
              aria-label={i ? "Next project" : "Previous project"}
              onClick={() => move(d)}
              disabled={ends[i]}
            >
              {i ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>
      <div
        className="reel"
        ref={strip}
        role="region"
        aria-label="Project gallery"
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          setEnds([
            el.scrollLeft < 2,
            el.scrollWidth - el.scrollLeft - el.clientWidth < 2,
          ]);
        }}
        onPointerDown={(e) => {
          if (
            e.pointerType !== "mouse" ||
            e.button !== 0 ||
            (e.target as Element).closest("a,button")
          )
            return;
          const el = e.currentTarget;
          drag.current = { x: e.clientX, left: el.scrollLeft };
          el.setPointerCapture(e.pointerId);
          el.classList.add("dragging");
        }}
        onPointerMove={(e) => {
          if (drag.current)
            e.currentTarget.scrollLeft =
              drag.current.left + drag.current.x - e.clientX;
        }}
        onLostPointerCapture={(e) => {
          drag.current = null;
          e.currentTarget.classList.remove("dragging");
        }}
      >
        {projects.map(({ name, href, art, blurb, tags }) => (
          <article key={name}>
            {art === "overlay" ? (
              <Demo />
            ) : (
              <div className={"media " + art}>
                <Image
                  draggable={false}
                  src={"/" + art + ".webp"}
                  alt=""
                  width={900}
                  height={500}
                />
              </div>
            )}
            <a href={href}>
              <h3>{name}</h3>
              <ArrowIcon />
            </a>
            <p>{blurb}</p>
            <small>{tags.join("  /  ")}</small>
          </article>
        ))}
      </div>
    </>
  );
}
