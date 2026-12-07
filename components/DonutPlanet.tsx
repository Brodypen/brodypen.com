"use client";

import { useState } from "react";

// Deterministic random so server and client draw the same sprinkles.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const CX = 200;
const CY = 196;

const frosting = (() => {
  const pts: string[] = [];
  const n = 140;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const k = 1 + 0.045 * Math.sin(7 * t) + 0.028 * Math.sin(13 * t + 1) + (Math.sin(t) > 0.55 ? 0.05 * Math.sin(5 * t) : 0);
    pts.push(`${(CX + 152 * k * Math.cos(t)).toFixed(1)},${(CY + 98 * k * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
})();

const SPRINKLE_COLORS = ["var(--accent-3)", "var(--accent-2)", "var(--accent-4)", "#ffffff", "var(--accent)"];
const sprinkles = (() => {
  const r = rng(42);
  return Array.from({ length: 46 }, (_, i) => {
    const t = r() * Math.PI * 2;
    const d = 0.46 + r() * 0.44;
    return {
      x: CX + 150 * d * Math.cos(t),
      y: CY + 94 * d * Math.sin(t),
      rot: r() * 180,
      color: SPRINKLE_COLORS[i % SPRINKLE_COLORS.length],
    };
  });
})();

const BITES = [
  { cx: 368, cy: 168, r: 44 },
  { cx: 312, cy: 302, r: 44 },
  { cx: 46, cy: 250, r: 42 },
];

/** The hero's planet. It's a donut. Take three bites. */
export default function DonutPlanet() {
  const [bites, setBites] = useState(0);
  const [regrow, setRegrow] = useState(false);

  const bite = () => {
    if (regrow) return;
    const next = bites + 1;
    setBites(next);
    if (next === BITES.length) {
      window.dispatchEvent(new CustomEvent("donut-party"));
      setTimeout(() => {
        setRegrow(true);
        setBites(0);
        setTimeout(() => setRegrow(false), 700);
      }, 1400);
    }
  };

  return (
    <div className="relative aspect-square w-full max-w-[520px]">
      {/* orbiting moons */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <span
          className="animate-orbit absolute size-5 rounded-full"
          style={{ "--r": "min(46vw, 250px)", "--t": "18s", background: "radial-gradient(circle at 30% 30%, var(--accent-3), var(--accent-4))" } as React.CSSProperties}
        />
        <span
          className="animate-orbit absolute size-3 rounded-full"
          style={{ "--r": "min(38vw, 205px)", "--t": "11s", animationDirection: "reverse", background: "var(--accent-2)" } as React.CSSProperties}
        />
      </div>

      <button
        type="button"
        onClick={bite}
        data-cursor="donut"
        aria-label={`Take a bite of the donut planet (${bites} of ${BITES.length})`}
        className="animate-bob absolute inset-0 rounded-full outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent)]/50"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
          <defs>
            <mask id="donut-mask">
              <rect x="-50" y="-50" width="500" height="500" fill="white" />
              <ellipse cx={CX} cy={CY - 6} rx="46" ry="25" fill="black" />
              {BITES.slice(0, bites).map((b, i) => (
                <g key={i} fill="black">
                  <circle cx={b.cx} cy={b.cy} r={b.r} />
                  <circle cx={b.cx + (b.cx > CX ? -30 : 30)} cy={b.cy + 22} r={b.r * 0.55} />
                  <circle cx={b.cx + (b.cx > CX ? -14 : 14)} cy={b.cy - 34} r={b.r * 0.5} />
                </g>
              ))}
            </mask>
            <radialGradient id="dough-grad" cx="40%" cy="30%" r="80%">
              <stop offset="0%" stopColor="var(--dough)" />
              <stop offset="100%" stopColor="var(--dough-dark)" />
            </radialGradient>
          </defs>

          {/* saturn-ish ring behind */}
          <ellipse cx={CX} cy={CY + 14} rx="196" ry="44" fill="none" stroke="var(--accent-4)" strokeOpacity="0.45" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" transform={`rotate(-12 ${CX} ${CY})`} />

          <g mask="url(#donut-mask)" style={{ transition: "opacity .5s", opacity: regrow ? 0 : 1 }}>
            <ellipse cx={CX} cy={CY + 22} rx="176" ry="118" fill="var(--dough-dark)" />
            <ellipse cx={CX} cy={CY + 6} rx="174" ry="112" fill="url(#dough-grad)" />
            <path d={frosting} fill="var(--frost)" />
            <ellipse cx={CX} cy={CY - 2} rx="58" ry="34" fill="var(--dough-dark)" opacity="0.9" />
            <ellipse cx={CX - 70} cy={CY - 48} rx="62" ry="20" fill="var(--frost-shine)" opacity="0.55" transform={`rotate(-14 ${CX - 70} ${CY - 48})`} />
            {sprinkles.map((s, i) => (
              <rect key={i} x={s.x - 7} y={s.y - 2.3} width="14" height="4.6" rx="2.3" fill={s.color} transform={`rotate(${s.rot.toFixed(1)} ${s.x.toFixed(1)} ${s.y.toFixed(1)})`} />
            ))}
          </g>
        </svg>
      </button>

      {bites > 0 && bites < BITES.length && (
        <span className="chip animate-pop absolute bottom-6 left-1/2 -translate-x-1/2">
          {bites === 1 ? "nom." : "one more…"}
        </span>
      )}
    </div>
  );
}
