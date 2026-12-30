/** Cute die-cut SVG stickers placed around the Chat window edges per design.md */

export function StarSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M24 6L29.1 17.2L41.4 18.6L32.3 26.8L34.7 39L24 32.9L13.3 39L15.7 26.8L6.6 18.6L18.9 17.2L24 6Z"
        fill="#FFE36E"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M24 6L29.1 17.2L41.4 18.6L32.3 26.8L34.7 39L24 32.9L13.3 39L15.7 26.8L6.6 18.6L18.9 17.2L24 6Z"
        fill="#FFE36E"
        stroke="#4A3C1E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="20.5" cy="24" r="1.4" fill="#4A3C1E" />
      <circle cx="27.5" cy="24" r="1.4" fill="#4A3C1E" />
      <path d="M22 27.5Q24 29.5 26 27.5" stroke="#4A3C1E" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function FlowerSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#FFFFFF" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="24"
          cy="11"
          rx="4.2"
          ry="8.5"
          transform={`rotate(${deg} 24 24)`}
          fill="#F9D5DE"
          stroke="#5A454A"
          strokeWidth="1.2"
        />
      ))}
      <circle cx="24" cy="24" r="5.5" fill="#FFE36E" stroke="#5A454A" strokeWidth="1.2" />
    </svg>
  );
}

export function SmileySticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="19" fill="#FFFFFF" />
      <circle cx="22" cy="22" r="14.5" fill="#FFE36E" stroke="#4A3C1E" strokeWidth="1.5" />
      <circle cx="17" cy="19.5" r="1.8" fill="#4A3C1E" />
      <circle cx="27" cy="19.5" r="1.8" fill="#4A3C1E" />
      <path d="M16 25.5Q22 31 28 25.5" stroke="#4A3C1E" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CoffeeSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="26" r="18" fill="#FFFFFF" />
      <path d="M19 15Q17 11 19 8M25 14Q23 10 25 7M31 15Q29 11 31 8" stroke="#A67E5D" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="24" cy="36" rx="14" ry="4" fill="#F2E4D4" stroke="#4A3628" strokeWidth="1.3" />
      <path d="M13 21H33V28C33 32.8 29 36 23 36C17 36 13 32.8 13 28V21Z" fill="#FFF7EB" stroke="#4A3628" strokeWidth="1.5" />
      <path d="M33 23.5H36C38 23.5 39 25 39 26.8C39 28.6 38 30 35.5 30H33" stroke="#4A3628" strokeWidth="1.5" fill="none" />
      <ellipse cx="23" cy="21" rx="10" ry="2.8" fill="#9E6B47" stroke="#4A3628" strokeWidth="1.2" />
    </svg>
  );
}

export function HeartSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 40" className={className} fill="none" aria-hidden="true">
      <path
        d="M22 34C22 34 7 24.5 7 14C7 9.2 10.7 6 15 6C18.1 6 20.7 7.6 22 10.1C23.3 7.6 25.9 6 29 6C33.3 6 37 9.2 37 14C37 24.5 22 34 22 34Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M22 34C22 34 7 24.5 7 14C7 9.2 10.7 6 15 6C18.1 6 20.7 7.6 22 10.1C23.3 7.6 25.9 6 29 6C33.3 6 37 9.2 37 14C37 24.5 22 34 22 34Z"
        fill="#F8C2A8"
        stroke="#5A3A2C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WashiTapeSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 74 28" className={className} fill="none" aria-hidden="true">
      <defs>
        <pattern id="washiStripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="12" height="12" fill="#FFF7EC" />
          <rect width="4" height="12" fill="#F29E82" opacity="0.85" />
          <rect x="6" width="3" height="12" fill="#9ED8E8" opacity="0.85" />
        </pattern>
      </defs>
      <path
        d="M5 4L69 4L66 10L70 15L66 20L69 24L5 24L8 19L4 14L8 9L5 4Z"
        fill="url(#washiStripes)"
        stroke="#E4DDD2"
        strokeWidth="1"
      />
    </svg>
  );
}
