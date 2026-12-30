# Desktop Portfolio: rules for the coding agent

## Goal
Build a front-end developer's portfolio that behaves like a computer desktop.
Visitors explore it by opening folders, files and dock apps. The page itself never scrolls on desktop.

## Sources of truth (read all before coding)
1. `docs/design.md`: layout, colours, type, behaviour.
2. `docs/content.md`: every word, link and file name.
3. `design/*.png`: visual reference for the five screens.

If they disagree: `content.md` wins for text, `design.md` wins for behaviour, images win for look.
Ignore these things in the images: the name "Alex Chen", the people, the song, the faint star at bottom right,
and the Apple-style app icons.

## Stack
- React + TypeScript + Vite (latest stable)
- Tailwind CSS
- Motion (`motion` package, import from `motion/react`) for windows, dock and dragging
- Fonts through Fontsource: Inter, Playfair Display (italic, variable), Kalam
- No backend

## Structure
```
src/
  components/desktop/   MenuBar, Wallpaper, HeroTitle, StickyNote, DesktopIcon, Dock
  components/windows/   Window, AboutWindows, ChatWindow, FinderWindow, TrashWindow, SmallWindows
  data/content.ts       typed copy of docs/content.md
  hooks/                useWindowManager, useClock, useIsMobile
  icons/                original SVG icons
```

## Rules
- Keep all text and links in `src/data/content.ts`, never hard-coded in components.
- One reusable `Window` component for every window.
- Draw original SVG icons. Do not use Apple logos, Apple icons or other companies' app icons
  (a GitHub or LinkedIn mark used only as a link to that service is fine).
- Do not invent facts about the owner. If a value is still in [brackets], show it unchanged
  and list it for the owner at the end of your reply.
- Every icon is a real button: keyboard focus, Enter to open, Esc to close the top window.
- Respect `prefers-reduced-motion`.
- Lazy-load window images. Target Lighthouse 90+.

## Way of working
Build in the phases listed in `PROMPTS.md`. After each phase, run the build, fix errors,
compare with the reference image, then stop and wait for approval.
