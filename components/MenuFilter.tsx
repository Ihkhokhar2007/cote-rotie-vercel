"use client";

import { useMemo, useState, type ComponentType } from "react";
import { categories, formatPrice, menuItems, type MenuCategory, type MenuItem } from "@/lib/menu";
import {
  BreadIcon,
  ClocheIcon,
  CoffeeIcon,
  CupIcon,
  ForkKnifeIcon,
  FriesIcon,
  GlassIcon,
  GridIcon,
  LeafIcon,
  PastaIcon,
  SandwichIcon,
  SearchIcon,
  ToastIcon,
} from "@/components/SocialIcons";

type Filter = "All" | MenuCategory;

type IconComp = ComponentType<{ className?: string; size?: number }>;

const categoryIcons: Record<Filter, IconComp> = {
  All: GridIcon,
  Starters: ClocheIcon,
  Salads: LeafIcon,
  Sandwiches: SandwichIcon,
  Tartines: ToastIcon,
  Mains: ForkKnifeIcon,
  Pasta: PastaIcon,
  Sides: FriesIcon,
  Beverages: CupIcon,
  "Coffee & Tea": CoffeeIcon,
  "Juices & Shakes": GlassIcon,
  Breads: BreadIcon,
};

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <article className="menu-item">
      <div className="menu-line">
        <h3>{item.name}</h3>
        {item.popular && <span className="badge">Popular</span>}
        <span className="price-tag">{formatPrice(item.price)}</span>
      </div>
      {item.description && <p>{item.description}</p>}
    </article>
  );
}

export default function MenuFilter() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const byCat = filter === "All" ? menuItems : menuItems.filter((i) => i.category === filter);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter(
      (i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
    );
  }, [filter, query]);

  const grouped = filter === "All" && !query.trim();

  return (
    <div>
      <form className="menu-search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="menu-search-input" className="sr-only">Search the menu</label>
        <div className="menu-search-bar">
          <span className="menu-search-ico" aria-hidden="true">
            <SearchIcon size={17} />
          </span>
          <input
            id="menu-search-input"
            type="search"
            placeholder="Search the menu… try “steak”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="menu-search-btn" aria-label="Search the menu">
            Search
          </button>
        </div>
      </form>
      <div className="filters" role="tablist" aria-label="Menu categories">
        {categories.map((c) => {
          const Icon = categoryIcons[c];
          return (
            <button
              key={c}
              className={`filter-btn${filter === c ? " active" : ""}`}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
            >
              <Icon size={15} />
              {c}
            </button>
          );
        })}
      </div>
      <p className="muted menu-count" aria-live="polite">
        {items.length} {items.length === 1 ? "dish" : "dishes"}
        {query ? ` matching “${query.trim()}”` : ""} {filter !== "All" ? `in ${filter}` : "on the menu"}
      </p>

      {items.length === 0 ? (
        <p className="muted">
          No dishes match your search. Try another word, or call us for today&apos;s selection — brunch and beverage items are available at the restaurant.
        </p>
      ) : (
        <div className="menu-card">
          {grouped ? (
            categories
              .filter((c): c is MenuCategory => c !== "All")
              .map((category) => {
                const catItems = items.filter((i) => i.category === category);
                if (catItems.length === 0) return null;
                return (
                  <div className="menu-category" key={category}>
                    <h3 className="menu-category-title">{category}</h3>
                    <div className="menu-category-rule" aria-hidden="true" />
                    <div className="menu-list">
                      {catItems.map((item) => (
                        <MenuItemRow key={item.name} item={item} />
                      ))}
                    </div>
                  </div>
                );
              })
          ) : (
            <div className="menu-list">
              {items.map((item) => (
                <MenuItemRow key={item.name} item={item} />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="note-box">
        All prices exclusive of SST. A service charge of 10% applies on groups of 4 people
        and over. Seasonal menus and daily specials are available at the restaurant —
        call us for today&apos;s selection.
      </div>
    </div>
  );
}
