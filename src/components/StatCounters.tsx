import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { stats, type Stat } from "../data/experience";

const DRAMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function StatCounters() {
  return (
    <div className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </div>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);
  const [countDone, setCountDone] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, stat.value, {
      duration: 2,
      ease: DRAMATIC_EASE,
      onUpdate(v) {
        setDisplayValue(Math.round(v));
      },
      onComplete() {
        setCountDone(true);
      },
    });

    return () => controls.stop();
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: DRAMATIC_EASE,
      }}
      className="relative flex flex-col items-center justify-center p-6 md:p-8 rounded-xl backdrop-blur-sm bg-white/[0.03] border border-white/10"
    >
      {/* Glow pulse after count completes */}
      {countDone && (
        <motion.div
          className="absolute inset-0 rounded-xl"
          initial={{ boxShadow: "0 0 0 0 rgba(251, 191, 36, 0)" }}
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(251, 191, 36, 0)",
              "0 0 30px 4px rgba(251, 191, 36, 0.15)",
              "0 0 0 0 rgba(251, 191, 36, 0)",
            ],
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      )}

      <span className="text-3xl md:text-5xl font-extralight text-white/95 tracking-tight tabular-nums">
        {stat.prefix}
        {displayValue}
        {stat.suffix}
      </span>
      <span className="mt-2 text-xs md:text-sm tracking-widest uppercase text-white/40 font-light">
        {stat.label}
      </span>
    </motion.div>
  );
}
