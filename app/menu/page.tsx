import type { Metadata } from "next";
import Image from "next/image";
import MenuFilter from "@/components/MenuFilter";
import CtaButton from "@/components/CtaButton";
import { site } from "@/lib/site";
import { formatPrice, menuItems } from "@/lib/menu";
import { menuSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Menu | Côte Rôtie Karachi — French Classics & Brunch" },
  description:
    "The Côte Rôtie menu in Clifton, Karachi — starters, salads, sandwiches, tartines, mains, pasta, sides, beverages, coffee & tea, juices and artisanal breads, with prices.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Menu | Côte Rôtie Karachi — French Classics & Brunch",
    description: "Starters, mains, pasta, sandwiches, brunch and coffee at Côte Rôtie, Clifton Karachi.",
    url: "/menu",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie menu, Clifton Karachi" }],
  },
};

export default function MenuPage() {
  const breads = menuItems.filter((i) => i.category === "Breads");
  const recommendations = menuItems.filter((i) => i.popular);
  const brunchNames = [
    "French Omelette with Gruyère Cheese",
    "Smoked Salmon Toast, Pickled Tomatoes",
    "Latte, Flat White, Cappuccino",
    "Frothy Iced Coffee",
  ];
  const brunch = menuItems.filter((i) => brunchNames.includes(i.name));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema()) }}
      />
      {/* 1 — Hero */}
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Menu</p>
          <h1>French classics &amp; global favourites</h1>
          <p>
            Starters, salads, sandwiches, tartines, mains, pasta and sides — plus beverages,
            coffee &amp; tea, juices and shakes, and artisanal breads to take away. Served daily
            in Clifton from 12:00 PM.
          </p>
        </div>
      </section>

      {/* 2 — Intro + brunch */}
      <section className="section reveal-scroll" style={{ paddingBottom: 24 }}>
        <div className="container grid-2">
          <div>
            <p className="eyebrow">All Day Dining</p>
            <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Brunch, lunch, and evenings on the terrace</h2>
            <p className="muted" style={{ marginBottom: 14 }}>
              Weekend brunch brings brioche French toast, the French omelette with Gruyère,
              fresh juices and coffee. Through the day: baked feta with chili &amp; honey,
              sticky mango prawns, steak Montreal, crispy sea bass, shrimp scampi linguine,
              and the CR French Burger.
            </p>
            <p className="muted">
              Dine-in and outdoor terrace seating are available, with curbside pickup listed
              on Google. Artisanal breads — baguettes, focaccia, ciabatta and advance-order
              loaves — are available for takeaway.
            </p>
          </div>
          <div className="img-frame">
            <Image
              src="/images/menu-page.jpg"
              alt="Côte Rôtie printed lunch menu"
              width={1200}
              height={1600}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 3 — Full menu */}
      <section className="section reveal-scroll" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="center" style={{ marginBottom: 8 }}>
            <p className="eyebrow">The Menu</p>
            <h2 style={{ fontSize: "2rem" }}>Explore every course</h2>
            <div className="rule" />
          </div>
          <MenuFilter />
        </div>
      </section>

      {/* 4 — Signatures strip */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 32 }}>
            <p className="eyebrow">Signatures</p>
            <h2 style={{ fontSize: "2rem" }}>Plates to start with</h2>
            <div className="rule" />
          </div>
          <div className="grid-3">
            {[
              { src: "/images/french-burger.jpg", alt: "CR French Burger at Côte Rôtie", caption: "CR French Burger — Rs. 4,500" },
              { src: "/images/fish-chips.jpg", alt: "Fish and chips at Côte Rôtie", caption: "Fish & Chips — Rs. 2,950" },
              { src: "/images/steak-plate.jpg", alt: "Grilled plate at Côte Rôtie", caption: "Steak Montreal — Rs. 4,350" },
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

      {/* 5 — Chef's Recommendations */}
      <section className="section reveal-scroll">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <p className="eyebrow">Chef&apos;s Recommendations</p>
            <h2 style={{ fontSize: "2rem" }}>Start with the favourites</h2>
            <div className="rule" />
            <p className="lead">The dishes guests order most at Côte Rôtie.</p>
          </div>
          <div className="menu-card">
            <div className="menu-list">
              {recommendations.map((item) => (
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
        </div>
      </section>

      {/* 6 — Brunch Highlights */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div className="img-frame">
            <Image
              src="/images/brunch-coffee.jpg"
              alt="Brunch plate with coffee at Côte Rôtie"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Brunch Highlights</p>
            <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>Weekend brunch, from 11:30 AM</h2>
            <p className="muted" style={{ marginBottom: 18 }}>
              Saturday and Sunday brunch on the terrace — the French omelette with Gruyère,
              smoked salmon toast, and coffee from the espresso bar.
            </p>
            <div className="menu-list" style={{ gridTemplateColumns: "1fr" }}>
              {brunch.map((item) => (
                <article className="menu-item" key={item.name}>
                  <div className="menu-line">
                    <h3>{item.name}</h3>
                    <span className="menu-dots" aria-hidden="true" />
                    <span className="price-tag">{formatPrice(item.price)}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7 — Breads & takeaway */}
      <section className="section reveal-scroll">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <p className="eyebrow">Breads &amp; Takeaway</p>
            <h2 style={{ fontSize: "2rem" }}>From the bread counter</h2>
            <div className="rule" />
            <p className="lead">Baguettes, focaccia, ciabatta and advance-order loaves — available for takeaway.</p>
          </div>
          <div className="menu-card">
            <div className="menu-list">
              {breads.map((item) => (
                <article className="menu-item" key={item.name}>
                  <div className="menu-line">
                    <h3>{item.name}</h3>
                    <span className="menu-dots" aria-hidden="true" />
                    <span className="price-tag">{formatPrice(item.price)}</span>
                  </div>
                  {item.description && <p>{item.description}</p>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8 — Reserve CTA */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container center">
          <p className="eyebrow">Reservations</p>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Hungry? Reserve first.</h2>
          <p className="lead" style={{ marginBottom: 22 }}>
            Tables fill quickly on weekends — call us to book your table on the terrace.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <CtaButton href={site.phoneHref} icon="call">
              Call to Reserve
            </CtaButton>
            <CtaButton href={site.whatsappHref} icon="whatsapp" external>
              Message on WhatsApp
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
