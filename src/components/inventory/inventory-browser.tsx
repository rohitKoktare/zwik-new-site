"use client";

import { useMemo, useState } from "react";

import type { InventoryItem } from "@/data/inventory";
import { categories as allCategories } from "@/data/inventory";
import { ProductCard } from "@/components/inventory/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type InventoryBrowserProps = {
  items: InventoryItem[];
};

export function InventoryBrowser({ items }: InventoryBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          item.name,
          item.sku,
          item.collection,
          item.category,
          item.material,
          item.finish,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, items, query]);

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-3xl border border-border/70 bg-card/80 p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Inventory library
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Browse and verify every active product
            </h2>
          </div>
          <div className="w-full max-w-md">
            <Input
              aria-label="Search inventory"
              placeholder="Search by name, SKU, collection, or material"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-11 rounded-xl"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...allCategories].map((category) => (
            <Button
              key={category}
              type="button"
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="rounded-full px-4"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Showing {filteredItems.length} of {items.length} products
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <ProductCard key={item.slug} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card/60 p-10 text-center">
          <h3 className="text-lg font-semibold">No products matched</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Try another keyword or switch back to a broader category.
          </p>
        </div>
      ) : null}
    </div>
  );
}
