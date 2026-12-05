"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/SocialIcons";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/visit", label: "Visit Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span className="top-bar-left">
            <MapPinIcon /> Clifton, Karachi · Open today from 12:00 PM
          </span>
          <span className="top-bar-social">
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Instagram"><InstagramIcon /></a>
            <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Côte Rôtie on Facebook"><FacebookIcon /></a>
            <a href={site.mapsSearch} target="_blank" rel="noreferrer" aria-label="Get directions on Google Maps"><MapPinIcon /></a>
            <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}><PhoneIcon /></a>
            <a href={site.whatsappHref} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"><WhatsAppIcon /></a>
          </span>
        </div>
      </div>
      <div className="container">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label="Côte Rôtie home">
            <Image src="/logo-mark.png" alt="Côte Rôtie logo" width={74} height={44} className="logo-img" priority />
            <span className="logo-text">
              <strong>Côte Rôtie</strong>
              <span>Clifton · Karachi</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : undefined} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <a className="btn btn-outline btn-sm" href={site.phoneHref}>Call</a>
            <a className="btn btn-primary btn-sm" href={site.whatsappHref} target="_blank" rel="noreferrer">
              Book on WhatsApp
            </a>
            <button
              className="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              ☰
            </button>
          </div>
        </div>
        <nav className={`mobile-nav${open ? " open" : ""}`} aria-label="Mobile navigation">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a className="btn btn-primary" href={site.whatsappHref} target="_blank" rel="noreferrer">
            Book on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
