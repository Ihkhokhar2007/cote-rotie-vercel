"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Theme = { title: string; text: string };

export default function ReviewsCarousel({ themes }: { themes: Theme[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % themes.length), [themes.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + themes.length) % themes.length), [themes.length]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(next, 5000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [next, paused]);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Guest feedback themes"
    >
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {themes.map((t, i) => (
          <article className="carousel-slide" key={t.title} aria-hidden={i !== index}>
            <div className="theme-card carousel-card">
              <div className="stars" aria-hidden="true">★★★★★</div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="carousel-controls">
        <button type="button" className="carousel-btn" onClick={prev} aria-label="Previous review theme">←</button>
        <div className="carousel-dots" role="tablist" aria-label="Choose review theme">
          {themes.map((t, i) => (
            <button
              key={t.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={t.title}
              className={`carousel-dot${i === index ? " active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button type="button" className="carousel-btn" onClick={next} aria-label="Next review theme">→</button>
      </div>
    </div>
  );
}
