import { motion } from "motion/react";

export function HeroSection() {
  const scrollToProducts = () => {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.95 0.004 256) 0%, oklch(0.88 0.022 285) 50%, oklch(0.87 0.028 255) 100%)",
      }}
    >
      {/* Background decorative circles */}
      <div
        className="absolute top-1/4 -left-24 w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "oklch(0.75 0.08 285)" }}
      />
      <div
        className="absolute bottom-1/4 -right-24 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ backgroundColor: "oklch(0.7 0.08 255)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border"
            style={{
              color: "oklch(0.46 0.009 256)",
              borderColor: "oklch(0.78 0.018 285)",
              backgroundColor: "oklch(0.96 0.008 285 / 0.5)",
            }}
          >
            Premium Wireless Audio
          </span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-bold uppercase tracking-tight mb-4 leading-none"
          style={{
            fontSize: "clamp(3rem, 8vw, 6.5rem)",
            color: "oklch(0.128 0.014 256)",
          }}
        >
          Cyber
          <br />
          Shelf.
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-lg md:text-xl max-w-lg mx-auto mb-8 leading-relaxed"
          style={{ color: "oklch(0.46 0.009 256)" }}
        >
          Experience music the way it was meant to be heard — with precision,
          clarity, and immersive spatial audio.
        </motion.p>

        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-4 w-full max-w-2xl"
        >
          <img
            src="/assets/generated/premium-airpods-pro-2.dim_800x800.jpg"
            alt="Premium Airpods Pro 2 — flagship wireless earbuds"
            className="w-full h-auto object-contain drop-shadow-2xl"
            loading="eager"
          />

          {/* CTA Cluster overlapping image */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          >
            <button
              type="button"
              onClick={scrollToProducts}
              className="rounded-pill px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
              style={{ backgroundColor: "oklch(0.128 0.014 256)" }}
              data-ocid="hero.primary_button"
            >
              Shop Now
            </button>
            <span
              className="text-xs font-semibold"
              style={{ color: "oklch(0.46 0.009 256)" }}
            >
              Starting at Rs. 1750
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <div
          className="w-0.5 h-8 rounded-full animate-pulse"
          style={{ backgroundColor: "oklch(0.78 0.018 285)" }}
        />
      </motion.div>
    </section>
  );
}
