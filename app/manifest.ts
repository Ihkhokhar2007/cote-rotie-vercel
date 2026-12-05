import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Côte Rôtie — French Bistro, Clifton Karachi",
    short_name: "Côte Rôtie",
    description:
      "Modern French bistro in Clifton, Karachi. Terrace dining, weekend brunch, WhatsApp reservations.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ef",
    theme_color: "#c1272d",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
