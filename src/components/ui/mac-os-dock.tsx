'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';

export interface DockApp {
  id: string;
  name: string;
  icon: string | React.ReactNode;
  tooltip?: string;
  dividerBefore?: boolean;
}

export interface MacOSDockProps {
  apps: DockApp[];
  onAppClick: (appId: string, origin?: { x: number; y: number }) => void;
  openApps?: string[];
  className?: string;
  /** 'light' matches light desktop wallpapers; 'dark' matches the original 21st.dev glass bar */
  variant?: 'light' | 'dark';
  /** Override icon base size in px (defaults to responsive calculation) */
  baseIconSize?: number;
  /** Max cosine magnification factor on hover */
  maxScale?: number;
  /** Width of the cosine wave neighborhood in px */
  effectWidth?: number;
  /** Disable hover magnification (e.g. mobile or reduced-motion) */
  disableMagnification?: boolean;
  /** Disable click bounce (e.g. reduced-motion) */
  disableBounce?: boolean;
  /** ARIA label for the dock landmark */
  ariaLabel?: string;
}

const DIVIDER_EXTRA = 12; // total extra horizontal space taken by divider + gaps

const MacOSDock: React.FC<MacOSDockProps> = ({
  apps,
  onAppClick,
  openApps = [],
  className = '',
  variant = 'dark',
  baseIconSize: baseIconSizeProp,
  maxScale: maxScaleProp,
  effectWidth: effectWidthProp,
  disableMagnification = false,
  disableBounce = false,
  ariaLabel = 'App dock',
}) => {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const getResponsiveConfig = useCallback(() => {
    if (typeof window === 'undefined') {
      return { baseIconSize: 64, maxScale: 1.6, effectWidth: 240 };
    }
    const smallerDimension = Math.min(window.innerWidth, window.innerHeight);

    if (smallerDimension < 480) {
      return {
        baseIconSize: Math.max(40, smallerDimension * 0.08),
        maxScale: 1.4,
        effectWidth: smallerDimension * 0.4,
      };
    } else if (smallerDimension < 768) {
      return {
        baseIconSize: Math.max(48, smallerDimension * 0.07),
        maxScale: 1.5,
        effectWidth: smallerDimension * 0.35,
      };
    } else if (smallerDimension < 1024) {
      return {
        baseIconSize: Math.max(56, smallerDimension * 0.06),
        maxScale: 1.6,
        effectWidth: smallerDimension * 0.3,
      };
    } else {
      return {
        baseIconSize: Math.max(64, Math.min(80, smallerDimension * 0.05)),
        maxScale: 1.8,
        effectWidth: 300,
      };
    }
  }, []);

  const [responsiveConfig, setResponsiveConfig] = useState(getResponsiveConfig);

  useEffect(() => {
    const handleResize = () => setResponsiveConfig(getResponsiveConfig());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [getResponsiveConfig]);

  const baseIconSize = baseIconSizeProp ?? responsiveConfig.baseIconSize;
  const maxScale = disableMagnification ? 1 : (maxScaleProp ?? responsiveConfig.maxScale);
  const effectWidth = effectWidthProp ?? responsiveConfig.effectWidth;
  const minScale = 1.0;
  const baseSpacing = Math.max(8, Math.round(baseIconSize * 0.26));
  const paddingX = Math.max(10, Math.round(baseIconSize * 0.26));
  const paddingY = Math.max(10, Math.round(baseIconSize * 0.26));

  const getDividerOffsetBefore = useCallback(
    (index: number) => {
      let extra = 0;
      for (let i = 0; i <= index; i++) {
        if (apps[i]?.dividerBefore) extra += DIVIDER_EXTRA;
      }
      return extra;
    },
    [apps]
  );

  // Authentic macOS cosine-based magnification algorithm
  const calculateTargetMagnification = useCallback(
    (mousePosition: number | null) => {
      if (mousePosition === null || disableMagnification) {
        return apps.map(() => minScale);
      }

      return apps.map((_, index) => {
        const normalIconCenter =
          index * (baseIconSize + baseSpacing) +
          getDividerOffsetBefore(index) +
          baseIconSize / 2;
        const minX = mousePosition - effectWidth / 2;
        const maxX = mousePosition + effectWidth / 2;

        if (normalIconCenter < minX || normalIconCenter > maxX) {
          return minScale;
        }

        const theta = ((normalIconCenter - minX) / effectWidth) * 2 * Math.PI;
        const cappedTheta = Math.min(Math.max(theta, 0), 2 * Math.PI);
        const scaleFactor = (1 - Math.cos(cappedTheta)) / 2;

        return minScale + scaleFactor * (maxScale - minScale);
      });
    },
    [apps, baseIconSize, baseSpacing, effectWidth, maxScale, minScale, disableMagnification, getDividerOffsetBefore]
  );

  // Calculate centers dynamically as neighbors magnify and push apart
  const calculatePositions = useCallback(
    (scales: number[]) => {
      let currentX = 0;
      return scales.map((scale, index) => {
        if (apps[index]?.dividerBefore) {
          currentX += DIVIDER_EXTRA;
        }
        const scaledWidth = baseIconSize * scale;
        const centerX = currentX + scaledWidth / 2;
        currentX += scaledWidth + baseSpacing;
        return centerX;
      });
    },
    [apps, baseIconSize, baseSpacing]
  );

  const [currentScales, setCurrentScales] = useState<number[]>(() => apps.map(() => minScale));
  const [currentPositions, setCurrentPositions] = useState<number[]>(() =>
    calculatePositions(apps.map(() => minScale))
  );

  const scalesRef = useRef<number[]>(currentScales);
  const positionsRef = useRef<number[]>(currentPositions);
  const mouseXRef = useRef<number | null>(mouseX);
  const dockRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastMouseMoveTime = useRef<number>(0);

  useEffect(() => {
    mouseXRef.current = mouseX;
  }, [mouseX]);

  // Keep divider offset and position math up to date without resetting active hover wave on identical app count
  const appsSignature = apps.map((a) => `${a.id}:${a.dividerBefore ? 1 : 0}`).join('|');

  useEffect(() => {
    if (scalesRef.current.length !== apps.length) {
      const initialScales = apps.map(() => minScale);
      const initialPositions = calculatePositions(initialScales);
      scalesRef.current = initialScales;
      positionsRef.current = initialPositions;
      setCurrentScales(initialScales);
      setCurrentPositions(initialPositions);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appsSignature, baseIconSize, baseSpacing, minScale]);

  // Smooth rAF lerp loop using refs so idle frames consume zero CPU
  useEffect(() => {
    const step = () => {
      const targetScales = calculateTargetMagnification(mouseXRef.current);
      const targetPositions = calculatePositions(targetScales);
      const lerpFactor = mouseXRef.current !== null ? 0.2 : 0.14;

      let needsMore = false;

      const nextScales = scalesRef.current.map((cur, i) => {
        const target = targetScales[i] ?? minScale;
        const diff = target - cur;
        if (Math.abs(diff) > 0.002) {
          needsMore = true;
          return cur + diff * lerpFactor;
        }
        return target;
      });

      const nextPositions = positionsRef.current.map((cur, i) => {
        const target = targetPositions[i] ?? cur;
        const diff = target - cur;
        if (Math.abs(diff) > 0.1) {
          needsMore = true;
          return cur + diff * lerpFactor;
        }
        return target;
      });

      scalesRef.current = nextScales;
      positionsRef.current = nextPositions;
      setCurrentScales(nextScales);
      setCurrentPositions(nextPositions);

      if (needsMore) {
        animationFrameRef.current = requestAnimationFrame(step);
      } else {
        animationFrameRef.current = undefined;
      }
    };

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = undefined;
      }
    };
  }, [mouseX, calculateTargetMagnification, calculatePositions, minScale]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (disableMagnification) return;
      const now = performance.now();
      if (now - lastMouseMoveTime.current < 16) return;
      lastMouseMoveTime.current = now;

      if (dockRef.current) {
        const rect = dockRef.current.getBoundingClientRect();
        setMouseX(e.clientX - rect.left - paddingX);
      }
    },
    [disableMagnification, paddingX]
  );

  const handleMouseLeave = useCallback(() => {
    setMouseX(null);
    setHoveredId(null);
  }, []);

  const createBounceAnimation = (element: HTMLElement) => {
    const bounceHeight = Math.max(-10, -baseIconSize * 0.18);
    element.style.transition = 'transform 0.18s ease-out';
    element.style.transform = `translateY(${bounceHeight}px)`;
    window.setTimeout(() => {
      element.style.transform = 'translateY(0px)';
    }, 180);
  };

  const handleAppClick = (appId: string, index: number, el: HTMLButtonElement) => {
    const rect = el.getBoundingClientRect();
    const origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

    if (!disableBounce && iconRefs.current[index]) {
      const targetEl = iconRefs.current[index]!;
      const maybeGsap =
        typeof window !== 'undefined'
          ? (window as unknown as { gsap?: { to: (t: HTMLElement, v: Record<string, unknown>) => void } }).gsap
          : undefined;
      if (maybeGsap) {
        const bounceHeight =
          (scalesRef.current[index] ?? 1) > 1.3 ? -baseIconSize * 0.2 : -baseIconSize * 0.15;
        maybeGsap.to(targetEl, {
          y: bounceHeight,
          duration: 0.2,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
          transformOrigin: 'bottom center',
        });
      } else {
        createBounceAnimation(targetEl);
      }
    }

    onAppClick(appId, origin);
  };

  const contentWidth =
    currentPositions.length > 0 && currentScales.length === currentPositions.length
      ? Math.max(
          ...currentPositions.map(
            (pos, index) => pos + (baseIconSize * (currentScales[index] ?? 1)) / 2
          )
        )
      : apps.length * (baseIconSize + baseSpacing) -
        baseSpacing +
        getDividerOffsetBefore(apps.length - 1);

  const isLight = variant === 'light';

  return (
    <nav
      ref={dockRef}
      aria-label={ariaLabel}
      className={`backdrop-blur-xl select-none ${className}`}
      style={{
        width: `${contentWidth + paddingX * 2}px`,
        maxWidth: 'calc(100vw - 24px)',
        background: isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(45, 45, 45, 0.75)',
        borderRadius: '18px',
        border: isLight ? '1px solid rgba(0, 0, 0, 0.09)' : '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: isLight
          ? '0 14px 34px rgba(0, 0, 0, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.85)'
          : `0 ${Math.max(4, baseIconSize * 0.1)}px ${Math.max(16, baseIconSize * 0.4)}px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)`,
        padding: `${paddingY}px ${paddingX}px`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative"
        style={{
          height: `${baseIconSize}px`,
          width: '100%',
        }}
      >
        {apps.map((app, index) => {
          const scale = currentScales[index] ?? 1;
          const position = currentPositions[index] ?? 0;
          const scaledSize = baseIconSize * scale;
          const isOpen = openApps.includes(app.id);
          const isHovered = hoveredId === app.id;
          const tooltipText = app.tooltip ?? app.name;

          // Center divider neatly in the gap immediately before this icon
          const dividerLeft = position - scaledSize / 2 - baseSpacing / 2 - DIVIDER_EXTRA / 2;

          return (
            <React.Fragment key={app.id}>
              {app.dividerBefore && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-[4px] w-px pointer-events-none"
                  style={{
                    left: `${dividerLeft}px`,
                    height: `${Math.max(32, baseIconSize * 0.82)}px`,
                    backgroundColor: isLight
                      ? 'rgba(0, 0, 0, 0.14)'
                      : 'rgba(255, 255, 255, 0.2)',
                  }}
                />
              )}

              <button
                ref={(el) => {
                  iconRefs.current[index] = el;
                }}
                type="button"
                aria-label={app.name}
                onMouseEnter={() => setHoveredId(app.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === app.id ? null : cur))}
                onFocus={() => setHoveredId(app.id)}
                onBlur={() => setHoveredId((cur) => (cur === app.id ? null : cur))}
                onClick={(e) => handleAppClick(app.id, index, e.currentTarget)}
                className="absolute cursor-pointer flex flex-col items-center justify-end rounded-[13px] focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2"
                style={{
                  left: `${position - scaledSize / 2}px`,
                  bottom: '0px',
                  width: `${scaledSize}px`,
                  height: `${scaledSize}px`,
                  transformOrigin: 'bottom center',
                  zIndex: Math.round(scale * 10),
                }}
              >
                {isHovered && !disableMagnification && (
                  <span
                    role="tooltip"
                    className="absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#111111] text-white text-[12px] font-medium whitespace-nowrap shadow-md pointer-events-none"
                    style={{ bottom: `${scaledSize + 10}px` }}
                  >
                    {tooltipText}
                  </span>
                )}

                {typeof app.icon === 'string' ? (
                  <img
                    src={app.icon}
                    alt={app.name}
                    width={scaledSize}
                    height={scaledSize}
                    className="object-contain w-full h-full pointer-events-none"
                    style={{
                      filter: `drop-shadow(0 ${scale > 1.2 ? 4 : 2}px ${scale > 1.2 ? 8 : 4}px rgba(0,0,0,${0.12 + (scale - 1) * 0.14}))`,
                    }}
                  />
                ) : (
                  <span
                    className="w-full h-full flex items-center justify-center pointer-events-none rounded-[13px]"
                    style={{
                      filter: `drop-shadow(0 ${scale > 1.2 ? 4 : 2}px ${scale > 1.2 ? 8 : 4}px rgba(0,0,0,${0.12 + (scale - 1) * 0.14}))`,
                    }}
                  >
                    {app.icon}
                  </span>
                )}

                {/* Active / Minimized Indicator Dot */}
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
                    style={{
                      bottom: '-8px',
                      width: '5px',
                      height: '5px',
                      backgroundColor: isLight
                        ? 'rgba(34, 34, 34, 0.85)'
                        : 'rgba(255, 255, 255, 0.85)',
                    }}
                  />
                )}
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};

export default MacOSDock;
