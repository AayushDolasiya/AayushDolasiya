import { useState } from "react";
import { content, isBracketPlaceholder, type ProjectData } from "../../data/content";
import {
  FolderIcon,
  LiveSiteIcon,
  RepoFileIcon,
  SearchIcon,
  TextFileIcon,
} from "../../icons/DesktopIcons";
import type { OriginPoint, WindowId } from "../../hooks/useWindowManager";
import { getElementCenter } from "../../hooks/useWindowManager";

type FinderWindowBodyProps = {
  project: ProjectData;
  onNavigateSidebar: (id: string, origin: OriginPoint) => void;
  onSwitchProject: (dir: -1 | 1) => void;
  onOpenTldr: (project: ProjectData, origin: OriginPoint) => void;
};

export function FinderWindowBody({
  project,
  onNavigateSidebar,
  onSwitchProject,
  onOpenTldr,
}: FinderWindowBodyProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const files = [
    {
      id: "repo",
      label: content.finder.fileLabels.repo,
      href: project.repo,
      isPlaceholder: isBracketPlaceholder(project.repo),
      icon: <RepoFileIcon className="w-[54px] h-[64px]" />,
      kind: "External link",
    },
    {
      id: "tldr",
      label: content.finder.fileLabels.tldr,
      href: null as string | null,
      isPlaceholder: false,
      icon: <TextFileIcon className="w-[54px] h-[64px]" />,
      kind: "Text document",
    },
    {
      id: "live",
      label: content.finder.fileLabels.live,
      href: project.live,
      isPlaceholder: isBracketPlaceholder(project.live),
      icon: <LiveSiteIcon className="w-[54px] h-[64px]" />,
      kind: "Website shortcut",
    },
  ].filter((f) => f.label.toLowerCase().includes(query.trim().toLowerCase()));

  const renderSidebarGlyph = (id: string) => {
    switch (id) {
      case "work":
        return (
          <svg viewBox="0 0 16 16" className="w-4 h-4 text-[#2563EB]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M8 2l1.8 3.6L14 6.2l-3 2.9.7 4.1L8 11.2 4.3 13.2l.7-4.1-3-2.9 4.2-.6L8 2Z" />
          </svg>
        );
      case "about":
        return (
          <svg viewBox="0 0 16 16" className="w-4 h-4 text-[#2563EB]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <circle cx="8" cy="5.5" r="2.5" />
            <path d="M3 13.5c0-2.5 2.2-4 5-4s5 1.5 5 4" />
          </svg>
        );
      case "resume":
        return (
          <svg viewBox="0 0 16 16" className="w-4 h-4 text-[#2563EB]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 2h5.5L12 4.5V14H4V2Z" />
            <path d="M6 8h4M6 10.5h3" />
          </svg>
        );
      case "trash":
        return (
          <svg viewBox="0 0 16 16" className="w-4 h-4 text-[#2563EB]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 9h5.6l.7-9" />
          </svg>
        );
      default:
        return <FolderIcon className="w-4 h-3.5" />;
    }
  };

  return (
    <div className="flex h-full bg-white text-[var(--text)] min-h-[340px]">
      {/* Grey sidebar (157px desktop) */}
      <aside
        aria-label="Favorites sidebar"
        className="hidden sm:flex flex-col w-[157px] shrink-0 bg-[#ECECE9] border-r border-[#DCDCD8] p-2.5 select-none"
      >
        <div className="text-[11.5px] font-semibold text-[#7A7A76] px-2 pt-1 pb-2">
          {content.finder.favoritesLabel}
        </div>
        <div className="space-y-0.5">
          {content.finder.favorites.map((fav) => {
            const isProjects = fav.id === "projects";
            return (
              <button
                key={fav.id}
                type="button"
                onClick={(e) => onNavigateSidebar(fav.id, getElementCenter(e.currentTarget))}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-[7px] text-[13px] text-left transition-colors cursor-pointer ${
                  isProjects
                    ? "bg-[#D9D9D5] font-semibold text-[#111111]"
                    : "text-[#333330] hover:bg-black/[0.05]"
                }`}
              >
                {renderSidebarGlyph(fav.id)}
                <span className="truncate">{fav.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main pane */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="h-[46px] shrink-0 px-3 bg-[#F6F6F4] border-b border-[#E3E3E0] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => onSwitchProject(-1)}
              aria-label="Previous project"
              className="w-7 h-7 rounded-md hover:bg-black/[0.06] flex items-center justify-center text-[#555552] cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => onSwitchProject(1)}
              aria-label="Next project"
              className="w-7 h-7 rounded-md hover:bg-black/[0.06] flex items-center justify-center text-[#555552] cursor-pointer"
            >
              ›
            </button>
            <span className="font-semibold text-[14px] text-[#111111] truncate ml-1">
              {project.name}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* View toggle */}
            <div className="inline-flex items-center rounded-md border border-[#DCDCD8] bg-white p-0.5">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={`w-6 h-6 rounded flex items-center justify-center cursor-pointer ${
                  viewMode === "grid" ? "bg-[#E6E6E2] text-[#111]" : "text-[#777]"
                }`}
              >
                <svg viewBox="0 0 14 14" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                  <rect x="1" y="1" width="5" height="5" rx="1" />
                  <rect x="8" y="1" width="5" height="5" rx="1" />
                  <rect x="1" y="8" width="5" height="5" rx="1" />
                  <rect x="8" y="8" width="5" height="5" rx="1" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                className={`w-6 h-6 rounded flex items-center justify-center cursor-pointer ${
                  viewMode === "list" ? "bg-[#E6E6E2] text-[#111]" : "text-[#777]"
                }`}
              >
                <svg viewBox="0 0 14 14" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 3h10M2 7h10M2 11h10" />
                </svg>
              </button>
            </div>

            {/* Search input */}
            <label className="hidden md:flex items-center gap-1.5 h-7 px-2.5 rounded-md bg-white border border-[#DCDCD8] text-[#777]">
              <SearchIcon className="w-3 h-3 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={content.finder.searchPlaceholder}
                className="w-[100px] text-[12px] text-[#111] placeholder:text-[#999] bg-transparent focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* File browser canvas */}
        <div className="flex-1 p-6 overflow-y-auto">
          {files.length === 0 ? (
            <p className="text-center text-[13.5px] text-[var(--muted)] pt-12">
              {content.finder.emptySearch}
            </p>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-3 gap-6 max-w-[460px] mx-auto pt-8">
              {files.map((file) => {
                const isSelected = selectedFile === file.id;
                const handleActivate = (origin: OriginPoint) => {
                  setSelectedFile(file.id);
                  if (file.id === "tldr") {
                    onOpenTldr(project, origin);
                  } else if (file.href && !file.isPlaceholder) {
                    window.open(file.href, "_blank", "noopener,noreferrer");
                  } else {
                    onOpenTldr(project, origin);
                  }
                };
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={(e) => handleActivate(getElementCenter(e.currentTarget))}
                    className="flex flex-col items-center gap-2.5 p-2 rounded-lg hover:bg-black/[0.04] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8]"
                  >
                    <span className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
                      {file.icon}
                    </span>
                    <span
                      className={`text-[13px] font-medium px-2 py-0.5 rounded-[5px] whitespace-nowrap ${
                        isSelected ? "bg-[#1A73E8] text-white" : "text-[#222222]"
                      }`}
                    >
                      {file.label}
                    </span>
                    {file.isPlaceholder && (
                      <span className="text-[11px] text-[var(--muted)] -mt-1.5">
                        {file.href}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="divide-y divide-[#ECECE8] border border-[#E5E5E0] rounded-lg overflow-hidden">
              {files.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={(e) => {
                    const origin = getElementCenter(e.currentTarget);
                    setSelectedFile(file.id);
                    if (file.id === "tldr" || file.isPlaceholder) {
                      onOpenTldr(project, origin);
                    } else if (file.href) {
                      window.open(file.href, "_blank", "noopener,noreferrer");
                    }
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F5F5F2] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-8 flex items-center justify-center scale-[0.55] origin-left -mr-3">
                      {file.icon}
                    </span>
                    <span className="text-[14px] font-medium text-[#111]">{file.label}</span>
                  </div>
                  <span className="text-[12px] text-[var(--muted)]">
                    {file.isPlaceholder ? file.href : file.kind}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function sidebarToWindowId(sidebarId: string): WindowId | null {
  switch (sidebarId) {
    case "work":
    case "projects":
      return "work";
    case "about":
      return "aboutme";
    case "trash":
      return "trash";
    default:
      return null;
  }
}
