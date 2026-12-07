"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; depth: number; phase: number; speed: number };
type Shooter = { x: number; y: number; vx: number; vy: number; life: number };

/** Twinkling, gently parallaxing starfield drawn behind the whole page. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1;
    let stars: Star[] = [];
    let shooter: Shooter | null = null;
    let color = "255 255 255";
    let alpha = 1;
    let mouseX = 0, mouseY = 0, tx = 0, ty = 0;
    let raf = 0;
    let nextShot = performance.now() + 4000;

    const readColor = () => {
      const s = getComputedStyle(document.documentElement);
      color = s.getPropertyValue("--star").trim() || "255 255 255";
      alpha = parseFloat(s.getPropertyValue("--star-alpha")) || 1;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 4200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 3, // tall field so scrolling reveals new stars
        r: Math.random() ** 2.2 * 1.6 + 0.3,
        depth: Math.random() * 0.6 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 1.5 + 0.4,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      tx += (mouseX - tx) * 0.04;
      ty += (mouseY - ty) * 0.04;
      const scroll = window.scrollY;
      const fieldH = h * 3;

      for (const s of stars) {
        let y = (s.y - scroll * s.depth * 0.5) % fieldH;
        if (y < 0) y += fieldH;
        if (y > h + 4) continue;
        const x = s.x + tx * s.depth * 18;
        const yy = y + ty * s.depth * 18;
        const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgb(${color} / ${tw * alpha * (0.4 + s.depth)})`;
        ctx.arc(x, yy, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.45) {
          // a little cross-flare on the brightest ones
          ctx.strokeStyle = `rgb(${color} / ${tw * alpha * 0.35})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(x - s.r * 3, yy);
          ctx.lineTo(x + s.r * 3, yy);
          ctx.moveTo(x, yy - s.r * 3);
          ctx.lineTo(x, yy + s.r * 3);
          ctx.stroke();
        }
      }

      if (!reduced) {
        if (!shooter && t > nextShot) {
          shooter = { x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.4, vx: -7, vy: 3.2, life: 1 };
          nextShot = t + 6000 + Math.random() * 7000;
        }
        if (shooter) {
          const s = shooter;
          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
          grad.addColorStop(0, `rgb(${color} / ${s.life * alpha})`);
          grad.addColorStop(1, `rgb(${color} / 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14);
          ctx.stroke();
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.012;
          if (s.life <= 0) shooter = null;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX / w - 0.5;
      mouseY = e.clientY / h - 0.5;
    };
    const onScroll = () => reduced && draw(0);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw);
    };

    readColor();
    resize();
    reduced ? draw(0) : (raf = requestAnimationFrame(draw));

    const themeObserver = new MutationObserver(() => {
      readColor();
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
