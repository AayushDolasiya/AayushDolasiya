import React, { useRef, useState } from "react";
import type { OriginPoint } from "../../hooks/useWindowManager";

type DesktopIconProps = {
  id: string;
  label: string;
  icon: React.ReactNode;
  selected: boolean;
  onSelect: () => void;
  onOpen: (origin: OriginPoint) => void;
  // Absolute positioning on desktop (ignored on mobile grid)
  desktopStyle?: React.CSSProperties;
  isMobile?: boolean;
};

/**
 * Real keyboard-accessible button for desktop icons.
 * Click opens; dragging more than 5px moves the icon inside the desktop and does NOT open.
 */
export function DesktopIcon({
  label,
  icon,
  selected,
  onSelect,
  onOpen,
  desktopStyle,
  isMobile = false,
}: DesktopIconProps) {
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isMobile || e.button !== 0) return;
    onSelect();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseX: dragOffset.x,
      baseY: dragOffset.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current?.active || dragRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 5) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved) {
      setDragOffset({
        x: dragRef.current.baseX + dx,
        y: dragRef.current.baseY + dy,
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current?.active || dragRef.current.pointerId !== e.pointerId) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!wasMoved) {
      const rect = e.currentTarget.getBoundingClientRect();
      onOpen({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
      const rect = e.currentTarget.getBoundingClientRect();
      onOpen({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onSelect();
    onOpen({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={
        isMobile
          ? undefined
          : {
              ...desktopStyle,
              transform: `translate(-50%, -50%) translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)`,
            }
      }
      className={`group flex flex-col items-center gap-1.5 rounded-lg p-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8] focus-visible:outline-offset-2 ${
        isMobile
          ? "w-full hover:bg-black/[0.04]"
          : "fixed z-[10] w-[96px] touch-none hover:bg-black/[0.04]"
      }`}
    >
      <span className="w-[61px] h-[50px] flex items-center justify-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.12)]">
        {icon}
      </span>
      <span
        className={`text-[13px] leading-tight font-medium px-2 py-0.5 rounded-[5px] text-center whitespace-nowrap transition-colors ${
          selected
            ? "bg-[#1A73E8] text-white"
            : "text-[var(--text)]"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
