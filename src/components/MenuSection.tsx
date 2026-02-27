import { motion, type MotionValue, useTransform } from "framer-motion";
import type { MenuCategory } from "../data/menu";

interface MenuSectionProps {
  category: MenuCategory;
  scrollProgress: MotionValue<number>;
  /** Scroll range [start, end] in which this section is visible */
  range: [number, number];
}

export default function MenuSection({
  category,
  scrollProgress,
  range,
}: MenuSectionProps) {
  const [start, end] = range;
  const mid = (start + end) / 2;

  // Fade in first half, fade out second half
  const opacity = useTransform(
    scrollProgress,
    [start, start + 0.04, mid, end - 0.02, end],
    [0, 1, 1, 1, 0]
  );

  // Subtle upward drift
  const y = useTransform(scrollProgress, [start, end], [40, -20]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="w-full max-w-2xl px-6">
        <h2 className="text-2xl md:text-4xl font-light tracking-widest uppercase text-center mb-8 text-white/90">
          {category.title}
        </h2>
        <div className="grid gap-4 md:gap-6">
          {category.items.map((item, i) => {
            // Staggered fade for each item
            const itemDelay = i * 0.03;
            const itemStart = start + itemDelay;
            const itemMid = mid + itemDelay;
            return (
              <ItemRow
                key={item.name}
                name={item.name}
                description={item.description}
                price={item.price}
                scrollProgress={scrollProgress}
                fadeRange={[itemStart, itemStart + 0.04, itemMid]}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function ItemRow({
  name,
  description,
  price,
  scrollProgress,
  fadeRange,
}: {
  name: string;
  description: string;
  price: string;
  scrollProgress: MotionValue<number>;
  fadeRange: [number, number, number];
}) {
  const opacity = useTransform(
    scrollProgress,
    [fadeRange[0], fadeRange[1], fadeRange[2]],
    [0, 1, 1]
  );
  const x = useTransform(
    scrollProgress,
    [fadeRange[0], fadeRange[1]],
    [20, 0]
  );

  return (
    <motion.div
      style={{ opacity, x }}
      className="flex justify-between items-baseline gap-4 backdrop-blur-sm bg-black/30 rounded-lg px-4 py-3 md:px-6 md:py-4 border border-white/10"
    >
      <div className="min-w-0">
        <h3 className="text-sm md:text-lg font-medium text-white/95 truncate">
          {name}
        </h3>
        <p className="text-xs md:text-sm text-white/50 truncate">{description}</p>
      </div>
      <span className="text-sm md:text-lg font-light text-amber-300/90 shrink-0">
        {price}
      </span>
    </motion.div>
  );
}
