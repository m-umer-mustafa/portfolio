---
name: Muhammad Omer Mustafa, portfolio
description: Two lines, one engineer. A schematic transit map where the Models line and the Web line cross at a single interchange.
colors:
  map-paper: "#f4f4f1"
  map-ink: "#2a2925"
  ink-secondary: "#504f4a"
  ink-tertiary: "#6b6a64"
  rule-grey: "#d8d7cf"
  models-green: "#0a7c55"
  web-raspberry: "#d1495b"
  models-green-ink: "#08664a"
  web-raspberry-ink: "#b3384b"
  station-white: "#ffffff"
  terminus-paper: "#e9e8e1"
  terminus-ink: "#f4f4f1"
  terminus-ink-secondary: "#5a5953"
  terminus-rule: "#d3d2c9"
  night-paper: "#121417"
  night-ink: "#edede8"
  night-ink-secondary: "#b7b8b2"
  night-ink-tertiary: "#8f918b"
  night-rule: "#2c3036"
  night-models-green: "#2fb582"
  night-web-raspberry: "#f0677b"
  night-models-green-ink: "#4cc795"
  night-web-raspberry-ink: "#f58595"
  night-terminus: "#1c1f24"
  night-terminus-ink-secondary: "#a9aba6"
  night-terminus-rule: "#343840"
typography:
  display:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.75rem, 6.1vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  metric:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "'tnum' 1, 'lnum' 1"
  contact:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  small:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  route-stop:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.625rem)"
    fontWeight: 800
  panel-metric:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
  summary:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
  button:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  panel-line:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
  map-label:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 700
  map-here-label:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
rounded:
  focus: "4px"
  panel: "14px"
  terminus: "clamp(20px, 2.4vw, 36px)"
  pill: "999px"
  round: "50%"
spacing:
  gutter: "clamp(20px, 4.2vw, 60px)"
  header: "72px"
  max: "1440px"
  section: "clamp(88px, 12vw, 160px)"
  stop: "34px"
  terminus-gap: "clamp(96px, 12vw, 168px)"
components:
  button-solid:
    backgroundColor: "{colors.map-ink}"
    textColor: "{colors.map-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.map-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  copy-pill:
    backgroundColor: "transparent"
    textColor: "{colors.terminus-ink}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  icon-button:
    textColor: "{colors.map-ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  station-panel:
    backgroundColor: "{colors.map-paper}"
    textColor: "{colors.map-ink}"
    rounded: "{rounded.panel}"
    padding: "18px 20px 16px"
    width: "300px"
  terminus-panel:
    backgroundColor: "{colors.terminus-black}"
    textColor: "{colors.terminus-ink}"
    rounded: "{rounded.terminus}"
  roundel:
    backgroundColor: "{colors.station-white}"
    rounded: "{rounded.round}"
    size: "28px"
---

# Design System: Muhammad Omer Mustafa, portfolio

## Overview

**Creative North Star: "The Two-Line Map"**

The whole site is one schematic transit diagram. Two coloured lines, Models (green) and Web (raspberry), are the only colour in the system; they cross once, at an interchange that holds his photograph and the label "You are here". Every project is a station: a dot on the map, a row on its line's section, a number beside it. The page is read the way a passenger reads a map: name, line, stop, distance.

The material is map paper and ink. Ground is a warm-cool off-white paper, type and rings are near-black ink, structure is drawn with hairline rules, thick rounded line strokes and ringed dots. Depth comes from ink borders and from one dark panel at the end of the line, never from drop shadows. The night theme is the same map printed for the dark: a blue-black ground with brighter line inks, not an inverted copy.

It rejects the category default of a dark navy "Hi, my name is" hero over a grid of equal project cards, and it rejects decoration that the map would not print.

**Key Characteristics:**
- Two line colours, each always named in words beside its colour.
- Lines are 16-unit strokes with round caps and joins, bent only at 45 degrees.
- Stations are ground-filled dots with an ink ring; the interchange is a larger ring.
- Hanken Grotesk only: 800 for anything that is a name or a number, 400 for reading text, 600 for interface labels.
- Flat paper; the terminus footer is the single dark panel, in both themes.

## Colors

Paper, ink and two line colours; everything else is a step of ink or a rule.

