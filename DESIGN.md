---
name: Developer Sketchbook & Laboratory Notebook
colors:
  surface: '#fdf9f0'
  surface-dim: '#dddad1'
  surface-bright: '#fdf9f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3ea'
  surface-container: '#f1eee5'
  surface-container-high: '#ece8df'
  surface-container-highest: '#e6e2d9'
  on-surface: '#1c1c16'
  on-surface-variant: '#444748'
  inverse-surface: '#31302b'
  inverse-on-surface: '#f4f0e7'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#625e57'
  on-secondary: '#ffffff'
  secondary-container: '#e6dfd5'
  on-secondary-container: '#66625b'
  tertiary: '#6f5d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c7aa19'
  on-tertiary-container: '#4b3f00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#e8e1d8'
  secondary-fixed-dim: '#ccc6bd'
  on-secondary-fixed: '#1e1b16'
  on-secondary-fixed-variant: '#4a4640'
  tertiary-fixed: '#ffe166'
  tertiary-fixed-dim: '#e4c538'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#544600'
  background: '#fdf9f0'
  on-background: '#1c1c16'
  surface-variant: '#e6e2d9'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 54px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  annotation:
    fontFamily: Epilogue
    fontSize: 15px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  annotation-sm:
    fontFamily: Epilogue
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  code-snippet:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Space Mono
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system models the working notebook of a thoughtful software architect or researcher. It merges disciplined architectural drafting with spontaneous marginalia: crisp technical diagrams alongside hand-sketched arrows, boxed callouts taped to graph paper, and dry-erase notes.

The aesthetic blends **Tactile / Skeuomorphic** materiality (paper textures, drafting tape, ink bleeds) with **Editorial Neo-Brutalism** (deliberate line-weights, intentional asymmetry, hand-drawn vector borders). It rejects generic glossy SaaS surfaces in favor of warm physical utility, intellectual clarity, and craft.

## Colors

The palette reproduces physical drafting media:
- **Base Canvas (`#F5F1E8`)**: Warm, unbleached sketchbook paper with subtle fibrous tooth.
- **Card & Sheet White (`#FFFDF7`)**: High-grade drafting stock and tipped-in loose leaf inserts.
- **Primary Ink (`#171717`)**: Fine-liner pigment ink pen (0.5mm felt/nib) for core typography, structural outlines, and principal diagrams.
- **Graphite / Secondary Ink (`#57534C`)**: 2B pencil and dilute ink wash for metadata, secondary copy, rule lines, and faint construction guides.
- **Translucent Highlighter (`#F5D547`)**: Felt marker yellow (`mix-blend-mode: multiply`) applied as uneven spans beneath crucial text, selection pills, and badge backgrounds.
- **Correction Red Ink (`#E94B3C`)**: Used strictly as an editorial accent for hand-drawn alert callouts, underline strokes, error stamps, and directional arrows.

## Typography

The type hierarchy balances precision drafting with handwritten personality:
- **Architectural Core (`Space Grotesk`)**: Headlines and structural body typography borrow from modernist technical posters. Characterized by wide proportions and geometric clarity.
- **Technical Monospace (`Space Mono`)**: Used for code blocks, labels, timestamps, metadata keys, and tabular data.
- **Hand-annotated Layer**: Annotations, marginal commentary, tips, and directional markers apply dynamic transforms (`rotate(-1.5deg)` to `rotate(1deg)`) with loose tracking to preserve human immediacy.
- **Underlining & Emphasis**: Underlines are rendered with SVG rough strokes or highlighter spans rather than standard CSS text-decoration lines.

## Layout & Spacing

The layout is grounded in a fluid technical grid layered over a faint graph paper coordinate system (composed via an SVG grid pattern of 24px × 24px rules at 8% opacity in `#57534C`).

