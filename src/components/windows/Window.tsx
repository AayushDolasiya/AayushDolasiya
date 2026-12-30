import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { OriginPoint } from "../../hooks/useWindowManager";
import { useIsMobile } from "../../hooks/useIsMobile";

type WindowProps = {
  id: string;
  title: string;
  titleSlot?: React.ReactNode;
  defaultX: number;
  defaultY: number;
  width: number;
  height: number | "auto";
  zIndex: number;
  maximized: boolean;
  origin: OriginPoint;
  hideTitleBarBorder?: boolean;
  titleBarClassName?: string;
  bodyClassName?: string;
  decorations?: React.ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onFocus: () => void;
  children: React.ReactNode;
};

/**
 * Single reusable desktop window component for every app/folder window.
 * - Scales smoothly from the clicked icon origin (~220ms)
 * - Draggable by the title bar on desktop
 * - Traffic light buttons: red close, yellow minimize to dock, green toggle enlarge
 * - Becomes a clean full-height sheet on mobile (<768px)
 */
export function Window({
  title,
  titleSlot,
  defaultX,
  defaultY,
  width,
  height,
  zIndex,
  maximized,
  origin,
  hideTitleBarBorder = false,
  titleBarClassName = "",
  bodyClassName = "",
  decorations,
  onClose,
  onMinimize,
  onToggleMaximize,
  onFocus,
  children,
}: WindowProps) {
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();

  // Proportionally scale desktop coordinates from 1440×810 reference frame
  const computeInitialPos = () => {
    if (typeof window === "undefined") return { x: defaultX, y: defaultY };
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.min(width, vw - 32);
    const h = height === "auto" ? 360 : Math.min(height, vh - 140);
    const sx = (defaultX / 1440) * vw;
    const sy = Math.max(54, (defaultY / 810) * vh);
    return {
      x: Math.max(12, Math.min(vw - w - 12, Math.round(sx))),
      y: Math.max(54, Math.min(vh - h - 104, Math.round(sy))),
    };
  };

  const [pos, setPos] = useState<{ x: number; y: number }>(() => computeInitialPos());
  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
  } | null>(null);

  const handleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || maximized || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseX: pos.x,
      baseY: pos.y,
    };
  };

  const handleBarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current || dragState.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setPos({
      x: Math.max(8, Math.min(vw - 160, dragState.current.baseX + dx)),
      y: Math.max(46, Math.min(vh - 120, dragState.current.baseY + dy)),
    });
  };

  const handleBarPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragState.current?.pointerId === e.pointerId) {
      dragState.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  // Compute scale-origin offset relative to window center
  const targetWidth = maximized
    ? typeof window !== "undefined"
      ? Math.min(window.innerWidth - 48, 1080)
      : width
    : width;
  const targetHeight = maximized
    ? typeof window !== "undefined"
      ? window.innerHeight - 160
      : 600
    : height;

  const winX = maximized
    ? typeof window !== "undefined"
      ? Math.round((window.innerWidth - targetWidth) / 2)
      : 180
    : pos.x;
  const winY = maximized ? 62 : pos.y;

  const originDx = origin.x - (winX + targetWidth / 2);
  const originDy = origin.y - (winY + (typeof targetHeight === "number" ? targetHeight / 2 : 180));

  if (isMobile) {
    return (
      <motion.section
        role="dialog"
        aria-label={title}
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: prefersReduced ? 0 : 0.2, ease: "easeOut" }}
        style={{ zIndex }}
        onPointerDown={onFocus}
        className="fixed inset-x-0 top-[45px] bottom-0 bg-[var(--window-bg)] border-t border-[var(--window-border)] flex flex-col shadow-[0_-12px_36px_rgba(0,0,0,0.16)]"
      >
        <div className="shrink-0 h-[50px] px-4 bg-[var(--title-bar)] border-b border-[var(--window-border)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-label={`Close ${title}`}
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-black/[0.06] text-[var(--text)] flex items-center justify-center text-lg leading-none cursor-pointer"
            >
              ×
            </button>
            <div className="font-semibold text-[15px] text-[var(--text)] truncate">
              {titleSlot ?? title}
            </div>
          </div>
        </div>
        <div className={`flex-1 overflow-y-auto pb-24 ${bodyClassName}`}>{children}</div>
      </motion.section>
    );
  }

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.25, x: originDx, y: originDy }
      }
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      exit={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.25, x: originDx, y: originDy }
      }
      transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{
        left: `${winX}px`,
        top: `${winY}px`,
        width: `${targetWidth}px`,
        height: typeof targetHeight === "number" ? `${targetHeight}px` : "auto",
        maxWidth: "calc(100vw - 24px)",
        maxHeight: "calc(100svh - 140px)",
        zIndex,
        boxShadow: "var(--window-shadow)",
      }}
      onPointerDown={onFocus}
      className="fixed rounded-[12px] bg-[var(--window-bg)] border border-[var(--window-border)] flex flex-col overflow-visible"
    >
      {/* Decorative stickers outside window bounds (used by Chat) */}
      {decorations}

      <div className="flex flex-col w-full h-full rounded-[12px] overflow-hidden">
        {/* Title bar */}
        <div
          onPointerDown={handleBarPointerDown}
          onPointerMove={handleBarPointerMove}
          onPointerUp={handleBarPointerUp}
          onDoubleClick={onToggleMaximize}
          className={`shrink-0 h-[40px] px-3.5 bg-[var(--title-bar)] flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing select-none ${
            hideTitleBarBorder ? "" : "border-b border-[#E3E3E0]"
          } ${titleBarClassName}`}
        >
          {/* Traffic lights (12px dots) */}
          <div className="flex items-center gap-[8px] shrink-0">
            <button
              type="button"
              aria-label={`Close ${title}`}
              onClick={onClose}
              className="w-[12px] h-[12px] rounded-full bg-[#FF5F57] border border-[#E0443E] hover:brightness-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2"
            />
            <button
              type="button"
              aria-label={`Minimize ${title}`}
              onClick={onMinimize}
              className="w-[12px] h-[12px] rounded-full bg-[#FEBC2E] border border-[#DEA123] hover:brightness-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2"
            />
            <button
              type="button"
              aria-label={`Toggle enlarge ${title}`}
              onClick={onToggleMaximize}
              className="w-[12px] h-[12px] rounded-full bg-[#28C840] border border-[#1AAB29] hover:brightness-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2"
            />
          </div>

          {/* Title content */}
          <div className="flex-1 flex items-center justify-center min-w-0 text-[13.5px] font-semibold text-[#222222]">
            {titleSlot ?? <span className="truncate">{title}</span>}
          </div>

          {/* Spacer matching traffic lights for true centering */}
          <div className="w-[52px] shrink-0" aria-hidden="true" />
        </div>

        {/* Body */}
        <div className={`flex-1 min-h-0 overflow-y-auto bg-[var(--window-bg)] ${bodyClassName}`}>
          {children}
        </div>
      </div>
    </motion.section>
  );
}
