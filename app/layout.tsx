import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import ScrollReveal from "@/components/ScrollReveal";
import BackToTop from "@/components/BackToTop";
import { siteUrl } from "@/lib/seo";
import { restaurantSchema } from "@/lib/schema";
import "./globals.css";

// Brand fonts, self-hosted via next/font/local: Playfair Display (elegant serif
// headings, echoing the ornate CR monogram) + Montserrat (body, nav and spaced
// uppercase kickers, echoing the letterspaced "CÔTE RÔTIE" logo text).
// To swap fonts later, replace the files in app/fonts/ and these two blocks —
// the rest of the site only references --font-display / --font-body.
const display = localFont({
  src: "./fonts/playfair-var.woff2",
  weight: "500 700",
  display: "swap",
  variable: "--font-display",
});

const body = localFont({
  src: "./fonts/montserrat-var.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-body",
});

export const viewport: Viewport = {
  themeColor: "#c1272d",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Côte Rôtie — French Restaurant in Clifton, Karachi",
    template: "%s | Côte Rôtie Karachi",
  },
  description:
    "Côte Rôtie is a modern French bistro in Clifton, Karachi. French classics and global favorites, terrace dining, weekend brunch. Rated 4.3 from 2,316 Google reviews. Call to reserve.",
  keywords: [
    "Côte Rôtie",
    "French restaurant Clifton Karachi",
    "French bistro Karachi",
    "brunch Clifton Karachi",
    "steak frites Karachi",
    "terrace restaurant Karachi",
    "Alliance Francaise Karachi restaurant",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: "Côte Rôtie — French Restaurant in Clifton, Karachi",
    description:
      "Modern bistro — selection of French classics and global favorites. Terrace dining in Clifton, Karachi.",
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: "Côte Rôtie",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Côte Rôtie French bistro, Clifton Karachi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Côte Rôtie — French Restaurant in Clifton, Karachi",
    description: "French classics and global favorites, terrace dining, weekend brunch in Clifton, Karachi.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema()) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyBar />
        <BackToTop />
        <ScrollReveal />
      </body>
    </html>
  );
}
