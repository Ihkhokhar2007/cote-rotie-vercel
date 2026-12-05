import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/SocialIcons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-logo-card" aria-label="Côte Rôtie home">
              <Image src="/logo.png" alt="Côte Rôtie logo" width={840} height={494} className="footer-logo-img" />
              <span className="footer-logo-name">C Ô T E&nbsp;&nbsp;R Ô T I E</span>
            </Link>
            <p style={{ marginTop: 16 }}>{site.tagline}</p>
            <p style={{ marginTop: 10 }}>{site.address}</p>
            <div className="footer-social" aria-label="Social links">
              <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Instagram"><InstagramIcon size={18} /></a>
              <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Facebook"><FacebookIcon size={18} /></a>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" aria-label="Get directions on Google Maps"><MapPinIcon size={18} /></a>
              <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}><PhoneIcon size={18} /></a>
              <a href={site.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message on WhatsApp"><WhatsAppIcon size={18} /></a>
            </div>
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
              <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a>
              <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a>
              <a href={site.googleProfile} target="_blank" rel="noreferrer">Google Profile &amp; Reviews</a>
            </div>
          </div>
          <div>
            <h3>Opening Hours</h3>
            <div className="footer-hours">
              {site.hours.map((h) => (
                <p key={h.day}><span>{h.day}</span><span>{h.time}</span></p>
              ))}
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
