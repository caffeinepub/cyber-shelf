import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useAllProducts } from "../hooks/useQueries";
import { ProductCard } from "./ProductCard";

// Fallback/seed products for first load
const FALLBACK_PRODUCTS = [
  {
    id: 1n,
    name: "Premium Airpods Pro 2",
    description:
      "Top-of-the-line wireless earbuds with active noise cancellation, adaptive transparency, and personalized spatial audio. Comes with a MagSafe charging case and multiple ear tip sizes for a perfect fit.",
    category: "earbuds",
    priceCents: 195000n,
    features: [
      "Active Noise Cancellation",
      "Adaptive Transparency mode",
      "Personalized Spatial Audio",
      "Up to 6 hours listening time",
      "MagSafe Charging Case",
      "IP68 dust & water resistant",
    ],
  },
  {
    id: 2n,
    name: "Cyber Transparent Earbuds",
    description:
      "Futuristic black transparent wireless earbuds with a glossy semi-transparent smoky charging case featuring a front LED display showing battery percentage. Premium tech aesthetic with immersive sound.",
    category: "earbuds",
    priceCents: 175000n,
    features: [
      "LED battery display on case",
      "Semi-transparent smoky design",
      "Futuristic premium aesthetic",
      "L/R channel indicators",
      "Deep bass sound profile",
      "Long battery life",
    ],
  },
];

export function ProductLineup() {
  const { data: products, isLoading } = useAllProducts();

  const displayProducts =
    products && products.length > 0 ? products : FALLBACK_PRODUCTS;

  return (
    <section id="products" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.008 256)" }}
          >
            Our Collection
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight"
            style={{ color: "oklch(0.128 0.014 256)" }}
          >
            Explore the Cyber Shelf Lineup
          </h2>
        </motion.div>

        {/* Product grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border overflow-hidden"
                style={{ borderColor: "oklch(0.908 0.006 256)" }}
                data-ocid="products.loading_state"
              >
                <Skeleton className="w-full h-56" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-8 w-1/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-10 flex-1" />
                    <Skeleton className="h-10 flex-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {displayProducts.map((product, index) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
