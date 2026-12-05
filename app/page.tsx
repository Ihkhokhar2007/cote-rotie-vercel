import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReservationHelper from "@/components/ReservationHelper";
import { PhoneIcon } from "@/components/SocialIcons";
import { site } from "@/lib/site";
import { formatPrice, menuItems } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Côte Rôtie — French Bistro in Clifton, Karachi",
  description:
    "Côte Rôtie is a modern French bistro in Clifton, Karachi. French classics and global favorites, terrace dining, weekend brunch. Rated 4.3 from 2,316 Google reviews. Call to reserve.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Côte Rôtie — French Bistro in Clifton, Karachi",
    description: "Modern bistro — selection of French classics and global favorites. Terrace dining in Clifton, Karachi.",
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie French bistro, Clifton Karachi" }],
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
              <a className="btn btn-primary" href={site.phoneHref}>
                <PhoneIcon size={16} /> Call to Reserve
              </a>
              <Link className="btn btn-light" href="/menu">View Menu</Link>
            </div>
            <div className="hero-meta">
              <span><strong>★ {site.rating}</strong> · {site.reviewCount.toLocaleString()} Google reviews</span>
              <span>Open today from 12:00 PM</span>
              <span>Brunch on weekends</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Who we are */}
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
              <Link className="btn btn-outline" href="/gallery">See the Terrace</Link>
              <Link className="btn btn-primary" href="/visit">Plan Your Visit</Link>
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

      {/* 3 — Signatures */}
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
            <Link className="btn btn-outline" href="/menu">Explore the Full Menu</Link>
          </div>
        </div>
      </section>

      {/* 4 — Weekend brunch */}
      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div className="img-frame">
            <Image
              src="/images/french-toast.jpg"
              alt="Brioche French toast at Côte Rôtie"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Weekend Brunch</p>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 16 }}>Slow mornings, done properly</h2>
            <div className="rule" />
            <p className="muted" style={{ marginBottom: 14 }}>
              Brunch runs on weekends from 11:30 AM — brioche French toast with powdered sugar
              and syrup, French omelette with Gruyère, fresh juices, smoothies, and coffee
              from the espresso bar.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              Take the terrace table under the vines, order the French toast, and stay for a
              second cappuccino. Weekend tables go first — call ahead to reserve.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.phoneHref}>
                <PhoneIcon size={16} /> Reserve for Brunch
              </a>
              <Link className="btn btn-outline" href="/menu">See the Menu</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Seasonal menus & live screenings */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div>
            <p className="eyebrow">At the Bistro</p>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 16 }}>Seasonal menus &amp; live screenings</h2>
            <div className="rule" />
            <p className="muted" style={{ marginBottom: 14 }}>
              Through the year, the kitchen runs seasonal menus — festive dinners with
              pre-order specials, holiday favourites, and limited-time dishes that don&apos;t
              stay on the regular menu.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              Big match nights are screened live at the bistro, with special late-night menus
              for the occasion. Follow {site.instagramHandle} on Instagram for what&apos;s on,
              or call us to ask about the next seasonal menu or screening.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.phoneHref}>
                <PhoneIcon size={16} /> Ask What&apos;s On
              </a>
              <a className="btn btn-outline" href={site.instagram} target="_blank" rel="noreferrer">
                Follow on Instagram
              </a>
            </div>
          </div>
          <div className="img-frame">
            <Image
              src="/images/terrace-night.jpg"
              alt="Côte Rôtie terrace at night with fairy lights"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 6 — Gallery preview */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 36 }}>
            <p className="eyebrow">Gallery</p>
            <h2 style={{ fontSize: "2.2rem" }}>The terrace, the table, the evening light</h2>
            <div className="rule" />
          </div>
          <div className="grid-3">
            {[
              { src: "/images/banquet.jpg", alt: "Long banquet table with string lights at Côte Rôtie", caption: "For larger tables" },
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
            <Link className="btn btn-outline" href="/gallery">View Full Gallery</Link>
          </div>
        </div>
      </section>

      {/* 7 — Reviews summary */}
      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div className="rating-hero">
            <p className="eyebrow">Guest Reviews</p>
            <p className="rating-big">{site.rating}</p>
            <p className="stars" aria-label="Rated 4.3 out of 5">★★★★☆</p>
            <p className="muted">{site.reviewCount.toLocaleString()} Google reviews</p>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 20 }}>
              <a className="btn btn-outline" href={site.googleProfile} target="_blank" rel="noreferrer">
                Read Reviews on Google
              </a>
              <Link className="btn btn-primary" href="/reviews">What Guests Say</Link>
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

      {/* 8 — Visit / reserve */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <p className="kicker" style={{ color: "#e8c9a0" }}>Reservations</p>
            <h2>Reserve your table by phone.</h2>
            <p>
              Call {site.phoneDisplay} to book — or prepare your details below and send them
              on WhatsApp. The restaurant confirms directly.
            </p>
            <ReservationHelper compact />
            <p style={{ marginTop: 22 }}>
              <a className="text-link" href={site.mapsUrl} target="_blank" rel="noreferrer" style={{ color: "#e8c9a0" }}>
                Get directions to Côte Rôtie, Clifton
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
