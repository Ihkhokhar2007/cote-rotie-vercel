import type { Metadata } from "next";
import Image from "next/image";
import ReservationHelper from "@/components/ReservationHelper";
import FaqAccordion from "@/components/FaqAccordion";
import CtaButton from "@/components/CtaButton";
import { CompassIcon, FacebookIcon, InstagramIcon, MapPinIcon, StarIcon } from "@/components/SocialIcons";
import { site } from "@/lib/site";
import { faqSchema, type FaqItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Visit Côte Rôtie — Clifton Karachi | Hours & Directions" },
  description:
    "Visit Côte Rôtie inside Alliance Française, Block 8 Kehkashan, Clifton, Karachi. Opening hours, directions, and reservations by phone.",
  alternates: { canonical: "/visit" },
  openGraph: {
    title: "Visit Côte Rôtie — Clifton Karachi | Hours & Directions",
    description: "Hours, directions and reservations for Côte Rôtie, Clifton Karachi.",
    url: "/visit",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Visit Côte Rôtie, Clifton Karachi" }],
  },
};

const faqs: FaqItem[] = [
  {
    question: "How do I reserve a table at Côte Rôtie?",
    answer:
      "Reservations are taken by phone — call +92 316 2882880 to book your table. You can also prepare your date, time, and guest details on this page and send them on WhatsApp; the restaurant confirms directly.",
  },
  {
    question: "Where is Côte Rôtie located?",
    answer:
      "Côte Rôtie is inside Alliance Française, Plot/St-1, Block 8, Kehkashan, Clifton, Karachi, Pakistan — look for the leafy terrace with white chairs and marble tables.",
  },
  {
    question: "What are the opening hours?",
    answer:
      "Monday to Thursday 12:00 PM – 11:30 PM, Friday 12:00 PM – 12:00 AM, Saturday 11:30 AM – 12:00 AM, and Sunday 11:30 AM – 11:30 PM. Brunch is served on weekends.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes — free street parking is available nearby, along with outdoor terrace seating and a wheelchair-accessible entrance and seating.",
  },
  {
    question: "Does Côte Rôtie serve brunch?",
    answer:
      "Yes, brunch runs on weekends from 11:30 AM, with dishes like brioche French toast and the French omelette with Gruyère. Weekend tables fill quickly, so calling ahead to reserve is recommended.",
  },
  {
    question: "Is Côte Rôtie good for groups and families?",
    answer:
      "Yes — Côte Rôtie is good for groups and kids, with terrace and banquet-style seating for larger tables. Call ahead so the team can prepare your table.",
  },
  {
    question: "Is there outdoor seating?",
    answer:
      "Yes — the leafy garden terrace with white chairs and marble tables is Côte Rôtie's signature setting, open for lunch, brunch, and evenings under the fairy lights.",
  },
];

