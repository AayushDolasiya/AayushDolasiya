import { motion, useReducedMotion } from "motion/react";
import { content } from "../../data/content";
import { useClock } from "../../hooks/useClock";
import { useIsMobile } from "../../hooks/useIsMobile";
import type { OriginPoint } from "../../hooks/useWindowManager";
import MacOSDock, { type DockApp } from "../ui/mac-os-dock";
import {
  DockBrowserIcon,
  DockCalendarIcon,
  DockCameraIcon,
  DockChatIcon,
  DockMailIcon,
  DockMusicIcon,
  DockNotesIcon,
  DockPhotosIcon,
  DockSettingsIcon,
  DockWorkIcon,
} from "../../icons/DesktopIcons";

export type DockAction =
  | "chat"
  | "mail"
  | "photos"
  | "music"
  | "calendar"
  | "notes"
  | "browser"
  | "camera"
  | "settings"
  | "work";

type DockProps = {
  activeKeys: Set<string>;
  onAction: (action: DockAction, origin: OriginPoint) => void;
};

export function Dock({ activeKeys, onAction }: DockProps) {
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();
  const { dayNumber, weekdayShort } = useClock();

  const allApps: (DockApp & { id: DockAction; mobileVisible?: boolean })[] = [
    { id: "chat", name: content.dock.chat.label, tooltip: content.dock.chat.tooltip, icon: <DockChatIcon />, mobileVisible: true },
    { id: "mail", name: content.dock.mail.label, tooltip: content.dock.mail.tooltip, icon: <DockMailIcon />, mobileVisible: true },
    { id: "photos", name: content.dock.photos.label, tooltip: content.dock.photos.tooltip, icon: <DockPhotosIcon />, mobileVisible: true },
    { id: "music", name: content.dock.music.label, tooltip: content.dock.music.tooltip, icon: <DockMusicIcon /> },
    {
      id: "calendar",
      name: content.dock.calendar.label,
      tooltip: content.dock.calendar.tooltip,
      icon: <DockCalendarIcon dayNumber={dayNumber} weekdayShort={weekdayShort} />,
    },
    { id: "notes", name: content.dock.notes.label, tooltip: content.dock.notes.tooltip, icon: <DockNotesIcon /> },
    { id: "browser", name: content.dock.browser.label, tooltip: content.dock.browser.tooltip, icon: <DockBrowserIcon /> },
    { id: "camera", name: content.dock.camera.label, tooltip: content.dock.camera.tooltip, icon: <DockCameraIcon /> },
    { id: "settings", name: content.dock.settings.label, tooltip: content.dock.settings.tooltip, icon: <DockSettingsIcon />, mobileVisible: true },
    {
      id: "work",
      name: content.dock.work.label,
      tooltip: content.dock.work.tooltip,
      icon: <DockWorkIcon />,
      mobileVisible: true,
      dividerBefore: !isMobile,
    },
  ];

  const apps = isMobile ? allApps.filter((a) => a.mobileVisible) : allApps;

  const handleAppClick = (appId: string, origin?: OriginPoint) => {
    const fallback: OriginPoint = origin ?? {
      x: window.innerWidth / 2,
      y: window.innerHeight - 60,
    };
    onAction(appId as DockAction, fallback);
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.36,
        delay: prefersReduced ? 0 : 0.18,
        ease: "easeOut",
      }}
      className="fixed left-1/2 -translate-x-1/2 bottom-[15px] z-[45]"
    >
      <MacOSDock
        apps={apps}
        openApps={Array.from(activeKeys)}
        onAppClick={handleAppClick}
        variant="light"
        baseIconSize={isMobile ? 46 : 54}
        maxScale={1.45}
        effectWidth={260}
        disableMagnification={isMobile || Boolean(prefersReduced)}
        disableBounce={Boolean(prefersReduced)}
      />
    </motion.div>
  );
}
