import { content } from "../../data/content";

export function AboutMeBody() {
  return (
    <div className="px-5 py-4 text-[14px] leading-[1.45] text-[var(--text)] space-y-2.5">
      <p className="font-semibold text-[14.5px]">{content.about.greeting}</p>
      <p>{content.about.bio}</p>

      <div>
        <p className="mb-1 font-medium">{content.about.hobbiesHeading}</p>
        <ul className="list-disc pl-5 space-y-0.5 text-[13.5px]">
          {content.about.hobbies.map((hobby) => (
            <li key={hobby}>{hobby}</li>
          ))}
        </ul>
      </div>

      <p className="pt-1 text-[13.5px]">
        {content.about.closing}{" "}
        <a
          href={`mailto:${content.profile.email}`}
          className="underline underline-offset-2 hover:text-[#1A73E8] break-all"
        >
          {content.profile.email}
        </a>
      </p>
    </div>
  );
}

export function PhotoBody({ photoIndex }: { photoIndex: 0 | 1 }) {
  const photo = content.about.photos[photoIndex];

  return (
    <div className="w-full h-full bg-[#ECECE8] flex flex-col items-center justify-center p-5 text-center select-none">
      <div className="w-full h-full rounded-[6px] border border-dashed border-[#C7C7C0] bg-[#F7F7F4] flex flex-col items-center justify-center gap-3 p-4">
        <div className="w-14 h-14 rounded-2xl bg-white border border-[#DDDDD8] flex items-center justify-center shadow-xs">
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 text-[#777772]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="M21 15l-4.5-4.5L9 19" />
          </svg>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-[#333333]">{photo.alt}</p>
          <p className="text-[12px] text-[var(--muted)] mt-1">
            Add image at <code className="bg-black/[0.06] px-1.5 py-0.5 rounded">{photo.placeholderLabel}</code>
          </p>
        </div>
      </div>
    </div>
  );
}

export function MusicPlayerBody() {
  const hasAudio = Boolean(content.music.audioSrc);

  return (
    <div className="px-3.5 py-2.5 flex flex-col justify-between h-full bg-[var(--window-bg)]">
      {/* Top row: artwork square + title + artist + subtle bars */}
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-[7px] bg-gradient-to-br from-[#F24C6B] via-[#C77DFF] to-[#4A6FA5] shrink-0 flex items-center justify-center shadow-xs">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor" aria-hidden="true">
            <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[12.5px] font-semibold text-[var(--text)] truncate leading-tight">
            {content.music.track}
          </div>
          <div className="text-[11px] text-[var(--muted)] truncate leading-tight mt-0.5">
            {content.music.artist}
          </div>
        </div>
        <div className="flex items-end gap-[2px] h-4 shrink-0 opacity-40" aria-hidden="true">
          <span className="w-[2px] h-2 bg-[#444] rounded-full" />
          <span className="w-[2px] h-3.5 bg-[#444] rounded-full" />
          <span className="w-[2px] h-2.5 bg-[#444] rounded-full" />
          <span className="w-[2px] h-4 bg-[#444] rounded-full" />
        </div>
      </div>

      {/* Scrubber bar */}
      <div className="flex items-center gap-2 my-1">
        <span className="text-[9.5px] text-[var(--muted)] tabular-nums">0:00</span>
        <div className="flex-1 h-[3px] rounded-full bg-[#E0E0DC] relative">
          <span className="w-2.5 h-2.5 rounded-full bg-[#999995] absolute left-0 top-1/2 -translate-y-1/2" />
        </div>
        <span className="text-[9.5px] text-[var(--muted)] tabular-nums">
          {content.music.durationLabel}
        </span>
      </div>

      {/* Transport controls (Play disabled when no audio file exists; never autoplay) */}
      <div className="flex items-center justify-center gap-5 text-[#222222]">
        <button
          type="button"
          disabled={!hasAudio}
          aria-label="Previous track"
          className="opacity-35 cursor-not-allowed p-0.5"
        >
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor" aria-hidden="true">
            <path d="M11 4L4 10l7 6V4Zm6 0l-7 6 7 6V4Z" />
          </svg>
        </button>
        <button
          type="button"
          disabled={!hasAudio}
          title={hasAudio ? "Play" : content.music.note}
          aria-label={hasAudio ? "Play track" : "Play disabled — no audio file"}
          className="w-7 h-7 rounded-full flex items-center justify-center bg-black/[0.06] disabled:opacity-35 disabled:cursor-not-allowed"
        >
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor" aria-hidden="true">
            <path d="M6 4.5l10 5.5-10 5.5v-11Z" />
          </svg>
        </button>
        <button
          type="button"
          disabled={!hasAudio}
          aria-label="Next track"
          className="opacity-35 cursor-not-allowed p-0.5"
        >
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor" aria-hidden="true">
            <path d="M9 4l7 6-7 6V4ZM3 4l7 6-7 6V4Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
