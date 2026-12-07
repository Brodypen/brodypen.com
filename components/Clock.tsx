"use client";

import { useEffect, useState } from "react";

function activity(h: number) {
  if (h < 7) return "probably asleep 😴";
  if (h < 9) return "drinking milk 🥛";
  if (h < 12) return "shipping code 💻";
  if (h < 13) return "on a donut break 🍩";
  if (h < 18) return "shipping code 💻";
  if (h < 22) return "on side projects 🛠️";
  return "should be asleep 🌙";
}

/** Brody's local time + a guess at what he's up to. No location shown. */
export default function Clock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  const time = now?.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
  const hour = now ? Number(now.toLocaleString("en-US", { timeZone, hour: "numeric", hourCycle: "h23" })) : 12;

  return (
    <span className="chip" title="My local time">
      <span className="tabular-nums text-[var(--ink)]">{time ?? "--:--"}</span>
      <span aria-hidden>·</span>
      <span>{now ? activity(hour) : "checking…"}</span>
    </span>
  );
}
