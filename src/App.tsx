import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import {
  content,
  isBracketPlaceholder,
  type ProjectData,
  type TrashFile,
} from "./data/content";
import { useIsMobile } from "./hooks/useIsMobile";
import {
  useWindowManager,
  type OriginPoint,
  type WindowId,
} from "./hooks/useWindowManager";
import { MenuBar } from "./components/desktop/MenuBar";
import { Wallpaper } from "./components/desktop/Wallpaper";
import { HeroTitle } from "./components/desktop/HeroTitle";
import { StickyNote } from "./components/desktop/StickyNote";
import { DesktopIcon } from "./components/desktop/DesktopIcon";
import { Dock, type DockAction } from "./components/desktop/Dock";
import { Window } from "./components/windows/Window";
import {
  AboutMeBody,
  MusicPlayerBody,
  PhotoBody,
} from "./components/windows/AboutWindows";
import {
  ChatStickers,
  ChatTitleSlot,
  ChatWindowBody,
} from "./components/windows/ChatWindow";
import {
  FinderWindowBody,
  sidebarToWindowId,
} from "./components/windows/FinderWindow";
import {
  TrashTitleSlot,
  TrashWindowBody,
} from "./components/windows/TrashWindow";
import {
  AvailabilityWindowBody,
  ContactWindowBody,
  JokeWindowBody,
  ResumeInfoBody,
  SearchWindowBody,
  SkillsWindowBody,
  TldrWindowBody,
  WorkWindowBody,
} from "./components/windows/SmallWindows";
import {
  FolderIcon,
  PdfIcon,
  TextFileIcon,
  TrashBinIcon,
} from "./icons/DesktopIcons";

