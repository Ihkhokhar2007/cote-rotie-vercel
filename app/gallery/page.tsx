import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { PhoneIcon } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery — Terrace, Interior & Plates",
  description:
    "Step onto the Côte Rôtie terrace in Clifton, Karachi — garden seating, warm evening lights, the bistro interior, and signature French bistro dishes.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Côte Rôtie Karachi",
    description: "Terrace seating, evening lights and signature dishes at Côte Rôtie, Clifton Karachi.",
    url: "/gallery",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie terrace gallery, Clifton Karachi" }],
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1>The terrace, the table, the evening light</h1>
          <p>
            The Côte Rôtie mood — leafy outdoor seating, marble tables, the bicycle on the
            interior wall, and plates made for lingering. Tap any photo to view it larger.
          </p>
        </div>
      </section>
      <section className="section reveal-scroll">
        <div className="container">
          <GalleryGrid />
          <div className="center" style={{ marginTop: 48 }}>
            <p className="lead" style={{ marginBottom: 18 }}>See it in person this week.</p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <a className="btn btn-primary" href={site.phoneHref}>
                <PhoneIcon size={16} /> Call to Reserve
              </a>
              <a className="btn btn-outline" href={site.mapsUrl} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
