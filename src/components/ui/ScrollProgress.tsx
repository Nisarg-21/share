import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/**
 * A lime hairline across the top of the viewport that tracks reading progress,
 * plus a back-to-top control that appears after the first screen. Both are
 * driven by one passive scroll listener writing a CSS variable.
 */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const k = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        bar.current?.style.setProperty("transform", `scaleX(${k})`);
        setShowTop(window.scrollY > window.innerHeight * 0.9);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[65] h-px bg-transparent">
        <div
          ref={bar}
          className="h-full origin-left bg-lime"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`group fixed bottom-6 right-5 z-[64] grid h-11 w-11 place-items-center rounded-full border border-edge-2 bg-ink-2/90 text-sage backdrop-blur transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:border-lime hover:text-accent md:bottom-8 md:right-8 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <Icon
          name="arrowDown"
          className="h-4 w-4 rotate-180 transition-transform duration-500 group-hover:-translate-y-0.5"
          strokeWidth={1.9}
        />
      </button>
    </>
  );
}
