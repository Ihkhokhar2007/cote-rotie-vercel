import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import CtaButton from "@/components/CtaButton";
import { FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/SocialIcons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Côte Rôtie home">
              <Image src="/logo.png" alt="Côte Rôtie logo" width={840} height={494} className="footer-logo-img" />
            </Link>
            <p className="footer-tagline">{site.tagline}</p>
            <p className="footer-motto">{site.motto}</p>
            <div className="footer-icon-rows">
              <div className="footer-icon-row" aria-label="Contact">
                <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}><PhoneIcon size={19} /></a>
                <a href={site.emailHref} aria-label="Email us"><MailIcon size={19} /></a>
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" aria-label="Get directions on Google Maps"><MapPinIcon size={19} /></a>
              </div>
              <div className="footer-icon-row" aria-label="Social media">
                <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Instagram"><InstagramIcon size={19} /></a>
                <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Facebook"><FacebookIcon size={19} /></a>
                <a href={site.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message on WhatsApp"><WhatsAppIcon size={19} /></a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <div className="footer-links">
              <Link href="/">Home</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/reviews">Reviews</Link>
              <Link href="/visit">Visit Us</Link>
            </div>
          </div>

          <div className="footer-col">
            <h3>Opening Hours</h3>
            <div className="footer-hours">
              {site.hours.map((h) => (
                <p key={h.day}><span>{h.day}</span><span>{h.time}</span></p>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <div className="footer-overlay">
              <Image
                src="/images/terrace-night.jpg"
                alt="Côte Rôtie terrace at night with fairy lights"
                fill
                sizes="(max-width: 900px) 100vw, 320px"
                className="footer-overlay-img"
              />
              <div className="footer-overlay-shade" aria-hidden="true" />
              <div className="footer-overlay-content">
                <h3>Visit Us</h3>
                <p>{site.address.replace(", Pakistan", "")}</p>
                <div className="footer-overlay-call">
                  <CtaButton href={site.phoneHref} icon="call" small>
                    Call to Reserve
                  </CtaButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottombar">
        <div className="container footer-bottombar-inner">
          <span>© Côte Rôtie, Clifton Karachi. All rights reserved.</span>
          <span>Brunch on weekends · Dine-in · Terrace</span>
        </div>
      </div>
    </footer>
  );
}
