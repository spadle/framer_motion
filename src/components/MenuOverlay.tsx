import { motion, type MotionValue, useTransform } from "framer-motion";
import { menu } from "../data/menu";
import MenuSection from "./MenuSection";

interface MenuOverlayProps {
  scrollProgress: MotionValue<number>;
}

/**
 * Scroll phase mapping:
 *   0.10 – 0.28 : Brand title + tagline
 *   0.28 – 0.50 : Appetizers
 *   0.50 – 0.72 : Mains
 *   0.72 – 0.92 : Desserts + CTA
 */
const PHASES = {
  brand: [0.10, 0.28] as [number, number],
  categories: [
    [0.28, 0.50],
    [0.50, 0.72],
    [0.72, 0.92],
  ] as [number, number][],
  cta: [0.85, 0.95] as [number, number],
};

export default function MenuOverlay({ scrollProgress }: MenuOverlayProps) {
  // Brand title
  const brandOpacity = useTransform(
    scrollProgress,
    [PHASES.brand[0], PHASES.brand[0] + 0.04, 0.20, PHASES.brand[1] - 0.02, PHASES.brand[1]],
    [0, 1, 1, 1, 0]
  );
  const brandY = useTransform(
    scrollProgress,
    [PHASES.brand[0], PHASES.brand[1]],
    [30, -15]
  );

  // CTA button
  const ctaOpacity = useTransform(
    scrollProgress,
    [PHASES.cta[0], PHASES.cta[0] + 0.04, PHASES.cta[1]],
    [0, 1, 1]
  );
  const ctaY = useTransform(
    scrollProgress,
    [PHASES.cta[0], PHASES.cta[1]],
    [30, 0]
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

      {/* Brand title */}
      <motion.div
        style={{ opacity: brandOpacity, y: brandY }}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      >
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-extralight tracking-[0.3em] uppercase text-white/95">
          Altitude
        </h1>
        <p className="mt-4 text-sm md:text-lg tracking-[0.2em] uppercase text-white/60 font-light">
          Rooftop Dining Experience
        </p>
        <div className="mt-8 w-16 h-px bg-white/30" />
      </motion.div>

      {/* Menu categories */}
      {menu.map((category, i) => (
        <MenuSection
          key={category.title}
          category={category}
          scrollProgress={scrollProgress}
          range={PHASES.categories[i]}
        />
      ))}

      {/* CTA */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto"
      >
        <p className="text-lg md:text-2xl font-light tracking-widest uppercase text-white/70 mb-6">
          Reserve Your Table
        </p>
        <button className="px-8 py-3 md:px-12 md:py-4 border border-amber-300/60 text-amber-300/90 tracking-widest uppercase text-sm md:text-base hover:bg-amber-300/10 transition-colors rounded-sm cursor-pointer">
          Book Now
        </button>
      </motion.div>
    </div>
  );
}
