"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { galleryGroups, galleryImages } from "@/lib/site";

export default function GalleryGrid() {
  const [selected, setSelected] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // The lightbox renders through a portal into <body> so no transformed /
  // animated ancestor (page-transition wrapper, reveal sections) can pull
  // its fixed positioning off-viewport — the cause of the blank lightbox.
  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setSelected(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setSelected((s) => (s === null ? s : (s + dir + galleryImages.length) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, close, step]);

  // Swipe left/right to move between photos without closing the lightbox.
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    step(dx < 0 ? 1 : -1);
  };

  const lightbox =
    selected !== null ? (
      <div
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={galleryImages[selected].caption}
        onClick={close}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button className="lightbox-close" aria-label="Close photo" onClick={close}>
          ✕
        </button>
        <button className="lightbox-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
        <button className="lightbox-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        <div className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
          {/* Plain eager <img>: displays immediately on first open (next/image
              optimization caused a blank first-open on the live site). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={galleryImages[selected].src}
            alt={galleryImages[selected].alt}
            loading="eager"
            fetchPriority="high"
          />
          <p className="lightbox-caption">
            {galleryImages[selected].caption}
            {" · "}
            {selected + 1} / {galleryImages.length}
            {" · "}
            <a href={galleryImages[selected].src} target="_blank" rel="noreferrer" className="lightbox-full-link">
              View full image ↗
            </a>
          </p>
        </div>
      </div>
    ) : null;

  return (
    <>
      {galleryGroups.map((group) => (
        <div key={group} className="gallery-group">
          <h2 className="gallery-group-title">{group}</h2>
          <div className="gallery-grid">
            {galleryImages
              .map((img, i) => ({ img, i }))
              .filter(({ img }) => img.group === group)
              .map(({ img, i }) => (
                <button
                  key={img.src + img.caption}
                  className="gallery-item"
                  onClick={() => setSelected(i)}
                  aria-label={`View photo: ${img.caption}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                  />
                  <figcaption>{img.caption}</figcaption>
                </button>
              ))}
          </div>
        </div>
      ))}

      {mounted && lightbox ? createPortal(lightbox, document.body) : null}
    </>
  );
}
