import type { Metadata } from "next";
import Image from "next/image";
import ReservationHelper from "@/components/ReservationHelper";
import CtaButton from "@/components/CtaButton";
import { site } from "@/lib/site";
import { formatPrice, menuItems } from "@/lib/menu";

export const metadata: Metadata = {
  title: { absolute: "Côte Rôtie — French Restaurant in Clifton, Karachi" },
  description:
    "Côte Rôtie is a modern French restaurant in Clifton, Karachi. French classics and global favorites, terrace dining, weekend brunch. Rated 4.3 from 2,316 Google reviews. Call to reserve.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Côte Rôtie — French Restaurant in Clifton, Karachi",
    description: "Modern bistro — selection of French classics and global favorites. Terrace dining in Clifton, Karachi.",
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie French restaurant, Clifton Karachi" }],
  },
};

const signatureImages: Record<string, string> = {
  "CR French Burger": "/images/french-burger.jpg",
  "Fish & Chips": "/images/fish-chips.jpg",
  "Shrimp Scampi with Linguine": "/images/shrimp-pasta.jpg",
};

const ratingBreakdown = [
  { stars: 5, count: 1311 },
  { stars: 4, count: 599 },
  { stars: 3, count: 224 },
  { stars: 2, count: 75 },
  { stars: 1, count: 107 },
];

