import { content } from "../../data/content";
import { useClock } from "../../hooks/useClock";
import { useIsMobile } from "../../hooks/useIsMobile";
import { BatteryIcon, BluetoothIcon, SearchIcon, WifiIcon } from "../../icons/DesktopIcons";
import { getElementCenter, type OriginPoint } from "../../hooks/useWindowManager";

type MenuBarProps = {
  onOpenContact: (origin: OriginPoint) => void;
  onOpenResume: (origin: OriginPoint) => void;
  onOpenSearch: (origin: OriginPoint) => void;
};

export function MenuBar({ onOpenContact, onOpenResume, onOpenSearch }: MenuBarProps) {
  const { dateLabel, timeLabel } = useClock();
  const isMobile = useIsMobile();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-[45px] bg-[var(--menu-bar)]/95 backdrop-blur-md border-b border-[var(--menu-border)] flex items-center justify-between px-[16px] md:px-[23px] text-[14px] text-[var(--text)] select-none"
      role="banner"
    >
      {/* Left group */}
      <div className="flex items-center gap-6 min-w-0">
        <span className="font-bold tracking-[-0.01em] truncate">
          {isMobile
            ? `${content.profile.firstName}'s Portfolio`
            : `${content.profile.name}'s Portfolio`}
        </span>

        {!isMobile && (
          <nav aria-label="Menu bar" className="flex items-center gap-5">
            <button
              type="button"
              onClick={(e) => onOpenContact(getElementCenter(e.currentTarget))}
              className="hover:text-black/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2 rounded px-1"
            >
              {content.menuBar.contactLabel}
            </button>
            <button
              type="button"
              onClick={(e) => onOpenResume(getElementCenter(e.currentTarget))}
              className="hover:text-black/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2 rounded px-1"
            >
              {content.menuBar.resumeLabel}
            </button>
          </nav>
        )}
      </div>

      {/* Right group */}
      <div className="flex items-center gap-3.5 shrink-0 text-[13.5px]">
        {!isMobile && (
          <div className="flex items-center gap-3.5 text-[#222222]">
            <WifiIcon />
            <BluetoothIcon />
            <BatteryIcon />
            <button
              type="button"
              aria-label={content.menuBar.searchLabel}
              onClick={(e) => onOpenSearch(getElementCenter(e.currentTarget))}
              className="hover:opacity-65 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111] focus-visible:outline-offset-2 rounded p-0.5"
            >
              <SearchIcon />
            </button>
          </div>
        )}
        <div className="flex items-center gap-2.5 tabular-nums font-medium">
          {!isMobile && <span>{dateLabel}</span>}
          <span>{timeLabel}</span>
        </div>
      </div>
    </header>
  );
}
