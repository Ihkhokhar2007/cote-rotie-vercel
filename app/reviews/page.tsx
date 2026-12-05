import type { Metadata } from "next";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews — 4.3 from 2,316 Google Reviews",
  description:
    "Côte Rôtie Clifton is rated 4.3 from 2,316 Google reviews. Guests praise the terrace ambiance, French food, and attentive service.",
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Reviews | Côte Rôtie Karachi",
    description: "Rated 4.3 from 2,316 Google reviews — terrace ambiance, French flavours, warm service.",
    url: "/reviews",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Guest reviews for Côte Rôtie, Clifton Karachi" }],
  },
};

const themes = [
  {
    title: "A terrace people love",
    text: "Guests return again and again for the cosy, leafy outdoor setting — relaxed for long lunches, family gatherings, and evenings with friends.",
  },
  {
    title: "French flavours, done well",
    text: "Linguine, prawns, burgers, and fine-dining mains earn the most praise, with flavours that feel considered rather than rushed.",
  },
  {
    title: "Warm, attentive service",
    text: "Staff are described as friendly and accommodating — birthdays, dietary requests, and larger groups are handled with care.",
  },
  {
    title: "A premium Clifton experience",
    text: "Positioned as a premium bistro, Côte Rôtie is chosen for occasions where the setting matters as much as the plate.",
  },
];

const breakdown = [
  { stars: 5, count: 1311 },
  { stars: 4, count: 599 },
  { stars: 3, count: 224 },
  { stars: 2, count: 75 },
  { stars: 1, count: 107 },
];

export default function ReviewsPage() {
  const total = breakdown.reduce((s, b) => s + b.count, 0);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Reviews</p>
          <h1>What Karachi says about Côte Rôtie</h1>
          <p>Summarized from guest feedback on Google — no copied reviews, just the themes that come up most.</p>
        </div>
      </section>
      <section className="section reveal-scroll">
        <div className="container">
          <div className="rating-hero" style={{ marginBottom: 44 }}>
            <div className="rating-big">{site.rating}</div>
            <div className="stars" aria-label="Rated 4.3 out of 5">★★★★☆</div>
            <p className="muted">{site.reviewCount.toLocaleString()} Google reviews · Clifton, Karachi</p>
          </div>

          <div className="grid-2" style={{ alignItems: "stretch", gap: 26, marginBottom: 26 }}>
            <article className="theme-card">
              <h3>How guests rate us</h3>
              <p style={{ marginBottom: 16 }}>From {total.toLocaleString()} Google reviews:</p>
              <div className="rating-bars">
                {breakdown.map((b) => (
                  <div className="rating-bar-row" key={b.stars}>
                    <span className="rating-bar-label">{b.stars}★</span>
                    <span className="rating-bar-track" aria-hidden="true">
                      <span className="rating-bar-fill" style={{ width: `${Math.round((b.count / total) * 100)}%` }} />
                    </span>
                    <span className="rating-bar-count">{b.count.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 14 }}>Most guests rate Côte Rôtie four stars or above, with the terrace setting and French flavours mentioned most often.</p>
            </article>
            <article className="theme-card">
              <h3>Good for</h3>
              <p>Family lunches, group dinners, birthdays, and slow weekend brunch on the terrace. Wheelchair-accessible seating, outdoor seating, and free street parking nearby.</p>
              <p style={{ marginTop: 12 }}>
                <a href={site.mapsSearch} target="_blank" rel="noreferrer" className="text-link">Read reviews on Google Maps ↗</a>
              </p>
            </article>
          </div>

          <ReviewsCarousel themes={themes} />

          <div className="center" style={{ marginTop: 44 }}>
            <p className="lead" style={{ marginBottom: 18 }}>Experience it yourself this week.</p>
            <a className="btn btn-primary" href={site.whatsappHref} target="_blank" rel="noreferrer">
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
