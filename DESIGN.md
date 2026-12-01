---
name: Mutuals
description: Your Instagram follow lists drawn to scale as one set diagram, read from your own export in the browser.
colors:
  notFollowingBack: "#ff6b4a"
  notFollowingBack-pale: "#ffe1d9"
  fans: "#2563eb"
  fans-pale: "#dce7ff"
  mutuals: "#34208f"
  mutuals-pale: "#e9e1ff"
  ink: "#0f1b2d"
  ink-2: "#4a5568"
  rule: "#dfe3ea"
  ground: "#ffffff"
  wash: "#f4f6f9"
  outline: "#9aa5b5"
  field-stroke: "#b9c1cd"
  error-ink: "#a3200a"
typography:
  display:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(24px, 3.2vw, 34px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.6vw, 30px)"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  body:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "2px"
  full: "50%"
spacing:
  page-pad: "clamp(20px, 4vw, 48px)"
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "16px"
  xl: "24px"
  column-gap-mobile: "40px"
  column-gap-desktop: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "#24344d"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.wash}"
  button-quiet:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  tab:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    padding: "10px 16px"
    height: "52px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  input-filter:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 44px 0 14px"
    height: "44px"
  note:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  drop-zone:
    rounded: "{rounded.sm}"
    padding: "24px"
  drop-zone-over:
    backgroundColor: "{colors.mutuals-pale}"
---

# Design System: Mutuals

## Overview

**Creative North Star: "The Diagram Is the Interface"**

Mutuals is a white sheet with one figure on it: an area-proportional Euler diagram of "You follow" and "Follow you", drawn flat in three region colours. Everything else on the page is ink, hairlines and type, arranged to read that figure and to move through its three lists. The diagram is both the headline and the navigation: its regions are clickable, and the same three colours return as tab swatches, list-header rules and row hover tints, so colour always means "which set".

Density is calm and list-like. Structure comes from 1px hairline rules and 2px near-square corners, not from containers; there are no raised cards and no elevation. Weight carries emphasis: counts and the wordmark run at 800, prose at 400, so a page of numbers reads in one glance. Motion is a single gesture, the circles gliding once from their dashed empty outlines to their measured positions, plus quick state fades.

**Key Characteristics:**
- One figure, drawn to scale, three flat region colours; everything else is ink on white.
- Region colour is a set identity, repeated as swatch, header rule and row tint, never decoration.
- Hairline rules (1px) and 2px corners; flat, no elevation.
- Heavy tabular numerals against regular-weight prose, one grotesk family.
- Never information by colour alone: every region also carries a text label and a count.

## Colors

A neutral ink-on-white page with exactly three saturated hues, each owned by one region of the diagram.

### Primary (the three regions)
- **Coral** (notFollowingBack): "You follow, they don't follow back". Left-only region, its tab swatch, its list-header rule. Numerals on coral are Ink.
- **Signal Blue** (fans): "They follow you, you don't follow back". Right-only region and its swatch/rule. Numerals on it are white.
- **Lens Violet** (mutuals): the overlap. Also the drag-over state of the drop zone and the text caret, because "dropping the export in" is the act that produces mutuals. Numerals on it are white.
- **Pale tints** (notFollowingBack-pale, fans-pale, mutuals-pale): the hover/focus tint of rows in that region's list. Coral-pale also backs error messages; violet-pale is the text selection colour.

### Neutral
- **Night Ink** (ink): text, primary buttons, the selected tab, focus outlines, numbered step discs. Primary-button hover deepens to #24344d.
- **Slate** (ink-2): secondary text: promise line, counts beside headings, notes, legends, FAQ answers, footer.
- **Hairline** (rule): every 1px divider: header base, tab separators, list rows, guide steps, FAQ, footer.
- **Ground** (ground): the page and the stroke that separates overlapping circles.
- **Wash** (wash): quiet fills: notes, settings tables, inline code, button and tab hover.
- **Outline Grey** (outline): the dashed empty-state circles and the dashed drop-zone border.
- **Field Stroke** (field-stroke): input borders and the scrollbar thumb. Placeholder text is #66707f; visited usernames dim to #5b6577.
- **Error Ink** (error-ink): error message text, on coral-pale.

