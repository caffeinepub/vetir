import { Check, Heart, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../types";

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [addState, setAddState] = useState<"idle" | "added">("idle");
  const isWishlisted = wishlist.has(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAddState("added");
    setTimeout(() => setAddState("idle"), 1500);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
        onClick={onClose}
        data-ocid="products.modal"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-white w-full max-w-3xl max-h-[90vh] overflow-auto grid grid-cols-1 md:grid-cols-2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image */}
          <div className="aspect-[3/4] md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Details */}
          <div className="p-8 flex flex-col">
            <div className="flex items-start justify-between mb-6">
              <div>
                {product.tag && (
                  <span className="vetir-label bg-foreground text-background px-3 py-1 text-[10px] inline-block mb-3">
                    {product.tag.toUpperCase()}
                  </span>
                )}
                <h2 className="vetir-heading text-2xl text-foreground">
                  {product.name}
                </h2>
                <p className="vetir-label text-muted-foreground text-[10px] mt-1">
                  {product.category === "newArrivals"
                    ? "NEW ARRIVALS"
                    : product.category.toUpperCase()}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1 hover:text-muted-foreground transition-colors"
                data-ocid="products.close_button"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-3xl font-black text-foreground mb-6">
              ${product.price}
            </p>

            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mt-auto flex flex-col gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex items-center justify-center gap-2 py-4 vetir-label text-[11px] w-full transition-all duration-300 ${
                  addState === "added"
                    ? "bg-secondary text-foreground"
                    : "bg-foreground text-background hover:bg-foreground/85"
                }`}
                data-ocid="products.confirm_button"
              >
                {addState === "added" ? (
                  <>
                    <Check size={14} /> ADDED TO BAG
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} /> ADD TO BAG — ${product.price}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="flex items-center justify-center gap-2 py-4 vetir-label text-[11px] border border-border hover:bg-accent transition-colors w-full"
                data-ocid="products.toggle"
              >
                <Heart
                  size={14}
                  className={isWishlisted ? "fill-foreground" : ""}
                />
                {isWishlisted ? "REMOVE FROM WISHLIST" : "ADD TO WISHLIST"}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
