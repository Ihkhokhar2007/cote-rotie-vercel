"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/site";
import { BLUR_DATA_URL } from "@/lib/seo";

function fullUrl(src: string): string {
  return src.replace(/([?&])w=\d+/, "$1w=1600");
}

export default function GalleryGrid() {
  const [selected, setSelected] = useState<number | null>(null);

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

  return (
    <>
      <div className="gallery-grid">
        {galleryImages.map((img, i) => (
          <button
            key={img.src}
            className="gallery-item"
            onClick={() => setSelected(i)}
            aria-label={`View photo: ${img.caption}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={1200}
              height={800}
              sizes="(max-width: 540px) 100vw, (max-width: 900px) 50vw, 33vw"
              quality={80}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
            <figcaption>{img.caption}</figcaption>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={galleryImages[selected].caption} onClick={close}>
          <button className="lightbox-close" aria-label="Close photo" onClick={close}>
            ✕
          </button>
          <button className="lightbox-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button className="lightbox-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          <div onClick={(e) => e.stopPropagation()}>
            <Image
              src={fullUrl(galleryImages[selected].src)}
              alt={galleryImages[selected].alt}
              width={1600}
              height={1067}
              sizes="(max-width: 768px) 94vw, 980px"
              quality={80}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
            <p className="lightbox-caption">
              {galleryImages[selected].caption} — illustrative sample imagery
              {" · "}
              <a href={fullUrl(galleryImages[selected].src)} target="_blank" rel="noreferrer" className="lightbox-full-link">
                View full image ↗
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
