import { site } from "@/lib/site";
import { siteUrl } from "@/lib/seo";
import { categories, menuItems } from "@/lib/menu";

const dayMap: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

function to24h(time: string): string {
  const m = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return time;
  let h = parseInt(m[1], 10);
  const min = m[2];
  const ap = m[3].toUpperCase();
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: site.name,
    description: site.tagline,
    url: siteUrl,
    telephone: site.phoneDisplay,
    email: site.email,
    servesCuisine: ["French", "European", "Continental"],
    priceRange: "$$",
    // The restaurant takes reservations by phone (per their Instagram bio).
    acceptsReservations: true,
    menu: `${siteUrl}/menu`,
    image: `${siteUrl}/og-image.jpg`,
    logo: `${siteUrl}/logo.png`,
    hasMap: site.mapsUrl,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.8333201,
      longitude: 67.0362212,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alliance Francaise, Plot/St-1, Block 8, Kehkashan",
      addressLocality: "Clifton, Karachi",
      postalCode: "75600",
      addressCountry: "PK",
    },
    openingHoursSpecification: site.hours.map((h) => {
      const [opens, closes] = h.time.split("–").map((s) => s.trim());
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayMap[h.day],
        opens: to24h(opens),
        closes: to24h(closes),
      };
    }),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: site.reviewCount,
    },
    sameAs: [site.instagram, site.facebook, site.tripadvisor, site.mapsUrl, site.googleProfile],
  };
}

/** Menu schema built from the real dishes + prices in lib/menu.ts. */
export function menuSchema() {
  const sections = categories
    .filter((c) => c !== "All")
    .map((category) => ({
      "@type": "MenuSection",
      name: category,
      hasMenuItem: menuItems
        .filter((i) => i.category === category)
        .map((i) => ({
          "@type": "MenuItem",
          name: i.name,
          ...(i.description ? { description: i.description } : {}),
          ...(i.price !== null
            ? {
                offers: {
                  "@type": "Offer",
                  price: i.price,
                  priceCurrency: "PKR",
                },
              }
            : {}),
        })),
    }))
    .filter((s) => s.hasMenuItem.length > 0);

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Côte Rôtie Menu — Clifton, Karachi",
    url: `${siteUrl}/menu`,
    inLanguage: "en",
    hasMenuSection: sections,
  };
}

export type FaqItem = { question: string; answer: string };

/** FAQPage schema for the Visit page FAQ section. */
export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
