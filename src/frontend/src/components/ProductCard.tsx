import { Eye, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Product } from "../context/CartContext";
import { useCart } from "../context/CartContext";
import { ProductModal } from "./ProductModal";

const PRODUCT_IMAGES: Record<string, string> = {
  "Premium Airpods Pro 2":
    "/assets/generated/premium-airpods-pro-2.dim_800x800.jpg",
  "Cyber Transparent Earbuds":
    "/assets/generated/cyber-transparent-earbuds.dim_800x800.jpg",
};

function getProductImage(name: string): string {
  for (const [key, src] of Object.entries(PRODUCT_IMAGES)) {
    if (name.toLowerCase().includes(key.toLowerCase())) return src;
  }
  // fallback: try partial matches
  if (
    name.toLowerCase().includes("pro 2") ||
    name.toLowerCase().includes("airpods")
  ) {
    return "/assets/generated/premium-airpods-pro-2.dim_800x800.jpg";
  }
  if (
    name.toLowerCase().includes("cyber") ||
    name.toLowerCase().includes("transparent")
  ) {
    return "/assets/generated/cyber-transparent-earbuds.dim_800x800.jpg";
  }
  return "/assets/generated/premium-airpods-pro-2.dim_800x800.jpg";
}

function formatPrice(priceCents: bigint): string {
  // Price stored as paise (1 Rs = 100 paise), display as Rs.
  return `Rs. ${(priceCents / 100n).toString()}`;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addToCart } = useCart();
  const [modalOpen, setModalOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const imgSrc = getProductImage(product.name);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.5,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group flex flex-col rounded-2xl bg-white border overflow-hidden transition-shadow hover:shadow-card-hover"
        style={{
          borderColor: "oklch(0.908 0.006 256)",
          boxShadow:
            "0 2px 12px 0 oklch(0.128 0.014 256 / 0.07), 0 1px 3px 0 oklch(0.128 0.014 256 / 0.05)",
        }}
        data-ocid={`products.item.${index + 1}`}
      >
        {/* Image well */}
        <div
          className="relative flex items-center justify-center p-6 pt-8 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.97 0.004 256) 0%, oklch(0.93 0.014 285) 100%)",
          }}
        >
          <img
            src={imgSrc}
            alt={product.name}
            className="w-full max-w-[220px] h-48 object-contain transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Text stack */}
        <div className="flex flex-col flex-1 p-5">
          <div className="flex-1">
            <h3
              className="font-bold text-lg mb-1.5 leading-tight"
              style={{ color: "oklch(0.128 0.014 256)" }}
            >
              {product.name}
            </h3>
            {product.features.length > 0 && (
              <p
                className="text-sm leading-snug mb-3 line-clamp-2"
                style={{ color: "oklch(0.46 0.009 256)" }}
              >
                {product.features.slice(0, 2).join(" · ")}
              </p>
            )}
            <p
              className="text-xl font-bold mb-4"
              style={{ color: "oklch(0.128 0.014 256)" }}
            >
              {formatPrice(product.priceCents)}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-1.5 text-sm font-semibold py-2.5 px-4 rounded-xl border transition-colors hover:bg-muted"
              style={{
                borderColor: "oklch(0.908 0.006 256)",
                color: "oklch(0.26 0.011 258)",
              }}
              data-ocid={`products.edit_button.${index + 1}`}
            >
              <Eye className="w-4 h-4" />
              View Details
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-1.5 text-sm font-semibold py-2.5 px-4 rounded-xl text-white transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: added
                  ? "oklch(0.52 0.18 145)"
                  : "oklch(0.128 0.014 256)",
                transition: "background-color 0.3s ease",
              }}
              data-ocid={`products.primary_button.${index + 1}`}
            >
              <ShoppingBag className="w-4 h-4" />
              {added ? "Added!" : "Add to Bag"}
            </button>
          </div>
        </div>
      </motion.article>

      <ProductModal
        product={product}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        imgSrc={imgSrc}
      />
    </>
  );
}
