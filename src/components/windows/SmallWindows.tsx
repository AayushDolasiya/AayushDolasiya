import { useState } from "react";
import {
  content,
  isBracketPlaceholder,
  type ProjectData,
  type TrashFile,
} from "../../data/content";
import { FolderIcon, SearchIcon } from "../../icons/DesktopIcons";
import { getElementCenter, type OriginPoint, type WindowId } from "../../hooks/useWindowManager";

/* ==================== WORK WINDOW ==================== */
export function WorkWindowBody({
  onOpenProject,
}: {
  onOpenProject: (id: ProjectData["id"], origin: OriginPoint) => void;
}) {
  return (
    <div className="p-6">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-[#111]">{content.smallWindows.workTitle}</h2>
        <p className="text-[13px] text-[var(--muted)]">{content.smallWindows.workSubtitle}</p>
      </div>
      <div className="grid grid-cols-3 gap-5">
        {content.projects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={(e) => onOpenProject(p.id, getElementCenter(e.currentTarget))}
            className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-[#F4F4F1] border border-transparent hover:border-[#E2E2DE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8]"
          >
            <FolderIcon className="w-[61px] h-[50px]" />
            <span className="text-[13px] font-semibold text-[#111] text-center">
              {p.folderLabel}
            </span>
            <span className="text-[11.5px] text-[var(--muted)] text-center truncate max-w-full">
              {p.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ==================== CONTACT WINDOW ==================== */
export function ContactWindowBody() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: leave mailto link clickable
    }
  };

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-[18px] font-bold text-[#111]">{content.smallWindows.contactTitle}</h2>
        <p className="text-[13px] text-[var(--muted)]">{content.profile.availability}</p>
      </div>

      <div className="space-y-2.5">
        <div className="p-3.5 rounded-xl bg-[#F6F6F3] border border-[#E6E6E2] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              Email
            </span>
            <a
              href={`mailto:${content.profile.email}`}
              className="text-[14px] font-medium text-[#111] hover:text-[#1A73E8] truncate block"
            >
              {content.profile.email}
            </a>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="px-3 py-1.5 rounded-lg bg-white border border-[#D8D8D4] text-[12px] font-medium hover:bg-[#EFEFEC] cursor-pointer shrink-0"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <a
          href={content.profile.github}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-xl bg-[#F6F6F3] border border-[#E6E6E2] flex items-center justify-between gap-3 hover:bg-[#EFEFEC] transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#111] shrink-0" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.1-1.46-1.1-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                GitHub
              </span>
              <span className="text-[14px] font-medium text-[#111] truncate block">
                github.com/AayushDolasiya
              </span>
            </div>
          </div>
          <span className="text-[var(--muted)]">↗</span>
        </a>

        <a
          href={content.profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-xl bg-[#F6F6F3] border border-[#E6E6E2] flex items-center justify-between gap-3 hover:bg-[#EFEFEC] transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#0A66C2] shrink-0" aria-hidden="true">
              <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.7V9.8h2.6V18ZM7 8.6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18.3 18h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V18h-2.6V9.8h2.5v1.1h.03c.35-.66 1.2-1.35 2.47-1.35 2.64 0 3.13 1.74 3.13 4V18Z" />
            </svg>
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                LinkedIn
              </span>
              <span className="text-[14px] font-medium text-[#111] truncate block">
                aayush-dolasiya-498a2241a
              </span>
            </div>
          </div>
          <span className="text-[var(--muted)]">↗</span>
        </a>
      </div>
    </div>
  );
}

/* ==================== SKILLS WINDOW ==================== */
export function SkillsWindowBody() {
  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-[18px] font-bold text-[#111]">{content.smallWindows.skillsTitle}</h2>
        <p className="text-[13px] text-[var(--muted)]">{content.smallWindows.skillsSubtitle}</p>
      </div>

      <div className="space-y-4">
        {content.skills.map((group) => (
          <div key={group.category} className="space-y-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-[#F5F5F2] border border-[#E2E2DC] text-[13px] font-medium text-[#111]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== AVAILABILITY WINDOW ==================== */
export function AvailabilityWindowBody({ onOpenChat }: { onOpenChat: (origin: OriginPoint) => void }) {
  return (
    <div className="p-6 space-y-4 text-center">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9F9EF] border border-[#BFECCB] text-[#156A36] text-[13px] font-semibold">
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span>Available</span>
      </div>
      <h2 className="text-[18px] font-bold text-[#111]">{content.profile.name}</h2>
      <p className="text-[14px] text-[var(--muted)] max-w-[30ch] mx-auto">
        {content.profile.availability}
      </p>
      <div className="pt-2">
        <button
          type="button"
          onClick={(e) => onOpenChat(getElementCenter(e.currentTarget))}
          className="px-5 py-2.5 rounded-full bg-[#111111] text-white text-[13.5px] font-semibold hover:bg-[#2E2E2E] transition-colors cursor-pointer"
        >
          Open Chat
        </button>
      </div>
    </div>
  );
}

/* ==================== TLDR.TXT WINDOW ==================== */
export function TldrWindowBody({ project }: { project: ProjectData }) {
  const hasLive = !isBracketPlaceholder(project.live);
  const hasRepo = !isBracketPlaceholder(project.repo);

  return (
    <div className="p-6 space-y-4">
      {project.image && (
        <div className="aspect-[16/10] w-full rounded-lg overflow-hidden border border-[#E2E2DC] bg-[#F6F6F2]">
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>
      )}

      <div>
        <h3 className="text-[17px] font-bold text-[#111]">{project.name}</h3>
        <p className="text-[14.5px] leading-relaxed text-[#333330] mt-2">{project.tldr}</p>
      </div>

      <div className="pt-2 border-t border-[#ECECE8]">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          Tech
        </span>
        <p className="text-[13.5px] text-[#111] mt-1">{project.tech}</p>
      </div>

      <div className="flex flex-wrap gap-2.5 pt-1">
        {hasLive && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-[#111] text-white text-[13px] font-medium hover:bg-[#2E2E2E]"
          >
            Live website ↗
          </a>
        )}
        {hasRepo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-[#EFEFEC] text-[#111] text-[13px] font-medium hover:bg-[#E4E4E0]"
          >
            GitHub repo ↗
          </a>
        )}
      </div>
    </div>
  );
}

/* ==================== TRASH JOKE WINDOW ==================== */
export function JokeWindowBody({ file }: { file: TrashFile }) {
  return (
    <div className="p-6 text-center space-y-2.5">
      <p className="text-[12px] font-mono text-[var(--muted)]">{file.file}</p>
      <p className="text-[16px] font-medium text-[#111] leading-snug">{file.joke}</p>
    </div>
  );
}

/* ==================== RESUME INFO WINDOW ==================== */
export function ResumeInfoBody() {
  const resumeHref = content.profile.resumeUrl;
  return (
    <div className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-bold text-[#111]">{content.profile.name} — Resume</h3>
          <p className="text-[12.5px] text-[var(--muted)]">{content.profile.role}</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={resumeHref}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-full bg-[#EFEFEC] text-[#111] text-[12.5px] font-medium hover:bg-[#E4E4E0] transition-colors"
          >
            Open ↗
          </a>
          <a
            href={resumeHref}
            download="Aayush_Dolasiya_Resume.pdf"
            className="px-3.5 py-1.5 rounded-full bg-[#111] text-white text-[12.5px] font-medium hover:bg-[#2E2E2E] transition-colors"
          >
            Download PDF ↓
          </a>
        </div>
      </div>

      <div className="w-full h-[520px] rounded-lg overflow-hidden border border-[#E2E2DC] bg-[#F6F6F2]">
        <iframe
          src={resumeHref}
          title={`${content.profile.name} Resume`}
          className="w-full h-full border-0"
        />
      </div>
    </div>
  );
}

/* ==================== QUICK SEARCH WINDOW ==================== */
export function SearchWindowBody({
  onJump,
}: {
  onJump: (target: WindowId, origin: OriginPoint) => void;
}) {
  const [query, setQuery] = useState("");
  const entries: { id: WindowId; label: string; hint: string }[] = [
    { id: "aboutme", label: "About Me", hint: "Bio, photos & music" },
    { id: "chat", label: "Chat with Aayush", hint: "Ask a question" },
    { id: "finder-project-1", label: content.projects[0].name, hint: "Project 1" },
    { id: "finder-project-2", label: "Project 2", hint: content.projects[1].name },
    { id: "finder-project-3", label: "Project 3", hint: content.projects[2].name },
    { id: "work", label: "Work", hint: "All 3 project folders" },
    { id: "skills", label: "Skills & Stack", hint: "Languages & tools" },
    { id: "contact", label: "Contact", hint: "Email, GitHub, LinkedIn" },
    { id: "availability", label: "Availability", hint: content.profile.availability },
    { id: "trash", label: "Trash", hint: content.trash.subtitle },
  ];

  const matches = entries.filter(
    (entry) =>
      entry.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      entry.hint.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-[#E6E6E2] flex items-center gap-2.5 bg-[#FAFAFA]">
        <SearchIcon className="w-4 h-4 text-[var(--muted)] shrink-0" />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={content.smallWindows.searchPlaceholder}
          className="flex-1 text-[14px] text-[#111] placeholder:text-[#999] bg-transparent focus:outline-none"
        />
      </div>
      <div className="divide-y divide-[#F0F0EC] max-h-[260px] overflow-y-auto">
        {matches.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={(e) => onJump(entry.id, getElementCenter(e.currentTarget))}
            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F5F5F2] cursor-pointer"
          >
            <span className="text-[14px] font-medium text-[#111]">{entry.label}</span>
            <span className="text-[12px] text-[var(--muted)] truncate">{entry.hint}</span>
          </button>
        ))}
        {matches.length === 0 && (
          <p className="px-4 py-6 text-center text-[13px] text-[var(--muted)]">
            No matching items.
          </p>
        )}
      </div>
    </div>
  );
}
