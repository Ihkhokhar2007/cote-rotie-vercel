"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

/**
 * H9 hero background slideshow: 3 real photos crossfade every 5s.
 * Text content sits above (rendered by the page). No rotation when
 * the visitor prefers reduced motion.
 */
export default function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % site.heroImages.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-slides" aria-hidden="true">
      {site.heroImages.map((img, i) => (
        <Image
          key={img.src}
          className={`hero-slide${i === active ? " on" : ""}`}
          src={img.src}
          alt=""
          width={1600}
          height={1200}
          priority={i === 0}
          fetchPriority={i === 0 ? "high" : undefined}
        />
      ))}
    </div>
  );
}