### Named Rules
**The Three Sets Rule.** Coral, blue and violet each mean one set and appear only where that set is meant: its region, swatch, header rule, row tint. No fourth hue, and no region colour used for generic emphasis.

**The Never-Alone Rule.** A region colour is always accompanied by its label and count. Colour confirms; text informs.

**The Three Lightnesses Rule.** The region colours differ in lightness, not just hue: Coral is light, Signal Blue is mid, Lens Violet is dark (relative luminance about 0.32 / 0.15 / 0.04). That keeps the three regions distinct under red-green and blue-yellow colour blindness and in greyscale. A palette change must keep this order and spacing; check it with Chrome's vision-deficiency emulation.

## Typography

**Display Font:** Schibsted Grotesk Variable (with system-ui, sans-serif)
**Body Font:** Schibsted Grotesk Variable
**Label/Mono Font:** ui-monospace, SF Mono, Menlo for inline code only

**Character:** One sturdy news grotesk across a wide weight range (400 to 800). Heavy weights do the shouting, sizes stay modest.

### Hierarchy
- **Display** (500 with 800 for the leading number, clamp(24px, 3.2vw, 34px), 1.15, balanced wrap): the results sentence above the diagram ("31 of the 120 people you follow don't follow you back.").
- **Headline** (750, clamp(24px, 2.6vw, 30px), 1.2): guide and FAQ headings. The list panel heading is 24px/700, with its count in Slate at 500; 20px on mobile once results show.
- **Title** (700, 20px; 18px for guide step titles and tab counts): drop-zone title, step headings, tab numbers.
- **Numeral** (800, 26px, tabular): counts drawn inside diagram regions.
- **Body** (400, 16px, 1.5): all prose and list rows; guide column capped at 68ch, lede at 17px, promise at 60ch.
- **Label** (400, 14px, Slate): notes, legends, privacy line, footer, asides. Mobile tab labels drop to 13px.
- **Wordmark** (800, 22px, -0.02em), beside the three-circle mark.

### Named Rules
**The Tabular Numbers Rule.** Tabular figures apply only to numbers (summary bold, diagram counts, tab counts, list counts, step numerals), never to prose, because this face makes punctuation tabular too.

**The Weight-Not-Size Rule.** Emphasis is a weight jump (to 650-800), not a size jump. Strong inline text is 650.

## Layout

A single centred column, max 1200px, with fluid side padding (page-pad). Below 900px everything stacks: header, diagram stage, drop zone or tabs, then the guide or list, with a 40px gap. At 900px and up the main area becomes two columns at 5fr / 6fr with a 64px gap; the left stage (summary, diagram, tabs) is sticky 24px from the top while the right column scrolls.

After results load on mobile, the page tightens: the promise line hides, the diagram caps at 170px tall, and the tabs become a sticky three-up segmented bar at the top of the viewport. User lists flow in an auto-fill grid of 190px minimum columns with a 24px column gap, so desktop shows two columns and phones one. Internal rhythm is small and even: 8-16px inside components, 20-28px between groups, 48px before the FAQ.

## Elevation & Depth

Flat. No component is lifted and there is no shadow vocabulary for depth. Separation comes from hairline rules, wash fills and the ink inversion of the selected tab. The only box-shadow in the build is a flat inset 3px underline under each mobile tab count, coloured with that tab's region; it is a rule, not a shadow.

### Named Rules
**The Flat Sheet Rule.** Nothing floats. Use a 1px Hairline, a Wash fill, or an Ink inversion to separate; never a drop shadow or a raised card.

## Shapes

Rectangles are near-square (2px radius) everywhere: buttons, inputs, tab group, notes, errors, drop zone, row highlights, focus outlines, inline code. Circles are true circles: the diagram, the tab swatches (14px, 2px ring, filled when selected), the 32px numbered step discs, and the wordmark's three-circle mark. Nothing sits between those two shapes; no pill or 8-16px rounded boxes. Dashed strokes (5/5 on circles, 1.5px on the drop zone) mean "empty, waiting for data" and turn solid on drag-over or once data arrives. Icons are small stroked SVGs (12-16px, 1.5-1.75 stroke, no fill).

