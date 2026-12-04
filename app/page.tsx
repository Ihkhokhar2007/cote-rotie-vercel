import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { formatPrice, menuItems } from "@/lib/menu";

export default function HomePage() {
  const signatures = menuItems.filter((i) =>
    ["Steak Frites", "Prawn Linguine", "CR French Burger"].includes(i.name)
  );

  return (
    <>
      <section className="hero">
        <Image className="hero-img" src={site.heroImage} alt="Côte Rôtie bistro dining room" width={1600} height={1000} priority />
        <div className="container">
          <div className="hero-content reveal">
            <p className="eyebrow" style={{ color: "#d9b77c" }}>Clifton · Karachi</p>
            <h1>French classics, served on a Karachi terrace.</h1>
            <p className="tagline">
              {site.tagline} Tucked inside Alliance Française, Côte Rôtie pairs a calm garden
              terrace with the dishes regulars return for — steak frites, prawn linguine, and
              slow weekend brunch.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.whatsappHref} target="_blank" rel="noreferrer">
                Book on WhatsApp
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

      <section className="stats" aria-label="Restaurant highlights">
        <div className="container">
          <div className="stats-grid">
            <div className="stat"><strong>4.3 ★</strong><span>Google rating</span></div>
            <div className="stat"><strong>2,316</strong><span>Guest reviews</span></div>
            <div className="stat"><strong>25.6K</strong><span>Instagram followers</span></div>
            <div className="stat"><strong>7 days</strong><span>Open every week</span></div>
          </div>
        </div>
      </section>

      <section className="section">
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
              available — reserve in one tap on WhatsApp.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-outline" href="/gallery">See the Terrace</Link>
              <Link className="btn btn-primary" href="/visit">Plan Your Visit</Link>
            </div>
          </div>
          <div className="img-frame">
            <Image
              src="https://images.unsplash.com/photo-1466978913421-501180b1ec31?auto=format&fit=crop&w=1200&q=80"
              alt="Outdoor terrace dining with greenery"
              width={1200}
              height={900}
            />
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="container">
          <div className="center" style={{ marginBottom: 36 }}>
            <p className="eyebrow">Signatures</p>
            <h2 style={{ fontSize: "2.2rem" }}>Dishes guests come back for</h2>
            <div className="rule" />
            <p className="lead">Indicative demo prices — confirmed at the restaurant.</p>
          </div>
          <div className="grid-3">
            {signatures.map((item, idx) => (
              <article className="card" key={item.name}>
                <Image
                  src={
                    idx === 0
                      ? "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1000&q=80"
                      : idx === 1
                        ? "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=80"
                        : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80"
                  }
                  alt={item.name}
                  width={1000}
                  height={700}
                />
                <div className="card-body">
                  {item.popular && <span className="badge">Popular</span>}
                  <h3 style={{ marginTop: item.popular ? 10 : 0 }}>{item.name}</h3>
                  <p>{item.description}</p>
                  <p style={{ marginTop: 12 }}><span className="price-tag">{formatPrice(item.price)}</span></p>
                </div>
              </article>
            ))}
          </div>
          <div className="center" style={{ marginTop: 32 }}>
            <Link className="btn btn-primary" href="/menu">Explore the Full Menu</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Reserve your table in one tap.</h2>
            <p>
              No forms, no waiting. Message us on WhatsApp with your date, time, and party size —
              we will confirm your table directly.
            </p>
            <div className="hero-actions">
              <a className="btn btn-light" href={site.whatsappHref} target="_blank" rel="noreferrer">Book on WhatsApp</a>
              <a className="btn btn-outline" href={site.phoneHref} style={{ borderColor: "#fff", color: "#fff" }}>
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