### Primary
- **Models Green** (#0a7c55; night #2fb582): the Models line. Map strokes, the line rail beside Models stops, roundels, legend swatch, nav dot, and the text-selection highlight.
- **Web Raspberry** (#d1495b; night #f0677b): the Web line. Same roles on the Web side, plus text selection inside the terminus panel.
- **Models Green Ink** (#08664a; night #4cc795) and **Web Raspberry Ink** (#b3384b; night #f58595): the line colours when they carry text (stop metrics, "Live" notes, station-panel line labels). Darker in light, brighter at night, to hold AA contrast.

### Neutral
- **Map Paper** (#f4f4f1; night #121417): page ground, header, mobile menu, station panel fill.
- **Map Ink** (#2a2925, a warm charcoal like printed map ink; night #edede8): headings, rings, solid button fill, borders that carry structure, the route fill.
- **Ink Secondary** (#504f4a; night #b7b8b2): ledes, summaries, legend, inactive nav.
- **Ink Tertiary** (#6b6a64; night #8f918b): dates, stack lists, separators.
- **Rule Grey** (#d8d7cf; night #2c3036): 1px row dividers, the unfilled route track.
- **Station White** (#ffffff): station fill on the light map. At night the station takes the ground colour (#121417), so stations read as holes in the line.
- **Terminus Paper** (#e9e8e1; night #1c1f24) with **Terminus Ink** (#2a2925; night #f4f4f1), **Terminus Ink Secondary** (#5a5953; night #a9aba6) and **Terminus Rule** (#d3d2c9; night #343840): the footer panel, a deeper sheet of the map paper by day and a lifted dark panel by night.

### Named Rules
**The Two Lines Rule.** Green and raspberry belong to the two lines and to what sits on them. They are never a generic accent, a button fill, or a background wash, and every use is paired with the line's name in words.

**The Line-Ink Rule.** When a line colour sets text, use its ink variant (models-green-ink, web-raspberry-ink), never the stroke colour.

## Typography

**Display, Body and Label Font:** Hanken Grotesk (ui-sans-serif, system-ui fallbacks), loaded at 400, 500, 600, 700 and 800. Before it arrives, text renders in "Hanken Grotesk Fallback": Arial (regular) and Arial Bold resized with `size-adjust` and ascent/descent overrides measured against Hanken. The font swap therefore moves nothing; desktop CLS on load measured 0 on throttled Slow 4G. One family carries the whole map, the way a transit authority's signage face does.

Hierarchy is weight-led: names and numbers jump straight to 800 with tight negative tracking; reading text stays at 400; interface labels sit at 600. Numbers use tabular lining figures (the `.num` utility). Headings balance their lines; paragraphs wrap pretty.

### Hierarchy
- **Display** (800, clamp(2.75rem, 6.1vw, 5.75rem), 0.95, -0.035em, max 9.5em): the hero headline only.
- **Headline** (800, clamp(2.25rem, 4.6vw, 4.25rem), 1, -0.03em): line section titles, led by a roundel.
- **Metric** (800, clamp(2.5rem, 4vw, 3.5rem), 1, -0.035em, tabular): the number each stop was judged on, set in the line's ink colour.
- **Contact** (800, clamp(1.25rem, 2.4vw, 2.75rem), 1.12, -0.03em): the email and WhatsApp links at the terminus.
- **Title** (800, clamp(1.5rem, 2.3vw, 2rem), 1.1, -0.02em): stop names; route titles and station-panel names use the same voice smaller (1.25 to 1.625rem).
- **Lede** (400, clamp(1.0625rem, 1.35vw, 1.25rem), 1.5, max 34rem): hero introduction; section ledes use 1.125rem.
- **Body** (400, 1.0625rem, 1.55, max 40rem): summaries and details.
- **Label** (600, 0.9375rem): nav links, stop meta, dates.
- **Small** (600, 0.875rem): footer headings, legend, copy pill, base line.

## Layout

One centred column (max 1440px) with a fluid gutter (clamp(20px, 4.2vw, 60px)) and a fixed 72px header. The hero fills max(100svh, 760px): text top-left, the map absolutely positioned under it across the right two-thirds and the lower band, anchored bottom-right (`xMaxYMax meet`). Sections open with clamp(88px, 12vw, 160px) of space; a two-column head puts the title left and the lede bottom-right.

Project rows are a four-column grid (76px rail, 150 to 210px meta, fluid body, 200 to 280px metric) separated by 1px rules with 34px vertical padding, hung from a 16px line rail. Below 1024px the row collapses to three columns and reads name, date line, summary, details; below 720px to two, with the metric after the summary.

Breakpoints observed: 1023px (map stacks under the text, station panel off), 960px and 640px (toolkit 3 to 2 to 1 columns), 900px and 520px (footer grid), 860px (nav becomes a menu; route turns vertical), 720px (section head stacks), 639px (phone map geometry). The footer email sizes to its column (container query, at most 1.75rem) so it always stays on one line; the copy pill joins its line wherever both fit. Hover effects are gated on `(hover: hover) and (pointer: fine)`.

## Elevation & Depth

Flat. Hierarchy is carried by ink weight and borders, not lift.

**Shadow Vocabulary:**
- `inset 0 0 0 1px var(--foot-rule)`: the terminus panel's hairline edge, so the dark panel holds its shape on the night ground. It is a border drawn as a shadow, not elevation.

The header gains an 18px paper-to-transparent scroll-edge fade only after the page scrolls under it, instead of a divider line.

**The Flat Paper Rule.** No drop shadows, no glows, no blur layers. If something must stand off the page it gets a 2px ink border (buttons, station panel) or it becomes the terminus.

## Shapes

Round where the map is round, square where the page is a sheet. Lines and swatches have fully rounded ends (99px); buttons, the copy pill, icon buttons and the skip link are full pills (999px); stations, roundels and route dots are circles with thick ink or line-colour rings (5 to 7px). The station panel is the one small-radius box (14px, 2px ink border); the terminus panel takes a fluid larger radius (clamp(20px, 2.4vw, 36px)). Sections, rows and the toolkit grid are square, divided by 1px rules, with the toolkit opened by a 2px ink rule.

**The Map Grammar Rule.** Line strokes bend only at 45 degrees, with round caps and joins, 16 units thick on the map and 16px (12px on phones) as a section rail. Nothing on the map is drawn at another angle.

## Components

### Buttons
Two pills, nothing else. **Solid** (ink fill, paper text) for the primary action; **Line** (2px ink border, transparent) beside it. 48px tall, 22px side padding, 600 weight, optional 18px stroke icon. Hover (fine pointers only): solid mixes 16% paper into the ink; line takes a 7% ink wash. Press scales to 0.97 over 160ms. Focus: 2px ink outline, 3px offset.

### Copy pill
The terminus's one control: 40px pill, 1.5px terminus-rule border, small label. Its copy and check icons cross-fade with a 3px blur and 0.85 scale over 200ms; the label reads "Copied" for 1.8s. Hover lifts the border to terminus-ink-secondary; press scales to 0.96. At 1100px and up it sits on the email's line.

### Links
One underline treatment: a 1.5px current-colour bar that draws left to right over 200ms on hover, focus or press. `link--rest` keeps a 28% hairline underneath at rest, for links inside running text. Arrow links pair it with a 16px arrow that nudges 2px up-right on hover.

### Navigation
Header: brand mark and name left, nav centre-right, theme switch right. Nav links are 600 at 0.9375rem in ink-secondary; Models and Web carry a 9px line-colour dot. The current section takes ink colour and a 2px underline that scales in from the left. Below 860px the nav becomes a full-screen paper menu of 2rem/800 rows divided by rules, entering with a 260ms drawer curve.

### Roundel
The map's own icon for a line: a circle with a thick ring in the line colour and a station-coloured centre (28px with a 7px ring; scaled up beside section titles, 16px in the station panel).

### Station panel (signature)
Hovering or focusing a station on the desktop map opens a 300px paper panel with a 2px ink border and 14px radius, anchored to the station and scaling from it (0.96 to 1, 180ms out, 120ms in). It reads line roundel and name, project name, one-line summary, then a rule and the metric. Hidden below 1024px.

### Stop row (signature)
A project on its line: a 30px ringed dot sitting on the line rail, meta (dates, kind), name, summary, details, a dotted stack list, links, and the metric in the line's ink colour. The dot fills with ink on hover, focus-within or `:target`.

### Route and toolkit
The route is a 12px rounded track with an ink fill that grows as the section scrolls through (scroll-driven, horizontal on desktop, vertical below 860px), with 36px ringed dots; the current stop's dot is filled. Each line section's rail works the same way: a faint track (the line colour at 24%) with the solid line filling down to the middle of the screen as you read. The toolkit is the map legend: a 1px ruled grid of groups, each keyed by a 26x8px line swatch (a hard half-and-half split for skills on both lines) that draws in from the left as its group scrolls into view.

### Terminus panel
The footer is a dark inset panel in both themes: terminus-black ground (lifted to #1c1f24 at night), large fluid radius, hairline inset edge, inset from the viewport by clamp(8px, 1.1vw, 16px). Both lines drop in from the top edge and stop on a bar. It holds the contact links, two short lists, a base line, and the full-width "OMER MUSTAFA" wordmark cropped by the panel's bottom edge, which rises once into its crop when the panel is 35% in view.

### Motion
Three moments, all off under reduced motion: the map draws on load as four arms converging on the interchange (800ms, ease-out cubic, stations pop in as their arm passes, interchange last), then a "you are here" ring pings three times around the photo and stops; the route and the line rails fill as they scroll; and the terminus arrives (Wordmark.tsx). As the footer scrolls in, the two line stubs run in from the panel's top edge and the letters of OMER MUSTAFA spring up out of the crop one after another, each tipping upright about its own foot with a slight overshoot (scroll-linked, so it reverses). When the name has fully arrived, the Models line and the Web line run across it in opposite directions and cross in the middle (1.15s ease-in-out heads, tails 260ms behind); each letter hops and takes the passing line's colour. A fine pointer near the name stretches the closest letters up out of the crop and tints them their word's line (OMER green, MUSTAFA red); a click or tap reruns the two lines. Everything else is feedback under 200ms on the shared curves. Theme changes cross-fade over 260ms.

Names for each motion (animation-vocabulary), so briefs and reviews use one word for one thing:

| Motion | Term |
| --- | --- |
| Metro arms tracing in on load (`stroke-dashoffset`) | **Line drawing**, orchestrated so the arms converge on the interchange |
| Station roundels arriving from `scale(0.9)` + opacity | **Scale in**, timed to the arm passing (not a bounce, so not *Pop in*) |
| Hero title, intro, actions rising 14 / 10 / 6px | **Stagger** of fade-and-translate entrances, non-uniform delays and distances |
| Wordmark letters springing up out of the crop | **Stagger** of **Scroll-driven** rises, **Pop in** overshoot |
| Two lines running across the name | **Orchestration**: lines as the lead, letter hops as **Follow-through** |
| Letters stretching toward the pointer | Decorative mouse-tracking, damped (spring-like lerp) |
| Line rails and legend keys filling with the scroll | **Scroll-driven animation** (`animation-timeline: view()`) |
| "You are here" ping | **Pulse**, three iterations then still |
| Theme switch | **View transition** (cross-fade between the two themes) |
| Route bar filling with scroll | **Scroll-driven animation** |
| Theme icons swapping | **Crossfade** with a 3px **Blur** to mask the swap |
| Buttons at 0.96–0.97 on `:active` | **Press / Tap feedback** |
| Station panel growing from its station | **Origin-aware animation** |

## Do's and Don'ts

### Do:
- **Do** name the line in words wherever its colour appears (legend, section title, station panel).
- **Do** set text in line colour only with models-green-ink (#08664a) or web-raspberry-ink (#b3384b), and their night variants.
- **Do** bend every line at 45 degrees with round caps and joins.
- **Do** put a number, a link or a repo beside every project claim, with tabular figures.
- **Do** keep the terminus an inset panel one step off the ground: by day a deeper sheet of the same paper (#e9e8e1, ink text), by night a lifted dark panel (#1c1f24). **Don't** use near-black (#121212) anywhere in the day theme; it reads as a hole in the paper.
- **Do** gate hover on fine pointers and give every pressable control a scale press (0.96 to 0.97).
- **Do** keep feedback motion under 200ms on the ease-out curve (cubic-bezier(0.23, 1, 0.32, 1)).

### Don't:
- **Don't** use Models green or Web raspberry as a generic accent, button fill or background.
- **Don't** add drop shadows; the only box-shadow is the terminus's 1px inset edge.
- **Don't** lay projects out as a grid of equal cards; projects are stations on a line.
- **Don't** add decorative colour gradients. The hard-stop two-line swatch and the header's paper scroll-edge fade are map devices, not decoration.
- **Don't** add a second typeface or a mid weight for headings; names and numbers are 800.
- **Don't** add a fourth motion moment; new motion is feedback only.
