"use client";

import { useEffect, useState } from "react";

type Drop = { id: number; left: number; delay: number; dur: number; drift: number; spin: number; size: number; kind: "donut" | "sprinkle"; color: string };

const COLORS = ["var(--accent)", "var(--accent-2)", "var(--accent-3)", "var(--accent-4)"];

/**
 * Easter egg. Triggered by eating the donut planet, or by typing "donut" anywhere.
 */
export default function DonutRain() {
  const [drops, setDrops] = useState<Drop[]>([]);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    let buffer = "";
    let timer: ReturnType<typeof setTimeout>;

    const party = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        const now = Date.now();
        setDrops(
          Array.from({ length: 70 }, (_, i) => ({
            id: now + i,
            left: Math.random() * 100,
            delay: Math.random() * 1.2,
            dur: 2.4 + Math.random() * 1.8,
            drift: (Math.random() - 0.5) * 160,
            spin: (Math.random() - 0.5) * 900,
            size: 22 + Math.random() * 26,
            kind: i % 3 === 0 ? "donut" : "sprinkle",
            color: COLORS[i % COLORS.length],
          })),
        );
      }
      setToast(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setDrops([]);
        setToast(false);
      }, 4800);
    };

    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable]")) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-5);
      if (buffer === "donut") party();
    };

    window.addEventListener("donut-party", party);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("donut-party", party);
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
        {drops.map((d) => (
          <span
            key={d.id}
            className="absolute top-0"
            style={{
              left: `${d.left}%`,
              animation: `fall ${d.dur}s cubic-bezier(.35,.1,.6,1) ${d.delay}s both`,
              ["--drift" as string]: `${d.drift}px`,
              ["--spin" as string]: `${d.spin}deg`,
            }}
          >
            {d.kind === "donut" ? (
              <span style={{ fontSize: d.size }}>🍩</span>
            ) : (
              <span className="block rounded-full" style={{ width: d.size * 0.55, height: 7, background: d.color }} />
            )}
          </span>
        ))}
      </div>
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-6 z-[61] flex justify-center">
        {toast && (
          <p className="card animate-pop px-5 py-3 text-sm font-semibold shadow-[5px_5px_0_var(--accent)]">
            🍩 You found the donut stash. Sugar rush unlocked.
          </p>
        )}
      </div>
    </>
  );
}
