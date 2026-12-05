import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery — Terrace & Bistro Moments",
  description:
    "Step onto the Côte Rôtie terrace in Clifton, Karachi — garden seating, warm evening lights, and signature French bistro dishes.",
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
            A glimpse of the Côte Rôtie mood — leafy outdoor seating, marble tables, and
            plates made for lingering. Tap any photo to view it larger.
          </p>
        </div>
      </section>
      <section className="section reveal-scroll">
        <div className="container">
          <GalleryGrid />
          <div className="note-box">
            Photos on this demo are illustrative sample imagery chosen to match the restaurant&apos;s
            terrace and bistro style. They will be replaced with Côte Rôtie&apos;s own photography
            on the live website.
          </div>
        </div>
      </section>
    </>
  );
}
