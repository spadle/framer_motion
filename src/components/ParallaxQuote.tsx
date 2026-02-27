import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { philosophyQuote } from "../data/experience";

export default function ParallaxQuote() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const words = philosophyQuote.split(" ");

  return (
    <div ref={containerRef} className="py-32 md:py-48 px-6">
      <p className="max-w-4xl mx-auto text-2xl md:text-4xl lg:text-5xl font-extralight leading-relaxed md:leading-relaxed text-center flex flex-wrap justify-center gap-x-[0.35em] gap-y-1">
        {words.map((word, i) => (
          <Word
            key={`${word}-${i}`}
            word={word}
            index={i}
            total={words.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </p>
    </div>
  );
}

function Word({
  word,
  index,
  total,
  scrollYProgress,
}: {
  word: string;
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Each word reveals at a staggered point within 0.15–0.65 of container scroll
  const start = 0.15 + (index / total) * 0.4;
  const end = start + 0.08;

  const opacity = useTransform(scrollYProgress, [start, end], [0.08, 1]);

  // Three parallax "lanes" — alternate Y offset by index % 3
  const lane = index % 3;
  const yOffsets = [25, 15, 35];
  const y = useTransform(
    scrollYProgress,
    [start, end],
    [yOffsets[lane], 0]
  );

  // Highlight key words in amber
  const isHighlight = ["craft", "precision", "fire", "patience", "forever"].includes(
    word.toLowerCase()
  );

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block ${
        isHighlight ? "text-amber-300/90" : "text-white/90"
      }`}
    >
      {word}
    </motion.span>
  );
}
