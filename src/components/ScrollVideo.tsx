import { useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import MenuOverlay from "./MenuOverlay";

export default function ScrollVideo() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number>(0);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const scrub = useCallback((progress: number) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    // Cancel previous pending frame
    cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      video.currentTime = progress * video.duration;
    });
  }, []);

  useMotionValueEvent(scrollYProgress, "change", scrub);

  return (
    <div ref={wrapperRef} className="relative" style={{ height: "600vh" }}>
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Loading state */}
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
              <p className="text-sm text-white/40 tracking-widest uppercase">
                Loading experience
              </p>
            </div>
          </div>
        )}

        {/* Video — never played, only scrubbed */}
        <video
          ref={videoRef}
          src="https://pub-222baf437b364cc4beccffff486e963f.r2.dev/DJI_0013_1_001.mp4"
          crossOrigin="anonymous"
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={() => setReady(true)}
          className="w-full h-full object-cover"
        />

        {/* Overlays */}
        {ready && <MenuOverlay scrollProgress={scrollYProgress} />}

        {/* Scroll hint at the very top */}
        <ScrollHint scrollProgress={scrollYProgress} />
      </div>
    </div>
  );
}

function ScrollHint({
  scrollProgress,
}: {
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollProgress, "change", (v) => {
    setVisible(v < 0.05);
  });

  if (!visible) return null;

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce pointer-events-none z-10">
      <p className="text-xs text-white/40 tracking-widest uppercase">Scroll</p>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-white/40"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </div>
  );
}
