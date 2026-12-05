import { site } from "@/lib/site";
import { siteUrl } from "@/lib/seo";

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
    name: site.name,
    description: site.tagline,
    url: siteUrl,
    telephone: site.phoneDisplay,
    email: site.email,
    servesCuisine: ["French", "European", "Continental"],
    priceRange: "$$",
    acceptsReservations: site.whatsappHref,
    menu: `${siteUrl}/menu`,
    image: `${siteUrl}/og-image.jpg`,
    logo: `${siteUrl}/logo-full.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alliance Francaise, Plot/St-1, Block 8, Kehkashan",
      addressLocality: "Clifton, Karachi",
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
    sameAs: [site.instagram, site.facebook, site.mapsSearch],
  };
}
