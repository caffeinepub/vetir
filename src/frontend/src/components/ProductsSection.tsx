import { useState } from "react";
import { PRODUCTS } from "../data/products";
import { useScrollReveal } from "../hooks/useScrollReveal";
import type { Product } from "../types";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";

const FILTERS = [
  { label: "ALL", value: "all" },
  { label: "MEN", value: "men" },
  { label: "WOMEN", value: "women" },
  { label: "NEW ARRIVALS", value: "newArrivals" },
];

export function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const { ref, isVisible } = useScrollReveal();

  const filtered =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="products"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 px-6 lg:px-10 max-w-[1400px] mx-auto"
    >
      <div
        className={`transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="vetir-label text-muted-foreground tracking-[0.3em] mb-2 block">
              EXPLORE
            </span>
            <h2 className="vetir-heading text-2xl lg:text-3xl text-foreground">
              THE COLLECTION
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-0 border border-border overflow-x-auto">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setActiveFilter(f.value)}
                className={`vetir-label text-[10px] px-4 py-2.5 whitespace-nowrap transition-all duration-200 ${
                  activeFilter === f.value
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                data-ocid="products.tab"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="products.empty_state"
          >
            <p className="vetir-label tracking-widest">NO PRODUCTS FOUND</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}
