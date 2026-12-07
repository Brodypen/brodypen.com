import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Brody Pen";

const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 197) % 1200,
  y: (i * 89) % 630,
  r: (i % 3) + 1,
}));

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0d0a24", position: "relative", fontFamily: "sans-serif" }}>
        {stars.map((s, i) => (
          <div key={i} style={{ position: "absolute", left: s.x, top: s.y, width: s.r * 2, height: s.r * 2, borderRadius: 99, background: "white", opacity: 0.7 }} />
        ))}
        <div style={{ position: "absolute", right: 90, top: 150, width: 380, height: 260, borderRadius: "50%", background: "#e7a35c", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 300, height: 196, borderRadius: "50%", background: "#ff7fb6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 92, height: 54, borderRadius: "50%", background: "#0d0a24" }} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 90, color: "#f6f1ff" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4 }}>Brody Pen</div>
          <div style={{ fontSize: 36, color: "#b2a8d8", marginTop: 12 }}>Software engineer. Website maker.</div>
        </div>
      </div>
    ),
    size,
  );
}
