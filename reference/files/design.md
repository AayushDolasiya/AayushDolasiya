# Design specification

All sizes are measured on a **1440 x 810** frame (16:9).

## 1. Tokens

| Token | Value |
|---|---|
| wallpaper | `#F4F4F2` |
| grid line | `#ECECEC`, 1px, every 45px |
| menu bar | `#F9F9F9`, bottom border `#DDDDDD` |
| window | `#FFFFFF`, title bar `#F5F5F5`, border `#D6D6D6` |
| text / muted | `#111111` / `#6B6B6B` |
| sticky note | `#FDF5D0` |
| folder | `#77D0FC` (tab and shade `#3BA7E0`) |
| window buttons | `#FF5F57`, `#FEBC2E`, `#28C840` (12px) |
| radius | windows 12px, dock 18px |
| window shadow | `0 18px 45px rgba(0,0,0,.18)` |

Fonts: UI = `-apple-system, Inter, sans-serif`; title = Playfair Display italic;
sticky note = Kalam.

## 2. Home screen (`design/home.png`)

**Menu bar** (height 45px, text 14px)
- Left, x=23: "{name}'s Portfolio" (bold), "Contact", "Resume".
- Right: wifi, bluetooth, battery, search icons, then live date and time.

**Title** (centred horizontally)
- "welcome to my": 28px, muted, centre y=322.
- "portfolio.": Playfair Display italic, black, about 513px wide (near 140px), centre y=425.

**Sticky note**: left 45, top 90, 210 x 210. Title 19px, list 14px, done items struck through.

**Desktop icons** (art 61 x 50, label 14px below; x, y = icon centre)

| Item | x | y | Anchor |
|---|---|---|---|
| resume.pdf | 86 | 376 | left |
| About Me | 86 | 510 | left |
| Project 1 | 1231 | 168 | right |
| Project 2 | 1354 | 232 | right |
| Project 3 | 1259 | 330 | right |
| Don't Look (bin) | 1354 | 471 | right |

On other screen sizes keep left items the same distance from the left edge,
right items the same distance from the right edge, and scale y with the height.

**Dock**: centred, 718 x 84, bottom gap 15px, translucent white with blur, 1px border.
Icons 54px, gap 15px: Chat, Mail, Photos, Music, Calendar, Notes, Browser, Camera,
Settings, a thin divider, then a Work folder.

## 3. Windows

Sizes are width x height at (left, top). Centre them proportionally on other screens.

| Window | Size | Position | Opened by |
|---|---|---|---|
| aboutme.txt | 380 x 374 | 297, 210 | About Me |
| photo 1 | 342 x 287 | 792, 144 | About Me |
| photo 2 | 325 x 287 | 648, 364 | About Me |
| music player | 245 x 135 | 933, 475 | About Me, Music |
| Chat | 434 x 458 | 503, 168 | Chat |
| Project | 720 x 419 | 360, 180 | project folder |
| Trash | 600 x 301 | 420, 254 | bin |

**About** (`design/about.png`): four overlapping windows that appear one after another, 80ms apart.

**Chat** (`design/chat.png`): header "Chat with {firstName}" with a green "Online" dot.
Six black bubbles with white 18px text, 38px high. Sticker accents around the edges
(star, flower, smiley, cup, heart, washi tape), drawn as SVG. A message input at the bottom.

**Project** (`design/project.png`): file browser. Grey sidebar 157px wide
(Favorites: Work, About Me, Resume, Trash, Projects). Toolbar with back, forward, project name,
view icons and search. Three files in a row: GitHub repo, TLDR.txt, Live website.
(The image shows a `.fig` file; use "GitHub repo" instead.)

**Trash** (`design/trash.png`): title "Trash", italic subtitle "I said don't look!",
four files, footer "4 items".

**Work, Contact, Skills, Availability**: no image. Use the same window style.
Work lists the three project folders; Contact lists email and social links;
Skills shows the stack; Availability shows the status line from `content.md`.

## 4. Behaviour

**Load**: wallpaper, then icons and dock fade in; title rises in last. Under 1.2s in total.

**Title**: hovering a letter of "portfolio." changes that letter from weight 500 to 900,
and it eases back when the pointer leaves. Keep the layout from shifting.

**Desktop icons**: draggable inside the desktop. Hover gives a light highlight; the selected
label turns blue with white text. A click opens; a drag (more than 5px) must not open.

**Dock**: icons near the pointer magnify up to 1.45x, neighbours less. Tooltip with the app name;
Chat and Music show "open me".

| Dock icon | Action |
|---|---|
| Chat | Chat window |
| Mail | Contact window |
| Photos, Camera | open the two photo windows |
| Music | music player |
| Calendar | Availability window (icon shows today's date) |
| Notes | brings the sticky note forward with a small wiggle |
| Browser | GitHub profile in a new tab |
| Settings | Skills window |
| Work folder | Work window |

**Menu bar**: Contact opens the Contact window. Resume opens `/resume.pdf` in a new tab.

**Windows**
- Open by scaling from the icon that was clicked (about 220ms); close reverses it.
- Draggable by the title bar. Clicking a window brings it to the front.
- While a window is open, dim the wallpaper with `rgba(0,0,0,.07)`.
  The title stays in place behind the windows.
- Red button, Esc, or a click on the empty desktop closes. Yellow minimises to the dock,
  green toggles a larger size.

**Chat**: clicking a question adds its answer as a grey reply bubble on the right, after a short
typing indicator. Sending a typed message opens the visitor's email app (`mailto:`) with the text.

**Files**: resume.pdf and Live website / GitHub repo open in a new tab. TLDR.txt opens a text window.
A trash file opens a small window with its joke line.

**Music**: never autoplay. If no audio file exists, show the card with the play button disabled.

## 5. Mobile (below 768px)
- Menu bar: name and time only.
- Title smaller, centred; sticky note collapses into a small note button.
- Icons in a 3-column grid; no dragging; one tap opens.
- Dock shows Chat, Mail, Photos, Work, Settings; no magnification.
- Windows become full-height sheets with a close button, and may scroll inside.
