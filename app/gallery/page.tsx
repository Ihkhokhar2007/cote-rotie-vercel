import type { Metadata } from "next";
import Image from "next/image";
import GalleryGrid from "@/components/GalleryGrid";
import CtaButton from "@/components/CtaButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Gallery | Côte Rôtie Karachi — Terrace, Interior & Plates" },
  description:
    "Step onto the Côte Rôtie terrace in Clifton, Karachi — garden seating, warm evening lights, the bistro interior, and signature French bistro dishes.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Côte Rôtie Karachi",
    description: "Terrace seating, evening lights and signature dishes at Côte Rôtie, Clifton Karachi.",
    url: "/gallery",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie terrace gallery, Clifton Karachi" }],
  },
};

export default function GalleryPage() {
  return (
    <>
      {/* 1 — Hero */}
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1>The terrace, the table, the evening light</h1>
          <p>
            The Côte Rôtie mood — leafy outdoor seating, marble tables, the bicycle on the
            interior wall, and plates made for lingering. Tap any photo to view it larger.
          </p>
        </div>
      </section>

      {/* 2 — Gallery grid */}
      <section className="section reveal-scroll">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>

      {/* 3 — Terrace evenings feature (expanded) */}
      <section className="section reveal-scroll" style={{ paddingTop: 0 }}>
        <div className="container grid-2">
          <div className="img-frame">
            <Image
              src="/images/terrace-night.jpg"
              alt="Côte Rôtie terrace at night with fairy lights"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Terrace Evenings</p>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 16 }}>When the lights come on</h2>
            <div className="rule" />
            <p className="muted" style={{ marginBottom: 14 }}>
              As the sun drops, the garden terrace turns into Clifton&apos;s calmest dining
              room — fairy lights overhead, marble tables, and French classics served under
              the open sky.
            </p>
            <p className="muted" style={{ marginBottom: 14 }}>
              Evenings are made for long dinners: steak Montreal, crispy sea bass, and a
              second coffee while the terrace settles in for the night.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              By day the same terrace hosts quiet lunches and weekend brunch from 11:30 AM —
              white chairs, marble tables, and the brick wall corner in the shade.
            </p>
            <div className="hero-actions">
              <CtaButton href="/menu" icon="menu">
                View Menu
              </CtaButton>
              <CtaButton href={site.instagram} icon="instagram" external>
                Follow on Instagram
              </CtaButton>
            </div>
          </div>
        </div>
        <div className="container" style={{ marginTop: 32 }}>
          <div className="grid-3">
            {[
              { src: "/images/terrace-day.jpg", alt: "Côte Rôtie garden terrace with white chairs and marble tables", caption: "The garden terrace" },
              { src: "/images/terrace-seating.jpg", alt: "Outdoor terrace seating at Côte Rôtie", caption: "Outdoor seating" },
              { src: "/images/brick-lantern.jpg", alt: "Brick wall with lantern and plants at Côte Rôtie", caption: "The brick wall corner" },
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

      {/* 4 — Food close-ups */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container">
          <div className="center" style={{ marginBottom: 32 }}>
            <p className="eyebrow">From the Kitchen</p>
            <h2 style={{ fontSize: "2rem" }}>Plates, up close</h2>
            <div className="rule" />
          </div>
          <div className="grid-3">
            {[
              { src: "/images/french-burger.jpg", alt: "CR French Burger at Côte Rôtie", caption: "CR French Burger" },
              { src: "/images/shrimp-pasta.jpg", alt: "Shrimp pasta bowl at Côte Rôtie", caption: "Shrimp pasta" },
              { src: "/images/steak-plate.jpg", alt: "Grilled plate served at Côte Rôtie", caption: "From the grill" },
              { src: "/images/fish-chips.jpg", alt: "Fish and chips at Côte Rôtie", caption: "Fish & chips" },
              { src: "/images/pizza.jpg", alt: "Mushroom cheese pizza at Côte Rôtie", caption: "Pizza, made to order" },
              { src: "/images/salad.jpg", alt: "Fresh salad at Côte Rôtie", caption: "Fresh salads" },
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

      {/* 5 — Brunch & details */}
      <section className="section reveal-scroll">
        <div className="container grid-2">
          <div>
            <p className="eyebrow">Brunch &amp; Details</p>
            <h2 style={{ fontSize: "2.2rem", marginBottom: 16 }}>Weekends, slowly</h2>
            <div className="rule" />
            <p className="muted" style={{ marginBottom: 14 }}>
              Weekend brunch from 11:30 AM — brioche French toast, the French omelette with
              Gruyère, fresh juices, smoothies, and coffee from the espresso bar.
            </p>
            <p className="muted" style={{ marginBottom: 26 }}>
              Small details carry the bistro: the CR napkin on marble, the printed lunch menu,
              and the bicycle on the interior wall.
            </p>
            <div className="hero-actions">
              <CtaButton href="/menu" icon="menu">
                See the Menu
              </CtaButton>
              <CtaButton href={site.phoneHref} icon="call">
                Call to Reserve
              </CtaButton>
            </div>
          </div>
          <div className="img-frame">
            <Image
              src="/images/french-toast.jpg"
              alt="Brioche French toast at Côte Rôtie"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 6 — CTA */}
      <section className="section-tight reveal-scroll signatures-band">
        <div className="container center">
          <p className="eyebrow">Visit</p>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>See it in person this week.</h2>
          <p className="lead" style={{ marginBottom: 22 }}>
            Reserve a terrace table, or get directions to Alliance Française, Clifton.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <CtaButton href={site.phoneHref} icon="call">
              Call to Reserve
            </CtaButton>
            <CtaButton href={site.mapsUrl} icon="directions" external>
              Get Directions
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
