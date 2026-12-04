import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Visit Côte Rôtie inside Alliance Française, Block 8 Kehkashan, Clifton, Karachi. Opening hours, directions, and WhatsApp reservations.",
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
      <section className="section">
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
            <a className="btn btn-primary" href={site.whatsappHref} target="_blank" rel="noreferrer">
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
