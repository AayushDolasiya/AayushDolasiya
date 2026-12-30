/* ==================== DESKTOP FILE / FOLDER ICONS (61×50 ratio) ==================== */

export function FolderIcon({ className = "w-[61px] h-[50px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fldBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#89DAFF" />
          <stop offset="100%" stopColor="#5BBDF5" />
        </linearGradient>
      </defs>
      {/* Back tab */}
      <path
        d="M3 10C3 6.686 5.686 4 9 4H22.5C24.2 4 25.8 4.72 26.9 5.98L29.6 9.02C30.4 9.9 31.5 10.4 32.7 10.4H55C58.314 10.4 61 13.086 61 16.4V42C61 45.314 58.314 48 55 48H9C5.686 48 3 45.314 3 42V10Z"
        fill="#3BA7E0"
      />
      {/* Subtle paper peek */}
      <rect x="8" y="12.5" width="48" height="8" rx="2" fill="#E8F7FF" opacity="0.85" />
      {/* Front folder flap */}
      <rect x="3" y="15" width="58" height="33" rx="6" fill="url(#fldBody)" />
      {/* Top highlight edge */}
      <path d="M9 15.6H55" stroke="#BDE9FF" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
      {/* Bottom shade */}
      <path d="M9 47.2H55" stroke="#2D96CF" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function PdfIcon({ className = "w-[46px] h-[54px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 6C5 3.79 6.79 2 9 2H30L43 15V50C43 52.21 41.21 54 39 54H9C6.79 54 5 52.21 5 50V6Z"
        fill="#FFFFFF"
        stroke="#D4D4D4"
        strokeWidth="1.2"
      />
      <path d="M30 2V13C30 14.1 30.9 15 32 15H43L30 2Z" fill="#ECECE9" />
      <rect x="11" y="12" width="12" height="12" rx="1.5" fill="#E6E6E2" />
      <path d="M11 29H35M11 33.5H31M11 38H34" stroke="#B6B6B2" strokeWidth="2" strokeLinecap="round" />
      <rect x="5" y="42" width="38" height="12" rx="0" fill="#2A2A2A" />
      <rect x="5" y="50" width="38" height="4" rx="2" fill="#2A2A2A" />
      <text
        x="24"
        y="50.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.08em"
      >
        PDF
      </text>
    </svg>
  );
}

export function TextFileIcon({ className = "w-[46px] h-[54px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 6C5 3.79 6.79 2 9 2H30L43 15V50C43 52.21 41.21 54 39 54H9C6.79 54 5 52.21 5 50V6Z"
        fill="#FFFFFF"
        stroke="#D4D4D4"
        strokeWidth="1.2"
      />
      <path d="M30 2V13C30 14.1 30.9 15 32 15H43L30 2Z" fill="#ECECE9" />
      <path
        d="M12 18H25M12 24H36M12 30H33M12 36H36M12 42H29"
        stroke="#9A9A95"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RepoFileIcon({ className = "w-[46px] h-[54px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 6C5 3.79 6.79 2 9 2H30L43 15V50C43 52.21 41.21 54 39 54H9C6.79 54 5 52.21 5 50V6Z"
        fill="#FFFFFF"
        stroke="#D4D4D4"
        strokeWidth="1.2"
      />
      <path d="M30 2V13C30 14.1 30.9 15 32 15H43L30 2Z" fill="#ECECE9" />
      <circle cx="24" cy="31" r="10.5" fill="#1E1E1E" />
      <path
        d="M20.5 31L18.5 29M27.5 31L29.5 29M24 25V37M20.5 27.5V31.5C20.5 33.4 22 34.5 24 34.5C26 34.5 27.5 33.4 27.5 31.5V27.5"
        stroke="#FFFFFF"
        strokeWidth="0"
      />
      <path
        fill="#FFFFFF"
        d="M24 23.2a7.8 7.8 0 0 0-2.46 15.2c.39.07.53-.17.53-.37v-1.33c-2.17.47-2.63-.92-2.63-.92-.35-.9-.86-1.14-.86-1.14-.71-.48.05-.47.05-.47.78.05 1.19.8 1.19.8.7 1.19 1.83.85 2.27.65.07-.5.27-.85.49-1.05-1.73-.2-3.55-.87-3.55-3.86 0-.85.3-1.55.8-2.1-.08-.2-.35-.99.08-2.06 0 0 .65-.21 2.14.8a7.46 7.46 0 0 1 3.9 0c1.49-1.01 2.14-.8 2.14-.8.43 1.07.16 1.86.08 2.06.5.55.8 1.25.8 2.1 0 3-1.83 3.66-3.57 3.85.28.24.53.72.53 1.45v2.14c0 .21.14.45.54.37A7.8 7.8 0 0 0 24 23.2Z"
      />
    </svg>
  );
}

export function LiveSiteIcon({ className = "w-[46px] h-[54px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 6C5 3.79 6.79 2 9 2H30L43 15V50C43 52.21 41.21 54 39 54H9C6.79 54 5 52.21 5 50V6Z"
        fill="#FFFFFF"
        stroke="#D4D4D4"
        strokeWidth="1.2"
      />
      <path d="M30 2V13C30 14.1 30.9 15 32 15H43L30 2Z" fill="#ECECE9" />
      <g transform="translate(24 32)">
        <circle r="11" stroke="#3078C6" strokeWidth="1.9" fill="#EDF5FD" />
        <ellipse rx="5" ry="11" stroke="#3078C6" strokeWidth="1.5" />
        <path d="M-11 0H11M-9.5 -5.5H9.5M-9.5 5.5H9.5" stroke="#3078C6" strokeWidth="1.4" />
      </g>
      {/* Shortcut arrow badge */}
      <g transform="translate(1 39)">
        <path
          d="M2 12C2 7.5 4.8 4.8 9.2 4.6V1.8L14.5 6.4L9.2 11V8.1C6.2 8.2 3.8 9.6 2 12Z"
          fill="#636363"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

export function TerminalFileIcon({ className = "w-[46px] h-[54px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 6C5 3.79 6.79 2 9 2H30L43 15V50C43 52.21 41.21 54 39 54H9C6.79 54 5 52.21 5 50V6Z"
        fill="#FFFFFF"
        stroke="#D4D4D4"
        strokeWidth="1.2"
      />
      <path d="M30 2V13C30 14.1 30.9 15 32 15H43L30 2Z" fill="#ECECE9" />
      <rect x="11" y="22" width="26" height="20" rx="4" fill="#18181A" />
      <path d="M16 28L21 32L16 36" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="23.5" y1="36" x2="31" y2="36" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function BadHairIcon({ className = "w-[58px] h-[48px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="60" height="48" rx="4" fill="#FFFFFF" stroke="#D4D4D4" strokeWidth="1.4" />
      <rect x="6" y="6" width="52" height="40" rx="2" fill="#E8ECEF" />
      {/* Playful minimalist cartoon messy-hair doodle (not a real person) */}
      <path
        d="M17 24L13 15L22 19L23 10L29 17L33 8L37 17L43 11L43 20L52 16L47 25"
        stroke="#2F2620"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#4A3C32"
      />
      <circle cx="32" cy="30" r="11" fill="#F2D1B8" stroke="#2F2620" strokeWidth="1.6" />
      <circle cx="28" cy="29" r="2.2" fill="#FFFFFF" stroke="#2F2620" strokeWidth="1.2" />
      <circle cx="36" cy="29" r="2.2" fill="#FFFFFF" stroke="#2F2620" strokeWidth="1.2" />
      <circle cx="28.3" cy="29" r="0.9" fill="#111111" />
      <circle cx="36.3" cy="29" r="0.9" fill="#111111" />
      <path d="M29 35Q32 33 35 35" stroke="#2F2620" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TrashBinIcon({ className = "w-[50px] h-[54px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 60" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="binBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DCDCD8" />
          <stop offset="45%" stopColor="#F4F4F1" />
          <stop offset="100%" stopColor="#CACAC5" />
        </linearGradient>
      </defs>
      {/* Crumpled playful paper scraps peeking out top */}
      <circle cx="19" cy="11" r="6" fill="#FFFFFF" stroke="#CFCFC9" />
      <circle cx="28" cy="9" r="6.5" fill="#F9E6A6" stroke="#DEC97E" />
      <circle cx="36" cy="11.5" r="5.5" fill="#B8E4FB" stroke="#85CBEF" />
      <path d="M16 12L23 6L30 13L38 8L41 14" stroke="#BDBDB7" strokeWidth="1.2" fill="none" />
      {/* Rim */}
      <ellipse cx="27" cy="14" rx="18" ry="4.5" fill="#EDEDEA" stroke="#BDBDB7" strokeWidth="1.3" />
      {/* Translucent tapered basket */}
      <path d="M9.5 14L13.5 52C13.8 54.6 19.7 56.5 27 56.5C34.3 56.5 40.2 54.6 40.5 52L44.5 14" fill="url(#binBody)" stroke="#BEBEB9" strokeWidth="1.2" />
      {/* Vertical ribbed lines */}
      <path d="M18 18L19.5 53M27 18.5V55M36 18L34.5 53" stroke="#C5C5C0" strokeWidth="1.1" strokeLinecap="round" />
      {/* Rim front lip */}
      <path d="M9.5 14C9.5 16.5 17.3 18.5 27 18.5C36.7 18.5 44.5 16.5 44.5 14" stroke="#B4B4AE" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

/* ==================== MENU BAR STATUS ICONS ==================== */

export function WifiIcon() {
  return (
    <svg viewBox="0 0 18 14" className="w-[16px] h-[13px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M1.8 4.4C6.1 0.8 11.9 0.8 16.2 4.4" />
      <path d="M4.4 7.4C7.2 5.1 10.8 5.1 13.6 7.4" />
      <path d="M7.1 10.3C8.2 9.4 9.8 9.4 10.9 10.3" />
      <circle cx="9" cy="12.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BluetoothIcon() {
  return (
    <svg viewBox="0 0 14 16" className="w-[12px] h-[14px]" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 4.8L10.5 11.2L7 14.5V1.5L10.5 4.8L3.5 11.2" />
    </svg>
  );
}

export function BatteryIcon() {
  return (
    <svg viewBox="0 0 24 12" className="w-[21px] h-[11px]" fill="none" aria-hidden="true">
      <rect x="0.8" y="1" width="19.5" height="10" rx="2.6" stroke="currentColor" strokeWidth="1.3" opacity="0.8" />
      <rect x="2.6" y="2.8" width="13.5" height="6.4" rx="1.2" fill="currentColor" />
      <path d="M22 4.2V7.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function SearchIcon({ className = "w-[14px] h-[14px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="7" r="4.8" />
      <path d="M10.6 10.6L14 14" />
    </svg>
  );
}

/* ==================== ORIGINAL DOCK APP ICONS (54×54 squircles) ==================== */

export function DockChatIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#2CC96B" />
      <path
        d="M15 17C12.8 17 11 18.8 11 21V31C11 33.2 12.8 35 15 35H19L17 41L25.5 35H39C41.2 35 43 33.2 43 31V21C43 18.8 41.2 17 39 17H15Z"
        fill="#FFFFFF"
      />
      <circle cx="20.5" cy="26" r="2.2" fill="#2CC96B" />
      <circle cx="27" cy="26" r="2.2" fill="#2CC96B" />
      <circle cx="33.5" cy="26" r="2.2" fill="#2CC96B" />
    </svg>
  );
}

export function DockMailIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#2F88E8" />
      <rect x="10" y="16" width="34" height="22" rx="4" fill="#FFFFFF" />
      <path d="M11.5 18L27 29.5L42.5 18" stroke="#2F88E8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="42" cy="15" r="4.5" fill="#FF6B5A" stroke="#2F88E8" strokeWidth="1.5" />
    </svg>
  );
}

export function DockPhotosIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#FFFFFF" stroke="#E2E2DE" strokeWidth="1" />
      {/* Original geometric 4-square color-tile mosaic */}
      <rect x="12" y="12" width="14" height="14" rx="5" fill="#FF6B5A" />
      <rect x="28" y="12" width="14" height="14" rx="5" fill="#FFB938" />
      <rect x="12" y="28" width="14" height="14" rx="5" fill="#46B3E6" />
      <rect x="28" y="28" width="14" height="14" rx="5" fill="#32C278" />
      <circle cx="27" cy="27" r="5" fill="#FFFFFF" />
    </svg>
  );
}

export function DockMusicIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#F24C6B" />
      <path
        d="M22 34.5V18.5L37 15V31"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="35" r="4.5" fill="#FFFFFF" />
      <circle cx="33.5" cy="31.5" r="4.5" fill="#FFFFFF" />
    </svg>
  );
}

export function DockCalendarIcon({ dayNumber, weekdayShort }: { dayNumber: string; weekdayShort: string }) {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#FFFFFF" stroke="#E2E2DE" strokeWidth="1" />
      <path d="M0 13C0 5.82 5.82 0 13 0H41C48.18 0 54 5.82 54 13V16H0V13Z" fill="#E84F3D" />
      <text
        x="27"
        y="11.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.08em"
      >
        {weekdayShort}
      </text>
      <text
        x="27"
        y="42.5"
        textAnchor="middle"
        fill="#161616"
        fontSize="24"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        {dayNumber}
      </text>
    </svg>
  );
}

export function DockNotesIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#FFFDF4" stroke="#E2DFD0" strokeWidth="1" />
      <path d="M0 13C0 5.82 5.82 0 13 0H41C48.18 0 54 5.82 54 13V15H0V13Z" fill="#F2CA4E" />
      <path d="M11 23H43M11 31H43M11 39H33" stroke="#C8C4B4" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function DockBrowserIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#1E2028" />
      <circle cx="27" cy="27" r="15" stroke="#85C7FF" strokeWidth="2.4" />
      <ellipse cx="27" cy="27" rx="7" ry="15" stroke="#85C7FF" strokeWidth="2" />
      <path d="M12.5 27H41.5M14.5 20H39.5M14.5 34H39.5" stroke="#85C7FF" strokeWidth="1.8" />
    </svg>
  );
}

export function DockCameraIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#464A54" />
      <rect x="11" y="18" width="32" height="22" rx="5" fill="#ECEEF2" />
      <path d="M20 18L22.5 13.5H31.5L34 18" fill="#ECEEF2" />
      <circle cx="27" cy="29" r="7" fill="#2A2E38" stroke="#8E96A8" strokeWidth="2" />
      <circle cx="27" cy="29" r="3" fill="#63B3FF" />
      <circle cx="37.5" cy="23" r="1.8" fill="#FF6B5A" />
    </svg>
  );
}

export function DockSettingsIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#32343A" />
      <g stroke="#E6E7EC" strokeWidth="3" strokeLinecap="round">
        <line x1="14" y1="19" x2="40" y2="19" />
        <line x1="14" y1="27" x2="40" y2="27" />
        <line x1="14" y1="35" x2="40" y2="35" />
      </g>
      <circle cx="22" cy="19" r="4" fill="#FFB938" stroke="#32343A" strokeWidth="1.5" />
      <circle cx="33" cy="27" r="4" fill="#46B3E6" stroke="#32343A" strokeWidth="1.5" />
      <circle cx="20" cy="35" r="4" fill="#32C278" stroke="#32343A" strokeWidth="1.5" />
    </svg>
  );
}

export function DockWorkIcon() {
  return (
    <svg viewBox="0 0 54 54" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="54" height="54" rx="13" fill="#F2F7FB" stroke="#DCE7F0" strokeWidth="1" />
      <g transform="translate(5 10) scale(0.69)">
        <FolderIcon className="w-[64px] h-[52px]" />
      </g>
    </svg>
  );
}
