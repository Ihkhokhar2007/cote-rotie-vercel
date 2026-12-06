"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal-scroll"));
    if (els.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const inViewport = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };

    // Elements already on screen at load appear immediately — content
    // must never stay hidden (tall-section bug: a 12% threshold could
    // never be reached on very tall sections like the full menu).
    els.forEach((el) => {
      if (inViewport(el)) el.classList.add("in-view");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => {
      if (!el.classList.contains("in-view")) io.observe(el);
    });

    // Safety net: anything still hidden inside the viewport after 1.2s
    // is revealed regardless of observer state.
    const safety = window.setTimeout(() => {
      els.forEach((el) => {
        if (!el.classList.contains("in-view") && inViewport(el)) {
          el.classList.add("in-view");
        }
      });
    }, 1200);

    return () => {
      window.clearTimeout(safety);
      io.disconnect();
    };
  }, [pathname]);
  return null;
}
