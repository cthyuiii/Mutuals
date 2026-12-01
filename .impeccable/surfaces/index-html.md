---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/App.tsx"]
---

## Scope

The single page of Mutuals (index.html + src/). Mode: Operate (the tool), with an embedded Read section (the export guide). Audience: anyone with an Instagram account, mostly on a phone. Task: get the export, drop it in, read three lists.

## Direction contract

THESIS: The data is a set comparison, so the page draws it to scale: an area-proportional Euler diagram of "You follow" and "Follow you" whose three regions are the three lists. Refuses the category default of a stat row plus avatar list in a rounded white card.

OWN-WORLD: White ground, ink #0f1b2d. Flat ink circles: coral #ff6b4a (you follow only: not following back), blue #2563eb (follow you only: fans), dark violet #34208f lens (mutuals). Schibsted Grotesk, heavy weights for counts, tabular figures. Hairline rules, square-ish 2px corners, no shadows, no cards. Region colour repeats as the swatch on tabs and the rule on list headers.

STORY: The visitor learns they need their own export (Instagram has no API for this and wants no password given away), follows the guide, drops the ZIP, sees the diagram resolve to their real proportions, taps a region, scans or searches the list, opens profiles, downloads CSV.

FIRST VIEWPORT: Mobile: wordmark + one-line promise; the diagram (empty dashed outlines before data) at full width; drop zone with "Choose your export" button and "Try sample data"; guide begins below. Desktop: left column diagram + drop zone, right column the guide. After data: diagram + segmented tabs left, filterable list right.

FORM: Set Diagram, candidate 1 of my ordered list (IMPECCABLE'S PICK, chosen by the user). seed:b6cead8dd1d4b742. Signature move: the diagram is drawn to scale and its regions are the navigation; circles move from the empty outline into their measured positions once.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
