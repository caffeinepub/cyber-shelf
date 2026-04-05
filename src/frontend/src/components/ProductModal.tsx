import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "../context/CartContext";
import { useCart } from "../context/CartContext";

function formatPrice(priceCents: bigint): string {
  return `Rs. ${(priceCents / 100n).toString()}`;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  imgSrc?: string;
}

export function ProductModal({
  product,
  isOpen,
  onClose,
  imgSrc,
}: ProductModalProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-xl p-0 overflow-hidden"
        data-ocid="products.dialog"
      >
        {/* Product image header */}
        <div
          className="flex items-center justify-center py-10 px-8"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.97 0.004 256) 0%, oklch(0.93 0.014 285) 100%)",
          }}
        >
          {imgSrc && (
            <img
              src={imgSrc}
              alt={product.name}
              className="max-w-[260px] w-full h-48 object-contain drop-shadow-lg"
            />
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <DialogHeader className="mb-4">
            <div className="flex items-start justify-between gap-4">
              <DialogTitle
                className="text-2xl font-bold leading-tight"
                style={{ color: "oklch(0.128 0.014 256)" }}
              >
                {product.name}
              </DialogTitle>
              <span
                className="text-2xl font-bold flex-shrink-0"
                style={{ color: "oklch(0.128 0.014 256)" }}
              >
                {formatPrice(product.priceCents)}
              </span>
            </div>
          </DialogHeader>

          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: "oklch(0.46 0.009 256)" }}
          >
            {product.description}
          </p>

          {/* Features list */}
          {product.features.length > 0 && (
            <div className="mb-6">
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.46 0.009 256)" }}
              >
                Key Features
              </h4>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      style={{ color: "oklch(0.52 0.18 145)" }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: "oklch(0.26 0.011 258)" }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: added
                ? "oklch(0.52 0.18 145)"
                : "oklch(0.128 0.014 256)",
              transition: "background-color 0.3s ease",
            }}
            data-ocid="products.primary_button"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added to Bag!
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