export default function VisitPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      {/* 1 — Hero */}
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Visit Us</p>
          <h1>Find us in Clifton</h1>
          <p>Inside Alliance Française, Block 8 Kehkashan — with terrace seating, street parking nearby, and brunch on weekends.</p>
        </div>
      </section>

      {/* 2 — Hours + info */}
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
              Weekend brunch is popular — calling ahead to reserve is recommended.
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
              <strong>Reservations by Phone</strong>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </div>
            <div className="info-item">
              <strong>Email</strong>
              <a href={site.emailHref}>Email Us</a>
            </div>
            <div className="info-item">
              <strong>Follow</strong>
              <a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a>
              {" · "}
              <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
            </div>
            <CtaButton href={site.phoneHref} icon="call">
              Call to Reserve
            </CtaButton>
            <CtaButton href={site.mapsUrl} icon="directions" external>
              Get Directions
            </CtaButton>
          </div>
        </div>
      </section>

      {/* 3 — Getting There */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div className="img-frame">
            <Image
              src="/images/terrace-seating.jpg"
              alt="Outdoor terrace seating at Côte Rôtie"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Getting There</p>
            <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>Inside Alliance Française, Clifton</h2>
            <p className="muted" style={{ marginBottom: 14 }}>
              Côte Rôtie sits inside <strong>Alliance Française de Karachi</strong>, Plot/St-1,
              Block 8, Kehkashan, Clifton — look for the leafy terrace with white chairs and
              marble tables.
            </p>
            <p className="muted" style={{ marginBottom: 24 }}>
              Free street parking is available nearby, and the entrance and seating are
              wheelchair-accessible. Tap below for turn-by-turn directions on Google Maps.
            </p>
            <div className="hero-actions">
              <CtaButton href={site.mapsUrl} icon="directions" external>
                Get Directions
              </CtaButton>
              <CtaButton href={site.googleProfile} icon="visit" external>
                Google Business Profile
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Reserve */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="center" style={{ marginBottom: 24 }}>
            <p className="eyebrow">Reserve</p>
            <h2 style={{ fontSize: "2rem" }}>Book your table</h2>
            <p className="muted" style={{ marginTop: 10 }}>
              Call us to reserve, or choose your date, time, and guests below to prepare a
              WhatsApp message.
            </p>
          </div>
          <div className="visit-reserve-stack">
            <ReservationHelper />
          </div>
        </div>
      </section>

      {/* 5 — Private Events */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div>
            <p className="eyebrow">Private Events</p>
            <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>Group tables &amp; gatherings</h2>
            <p className="muted" style={{ marginBottom: 14 }}>
              The terrace and banquet-style seating suit family gatherings, birthdays, and
              larger tables. Côte Rôtie is good for groups and kids.
            </p>
            <p className="muted" style={{ marginBottom: 24 }}>
              Call ahead so the team can prepare your table — reservations are taken by phone.
            </p>
            <div className="hero-actions visit-stack">
              <CtaButton href={site.phoneHref} icon="call">
                Plan a Gathering
              </CtaButton>
              <CtaButton href={site.whatsappHref} icon="whatsapp" external>
                Message on WhatsApp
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

      {/* 6 — FAQ */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 26 }}>
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: "2rem" }}>Questions, answered</h2>
            <div className="rule" />
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* 7 — Find Us Online */}
      <section className="section reveal-scroll">
        <div className="container">
          <div className="find-online-card">
            <div className="center" style={{ marginBottom: 28 }}>
              <p className="eyebrow">Follow &amp; Find Us</p>
              <h2 style={{ fontSize: "2rem" }}>Find Us Online</h2>
              <div className="rule" />
              <p className="muted">Photos, reviews, hours, and directions — every Côte Rôtie profile in one place.</p>
            </div>
            <div className="online-grid">
              <a className="online-card" href={site.instagram} target="_blank" rel="noreferrer">
                <span className="online-card-ico"><InstagramIcon size={22} /></span>
                <strong>Instagram</strong>
                <span>{site.instagramHandle}</span>
              </a>
              <a className="online-card" href={site.facebook} target="_blank" rel="noreferrer">
                <span className="online-card-ico"><FacebookIcon size={22} /></span>
                <strong>Facebook</strong>
                <span>Reviews &amp; photos</span>
              </a>
              <a className="online-card" href={site.mapsUrl} target="_blank" rel="noreferrer">
                <span className="online-card-ico"><CompassIcon size={22} /></span>
                <strong>Google Maps</strong>
                <span>Directions · ★ {site.rating} · {site.reviewCountLabel} reviews</span>
              </a>
              <a className="online-card" href={site.googleProfile} target="_blank" rel="noreferrer">
                <span className="online-card-ico"><MapPinIcon size={22} /></span>
                <strong>Google Business Profile</strong>
                <span>Profile &amp; hours</span>
              </a>
              <a className="online-card" href={site.tripadvisor} target="_blank" rel="noreferrer">
                <span className="online-card-ico"><StarIcon size={22} /></span>
                <strong>TripAdvisor</strong>
                <span>Guest reviews</span>
              </a>
            </div>
            <div className="center" style={{ marginTop: 30 }}>
              <CtaButton href={site.phoneHref} icon="call">
                Call to Reserve
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
