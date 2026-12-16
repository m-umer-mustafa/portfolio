---
name: Muhammad Omer Mustafa, portfolio
description: Two lines, one engineer. A schematic transit map where the Models line and the Web line cross at a single interchange.
colors:
  map-paper: "#f4f4f1"
  map-ink: "#4a4944"
  ink-secondary: "#615f5a"
  ink-tertiary: "#6b6a65"
  rule-grey: "#d8d7cf"
  models-green: "#45987a"
  web-raspberry: "#d36a74"
  models-green-ink: "#2f7356"
  web-raspberry-ink: "#a94953"
  station-white: "#ffffff"
  terminus-paper: "#e9e8e1"
  terminus-ink: "#4a4944"
  terminus-ink-secondary: "#5f5e58"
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
    backgroundColor: "{colors.terminus-paper}"
    textColor: "{colors.terminus-ink}"
    rounded: "{rounded.terminus}"
  roundel:
    backgroundColor: "{colors.station-white}"
    rounded: "{rounded.round}"
    size: "28px"
---

# Design System: Muhammad Omer Mustafa, portfolio

<!-- impeccable:design-map -->
Name: Muhammad Omer Mustafa, portfolio
Colors: primary: models-green #45987a; neutral: map-paper #f4f4f1; primary: web-raspberry #d36a74; primary: models-green-ink #2f7356; primary: web-raspberry-ink #a94953 (+21 more in the sidecar)
Fonts: Hanken Grotesk (display, headline, metric, contact, title, lede, body, label, small, route-stop, panel-metric, summary, button, panel-line, map-label, map-here-label)
Type sizes: display clamp(2.75rem, 6.1vw, 5.75rem), headline clamp(2.25rem, 4.6vw, 4.25rem), metric clamp(2rem, 4vw, 3.5rem), contact clamp(1.25rem, 2.4vw, 2.75rem), title clamp(1.5rem, 2.3vw, 2rem) (+11 more in the frontmatter)
Spacing: gutter clamp(20px, 4.2vw, 60px), header 72px, max 1440px, section clamp(88px, 12vw, 160px), stop 34px, terminus-gap clamp(96px, 12vw, 168px)
Radius: focus 4px, panel 14px, terminus clamp(20px, 2.4vw, 36px), pill 999px, round 50%
North Star: "The Two-Line Map"
Rules:
- The Two Lines Rule. Green and raspberry belong to the two lines and to what sits on them.
- The Line-Ink Rule. When a line colour sets text, use its ink variant (models-green-ink, web-raspberry-ink), never the stroke colour.
- The Flat Paper Rule. No drop shadows, no glows, no blur layers.
- The Map Grammar Rule. Line strokes bend only at 45 degrees, with round caps and joins, 16 units thick on the map and 16px (12px on phones) as a section rail.
Don't:
- Don't use Models green or Web raspberry as a generic accent, button fill or background.
- Don't add drop shadows; the only box-shadow is the terminus's 1px inset edge.
- Don't lay projects out as a grid of equal cards; projects are stations on a line.
- Don't add decorative colour gradients.
- Don't add a second typeface or a mid weight for headings; names and numbers are 800.
- Don't add a fourth motion moment; new motion is feedback only.
Do:
- Do name the line in words wherever its colour appears (legend, section title, station panel).
- Do set text in line colour only with models-green-ink (#2f7356) or web-raspberry-ink (#a94953), and their night variants.
- Do bend every line at 45 degrees with round caps and joins.
- Do put a number, a link or a repo beside every project claim, with tabular figures.
- Do keep the terminus an inset panel one step off the ground: by day a deeper sheet of the same paper (#e9e8e1, ink text), by night a lifted dark panel (#1c1f24).
- Do gate hover on fine pointers and give every pressable control a scale press (0.96 to 0.97).
- (+1 more)
Components (16): Buttons, Copy pill, Links, Navigation, Roundel, Station panel (signature), Stop row (signature), Route and toolkit, Terminus panel, Motion, Solid Button, Line Button, Arrow Link, Nav Link, Station Panel, Stop Row
Full: .impeccable/design-full.md (read a section when you need its detail)
