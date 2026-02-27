import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { showcaseDishes, type ShowcaseDish } from "../data/experience";

export default function HorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

  return (
    <div ref={containerRef} className="relative" style={{ height: "250vh" }}>
      {/* Section label */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col">
        {/* Top label */}
        <div className="pt-8 md:pt-12 px-6 text-center shrink-0">
          <p className="text-xs tracking-[0.3em] uppercase text-white/30">
            Signature Collection
          </p>
        </div>

        {/* Horizontal scroll viewport */}
        <div className="flex-1 flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-6 md:gap-8 pl-[10vw]">
            {showcaseDishes.map((dish, i) => (
              <DishCard key={dish.title} dish={dish} index={i} />
            ))}
            {/* Spacer at end so last card can center */}
            <div className="shrink-0 w-[20vw]" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function DishCard({ dish, index }: { dish: ShowcaseDish; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.03, rotateY: -2 }}
      className="shrink-0 w-[75vw] md:w-[35vw] h-[60vh] md:h-[65vh] rounded-2xl overflow-hidden relative cursor-pointer group"
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${dish.gradient}`}
      />
      <div className="absolute inset-0 backdrop-blur-sm bg-white/[0.02] border border-white/10 rounded-2xl" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-8 md:p-10">
        <p className="text-xs tracking-[0.3em] uppercase text-amber-300/70 mb-2">
          {dish.subtitle}
        </p>
        <h3 className="text-2xl md:text-3xl font-extralight tracking-wide text-white/95 mb-4">
          {dish.title}
        </h3>
        <p className="text-sm md:text-base font-light leading-relaxed text-white/50 max-w-sm">
          {dish.description}
        </p>

        {/* Hover indicator */}
        <div className="mt-6 flex items-center gap-2 text-amber-300/50 group-hover:text-amber-300/80 transition-colors">
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="transform group-hover:translate-x-1 transition-transform"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