## Components

### Buttons
Plain, ink-bordered, confident.
- **Shape:** near-square (2px), 44px minimum height, 18px side padding, weight 600.
- **Primary:** Ink fill, white text; hover #24344d. Used for "Choose your export" (it wraps the file input, so it takes the focus outline via focus-within).
- **Secondary:** Ground fill, 1px Ink border, Ink text; hover to Wash ("Try sample data", "Download CSV").
- **Quiet:** transparent border, Slate text ("Start over").
- **Transitions:** background and colour, 0.15s ease.

### Region Tabs (segmented control)
- **Desktop:** a stacked group inside one 1px Hairline border; each row 52px min, swatch + label + bold tabular count; rows split by Hairlines; hover Wash.
- **Selected:** Ink fill, white text, swatch filled with its region colour inside a white ring (so dark violet stays visible on Ink).
- **Mobile with results:** a sticky three-column bar; swatch hidden, count on top with a 3px region-coloured underline (white on the selected tab), 13px label below, columns split by vertical Hairlines.

### Inputs / Fields
- **Filter:** 44px tall, 1px Field Stroke border, 2px corners, white fill, 44px right padding to hold a clear button (12px stroked X in a 44px hit area). Native search-cancel is suppressed.
- **Focus:** border goes to Ink plus the global 2px Ink outline offset 2px.

### Drop Zone
- Dashed 1.5px Outline Grey border, 24px padding, title (20px/700), Slate subline, button row, privacy line with a 16px stroked lock icon.
- **Drag-over:** fills Mutuals-pale, border turns solid Lens Violet; at the same time the diagram's empty circles stroke solid in coral and blue.
- **Error:** Error Ink on Coral-pale, 10px 12px padding, 2px corners.

### User List
- Rows separated by Hairlines, 44px min height, the link bleeding 8px past the column edge for its hover tint. Hover and focus tint the row with the current region's pale colour and reveal a 12px outbound-arrow icon. Visited usernames dim.
- **Panel header:** heading + count, filter and actions, closed by a 3px rule in the current region colour.

### Set Diagram (signature)
- Two circles of area proportional to "following" and "followers", the overlap clipped as a lens.
- All three regions always fill at full strength, matching the wordmark. The selected region is outlined with a 5px Ink stroke (drawn around exactly that region via clip and mask), so selection never depends on hue. Counts sit centred in a region only when they fit.
- Regions are separated by 3px Ground strokes.
- **Empty:** dashed Outline Grey circles with "You follow" / "Follow you" hints.
- **Motion:** circles transform into place over 1.1s on cubic-bezier(0.16, 1, 0.3, 1); counts fade in after 0.6s. Fills change in 0.25s. All motion is removed under reduced-motion.

### Guide Steps and FAQ
- Steps: an ordered list between Hairlines, each with a 32px Ink disc carrying a white tabular numeral, title 18px/700, settings shown as a two-column Wash table.
- FAQ: native details/summary rows, 56px min, weight 650, a drawn chevron (1.5px borders) that rotates on open.

## Do's and Don'ts

### Do:
- **Do** draw quantities to scale; the diagram's areas must stay proportional to the real counts.
- **Do** tie every use of coral, blue or violet to its set, and pair it with the set's label and count.
- **Do** separate with 1px Hairline (rule) and fill quiet areas with Wash (wash).
- **Do** keep rectangles at 2px corners and circles fully round.
- **Do** keep interactive targets at 44px minimum and focus as a 2px Ink outline offset 2px.
- **Do** use dashed Outline Grey for "empty / waiting" and solid strokes for "has data".
- **Do** use tabular figures on numbers only.

### Don't:
- **Don't** add drop shadows, raised cards or elevation; the sheet stays flat.
- **Don't** introduce a fourth accent hue or use a region colour as generic emphasis.
- **Don't** use mid-range rounded corners (pills, 8-16px boxes).
- **Don't** imitate Instagram's or Meta's branding, logo or gradient (PRODUCT.md brand commitment).
- **Don't** convey meaning by colour alone.
