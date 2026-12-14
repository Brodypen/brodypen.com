"use client";

import { useState } from "react";
import { ArrowIcon } from "./icons";
import { site } from "@/content/site";

export default function Dock() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-button")?.focus();
        }
      }}
    >
      <a
        className="brand"
        href="/"
        aria-label="Brody Pen home"
        onClick={() => setOpen(false)}
      >
        <svg aria-hidden width="54" height="44" viewBox="0 0 56 48" fill="none">
          <circle cx="28" cy="24" r="19" fill="currentColor" />
          <path
            d="M10 26C-13 50 37 27 51 13Q57 6 43 10"
            stroke="#ff5b30"
            strokeWidth="3"
          />
          <circle cx="44" cy="9" r="3.5" fill="#ff5b30" />
        </svg>
      </a>
      <nav aria-label="Main" id="sections" className={open ? "expanded" : ""}>
        {["Work", "Education", "Projects", "Writing"].map((label) => (
          <a
            key={label}
            href={label === "Writing" ? "/writing" : "/#" + label.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="hello" href={"mailto:" + site.email}>
        Let’s talk <ArrowIcon />
      </a>
      <button
        aria-expanded={open}
        aria-controls="sections"
        id="menu-button"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}
