"use client";

import { useEffect, useRef, useState } from "react";

/** Small trailing ring cursor. Mouse/trackpad only; off for reduced motion. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"default" | "link" | "donut" | "hidden">("hidden");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;

    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      if (t.closest("[data-cursor='donut']")) setMode("donut");
      else if (t.closest("a, button, [role='button'], label")) setMode("link");
      else if (t.closest("input, textarea")) setMode("hidden");
      else setMode("default");
    };
    const onLeave = () => setMode("hidden");

    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const size = mode === "link" ? 46 : mode === "donut" ? 54 : 28;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: mode === "hidden" ? 0 : 1, transition: "opacity .2s" }}>
      <div
        ref={ring}
        className="fixed left-0 top-0 grid place-items-center rounded-full"
        style={{
          width: size,
          height: size,
          border: mode === "donut" ? "none" : "1.5px solid var(--ink)",
          background: mode === "link" ? "color-mix(in oklab, var(--accent) 22%, transparent)" : "transparent",
          transition: "width .25s cubic-bezier(.3,1.6,.5,1), height .25s cubic-bezier(.3,1.6,.5,1), background .2s",
        }}
      >
        {mode === "donut" && <span className="text-3xl">🍩</span>}
      </div>
      <div ref={dot} className="fixed left-0 top-0 size-1.5 rounded-full bg-[var(--accent)]" style={{ opacity: mode === "donut" ? 0 : 1 }} />
    </div>
  );
}
