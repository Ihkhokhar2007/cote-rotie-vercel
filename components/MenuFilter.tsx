"use client";

import { useState } from "react";
import { categories, formatPrice, menuItems, type MenuCategory } from "@/lib/menu";

type Filter = "All" | MenuCategory;

export default function MenuFilter() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = filter === "All" ? menuItems : menuItems.filter((i) => i.category === filter);

  return (
    <div>
      <div className="filters" role="tablist" aria-label="Menu categories">
        {categories.map((c) => (
          <button
            key={c}
            className={`filter-btn${filter === c ? " active" : ""}`}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
          >
            {c}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="muted">More items in this category are available at the restaurant. Please call for today&apos;s selection.</p>
      ) : (
        <div className="menu-list">
          {items.map((item) => (
            <article className="menu-item" key={item.name}>
              <div className="menu-line">
                <h3>{item.name}</h3>
                {item.popular && <span className="badge">Popular</span>}
                <span className="menu-dots" aria-hidden="true" />
                <span className="price-tag">{formatPrice(item.price)}</span>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      )}

      <div className="note-box">
        Prices shown are indicative demo prices and may change. Please confirm the current menu and prices
        when you call or message us. Full menu, including brunch and beverages, is available at the restaurant.
      </div>
    </div>
  );
}
