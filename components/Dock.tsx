"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FlagIcon, HomeIcon, MailIcon, PenIcon, PlanetIcon, RocketIcon } from "./icons";

const ITEMS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "work", label: "Work", Icon: RocketIcon },
  { id: "launchpad", label: "School & hackathons", Icon: FlagIcon },
  { id: "projects", label: "Projects", Icon: PlanetIcon },
  { id: "writing", label: "Writing", Icon: PenIcon },
  { id: "contact", label: "Contact", Icon: MailIcon },
];

export const THEMES = [
  { id: "nebula", label: "Nebula", swatch: "linear-gradient(135deg,#0d0a24 45%,#ff6fae 46%)" },
  { id: "daydream", label: "Daydream", swatch: "linear-gradient(135deg,#fbf5ea 45%,#6b5cff 46%)" },
  { id: "orbit", label: "Orbit", swatch: "linear-gradient(135deg,#050c11 45%,#c4ff4d 46%)" },
] as const;

/** Floating bottom nav + theme variant switcher. */
export default function Dock() {
  const pathname = usePathname();
  const [active, setActive] = useState(pathname.startsWith("/writing") ? "writing" : "home");
  const [theme, setTheme] = useState<string>("nebula");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "nebula");
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const pick = (id: string) => {
    document.documentElement.dataset.theme = id;
    localStorage.setItem("theme", id);
    setTheme(id);
  };

  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <div className="card flex items-center gap-0.5 rounded-full p-1 sm:gap-1 sm:p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
        {ITEMS.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <a
              key={id}
              href={id === "writing" && pathname.startsWith("/writing") ? "/writing" : `/#${id}`}
              aria-label={label}
              aria-current={on ? "true" : undefined}
              className="group relative grid size-9 place-items-center rounded-full transition-colors sm:size-10"
              style={{ background: on ? "var(--accent)" : undefined, color: on ? "#170f2b" : "var(--muted)" }}
            >
              <Icon width={19} height={19} />
              <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-full bg-[var(--ink)] px-2.5 py-1 text-xs font-medium text-[var(--bg)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
            </a>
          );
        })}
        <span aria-hidden className="mx-1 h-6 w-px bg-[var(--line)] sm:mx-1.5" />
        <div role="radiogroup" aria-label="Color theme" className="flex items-center gap-1 pr-1">
          {THEMES.map((t) => (
            <button
              key={t.id}
              role="radio"
              aria-checked={theme === t.id}
              aria-label={`${t.label} theme`}
              title={t.label}
              onClick={() => pick(t.id)}
              className="size-5 rounded-full border-2 transition-transform hover:scale-110 sm:size-6"
              style={{ background: t.swatch, borderColor: theme === t.id ? "var(--ink)" : "var(--line)" }}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}
