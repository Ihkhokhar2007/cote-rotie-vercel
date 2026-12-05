export type MenuCategory =
  | "Starters"
  | "Salads"
  | "Sandwiches"
  | "Tartines"
  | "Mains"
  | "Pasta"
  | "Sides"
  | "Beverages"
  | "Coffee & Tea"
  | "Juices & Shakes"
  | "Breads";

export type MenuItem = {
  name: string;
  price: number | null;
  category: MenuCategory;
  description: string;
  popular?: boolean;
};

/**
 * MENU DATA — edit here to update the whole site.
 * Dishes and prices transcribed from Côte Rôtie's printed menu
 * (Lunch menu dated 29th December 2025 + Beverages page), photographed
 * on the restaurant's Google listing.
 */
export const menuItems: MenuItem[] = [
  // Starters
  { name: "Selection of Artisanal Breads", price: 500, category: "Starters", description: "" },
  { name: "Turmeric Ginger Noodle Soup", price: 700, category: "Starters", description: "" },
  { name: "Boursin Stuffed Mushrooms", price: 1850, category: "Starters", description: "" },
  { name: "Spinach & Artichoke Dip", price: 1950, category: "Starters", description: "" },
  { name: "Burrata with Cherry Tomatoes & Basil Pesto", price: 2650, category: "Starters", description: "" },
  { name: "Baked Feta with Chili & Honey", price: 1950, category: "Starters", description: "", popular: true },
  { name: "Salmon Gravlax", price: 4800, category: "Starters", description: "" },
  { name: "Sticky Mango Prawns", price: 1750, category: "Starters", description: "", popular: true },
  { name: "Chicken Fingers with French Fries", price: 1600, category: "Starters", description: "" },
  { name: "Honey Chipotle Chicken Tacos", price: 1600, category: "Starters", description: "" },
  { name: "Wagyu Sliders", price: 4450, category: "Starters", description: "" },
  { name: "Beef Carpaccio with Truffle Oil", price: 2450, category: "Starters", description: "" },
  // Salads
  { name: "Fall Harvest, Apple & Kale", price: 1550, category: "Salads", description: "" },
  { name: "Halloumi with Orange & Mint", price: 2150, category: "Salads", description: "" },
  { name: "Charred Prawn, Sweetcorn & Tomato", price: 2900, category: "Salads", description: "" },
  { name: "Dill Potato, Cucumber & Smoked Salmon", price: 3350, category: "Salads", description: "" },
  { name: "Chicken Fajita Cobb", price: 2600, category: "Salads", description: "" },
  { name: "Warm Flank Steak with Mint & Cilantro", price: 1650, category: "Salads", description: "" },
  // Sandwiches
  { name: "Halloumi & Grilled Vegetable", price: 2150, category: "Sandwiches", description: "" },
  { name: "Smoked Salmon", price: 4350, category: "Sandwiches", description: "" },
  { name: "Pesto Chicken", price: 2600, category: "Sandwiches", description: "" },
  { name: "Buttermilk Fried Chicken", price: 2250, category: "Sandwiches", description: "" },
  { name: "Screaming Eagle Beef", price: 2550, category: "Sandwiches", description: "" },
  { name: "CR French Burger", price: 4500, category: "Sandwiches", description: "The house French-style burger.", popular: true },
  { name: "Bresaola, Mozzarella, Chili", price: 4200, category: "Sandwiches", description: "" },
  { name: "Steak with Chimichurri & Caramelized Onions", price: 2750, category: "Sandwiches", description: "" },
  // Tartines
  { name: "Smoked Salmon Toast, Pickled Tomatoes", price: 2950, category: "Tartines", description: "" },
  { name: "Bresaola, Cherry Tomatoes, Mozzarella", price: 2750, category: "Tartines", description: "" },
  // Mains
  { name: "French Omelette with Gruyère Cheese", price: 1350, category: "Mains", description: "" },
  { name: "Fish & Chips", price: 2950, category: "Mains", description: "", popular: true },
  { name: "Crispy Sea Bass, Tomato Olive Salsa", price: 12500, category: "Mains", description: "" },
  { name: "Grilled Salmon with Herb Vinaigrette", price: 7650, category: "Mains", description: "" },
  { name: "Mediterranean Sole with Lemony Potatoes", price: 2550, category: "Mains", description: "" },
  { name: "Dijonnaise Grilled Chicken Breast", price: 2450, category: "Mains", description: "" },
  { name: "Feta, Spinach & Sundried Tomatoes Stuffed Chicken", price: 3350, category: "Mains", description: "" },
  { name: "Steak Montreal", price: 4350, category: "Mains", description: "", popular: true },
  // Pasta
  { name: "Brown Butter Fettuccine Alfredo", price: 3300, category: "Pasta", description: "" },
  { name: "Boursin Pasta with Roasted Tomatoes", price: 2950, category: "Pasta", description: "" },
  { name: "Linguine with Garlic, Thyme & Mushrooms", price: 2350, category: "Pasta", description: "" },
  { name: "Caramelized Leeks & Mushroom Risotto with Toasted Walnuts", price: 2350, category: "Pasta", description: "" },
  { name: "Creamy Tomato Spaghetti with Preserved Lemon", price: 2350, category: "Pasta", description: "" },
  { name: "Shrimp Scampi with Linguine", price: 3450, category: "Pasta", description: "", popular: true },
  { name: "Creamy Tomato & Crab Fettuccine", price: 3250, category: "Pasta", description: "" },
  { name: "Chicken Ricotta Meatballs with Spinach Alfredo Sauce", price: 2850, category: "Pasta", description: "" },
  { name: "South Western Chicken Parmesan Penne", price: 2650, category: "Pasta", description: "" },
  // Sides
  { name: "Onion Rings", price: 300, category: "Sides", description: "" },
  { name: "Truffle Fries", price: 1200, category: "Sides", description: "" },
  { name: "Charred Sweet Potato with Hot Honey", price: 1350, category: "Sides", description: "" },
  { name: "Street Corn Salad", price: 600, category: "Sides", description: "" },
  { name: "Grass Fed Butter Fried Potatoes", price: 1100, category: "Sides", description: "" },
  { name: "Creamed Spinach with Pearl Onions", price: 650, category: "Sides", description: "" },
  // Beverages
  { name: "House Water", price: 250, category: "Beverages", description: "" },
  { name: "Sparkling Water", price: 550, category: "Beverages", description: "" },
  { name: "Soft Drinks", price: 350, category: "Beverages", description: "Pepsi, Pepsi Zero Sugar, 7up Free, Mirinda, Coke, Coke Zero, Sprite, Pakola, Mountain Dew, Cola Next, Fizzup." },
  { name: "Club Soda / Tonic Water / Ginger Ale", price: 500, category: "Beverages", description: "" },
  { name: "B+ Naturals Kombucha", price: 950, category: "Beverages", description: "Coffee, Hibiscus, Plain." },
  { name: "B+ Naturals Artisanal Sodas", price: 950, category: "Beverages", description: "Neembu Pani, Apple, Falsa." },
  { name: "Fever Tree", price: 1050, category: "Beverages", description: "Madagascan Cola, Lemonade, Sicilian Lemonade, Mediterranean Tonic, Pink Grapefruit, Ginger Ale, Indian Tonic, Ginger Beer, Blood Orange Soda, Rhubarb & Raspberry Tonic Water." },
  // Coffee & Tea
  { name: "Mocha", price: 1650, category: "Coffee & Tea", description: "" },
  { name: "Macchiato", price: 800, category: "Coffee & Tea", description: "" },
  { name: "Americano", price: 800, category: "Coffee & Tea", description: "" },
  { name: "Espresso Martini", price: 850, category: "Coffee & Tea", description: "" },
  { name: "Frothy Iced Coffee", price: 950, category: "Coffee & Tea", description: "" },
  { name: "Iced Caramel Macchiato", price: 1100, category: "Coffee & Tea", description: "" },
  { name: "Espresso / Double Espresso", price: 650, category: "Coffee & Tea", description: "Double espresso Rs 850." },
  { name: "Iced Cinnamon Honey Latte", price: 1250, category: "Coffee & Tea", description: "" },
  { name: "Latte, Flat White, Cappuccino", price: 1250, category: "Coffee & Tea", description: "" },
  { name: "Tea", price: 250, category: "Coffee & Tea", description: "" },
  { name: "Green Tea", price: 300, category: "Coffee & Tea", description: "" },
  { name: "Jasmine Tea", price: 300, category: "Coffee & Tea", description: "" },
  { name: "Rooibos Rouge", price: 700, category: "Coffee & Tea", description: "" },
  { name: "Turmeric Latte", price: 450, category: "Coffee & Tea", description: "" },
  { name: "Iced Lemon Tea", price: 400, category: "Coffee & Tea", description: "" },
  { name: "Iced Peach Tea", price: 750, category: "Coffee & Tea", description: "" },
  { name: "Iced Cucumber Tea", price: 400, category: "Coffee & Tea", description: "" },
  { name: "Hot Chocolate", price: 1250, category: "Coffee & Tea", description: "" },
  { name: "Frozen Hot Chocolate", price: 950, category: "Coffee & Tea", description: "" },
  { name: "Mexican Hot Chocolate", price: 1250, category: "Coffee & Tea", description: "" },
  { name: "Pink Peppercorn Hot Chocolate", price: 1250, category: "Coffee & Tea", description: "" },
  // Juices & Shakes
  { name: "Mint & Apple Juice", price: 750, category: "Juices & Shakes", description: "" },
  { name: "Apple, Beetroot, Carrot Juice", price: 750, category: "Juices & Shakes", description: "" },
  { name: "Turmeric & Ginger Juice", price: 350, category: "Juices & Shakes", description: "" },
  { name: "Mango Shake", price: 650, category: "Juices & Shakes", description: "" },
  { name: "Beetroot Colada", price: 950, category: "Juices & Shakes", description: "" },
  { name: "Mango Lassi", price: 850, category: "Juices & Shakes", description: "" },
  { name: "Sweet Lassi / Namkeen Lassi", price: 300, category: "Juices & Shakes", description: "" },
  { name: "Breakfast Smoothie", price: 650, category: "Juices & Shakes", description: "Oats, banana, yogurt, almonds, dates." },
  { name: "Palm Springs Date Shake", price: 750, category: "Juices & Shakes", description: "" },
  { name: "Frozen Coconut Limeade", price: 950, category: "Juices & Shakes", description: "" },
  { name: "Pineapple, Lime, Coconut & Mint", price: 750, category: "Juices & Shakes", description: "" },
  { name: "Almond, Date & Peanut Butter Smoothie", price: 750, category: "Juices & Shakes", description: "" },
  { name: "CR Ice Cream Shake — Vanilla", price: 1200, category: "Juices & Shakes", description: "" },
  { name: "CR Ice Cream Shake — Coconut", price: 1100, category: "Juices & Shakes", description: "" },
  { name: "CR Ice Cream Shake — Chocolate", price: 1200, category: "Juices & Shakes", description: "" },
  { name: "CR Ice Cream Shake — Salted Caramel", price: 1750, category: "Juices & Shakes", description: "" },
  // Breads (takeaway)
  { name: "French Baguette", price: 180, category: "Breads", description: "Available for takeaway." },
  { name: "Onion Baguette", price: 120, category: "Breads", description: "Available for takeaway." },
  { name: "Focaccia", price: 1200, category: "Breads", description: "Caramelized onion focaccia Rs 3,000. Available for takeaway." },
  { name: "Ciabatta Loaf", price: 200, category: "Breads", description: "Available for takeaway." },
  { name: "Multi-seed Loaf", price: 800, category: "Breads", description: "Advance order." },
  { name: "Honey & Walnut Loaf", price: 1300, category: "Breads", description: "Advance order." },
  { name: "Brioche Loaf", price: 1800, category: "Breads", description: "Advance order." },
];

export const categories: Array<"All" | MenuCategory> = [
  "All",
  "Starters",
  "Salads",
  "Sandwiches",
  "Tartines",
  "Mains",
  "Pasta",
  "Sides",
  "Beverages",
  "Coffee & Tea",
  "Juices & Shakes",
  "Breads",
];

export function formatPrice(price: number | null): string {
  if (price === null) return "Price on request";
  return `Rs. ${price.toLocaleString("en-PK")}`;
}
