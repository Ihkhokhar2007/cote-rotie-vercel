import type { Metadata } from "next";
import Image from "next/image";
import CtaButton from "@/components/CtaButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Reviews | Côte Rôtie Karachi — 4.3 from 2K+ Google Reviews" },
  description:
    "Côte Rôtie Clifton is rated 4.3 from 2K+ Google reviews. See the rating breakdown and what guests mention most.",
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Reviews | Côte Rôtie Karachi",
    description: "Rated 4.3 from 2K+ Google reviews — see the breakdown and what guests mention.",
    url: "/reviews",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Guest reviews for Côte Rôtie, Clifton Karachi" }],
  },
};

const themes = [
  {
    title: "The terrace setting",
    text: "The leafy outdoor terrace is the most mentioned part of the experience — guests describe it as cosy and relaxed for long lunches, family gatherings, and evenings with friends.",
  },
  {
    title: "French flavours",
    text: "Linguine, prawns, burgers, and the bistro mains come up often in guest feedback, along with the weekend brunch.",
  },
  {
    title: "Service",
    text: "Staff are described as friendly and accommodating, including for birthdays, dietary requests, and larger groups.",
  },
  {
    title: "Occasions",
    text: "As a premium Clifton bistro, it is frequently chosen for occasions where the setting matters as much as the plate.",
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
      {/* 1 — Hero */}
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Reviews</p>
          <h1>What Karachi says about Côte Rôtie</h1>
          <p>
            Rated {site.rating} from {site.reviewCountLabel} Google reviews — here is
            the breakdown, and what guests mention most. Read every review in full on our
            Google profile.
          </p>
        </div>
      </section>

      {/* 2 — Rating summary */}
      <section className="section reveal-scroll">
        <div className="container">
          <div className="rating-hero">
            <div className="rating-big">{site.rating}</div>
            <div className="stars" aria-label="Rated 4.3 out of 5">★★★★☆</div>
            <p className="muted">{site.reviewCountLabel} Google reviews · Clifton, Karachi</p>
          </div>
        </div>
      </section>

      {/* 3 — Rating breakdown visual */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="center" style={{ marginBottom: 26 }}>
            <p className="eyebrow">Rating Breakdown</p>
            <h2 style={{ fontSize: "2rem" }}>How the stars add up</h2>
            <div className="rule" />
          </div>
          <article className="theme-card" style={{ maxWidth: 720, margin: "0 auto" }}>
            <p style={{ marginBottom: 16 }}>From {site.reviewCountLabel} Google reviews:</p>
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
            <p style={{ marginTop: 14 }}>
              Most guests rate Côte Rôtie four stars or above.
            </p>
          </article>
        </div>
      </section>

      {/* 4 — What Guests Love */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="center" style={{ marginBottom: 26 }}>
            <p className="eyebrow">What Guests Love</p>
            <h2 style={{ fontSize: "2rem" }}>What guests mention most</h2>
            <div className="rule" />
          </div>
          <div className="grid-2 themes-grid">
            {themes.map((t) => (
              <article className="theme-card" key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — Read & write reviews */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container">
          <article className="theme-card" style={{ maxWidth: 720, margin: "0 auto" }}>
            <h3>Read &amp; write reviews</h3>
            <p>
              Every review lives on our Google Business Profile — read what guests say in
              their own words, see photos, and leave your own review after your visit.
              You can also find Côte Rôtie on TripAdvisor.
            </p>
            <p style={{ marginTop: 14 }}>
              <a href={site.googleProfile} target="_blank" rel="noreferrer" className="text-link">
                Open our Google profile ↗
              </a>
            </p>
            <p style={{ marginTop: 10 }}>
              <a href={site.tripadvisor} target="_blank" rel="noreferrer" className="text-link">
                Côte Rôtie on TripAdvisor ↗
              </a>
            </p>
            <p style={{ marginTop: 10 }}>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="text-link">
                Find us on Google Maps ↗
              </a>
            </p>
          </article>
        </div>
      </section>

      {/* 6 — Moments guests share */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 26 }}>
            <p className="eyebrow">From the Terrace</p>
            <h2 style={{ fontSize: "2rem" }}>Moments guests share</h2>
            <div className="rule" />
          </div>
          <div className="grid-3">
            {[
              { src: "/images/terrace-night.jpg", alt: "Côte Rôtie terrace at night with fairy lights", caption: "Evenings under the lights" },
              { src: "/images/shrimp-pasta.jpg", alt: "Shrimp pasta bowl at Côte Rôtie", caption: "Pasta, made to order" },
              { src: "/images/brunch-coffee.jpg", alt: "Brunch plate with coffee at Côte Rôtie", caption: "Weekend brunch" },
            ].map((img) => (
              <figure className="signature" key={img.src}>
                <div className="signature-img">
                  <Image src={img.src} alt={img.alt} width={1200} height={900} loading="lazy" />
                </div>
                <figcaption className="muted" style={{ marginTop: 10, fontSize: "0.92rem" }}>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — CTA */}
      <section className="section reveal-scroll">
        <div className="container center">
          <p className="eyebrow">Your Turn</p>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Experience it yourself this week.</h2>
          <p className="lead" style={{ marginBottom: 22 }}>
            Reserve a table, then tell Karachi what you think.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <CtaButton href={site.phoneHref} icon="call">
              Call to Reserve
            </CtaButton>
            <CtaButton href={site.googleProfile} icon="reviews" external>
              Read Reviews on Google
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
