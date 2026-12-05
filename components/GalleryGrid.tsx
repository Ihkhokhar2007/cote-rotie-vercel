"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/site";

export default function GalleryGrid() {
  const [selected, setSelected] = useState<number | null>(null);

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
            <Image src={img.src} alt={img.alt} width={1200} height={800} />
            <figcaption>{img.caption}</figcaption>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
          <button className="lightbox-close" aria-label="Close photo" onClick={() => setSelected(null)}>
            ✕
          </button>
          <div onClick={(e) => e.stopPropagation()}>
            <Image
              src={galleryImages[selected].src}
              alt={galleryImages[selected].alt}
              width={1400}
              height={1000}
            />
            <p className="lightbox-caption">{galleryImages[selected].caption} — illustrative sample imagery</p>
          </div>
        </div>
      )}
    </>
  );
}
