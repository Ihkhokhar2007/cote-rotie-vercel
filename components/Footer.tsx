import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>Côte Rôtie</h3>
            <p>{site.tagline}</p>
            <p style={{ marginTop: 10 }}>{site.address}</p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              <Link href="/">Home</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/reviews">Reviews</Link>
              <Link href="/visit">Visit Us</Link>
            </div>
          </div>
          <div>
            <h3>Contact</h3>
            <div className="footer-links">
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a>
              <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a href={site.mapsSearch} target="_blank" rel="noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Côte Rôtie, Clifton Karachi. Demo / sample website prepared for pitch — prices indicative, gallery imagery illustrative.</span>
          <span>{site.motto}</span>
        </div>
      </div>
    </footer>
  );
}
