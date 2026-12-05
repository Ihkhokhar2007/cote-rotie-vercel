export type MenuCategory =
  | "Breakfast"
  | "Mains"
  | "Pizza & Pasta"
  | "Desserts"
  | "Beverages";

export type MenuItem = {
  name: string;
  price: number | null;
  category: MenuCategory;
  description: string;
  popular?: boolean;
};

/**
 * MENU DATA — edit here to update the whole site (WordPress-like).
 * Prices are indicative demo prices from a third-party listing.
 * Confirm final prices with the restaurant before going live.
 */
export const menuItems: MenuItem[] = [
  {
    name: "Steak Frites",
    price: 3695,
    category: "Mains",
    description: "Grilled steak with crisp frites — a bistro classic and guest favourite.",
    popular: true,
  },
  {
    name: "Prawn Linguine",
    price: 2595,
    category: "Pizza & Pasta",
    description: "Linguine tossed with prawns in a light, flavourful sauce.",
  },
  {
    name: "Wild Mushroom Linguine",
    price: 2095,
    category: "Pizza & Pasta",
    description: "Earthy wild mushrooms folded through silky linguine.",
  },
  {
    name: "Fish and Chips",
    price: 2395,
    category: "Mains",
    description: "Golden battered fish with chips and house accompaniments.",
  },
  {
    name: "Charred Prawn",
    price: 2550,
    category: "Mains",
    description: "Char-grilled prawns with a smoky finish.",
  },
  {
    name: "Chicken Fettuccine Alfredo",
    price: 2345,
    category: "Pizza & Pasta",
    description: "Creamy Alfredo fettuccine with tender chicken.",
  },
  {
    name: "Grilled Chicken with Mushroom Sauce",
    price: 2695,
    category: "Mains",
    description: "Grilled chicken served with a rich mushroom sauce.",
  },
  {
    name: "CR French Burger",
    price: 2495,
    category: "Mains",
    description: "The house French-style beef burger, served with frites.",
  },
  {
    name: "Beef Panini",
    price: 1995,
    category: "Mains",
    description: "Pressed beef panini, toasted and served warm.",
  },
  {
    name: "Club Sandwich",
    price: 1995,
    category: "Mains",
    description: "A generous club sandwich, perfect for a relaxed lunch.",
  },
  {
    name: "Chicken Pizza",
    price: 2195,
    category: "Pizza & Pasta",
    description: "Stone-baked pizza topped with seasoned chicken.",
  },
  {
    name: "Buttermilk Fried Chicken",
    price: 2295,
    category: "Mains",
    description: "Crisp buttermilk fried chicken with house sides.",
  },
  {
    name: "Fried Chicken & Waffles",
    price: 2195,
    category: "Breakfast",
    description: "A brunch favourite — crisp chicken over warm waffles.",
  },
  {
    name: "Chocolate Tart",
    price: 1095,
    category: "Desserts",
    description: "Rich chocolate tart to finish on a sweet note.",
  },
  {
    name: "Classic Cheesecake",
    price: 1195,
    category: "Desserts",
    description: "Smooth, classic cheesecake served chilled.",
  },
];

export const categories: Array<"All" | MenuCategory> = [
  "All",
  "Breakfast",
  "Mains",
  "Pizza & Pasta",
  "Desserts",
  "Beverages",
];

export function formatPrice(price: number | null): string {
  if (price === null) return "Price on request";
  return `Rs ${price.toLocaleString("en-PK")}`;
}
