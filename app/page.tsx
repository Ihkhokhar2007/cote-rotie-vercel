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
  "Steak Frites": "/images/steak-frites.jpg",
  "Prawn Linguine": "/images/prawn-linguine.jpg",
  "CR French Burger": "/images/french-burger.jpg",
};

export default function HomePage() {
  const signatures = menuItems.filter((i) =>
    ["Steak Frites", "Prawn Linguine", "CR French Burger"].includes(i.name)
  );

  return (
    <>
      <section className="hero">
        <Image
          className="hero-img"
          src={site.heroImage}
          alt="Côte Rôtie bistro dining room"
          width={1600}
          height={1067}
          priority
          fetchPriority="high"
        />
        <div className="container">
          <div className="hero-content reveal">
            <p className="kicker">Côte Rôtie · Clifton, Karachi</p>
            <h1>French classics, served on a Karachi terrace.</h1>
            <p className="tagline">
              {site.tagline} Inside Alliance Française, Côte Rôtie pairs a calm garden terrace
              with the dishes regulars return for — steak frites, prawn linguine, and slow
              weekend brunch.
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

      <section className="facts-strip reveal-scroll" aria-label="Restaurant facts">
        <div className="container facts-row">
          <span><strong>4.3 ★</strong> Google rating</span>
          <span className="fact-sep" aria-hidden="true" />
          <span><strong>2,316</strong> guest reviews</span>
          <span className="fact-sep" aria-hidden="true" />
          <span><strong>25.6K</strong> on Instagram</span>
          <span className="fact-sep" aria-hidden="true" />
          <span><strong>7 days</strong> open every week</span>
        </div>
      </section>

      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 style={{ fontSize: "2.4rem", marginBottom: 16 }}>A modern bistro with a French heart.</h2>
            <div className="rule" />
            <p className="lead" style={{ marginBottom: 16 }}>
              Côte Rôtie brings the ease of a Paris bistro to Clifton — white chairs under
              greenery, marble tables, and a menu that moves from French classics to global
              favourites without losing its poise.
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
              src="/images/terrace.jpg"
              alt="Outdoor garden terrace with greenery and string lights"
              width={1200}
              height={800}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 36 }}>
            <p className="eyebrow">Signatures</p>
            <h2 style={{ fontSize: "2.2rem" }}>Dishes guests come back for</h2>
            <div className="rule" />
            <p className="lead">Indicative demo prices — confirmed at the restaurant.</p>
          </div>
          <div className="grid-3">
            {signatures.map((item) => (
              <article className="signature" key={item.name}>
                <div className="signature-img">
                  <Image
                    src={signatureImages[item.name]}
                    alt={item.name}
                    width={1200}
                    height={800}
                    loading="lazy"
                  />
                </div>
                <div className="menu-line" style={{ marginTop: 16 }}>
                  <h3>{item.name}</h3>
                  {item.popular && <span className="badge">Popular</span>}
                  <span className="menu-dots" aria-hidden="true" />
                  <span className="price-tag">{formatPrice(item.price)}</span>
                </div>
                <p className="muted" style={{ marginTop: 6, fontSize: "0.95rem" }}>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="center" style={{ marginTop: 36 }}>
            <Link className="btn btn-outline" href="/menu">Explore the Full Menu</Link>
          </div>
        </div>
      </section>

      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div className="img-frame">
            <Image
              src="/images/evening.jpg"
              alt="Fine dining table setting at Côte Rôtie in the evening"
              width={1200}
              height={800}
              loading="lazy"
            />
          </div>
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
        </div>
      </section>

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
          </div>
        </div>
      </section>
    </>
  );
}
