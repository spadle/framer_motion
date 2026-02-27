import { motion } from "framer-motion";
import ParallaxQuote from "./ParallaxQuote";
import StatCounters from "./StatCounters";
import HorizontalShowcase from "./HorizontalShowcase";

export default function ExperienceSection() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pt-32 md:pt-48 text-center px-6"
      >
        <p className="text-xs tracking-[0.3em] uppercase text-amber-300/60 mb-4">
          Beyond the Menu
        </p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extralight tracking-[0.2em] uppercase text-white/90">
          The Experience
        </h2>
        <div className="mt-6 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />
      </motion.div>

      {/* Part A: Philosophy quote with parallax word reveal */}
      <ParallaxQuote />

      {/* Divider */}
      <div className="mx-auto max-w-xl h-px bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />

      {/* Part B: Animated stat counters */}
      <StatCounters />

      {/* Divider */}
      <div className="mx-auto max-w-xl h-px bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />

      {/* Part C: Horizontal scroll showcase */}
      <HorizontalShowcase />
    </section>
  );
}
