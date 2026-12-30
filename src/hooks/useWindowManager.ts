import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type OriginPoint = { x: number; y: number };

export type WindowId =
  | "aboutme"
  | "photo-1"
  | "photo-2"
  | "music"
  | "chat"
  | "finder-project-1"
  | "finder-project-2"
  | "finder-project-3"
  | "trash"
  | "work"
  | "contact"
  | "skills"
  | "availability"
  | "resume-info"
  | "search"
  | `tldr-${string}`
  | `joke-${string}`;

export type WindowState = {
  id: WindowId;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  origin: OriginPoint;
  dockKey?: string;
};

export function getElementCenter(el: EventTarget | HTMLElement | null): OriginPoint {
  if (el && el instanceof HTMLElement) {
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return {
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 720,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 405,
  };
}

export function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const zCounter = useRef(20);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const openWindow = useCallback(
    (id: WindowId, origin?: OriginPoint, dockKey?: string) => {
      const nextZ = ++zCounter.current;
      const fallbackOrigin: OriginPoint = origin ?? {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      };
      setWindows((prev) => {
        const exists = prev.find((w) => w.id === id);
        if (exists) {
          return prev.map((w) =>
            w.id === id
              ? { ...w, zIndex: nextZ, minimized: false, origin: fallbackOrigin, dockKey: dockKey ?? w.dockKey }
              : w
          );
        }
        return [
          ...prev,
          { id, zIndex: nextZ, minimized: false, maximized: false, origin: fallbackOrigin, dockKey },
        ];
      });
    },
    []
  );

  const openSequence = useCallback(
    (items: { id: WindowId; dockKey?: string }[], origin?: OriginPoint, delayMs = 80) => {
      items.forEach((item, index) => {
        const t = window.setTimeout(() => {
          openWindow(item.id, origin, item.dockKey);
        }, index * delayMs);
        timersRef.current.push(t);
      });
    },
    [openWindow]
  );

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const closeAll = useCallback(() => {
    setWindows([]);
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    const nextZ = ++zCounter.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w))
    );
  }, []);

  const toggleMinimize = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: !w.minimized } : w))
    );
  }, []);

  const toggleMaximize = useCallback((id: WindowId) => {
    const nextZ = ++zCounter.current;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized, zIndex: nextZ } : w
      )
    );
  }, []);

  const visibleWindows = useMemo(
    () => windows.filter((w) => !w.minimized),
    [windows]
  );

  const topWindowId = useMemo(() => {
    if (visibleWindows.length === 0) return null;
    return visibleWindows.reduce((best, cur) =>
      cur.zIndex > best.zIndex ? cur : best
    ).id;
  }, [visibleWindows]);

  const closeTopWindow = useCallback(() => {
    if (topWindowId) {
      closeWindow(topWindowId);
    }
  }, [topWindowId, closeWindow]);

  const openOrRestore = useCallback(
    (id: WindowId, origin?: OriginPoint, dockKey?: string) => {
      const nextZ = ++zCounter.current;
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id);
        if (existing) {
          return prev.map((w) =>
            w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w
          );
        }
        return [
          ...prev,
          {
            id,
            zIndex: nextZ,
            minimized: false,
            maximized: false,
            origin: origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 },
            dockKey,
          },
        ];
      });
    },
    []
  );

  const hasOpenWindow = visibleWindows.length > 0;

  return {
    windows,
    visibleWindows,
    topWindowId,
    hasOpenWindow,
    openWindow,
    openOrRestore,
    openSequence,
    closeWindow,
    closeAll,
    closeTopWindow,
    focusWindow,
    toggleMinimize,
    toggleMaximize,
  };
}
