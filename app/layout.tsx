import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Côte Rôtie — French Bistro in Clifton, Karachi",
    template: "%s | Côte Rôtie Karachi",
  },
  description:
    "Côte Rôtie is a modern French bistro in Clifton, Karachi. French classics and global favorites, terrace dining, weekend brunch. Rated 4.3 from 2,316 Google reviews. Book on WhatsApp.",
  keywords: ["Côte Rôtie", "French restaurant Karachi", "Clifton restaurant", "bistro Karachi", "brunch Karachi"],
  openGraph: {
    title: "Côte Rôtie — French Bistro in Clifton, Karachi",
    description:
      "Modern bistro — selection of French classics and global favorites. Terrace dining in Clifton, Karachi.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyBar />
      </body>
    </html>
  );
}
