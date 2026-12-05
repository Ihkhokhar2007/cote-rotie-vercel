"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/visit", label: "Visit Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label="Côte Rôtie home">
            <span className="logo-mark" aria-hidden="true">CR</span>
            <span className="logo-text">
              <strong>Côte Rôtie</strong>
              <span>Clifton · Karachi</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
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
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a className="btn btn-primary" href={site.whatsappHref} target="_blank" rel="noreferrer">
            Book on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
