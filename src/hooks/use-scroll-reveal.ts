"use client";

import * as React from "react";

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  immediate = false
) {
  const ref = React.useRef<T | null>(null);
  const [revealed, setRevealed] = React.useState(false);

  React.useEffect(() => {
    if (immediate) return;

    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight + 40
          ) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "40px 0px 40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return { ref, visible: immediate || revealed };
}
