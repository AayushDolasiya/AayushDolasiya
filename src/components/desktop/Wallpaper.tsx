import React from "react";

type WallpaperProps = {
  dimmed: boolean;
  onClickEmpty: () => void;
  children: React.ReactNode;
};

/**
 * Full-viewport #F4F4F2 desktop surface with 1px #ECECEC grid every 45px.
 * Dims subtly (rgba(0,0,0,.07)) while any window is open.
 * Clicking the empty desktop closes open windows per design.md Section 4.
 */
export function Wallpaper({ dimmed, onClickEmpty, children }: WallpaperProps) {
  return (
    <div
      className="desktop-wallpaper relative w-full h-[100svh] overflow-hidden select-none"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) {
          onClickEmpty();
        }
      }}
    >
      {children}
      {/* Dim layer sitting above title/wallpaper/icons but below active windows */}
      <div
        aria-hidden="true"
        onClick={onClickEmpty}
        className="fixed inset-0 z-[15] transition-opacity duration-200"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.07)",
          opacity: dimmed ? 1 : 0,
          pointerEvents: dimmed ? "auto" : "none",
        }}
      />
    </div>
  );
}