export default function HomePage() {
  const signatures = menuItems.filter((i) =>
    ["CR French Burger", "Fish & Chips", "Shrimp Scampi with Linguine"].includes(i.name)
  );
  const popular = menuItems.filter((i) => i.popular);

  return (
    <>
      {/* 1 — Hero */}
      <section className="hero">
        <Image
          className="hero-img"
          src={site.heroImage}
          alt="Côte Rôtie garden terrace with white chairs and marble tables"
          width={1600}
          height={1200}
          priority
          fetchPriority="high"
        />
        <div className="container">
          <div className="hero-content reveal">
            <p className="kicker">Côte Rôtie · Clifton, Karachi</p>
            <h1>French classics, served on a Karachi terrace.</h1>
            <p className="tagline">
              {site.tagline} Inside Alliance Française, Côte Rôtie pairs a calm garden terrace
              with the dishes regulars return for — the CR French Burger, fish &amp; chips,
              shrimp scampi linguine, and slow weekend brunch.
            </p>
            <div className="hero-actions">
              <CtaButton href={site.phoneHref} icon="call">
                Call to Reserve
              </CtaButton>
              <CtaButton href="/menu" icon="menu">
                View Menu
              </CtaButton>
            </div>
            <div className="hero-meta">
              <span><strong>★ {site.rating}</strong> · {site.reviewCount.toLocaleString()} Google reviews</span>
              <span>Open today from 12:00 PM</span>
              <span>Brunch on weekends</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Welcome / About */}
      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 style={{ fontSize: "2.4rem", marginBottom: 16 }}>A modern bistro with a French heart.</h2>
            <div className="rule" />
            <p className="lead" style={{ marginBottom: 16 }}>
              Côte Rôtie is a modern bistro inside Alliance Française in Clifton — a selection
              of French classics and global favorites, served on a leafy terrace and in a
              warm, art-filled dining room.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              Come for a quiet lunch, bring the family for weekend brunch, or settle into the
              terrace as the lights come on. Dine-in, outdoor seating, and curbside pickup are
              available. To book a table, call us — {site.phoneDisplay}.
            </p>
            <div className="hero-actions">
              <CtaButton href="/gallery" icon="visit">
                See the Terrace
              </CtaButton>
              <CtaButton href="/visit" icon="visit">
                Plan Your Visit
              </CtaButton>
            </div>
          </div>
          <div className="img-frame">
            <Image
              src="/images/interior-bicycle.jpg"
              alt="Inside Côte Rôtie — counter with bicycle on the wall"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 3 — Chef Story */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div className="img-frame">
            <Image
              src="/images/interior-counter.jpg"
              alt="The counter inside Côte Rôtie, Clifton Karachi"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Chef Story</p>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 16 }}>Chef Faheem Jaffer, since 2015</h2>
            <div className="rule" />
            <p className="muted" style={{ marginBottom: 14 }}>
              Côte Rôtie is the creation of owner and head chef <strong>Faheem Jaffer</strong>,
              who opened the bistro in December 2015 inside Alliance Française, Clifton —
              bringing a contemporary French bistro to Karachi.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              Before Côte Rôtie, Chef Faheem trained for two years at Okra. That grounding in
              classic technique shows on the plate today: French classics done properly,
              alongside the global favourites guests order again and again.
            </p>
            <div className="hero-actions">
              <CtaButton href="/reviews" icon="reviews">
                Read Reviews
              </CtaButton>
              <CtaButton href={site.phoneHref} icon="call">
                Call to Reserve
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Signatures */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 36 }}>
            <p className="eyebrow">Signatures</p>
            <h2 style={{ fontSize: "2.2rem" }}>Dishes guests come back for</h2>
            <div className="rule" />
            <p className="lead">From the Côte Rôtie lunch menu, served daily in Clifton.</p>
          </div>
          <div className="grid-3">
            {signatures.map((item) => (
              <article className="signature" key={item.name}>
                <div className="signature-img">
                  <Image
                    src={signatureImages[item.name]}
                    alt={item.name}
                    width={1200}
                    height={900}
                    loading="lazy"
                  />
                </div>
                <div className="menu-line" style={{ marginTop: 16 }}>
                  <h3>{item.name}</h3>
                  {item.popular && <span className="badge">Popular</span>}
                  <span className="menu-dots" aria-hidden="true" />
                  <span className="price-tag">{formatPrice(item.price)}</span>
                </div>
                {item.description && (
                  <p className="muted" style={{ marginTop: 6, fontSize: "0.95rem" }}>{item.description}</p>
                )}
              </article>
            ))}
          </div>
          <div className="center" style={{ marginTop: 36 }}>
            <CtaButton href="/menu" icon="menu">
              Explore the Full Menu
            </CtaButton>
          </div>
        </div>
      </section>

      {/* 5 — Menu Preview */}
      <section className="section reveal-scroll">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <p className="eyebrow">Menu Preview</p>
            <h2 style={{ fontSize: "2.2rem" }}>Popular right now</h2>
            <div className="rule" />
            <p className="lead">Guest favourites from the current Côte Rôtie menu.</p>
          </div>
          <div className="menu-card">
            <div className="menu-list">
              {popular.map((item) => (
                <article className="menu-item" key={item.name}>
                  <div className="menu-line">
                    <h3>{item.name}</h3>
                    <span className="badge">Popular</span>
                    <span className="menu-dots" aria-hidden="true" />
                    <span className="price-tag">{formatPrice(item.price)}</span>
                  </div>
                  {item.description && <p>{item.description}</p>}
                </article>
              ))}
            </div>
          </div>
          <div className="center" style={{ marginTop: 32 }}>
            <CtaButton href="/menu" icon="menu">
              View Full Menu
            </CtaButton>
          </div>
        </div>
      </section>

      {/* 6 — Private Dining / Events */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div>
            <p className="eyebrow">Private Dining &amp; Events</p>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 16 }}>Brunch, gatherings &amp; big nights</h2>
            <div className="rule" />
            <p className="muted" style={{ marginBottom: 14 }}>
              Weekend brunch runs from 11:30 AM — brioche French toast, the French omelette
              with Gruyère, fresh juices, smoothies, and coffee from the espresso bar. The
              terrace and banquet seating suit family gatherings and larger tables.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              Through the year the kitchen runs seasonal menus, and big match nights are
              screened live at the bistro. Follow {site.instagramHandle} on Instagram for
              what&apos;s on, or call us to plan a group table.
            </p>
            <div className="hero-actions">
              <CtaButton href={site.phoneHref} icon="call">
                Plan a Gathering
              </CtaButton>
              <CtaButton href={site.instagram} icon="instagram" external>
                Follow on Instagram
              </CtaButton>
            </div>
          </div>
          <div className="img-frame">
            <Image
              src="/images/banquet.jpg"
              alt="Long banquet table with string lights at Côte Rôtie"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 7 — Gallery Preview */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 36 }}>
            <p className="eyebrow">Gallery</p>
            <h2 style={{ fontSize: "2.2rem" }}>The terrace, the table, the evening light</h2>
            <div className="rule" />
          </div>
          <div className="grid-3">
            {[
              { src: "/images/terrace-night.jpg", alt: "Côte Rôtie terrace at night with fairy lights", caption: "Terrace evenings" },
              { src: "/images/pizza.jpg", alt: "Mushroom cheese pizza at Côte Rôtie", caption: "Pizza, made to order" },
              { src: "/images/napkin.jpg", alt: "CR branded napkin and table setting at Côte Rôtie", caption: "At the table" },
            ].map((img) => (
              <figure className="signature" key={img.src}>
                <div className="signature-img">
                  <Image src={img.src} alt={img.alt} width={1200} height={900} loading="lazy" />
                </div>
                <figcaption className="muted" style={{ marginTop: 10, fontSize: "0.92rem" }}>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="center" style={{ marginTop: 36 }}>
            <CtaButton href="/gallery" icon="visit">
              View Full Gallery
            </CtaButton>
          </div>
        </div>
      </section>

      {/* 8 — Reviews */}
      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div className="rating-hero">
            <p className="eyebrow">Guest Reviews</p>
            <p className="rating-big">{site.rating}</p>
            <p className="stars" aria-label="Rated 4.3 out of 5">★★★★☆</p>
            <p className="muted">{site.reviewCount.toLocaleString()} Google reviews</p>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 20 }}>
              <CtaButton href="/reviews" icon="reviews">
                What Guests Say
              </CtaButton>
              <CtaButton href={site.googleProfile} icon="reviews" external>
                Read Reviews on Google
              </CtaButton>
            </div>
          </div>
          <div className="rating-bars" aria-label="Rating breakdown">
            {ratingBreakdown.map((r) => (
              <div className="rating-bar-row" key={r.stars}>
                <span className="rating-bar-label">{r.stars} ★</span>
                <span className="rating-bar-track">
                  <span className="rating-bar-fill" style={{ width: `${Math.round((r.count / site.reviewCount) * 100)}%` }} />
                </span>
                <span className="rating-bar-count">{r.count.toLocaleString()}</span>
              </div>
            ))}
            <p className="muted" style={{ marginTop: 12 }}>
              Guests mention the cosy terrace, French and European plates done well, and
              friendly, attentive service — a premium Clifton table for lunch, brunch, and
              evenings under the lights.
            </p>
          </div>
        </div>
      </section>

      {/* 9 — Instagram Strip */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <p className="eyebrow">On Instagram</p>
            <h2 style={{ fontSize: "2.2rem" }}>{site.instagramHandle}</h2>
            <div className="rule" />
            <p className="lead">Seasonal menus, brunch plates, and evenings on the terrace — follow along.</p>
          </div>
          <div className="insta-grid">
            {[
              { src: "/images/french-toast.jpg", alt: "Brioche French toast at Côte Rôtie" },
              { src: "/images/terrace-day.jpg", alt: "Côte Rôtie garden terrace with white chairs and marble tables" },
              { src: "/images/shrimp-pasta.jpg", alt: "Shrimp pasta bowl at Côte Rôtie" },
              { src: "/images/brunch-coffee.jpg", alt: "Brunch plate with coffee at Côte Rôtie" },
            ].map((img) => (
              <a key={img.src} href={site.instagram} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Instagram">
                <Image src={img.src} alt={img.alt} width={900} height={900} loading="lazy" />
              </a>
            ))}
          </div>
          <div className="center" style={{ marginTop: 32 }}>
            <CtaButton href={site.instagram} icon="instagram" external>
              Follow on Instagram
            </CtaButton>
          </div>
        </div>
      </section>

      {/* 10 — Visit / Reserve CTA */}
      <section className="section reveal-scroll">
        <div className="container">
          <div className="cta-band">
            <p className="kicker" style={{ color: "#e8c9a0" }}>Reservations</p>
            <h2>Reserve your table by phone.</h2>
            <p>
              Call {site.phoneDisplay} to book — or prepare your details below and send them
              on WhatsApp. The restaurant confirms directly.
            </p>
            <ReservationHelper compact />
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 24 }}>
              <CtaButton href={site.mapsUrl} icon="directions" external>
                Get Directions
              </CtaButton>
              <CtaButton href="/visit" icon="visit">
                Visit Us
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
