export const site = {
  name: "Côte Rôtie",
  tagline: "Modern bistro — selection of French classics and global favorites.",
  motto: "Where passion meets purpose…",
  rating: 4.3,
  reviewCount: 2316,
  // Modern short form for all visible text (exact count stays in schema only).
  reviewCountLabel: "2K+",
  address: "Alliance Francaise, Plot/St-1, Block 8, Kehkashan, Clifton, Karachi, Pakistan",
  phoneDisplay: "+92 316 2882880",
  phoneHref: "tel:+923162882880",
  whatsappHref:
    "https://wa.me/923162882880?text=Hello%20C%C3%B4te%20R%C3%B4tie%2C%20I%20would%20like%20to%20book%20a%20table.",
  email: "coterotiekhi@gmail.com",
  emailHref: "mailto:coterotiekhi@gmail.com",
  instagram: "https://www.instagram.com/coterotiekhi/",
  instagramHandle: "@coterotiekhi",
  facebook: "https://www.facebook.com/coterotiekhi",
  tripadvisor:
    "https://www.tripadvisor.in/Restaurant_Review-g295414-d9739246-Reviews-Cote_Rotie-Karachi_Sindh_Province.html",
  // Exact links provided by Faizan (2026-12-05) — use these, never search URLs.
  mapsUrl: "https://maps.app.goo.gl/rjENZim2C9j1Zfp6A",
  googleProfile: "https://share.google/KQYKjp1yQm1ntiz4M",
  hours: [
    { day: "Monday", time: "12:00 PM – 11:30 PM" },
    { day: "Tuesday", time: "12:00 PM – 11:30 PM" },
    { day: "Wednesday", time: "12:00 PM – 11:30 PM" },
    { day: "Thursday", time: "12:00 PM – 11:30 PM" },
    { day: "Friday", time: "12:00 PM – 12:00 AM" },
    { day: "Saturday", time: "11:30 AM – 12:00 AM" },
    { day: "Sunday", time: "11:30 AM – 11:30 PM" },
  ],
  heroImage: "/images/terrace-night.jpg",
  // H9 hero slideshow (auto-rotate 5s, crossfade) — real listing photos.
  heroImages: [
    { src: "/images/terrace-night.jpg", alt: "Côte Rôtie terrace at night with fairy lights" },
    { src: "/images/terrace-day.jpg", alt: "Côte Rôtie garden terrace with white chairs and marble tables" },
    { src: "/images/interior-bicycle.jpg", alt: "Inside Côte Rôtie — counter with bicycle on the wall" },
  ],
};

export type GalleryGroup = "Terrace" | "Interior" | "Food" | "Brunch & Details";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  group: GalleryGroup;
};

/** Côte Rôtie's own photographs from its Google listing. */
export const galleryImages: GalleryImage[] = [
  { src: "/images/terrace-day.jpg", alt: "Côte Rôtie garden terrace with white chairs and marble tables", caption: "The garden terrace", group: "Terrace" },
  { src: "/images/terrace-night.jpg", alt: "Côte Rôtie terrace at night with fairy lights", caption: "Terrace evenings", group: "Terrace" },
  { src: "/images/terrace-seating.jpg", alt: "Outdoor terrace seating at Côte Rôtie", caption: "Outdoor seating", group: "Terrace" },
  { src: "/images/brick-lantern.jpg", alt: "Brick wall with lantern and plants at Côte Rôtie", caption: "The brick wall corner", group: "Terrace" },
  { src: "/images/interior-bicycle.jpg", alt: "Côte Rôtie interior counter with bicycle on the wall", caption: "Inside the bistro", group: "Interior" },
  { src: "/images/interior-counter.jpg", alt: "Interior counter and hanging bicycle decor at Côte Rôtie", caption: "The counter", group: "Interior" },
  { src: "/images/banquet.jpg", alt: "Long banquet table with string lights at Côte Rôtie", caption: "For larger tables", group: "Interior" },
  { src: "/images/interior-chairs.jpg", alt: "Cafe seating inside Côte Rôtie", caption: "Cafe seating", group: "Interior" },
  { src: "/images/steak-plate.jpg", alt: "Grilled plate served at Côte Rôtie", caption: "From the grill", group: "Food" },
  { src: "/images/shrimp-pasta.jpg", alt: "Shrimp pasta bowl at Côte Rôtie", caption: "Shrimp pasta", group: "Food" },
  { src: "/images/pizza.jpg", alt: "Mushroom cheese pizza at Côte Rôtie", caption: "Pizza, made to order", group: "Food" },
  { src: "/images/fish-chips.jpg", alt: "Fish and chips at Côte Rôtie", caption: "Fish & chips", group: "Food" },
  { src: "/images/tacos.jpg", alt: "Beef tacos at Côte Rôtie", caption: "Tacos", group: "Food" },
  { src: "/images/french-burger.jpg", alt: "CR French Burger at Côte Rôtie", caption: "CR French Burger", group: "Food" },
  { src: "/images/grilled-rice.jpg", alt: "Grilled dish with rice and salad at Côte Rôtie", caption: "Grilled, with rice & salad", group: "Food" },
  { src: "/images/salad.jpg", alt: "Fresh salad at Côte Rôtie", caption: "Fresh salads", group: "Food" },
  { src: "/images/french-toast.jpg", alt: "Brioche French toast at Côte Rôtie", caption: "Brioche French toast", group: "Brunch & Details" },
  { src: "/images/brunch-coffee.jpg", alt: "Brunch plate with coffee at Côte Rôtie", caption: "Weekend brunch", group: "Brunch & Details" },
  { src: "/images/napkin.jpg", alt: "CR branded napkin and table setting at Côte Rôtie", caption: "At the table", group: "Brunch & Details" },
  { src: "/images/menu-page.jpg", alt: "Côte Rôtie printed lunch menu", caption: "The lunch menu", group: "Brunch & Details" },
];

export const galleryGroups: GalleryGroup[] = ["Terrace", "Interior", "Food", "Brunch & Details"];
