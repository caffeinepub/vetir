import { Check, Eye, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  index: number;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, index, onQuickView }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [addState, setAddState] = useState<"idle" | "added">("idle");
  const isWishlisted = wishlist.has(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAddState("added");
    setTimeout(() => setAddState("idle"), 1500);
  };

  return (
    <div className="group relative" data-ocid={`products.item.${index + 1}`}>
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[3/4] bg-secondary mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Tag */}
        {product.tag && (
          <div className="absolute top-3 left-3">
            <span className="vetir-label bg-foreground text-background px-3 py-1 text-[10px]">
              {product.tag.toUpperCase()}
            </span>
          </div>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white transition-colors"
          aria-label="Toggle wishlist"
          data-ocid={`products.toggle.${index + 1}`}
        >
          <Heart
            size={16}
            className={
              isWishlisted
                ? "fill-foreground text-foreground"
                : "text-muted-foreground"
            }
          />
        </button>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex items-center gap-2 bg-white text-foreground vetir-label px-6 py-3 text-[11px] hover:bg-white/90 transition-colors"
            data-ocid={`products.secondary_button.${index + 1}`}
          >
            <Eye size={14} />
            QUICK VIEW
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground text-sm tracking-wide">
            {product.name}
          </h3>
          <p className="font-bold text-foreground">${product.price}</p>
        </div>
        <p className="vetir-label text-muted-foreground text-[10px]">
          {product.category === "newArrivals"
            ? "NEW ARRIVALS"
            : product.category.toUpperCase()}
        </p>
      </div>

      {/* Add to Cart Button */}
      <button
        type="button"
        onClick={handleAddToCart}
        className={`w-full mt-3 flex items-center justify-center gap-2 py-3 vetir-label text-[11px] transition-all duration-300 ${
          addState === "added"
            ? "bg-secondary text-foreground"
            : "bg-foreground text-background hover:bg-foreground/85"
        }`}
        data-ocid={`products.primary_button.${index + 1}`}
      >
        {addState === "added" ? (
          <>
            <Check size={14} /> ADDED TO BAG
          </>
        ) : (
          <>
            <ShoppingBag size={14} /> ADD TO BAG
          </>
        )}
      </button>
    </div>
  );
}
