import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { content } from "../../data/content";
import { useIsMobile } from "../../hooks/useIsMobile";

type StickyNoteProps = {
  wiggleCount: number;
  broughtForward: boolean;
};

/**
 * Pale-butter sticky note (#FDF5D0, 210×210 at left 45px, top 90px) using Kalam.
 * Collapses into a small note toggle button on mobile (<768px).
 */
export function StickyNote({ wiggleCount, broughtForward }: StickyNoteProps) {
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (isMobile) {
    return (
      <div className="fixed left-4 top-[58px] z-[30]">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-[var(--sticky)] border border-[#E8DD7E] shadow-[0_6px_16px_rgba(0,0,0,0.12)] font-hand text-[14px] text-[#2B2618] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111]"
        >
          <span>{content.stickyNote.title}</span>
          <span className="text-xs opacity-70">{mobileOpen ? "×" : "▾"}</span>
        </button>

        {mobileOpen && (
          <motion.aside
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.16 }}
            className="mt-2 w-[210px] h-[210px] p-[18px] rounded-[12px] bg-[var(--sticky)] border border-[#E8DD7E] shadow-[0_14px_30px_rgba(0,0,0,0.14)] font-hand text-[#232018]"
          >
            <h2 className="text-[19px] font-bold leading-snug mb-2">{content.stickyNote.title}</h2>
            <ol className="space-y-1.5 text-[14px] leading-snug list-decimal pl-4">
              {content.stickyNote.items.map((item) => (
                <li key={item.text} className={item.done ? "line-through opacity-65" : ""}>
                  {item.text}
                </li>
              ))}
            </ol>
          </motion.aside>
        )}
      </div>
    );
  }

  return (
    <motion.aside
      key={wiggleCount}
      initial={
        wiggleCount > 0 && !prefersReduced
          ? { rotate: 0, scale: 1 }
          : prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 8 }
      }
      animate={
        wiggleCount > 0 && !prefersReduced
          ? { rotate: [0, -3.5, 3, -2, 1.2, 0], scale: [1, 1.03, 1] }
          : { opacity: 1, y: 0, rotate: 0, scale: 1 }
      }
      transition={{ duration: wiggleCount > 0 ? 0.5 : 0.35, ease: "easeOut" }}
      className="fixed rounded-[12px] border border-[#E8DD7E] bg-[var(--sticky)] shadow-[0_8px_20px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)] font-hand text-[#232018] select-none flex flex-col justify-center overflow-hidden"
      style={{
        left: "clamp(14px, 0.8vw, 24px)",
        top: "clamp(58px, 9.1svh, 88px)",
        width: "clamp(280px, 23.6vw, 456px)",
        height: "clamp(168px, 27.8svh, 266px)",
        padding: "clamp(12px, 1.4vw, 26px) clamp(16px, 1.9vw, 32px)",
        zIndex: broughtForward ? 36 : 8,
        backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(235,218,140,0.08) 100%)",
      }}
      aria-label="To do sticky note"
    >
      <h2
        className="font-bold leading-tight mb-1.5"
        style={{ fontSize: "clamp(17px, 1.45vw, 27px)" }}
      >
        {content.stickyNote.title}
      </h2>
      <ol
        className="list-decimal pl-5 space-y-[clamp(2px,0.45svh,7px)] leading-[1.26]"
        style={{ fontSize: "clamp(12.5px, 1.05vw, 19px)" }}
      >
        {content.stickyNote.items.map((item) => (
          <li key={item.text} className={item.done ? "line-through opacity-70" : ""}>
            {item.text}
          </li>
        ))}
      </ol>
    </motion.aside>
  );
}
