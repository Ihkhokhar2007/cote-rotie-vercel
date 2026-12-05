import type { Metadata } from "next";
import MenuFilter from "@/components/MenuFilter";
import { PhoneIcon } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu — Steak Frites, Pasta, Brunch & Desserts",
  description:
    "Côte Rôtie menu — steak frites, prawn linguine, French burgers, pizza, pasta, brunch and desserts in Clifton, Karachi. Indicative prices.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Menu | Côte Rôtie Karachi",
    description: "Steak frites, prawn linguine, brunch, pizza, pasta and desserts at Côte Rôtie, Clifton Karachi.",
    url: "/menu",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie menu, Clifton Karachi" }],
  },
};

export default function MenuPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Menu</p>
          <h1>French classics &amp; global favourites</h1>
          <p>
            From all-day breakfast and weekend brunch to mains, pizza, pasta, and desserts —
            cooked to order in Clifton. Prices are indicative; please confirm when you book.
          </p>
        </div>
      </section>
      <section className="section reveal-scroll">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: 10 }}>
            <div>
              <p className="eyebrow">All Day Dining</p>
              <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Brunch, lunch, and evenings on the terrace</h2>
              <p className="muted">
                Start with weekend brunch — French toast, omelettes, cappuccino, and fried chicken
                &amp; waffles — then move into all-day mains: steak frites, charred prawn, grilled
                chicken with mushroom sauce, and the CR French Burger. Pizza and pasta, including
                prawn linguine and wild mushroom linguine, are made to order.
              </p>
            </div>
            <div>
              <p className="eyebrow">Good to Know</p>
              <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Dine in, pick up, or take away</h2>
              <p className="muted">
                Dine-in and outdoor terrace seating are available, with curbside pickup and
                no-contact delivery options listed on Google. For the full menu of the day —
                including beverages and seasonal specials — call us at {site.phoneDisplay}.
              </p>
            </div>
          </div>
          <MenuFilter />
          <div className="center" style={{ marginTop: 40 }}>
            <p className="lead" style={{ marginBottom: 18 }}>Hungry? Reserve first — tables fill quickly on weekends.</p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <a className="btn btn-primary" href={site.phoneHref}>
                <PhoneIcon size={16} /> Call to Reserve
              </a>
              <a className="btn btn-outline" href={site.whatsappHref} target="_blank" rel="noreferrer">
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
