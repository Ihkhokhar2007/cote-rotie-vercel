import type { Metadata } from "next";
import ReservationHelper from "@/components/ReservationHelper";
import { FacebookIcon, InstagramIcon, MapPinIcon } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Us — Hours, Directions & Reservations",
  description:
    "Visit Côte Rôtie inside Alliance Française, Block 8 Kehkashan, Clifton, Karachi. Opening hours, directions, and WhatsApp reservations.",
  alternates: { canonical: "/visit" },
  openGraph: {
    title: "Visit Us | Côte Rôtie Karachi",
    description: "Hours, directions and WhatsApp reservations for Côte Rôtie, Clifton Karachi.",
    url: "/visit",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Visit Côte Rôtie, Clifton Karachi" }],
  },
};

export default function VisitPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Visit Us</p>
          <h1>Find us in Clifton</h1>
          <p>Inside Alliance Française, Block 8 Kehkashan — with terrace seating, street parking nearby, and brunch on weekends.</p>
        </div>
      </section>
      <section className="section reveal-scroll">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: "1.9rem", marginBottom: 18 }}>Opening hours</h2>
            <table className="hours-table">
              <tbody>
                {site.hours.map((h) => (
                  <tr key={h.day}>
                    <td>{h.day}</td>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted" style={{ marginTop: 14, fontSize: "0.92rem" }}>
              Weekend brunch is popular — reserving on WhatsApp is recommended.
            </p>
            <h2 style={{ fontSize: "1.9rem", margin: "34px 0 14px" }}>Good to know before you come</h2>
            <p className="muted" style={{ marginBottom: 10 }}>
              Côte Rôtie sits inside <strong>Alliance Française de Karachi</strong> in Block 8,
              Kehkashan, Clifton — look for the leafy terrace with white chairs and marble tables.
            </p>
            <p className="muted">
              Outdoor seating, wheelchair-accessible entrance and seating, good for groups and
              kids, dogs allowed outside, free street parking nearby, and NFC mobile payments
              accepted. Dine-in, curbside pickup, and no-contact delivery are listed on Google.
            </p>
          </div>
          <div className="info-list">
            <div className="info-item">
              <strong>Address</strong>
              {site.address}
            </div>
            <div className="info-item">
              <strong>Call / WhatsApp</strong>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </div>
            <div className="info-item">
              <strong>Email</strong>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="info-item">
              <strong>Follow</strong>
              <a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a>
              {" · "}
              <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
            </div>
            <a className="btn btn-outline" href={site.mapsSearch} target="_blank" rel="noreferrer">
              Get Directions on Google Maps
            </a>
          </div>
        </div>

        <div className="container" style={{ marginTop: 48 }}>
          <div className="center" style={{ marginBottom: 24 }}>
            <p className="eyebrow">Reserve</p>
            <h2 style={{ fontSize: "2rem" }}>Book your table on WhatsApp</h2>
            <p className="muted" style={{ marginTop: 10 }}>Choose date, time, and guests — we prepare the message for you.</p>
          </div>
          <ReservationHelper />
        </div>

        <div className="container" style={{ marginTop: 48 }}>
          <div className="center" style={{ marginBottom: 24 }}>
            <p className="eyebrow">Follow &amp; Find Us</p>
            <h2 style={{ fontSize: "2rem" }}>Côte Rôtie online</h2>
          </div>
          <div className="grid-3 profile-cards">
            <a className="profile-card" href={site.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon />
              <strong>Instagram</strong>
              <span>{site.instagramHandle} · 25.6K followers</span>
              <span className="profile-cta">View profile ↗</span>
            </a>
            <a className="profile-card" href={site.facebook} target="_blank" rel="noreferrer">
              <FacebookIcon />
              <strong>Facebook</strong>
              <span>Côte Rôtie, Karachi · 26K followers</span>
              <span className="profile-cta">View page ↗</span>
            </a>
            <a className="profile-card" href={site.mapsSearch} target="_blank" rel="noreferrer">
              <MapPinIcon />
              <strong>Google Maps</strong>
              <span>★ {site.rating} · {site.reviewCount.toLocaleString()} reviews · Directions</span>
              <span className="profile-cta">Open in Maps ↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
