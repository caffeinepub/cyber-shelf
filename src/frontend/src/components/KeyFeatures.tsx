import { Battery, BrainCog, Waves, Zap } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: BrainCog,
    title: "Active Noise Cancellation",
    description:
      "Advanced computational audio silences the world so you can focus on what matters most — your music.",
  },
  {
    icon: Waves,
    title: "Spatial Audio",
    description:
      "Hear music all around you with dynamic head tracking that places sound precisely in space for a theater-like experience.",
  },
  {
    icon: Battery,
    title: "All-Day Battery",
    description:
      "Up to 30 hours total listening time with the charging case, so your music never has to stop.",
  },
  {
    icon: Zap,
    title: "MagSafe Charging",
    description:
      "5 minutes of charge gives 1 hour of listen time. MagSafe and Qi2 compatible for effortless top-ups.",
  },
];

export function KeyFeatures() {
  return (
    <section
      id="features"
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.965 0.004 256)" }}
    >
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
            Why AirFlo
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight"
            style={{ color: "oklch(0.128 0.014 256)" }}
          >
            Key Features
          </h2>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border"
              style={{
                borderColor: "oklch(0.908 0.006 256)",
                boxShadow: "0 1px 4px 0 oklch(0.128 0.014 256 / 0.06)",
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.97 0.004 256) 0%, oklch(0.93 0.014 285) 100%)",
                }}
              >
                <feature.icon
                  className="w-6 h-6"
                  style={{ color: "oklch(0.26 0.011 258)" }}
                />
              </div>
              <h3
                className="font-bold text-base mb-2 leading-tight"
                style={{ color: "oklch(0.128 0.014 256)" }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.46 0.009 256)" }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