export default function App() {
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();
  const wm = useWindowManager();

  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [noteWiggle, setNoteWiggle] = useState(0);
  const [noteForward, setNoteForward] = useState(false);

  // Esc closes the top window per AGENTS.md & design.md Section 4
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && wm.topWindowId) {
        wm.closeTopWindow();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [wm]);

  const handleOpenResume = (origin: OriginPoint) => {
    if (!isBracketPlaceholder(content.profile.resumeUrl)) {
      window.open(content.profile.resumeUrl, "_blank", "noopener,noreferrer");
    } else {
      wm.openWindow("resume-info", origin);
    }
  };

  const handleOpenAbout = (origin: OriginPoint) => {
    wm.openSequence(
      [
        { id: "aboutme" },
        { id: "photo-1", dockKey: "photos" },
        { id: "photo-2", dockKey: "camera" },
        { id: "music", dockKey: "music" },
      ],
      origin,
      80
    );
  };

  const handleDockAction = (action: DockAction, origin: OriginPoint) => {
    switch (action) {
      case "chat":
        wm.openOrRestore("chat", origin, "chat");
        break;
      case "mail":
        wm.openOrRestore("contact", origin, "mail");
        break;
      case "photos":
      case "camera":
        wm.openOrRestore("photo-1", origin, "photos");
        wm.openOrRestore("photo-2", origin, "camera");
        break;
      case "music":
        wm.openOrRestore("music", origin, "music");
        break;
      case "calendar":
        wm.openOrRestore("availability", origin, "calendar");
        break;
      case "notes":
        setNoteForward(true);
        setNoteWiggle((n) => n + 1);
        window.setTimeout(() => setNoteForward(false), 1200);
        break;
      case "browser":
        window.open(content.profile.github, "_blank", "noopener,noreferrer");
        break;
      case "settings":
        wm.openOrRestore("skills", origin, "settings");
        break;
      case "work":
        wm.openOrRestore("work", origin, "work");
        break;
    }
  };

  const activeDockKeys = useMemo(() => {
    const keys = new Set<string>();
    wm.windows.forEach((w) => {
      if (w.dockKey) keys.add(w.dockKey);
    });
    return keys;
  }, [wm.windows]);

  const handleDesktopEmptyClick = () => {
    setSelectedIcon(null);
    if (wm.hasOpenWindow) {
      wm.closeAll();
    }
  };

  const handleSwitchProject = (currentId: ProjectData["id"], dir: -1 | 1, origin: OriginPoint) => {
    const list = content.projects;
    const idx = list.findIndex((p) => p.id === currentId);
    const next = list[(idx + dir + list.length) % list.length];
    wm.closeWindow(`finder-${currentId}` as WindowId);
    wm.openWindow(`finder-${next.id}` as WindowId, origin, "work");
  };

  const handleOpenTldr = (project: ProjectData, origin: OriginPoint) => {
    wm.openWindow(`tldr-${project.id}`, origin, "work");
  };

  const handleOpenJoke = (file: TrashFile, origin: OriginPoint) => {
    wm.openWindow(`joke-${file.id}`, origin);
  };

  const handleFinderSidebar = (sidebarId: string, origin: OriginPoint) => {
    if (sidebarId === "resume") {
      handleOpenResume(origin);
      return;
    }
    const target = sidebarToWindowId(sidebarId);
    if (target) {
      wm.openWindow(target, origin);
    }
  };

  const desktopIcons = [
    {
      id: "resume",
      label: content.desktopLabels.resume,
      icon: <PdfIcon className="w-[46px] h-[54px]" />,
      onOpen: handleOpenResume,
      desktopStyle: { left: "86px", top: "46.4%" },
    },
    {
      id: "about",
      label: content.desktopLabels.about,
      icon: <FolderIcon />,
      onOpen: handleOpenAbout,
      desktopStyle: { left: "86px", top: "63%" },
    },
    {
      id: "project-1",
      label: content.projects[0].folderLabel,
      icon: <FolderIcon />,
      onOpen: (origin: OriginPoint) => wm.openWindow("finder-project-1", origin, "work"),
      desktopStyle: { right: "113px", top: "20.7%" },
    },
    {
      id: "project-2",
      label: content.projects[1].folderLabel,
      icon: <FolderIcon />,
      onOpen: (origin: OriginPoint) => wm.openWindow("finder-project-2", origin, "work"),
      desktopStyle: { right: "-10px", top: "28.6%" },
    },
    {
      id: "project-3",
      label: content.projects[2].folderLabel,
      icon: <FolderIcon />,
      onOpen: (origin: OriginPoint) => wm.openWindow("finder-project-3", origin, "work"),
      desktopStyle: { right: "85px", top: "40.7%" },
    },
    {
      id: "trash",
      label: content.desktopLabels.trash,
      icon: <TrashBinIcon />,
      onOpen: (origin: OriginPoint) => wm.openWindow("trash", origin),
      desktopStyle: { right: "-10px", top: "58.1%" },
    },
  ];

  // Note: because DesktopIcon uses translate(-50%, -50%) on fixed element, adjust right offset using center calculation:
  const desktopIconAdjusted = desktopIcons.map((item) => {
    if (item.id === "project-1") return { ...item, desktopStyle: { left: "calc(100vw - 209px)", top: "20.7%" } };
    if (item.id === "project-2") return { ...item, desktopStyle: { left: "calc(100vw - 86px)", top: "28.6%" } };
    if (item.id === "project-3") return { ...item, desktopStyle: { left: "calc(100vw - 181px)", top: "40.7%" } };
    if (item.id === "trash") return { ...item, desktopStyle: { left: "calc(100vw - 86px)", top: "58.1%" } };
    return item;
  });

  const renderWindow = (win: (typeof wm.visibleWindows)[number]) => {
    const common = {
      id: win.id,
      zIndex: win.zIndex,
      maximized: win.maximized,
      origin: win.origin,
      onClose: () => wm.closeWindow(win.id),
      onMinimize: () => wm.toggleMinimize(win.id),
      onToggleMaximize: () => wm.toggleMaximize(win.id),
      onFocus: () => wm.focusWindow(win.id),
    };

    if (win.id === "aboutme") {
      return (
        <Window
          key={win.id}
          {...common}
          title="aboutme.txt"
          titleSlot={
            <span className="inline-flex items-center gap-1.5">
              <TextFileIcon className="w-3.5 h-4" />
              <span>aboutme.txt</span>
            </span>
          }
          defaultX={297}
          defaultY={210}
          width={380}
          height={374}
        >
          <AboutMeBody />
        </Window>
      );
    }

    if (win.id === "photo-1") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.about.photos[0].title}
          defaultX={792}
          defaultY={144}
          width={342}
          height={287}
        >
          <PhotoBody photoIndex={0} />
        </Window>
      );
    }

    if (win.id === "photo-2") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.about.photos[1].title}
          defaultX={690}
          defaultY={364}
          width={325}
          height={287}
        >
          <PhotoBody photoIndex={1} />
        </Window>
      );
    }

    if (win.id === "music") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.music.title}
          titleSlot={<span className="sr-only">{content.music.title}</span>}
          hideTitleBarBorder
          titleBarClassName="!h-[28px] bg-white"
          defaultX={933}
          defaultY={475}
          width={245}
          height={135}
        >
          <MusicPlayerBody />
        </Window>
      );
    }

    if (win.id === "chat") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.chat.headerTitle}
          titleSlot={<ChatTitleSlot />}
          titleBarClassName="!h-[58px] bg-[#F7F7F5]"
          decorations={<ChatStickers />}
          defaultX={503}
          defaultY={168}
          width={434}
          height={458}
        >
          <ChatWindowBody />
        </Window>
      );
    }

    if (win.id.startsWith("finder-")) {
      const pid = win.id.replace("finder-", "") as ProjectData["id"];
      const project = content.projects.find((p) => p.id === pid) ?? content.projects[0];
      return (
        <Window
          key={win.id}
          {...common}
          title={project.name}
          titleSlot={<span className="sr-only">{project.name}</span>}
          titleBarClassName="!h-[34px] bg-[#ECECE9]"
          hideTitleBarBorder
          defaultX={360}
          defaultY={180}
          width={720}
          height={419}
        >
          <FinderWindowBody
            project={project}
            onNavigateSidebar={handleFinderSidebar}
            onSwitchProject={(dir) => handleSwitchProject(project.id, dir, win.origin)}
            onOpenTldr={handleOpenTldr}
          />
        </Window>
      );
    }

    if (win.id === "trash") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.trash.title}
          titleSlot={<TrashTitleSlot />}
          titleBarClassName="!h-[50px]"
          defaultX={420}
          defaultY={254}
          width={600}
          height={301}
        >
          <TrashWindowBody onOpenJoke={handleOpenJoke} />
        </Window>
      );
    }

    if (win.id === "work") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.smallWindows.workTitle}
          defaultX={470}
          defaultY={200}
          width={500}
          height="auto"
        >
          <WorkWindowBody
            onOpenProject={(pid, origin) =>
              wm.openWindow(`finder-${pid}` as WindowId, origin, "work")
            }
          />
        </Window>
      );
    }

    if (win.id === "contact") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.smallWindows.contactTitle}
          defaultX={490}
          defaultY={190}
          width={440}
          height="auto"
        >
          <ContactWindowBody />
        </Window>
      );
    }

    if (win.id === "skills") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.smallWindows.skillsTitle}
          defaultX={470}
          defaultY={190}
          width={480}
          height="auto"
        >
          <SkillsWindowBody />
        </Window>
      );
    }

    if (win.id === "availability") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.smallWindows.availabilityTitle}
          defaultX={540}
          defaultY={240}
          width={360}
          height="auto"
        >
          <AvailabilityWindowBody
            onOpenChat={(origin) => wm.openOrRestore("chat", origin, "chat")}
          />
        </Window>
      );
    }

    if (win.id === "resume-info") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.smallWindows.resumeTitle}
          defaultX={530}
          defaultY={260}
          width={380}
          height="auto"
        >
          <ResumeInfoBody />
        </Window>
      );
    }

    if (win.id === "search") {
      return (
        <Window
          key={win.id}
          {...common}
          title={content.smallWindows.searchTitle}
          defaultX={480}
          defaultY={180}
          width={460}
          height="auto"
        >
          <SearchWindowBody
            onJump={(target, origin) => {
              wm.closeWindow("search");
              wm.openWindow(target, origin);
            }}
          />
        </Window>
      );
    }

    if (win.id.startsWith("tldr-")) {
      const pid = win.id.replace("tldr-", "");
      const project = content.projects.find((p) => p.id === pid) ?? content.projects[0];
      return (
        <Window
          key={win.id}
          {...common}
          title={`${project.name} — TLDR.txt`}
          defaultX={460}
          defaultY={140}
          width={500}
          height="auto"
        >
          <TldrWindowBody project={project} />
        </Window>
      );
    }

    if (win.id.startsWith("joke-")) {
      const fid = win.id.replace("joke-", "");
      const file =
        content.trash.files.find((f) => f.id === fid) ?? content.trash.files[0];
      return (
        <Window
          key={win.id}
          {...common}
          title={file.file}
          defaultX={540}
          defaultY={280}
          width={360}
          height="auto"
        >
          <JokeWindowBody file={file} />
        </Window>
      );
    }

    return null;
  };

  return (
    <MotionConfig reducedMotion="user">
      <Wallpaper dimmed={wm.hasOpenWindow} onClickEmpty={handleDesktopEmptyClick}>
        <MenuBar
          onOpenContact={(origin) => wm.openOrRestore("contact", origin, "mail")}
          onOpenResume={handleOpenResume}
          onOpenSearch={(origin) => wm.openOrRestore("search", origin)}
        />

        {/* Hero title stays behind open windows */}
        <HeroTitle />

        {/* Sticky note */}
        <StickyNote wiggleCount={noteWiggle} broughtForward={noteForward} />

        {/* Desktop icons: proportional free placement on desktop, 3-col grid on mobile */}
        {isMobile ? (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="fixed left-4 right-4 bottom-[108px] z-[10] grid grid-cols-3 gap-3 place-items-center"
          >
            {desktopIconAdjusted.map((item) => (
              <DesktopIcon
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                selected={selectedIcon === item.id}
                onSelect={() => setSelectedIcon(item.id)}
                onOpen={item.onOpen}
                isMobile
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, delay: prefersReduced ? 0 : 0.12 }}
          >
            {desktopIconAdjusted.map((item) => (
              <DesktopIcon
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                selected={selectedIcon === item.id}
                onSelect={() => setSelectedIcon(item.id)}
                onOpen={item.onOpen}
                desktopStyle={item.desktopStyle}
              />
            ))}
          </motion.div>
        )}

        {/* Active OS windows */}
        <AnimatePresence>{wm.visibleWindows.map(renderWindow)}</AnimatePresence>

        {/* Bottom Dock */}
        <Dock activeKeys={activeDockKeys} onAction={handleDockAction} />
      </Wallpaper>
    </MotionConfig>
  );
}
