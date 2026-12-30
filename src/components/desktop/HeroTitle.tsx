import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { content } from "../../data/content";
import { useIsMobile } from "../../hooks/useIsMobile";

/**
 * Centered Playfair Display italic hero title ("welcome to my / portfolio.").
 * Hovering any letter smoothly shifts its weight from 500 to 900 without
 * shifting horizontal layout by reserving the bold width invisibly underneath.
 */
export function HeroTitle() {
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const letters = Array.from(content.home.title);

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.48, delay: prefersReduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 -translate-x-1/2 z-[5] text-center pointer-events-none select-none w-full px-4"
      style={{
        top: isMobile ? "128px" : "34%",
      }}
    >
      <p
        className="font-sans text-[var(--muted)] tracking-[0.01em] mb-1"
        style={{
          fontSize: isMobile ? "18px" : "clamp(20px, 1.95vw, 28px)",
          lineHeight: 1.2,
          fontWeight: 400,
        }}
      >
        {content.home.eyebrow}
      </p>

      <h1
        className="font-serif-display italic text-[var(--text)] inline-flex items-baseline justify-center pointer-events-auto"
        style={{
          fontSize: isMobile ? "clamp(58px, 16vw, 84px)" : "clamp(82px, 9.8vw, 142px)",
          lineHeight: 0.96,
          letterSpacing: "-0.02em",
        }}
        aria-label={content.home.title}
      >
        {letters.map((char, idx) => {
          const isActive = hoveredIdx === idx;
          return (
            <span
              key={`${char}-${idx}`}
              onPointerEnter={() => setHoveredIdx(idx)}
              onPointerLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
              className="relative inline-block cursor-default"
            >
              {/* Invisible bold reservation prevents layout shift */}
              <span
                aria-hidden="true"
                className="invisible block"
                style={{ fontWeight: 720 }}
              >
                {char}
              </span>
              {/* Visible variable-weight letter */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center transition-[font-weight,font-variation-settings] duration-200 ease-out"
                style={{
                  fontWeight: prefersReduced ? 600 : isActive ? 900 : 500,
                  fontVariationSettings: prefersReduced
                    ? "'wght' 600"
                    : `'wght' ${isActive ? 900 : 500}`,
                }}
              >
                {char}
              </span>
            </span>
          );
        })}
      </h1>
    </motion.div>
  );
}
