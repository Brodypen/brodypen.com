"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const pointer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = pointer.current!;
    const media = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const hide = () => {
      node.hidden = true;
      document.documentElement.classList.remove("has-cursor");
    };
    function move(e: PointerEvent) {
      const target = e.target as Element;
      if (
        !media.matches ||
        e.pointerType !== "mouse" ||
        target.closest("input,textarea,[contenteditable]")
      )
        return hide();
      document.documentElement.classList.add("has-cursor");
      node.hidden = false;
      node.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      node.dataset.mode = target.closest("a,button:enabled,summary")
        ? "link"
        : target.closest(".reel")
          ? "drag"
          : "";
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);
    media.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      media.removeEventListener("change", hide);
    };
  }, []);
  return <div aria-hidden hidden ref={pointer} className="pointer" />;
}