- **Columns & Breakpoints**:
  - **Desktop (1024px+)**: 12-column layout with 24px gutters, 40px canvas margin, and dedicated marginalia gutters for sticky notes and arrows.
  - **Tablet (768px - 1023px)**: 8-column layout with 20px gutters and 28px margins. Sticky notes collapse into inline callout blocks.
  - **Mobile (<768px)**: 4-column layout with 16px gutters and 16px margins.
- **Spacing Rhythm**: Layout spacing respects multi-tier vertical cadence: notes tilt slightly out of alignment by 0.5° to 1.5° to break rigid computerized parity while maintaining readable block flow.

## Elevation & Depth

This system avoids digital drop shadows and blurred Gaussian lighting. Depth is tactile and analog:

1. **Hard Ink Cast Shadows**: Cards and active press states project solid offset shadows using `box-shadow: 3px 3px 0px #171717` or `4px 4px 0px #171717`.
2. **Layered Paper Stacking**: Floating notes appear affixed to the canvas using a pseudo-element translucent masking tape strip (`rgba(245, 241, 232, 0.75)` with frayed SVG ends).
3. **Paper Lift**: Elevated hover states translate elements `-2px, -2px` while expanding the hard cast shadow to `5px 5px 0px #171717`.
4. **Active Depress**: Clicked buttons snap flush via `transform: translate(2px, 2px)` and `box-shadow: 1px 1px 0px #171717`.

## Shapes

The geometry mimics rapid mechanical drafting:
- Standard shapes maintain minimal roundedness (`border-radius: 2px` to `4px`) or use asymmetric border radii (e.g. `255px 15px 225px 15px / 15px 225px 15px 255px`) to reproduce organic hand-drawn rectangles.
- Badges and indicators use hand-drawn circles and ovals generated via SVG squiggly borders (`stroke-dasharray` micro-variations).
- Sticky note strips have imperfect torn bottom edges or dog-eared corner folds.

## Components

### Buttons
- **Primary Ink Button**: Background `#171717`, text `#FFFDF7`, border `2px solid #171717`, hard shadow `3px 3px 0 #57534C`. Hover lifts to `-1px, -1px`.
- **Sketch Button (Secondary)**: Background `#FFFDF7`, text `#171717`, rough border `2px solid #171717`, hard shadow `3px 3px 0 #171717`.
- **Marker Ghost Button**: Transparent background, text `#171717`, on hover gains an uneven `#F5D547` marker stroke behind label text.

### Cards & Sheets
- **Drafting Card**: Background `#FFFDF7`, solid `1.5px solid #171717` boundary, `3px 3px 0 #171717` shadow. Contains a top header bar split with a dashed divider line.
- **Sticky Memo**: Background `#FFFDF7` with a top header pseudo-element simulating yellowed cellophane drafting tape (`height: 14px`, `width: 60px`, `background: rgba(230, 220, 190, 0.6)`). Slight `-1deg` tilt.

### Text Inputs & Form Fields
- Fields render as lined notebook entries or boxed cells. Background `#FFFDF7`, bottom border `2px solid #171717` (or four-sided irregular stroke), typography `Space Mono`.
- Focused state applies a glowing translucent highlighter outline (`box-shadow: 0 0 0 3px #F5D547`) with pencil-drawn prompt indicators.

### Checkboxes & Radios
- Checkboxes render as hand-drawn squarish boxes (`18px × 18px`). Checked state draws an animated `#171717` or `#E94B3C` pen tickmark.
- Radio buttons use hand-drawn irregular circular rings with a scribbled filled ink core.

### Chips & Badges
- Background `#F5D547` or `#FFFDF7` outlined with `1.5px solid #171717`. Text in `Space Mono` uppercase. Rotated by `±1.2deg` for an authentic stamped impression.

### Lists & Navigation
- List bullets replace generic dots with custom SVG pen doodles: mini arrows `->`, check boxes `[x]`, asterisks `*`, or hand-circled digits.
- Tab bars use physical folder tab silhouettes with paper clip or scotch tape indicators over active items.