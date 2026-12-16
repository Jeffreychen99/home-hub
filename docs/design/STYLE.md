# Home Hub visual style — current

Read [DESIGN.md](DESIGN.md) for product principles. These details record the user's accepted main-menu direction and the mistakes to avoid.

## Minimize scrolling

Keep primary controls, summaries and frequent actions visible together at normal text size. Use available width and remove redundant spacing before adding scroll areas. Let long lists scroll within their own space while their controls stay in view. Avoid nesting a scrolling list inside a scrolling sidebar. Check short desktop and phone layouts with populated data, long labels and larger text. Keep every action reachable when space runs out.

## Button silhouette and fallback

The original-asset renderer is primary. Its retained SVG fallback uses a single continuous shape: pointed/slanted left end, straight horizontal span, and a genuinely circular right end with the traced curled opening. The right-end feature is geometry and negative space, **not a typed P, an icon placed on top, or a dark P-shaped insert**. Its opening shares the translucent interior of the idle button.

The cap must stay circular as the button changes width. Change the straight span rather than stretching the whole outline. One coordinate system must cover the rail and cap; separately shaded parts produced visible joins, little extensions, and gaps. Selected fill must meet the rim without an inset hairline.

Keep the accepted relatively short widths and asymmetric stagger. Do not widen all buttons to fill the screen. The right preview should feel connected to the menu, not stranded across empty space. Current desktop composition is capped at 1080px; buttons retain their size within that tighter frame.

## Surface and light

Idle buttons have dark, translucent navy interiors: background motion remains visible, but the interior is not fully transparent. Their thin amber edge reads as light with graduated falloff, not a thick solid outlined border. Idle glow belongs **outside** the opening, not bleeding inward. Keep the mask that excludes interior glow.

Selected buttons are strongly saturated yellow with near-black lettering. Do not replace the selected fill with pastel gold. Use soft graduated outer light. The circular selection halo is a separate pale yellow-green accent; do not make every glow pale to match it.

### Color reference

Sampled from Dolphin on the user's display:

| Use | Recorded value |
| --- | --- |
| Selected yellow | RGB 255, 202, 0 / `#FFCA00` |
| Idle lettering amber | approximately RGB 203, 151, 50 / `#CB9732` |
| Idle rail | approximately RGB 143–153, 108–118, 43–46 |
| Idle interior | current implementation `#020613b8` |
| Circular halo | current implementation `#CCE889` |

**Color-management matters:** Dolphin's native screenshot included a display ICC profile. Reusing its raw RGB values as sRGB made Chrome's selected fill appear washed out. The accepted fix uses `color(display-p3 1 .792157 0)` for selected fill, rim, stroke, and yellow glow where supported, with `#FFCA00` as the fallback. This is the approved visual match on this display, not a claim that raw screenshot RGB is universally interchangeable across color spaces. Compare color-managed output before changing values again.

## Lettering

The menu uses the local source-derived MeleeMenu font and MeleeSIS body font, with a slight slant coherent with the button. Arial Narrow belongs only to the historical fallback, not the primary typography. Keep straight stems straight, preserve intended bowls/counters, and compare source glyphs at realistic sizes. Fit labels inside the usable rail while reserving the sloped end, circular cap, outline and slant. Keep labels concise rather than raising their height or letting them cross the ends.

Idle letters are amber with a dark outline and a fuzzy, graduated edge. Both the colored letter edge and dark surrounding halo need subtle softness. Selected letters are near-black with gentler softness. There is **no extruded depth, bevel, hard offset shadow, or 3D shading**.

Fallback tuning is recorded in history. Do not apply old raster-blur values to converted fonts. Preserve readability for data, forms and small controls.

## Motion

- Background wireframe and light/orbit layers move continuously at different rates, with subtle depth.
- Idle button rails have subtle brightness variation and a traveling glint.
- The selected circular end has a close halo plus **inward-contracting** blue rings, delivered rhythmically with a quiet interval. Never emit a constant stream outward.
- Current pulse approximation: 2.4s cycle, two rings offset .24s, scale 2.15 down to 1 during the first 38% of the cycle, then invisible until the next beat. These timings are adjustable through reference comparison; they were not instrumentally measured from Dolphin.
- Click and drag anywhere appropriate on the menu changes its perspective substantially; release returns smoothly to center. No C-stick badge or dedicated C button.
- Selection changes update right-side shortcuts and the associated illustration. Keep the layered irregular frame, translucent teal pane, faint feature artwork and surrounding orbital animation.
- Respect reduced-motion preferences for every new animation.

## Applying the style elsewhere

Use this button and lettering family consistently for navigation and meaningful actions, with sizes adapted to context. Do not turn dense tables, body copy, every label, or every input into giant glowing menu lettering. Keep destructive actions clearly identifiable and data colors meaningful. Do not change game artwork or overlay colors merely to make them yellow.

## Visual acceptance checklist

Check selected and idle states, circular end curvature, negative-space transparency, absence of joins, outer-only idle glow, saturated selected fill, fuzzy but readable text, inward pulse direction and rest interval, keyboard focus/activation, and drag auto-centering. Compare at equal size and across multiple frames. Then verify phone portrait, phone landscape/short height, and desktop without hiding unreachable content.

## Original-asset direction

The user subsequently requested original Melee menu graphics as the UI itself. Original geometry, textures and tracks now take precedence over the traced SVG/Arial approximation. Retain SVG/CSS as a graphics-loading fallback. Do not redraw assets that already exist locally. Preserve responsive placement, accessible DOM controls, readable data and custom Hub names. Read [the asset pipeline and limits](../../theme/background/README.md) before changes.

The main frame, right panel/art, shared button artwork and display/body lettering now come from local game assets through documented web adapters. Layout, label assembly, font contour conversion, material/lighting adaptation and some cap/glint playback differ from the original renderer; do not claim a pixel-identical game engine. This rollout is implemented and awaiting user review.

## Feature control alignment

Center feature-page action and navigation labels in the usable straight rail, with asymmetric padding reserving the circular cap. Native rail labels center within the opening. Numbered Event section rows use their shared left-aligned data-row treatment; they are not circular rails. Keep top navigation comfortably wider than compact actions (currently 168px minimum on desktop); phone navigation uses available grid width. Inspect idle, selected, focus and wrapped labels after changing sizes. Inline account editors and data-table controls retain their quieter data-oriented alignment.


## Clean scalable text and complete pulses

Preserve the original letterforms and spacing using the smooth-contour font build. Do not scale thresholded pixel-edge outlines or keep the whole page in a 3D transform at rest; both made the web text look rougher than the reference. Retain the approved restrained text softness without raster blur on small control labels. Ring textures must represent complete circles: the extracted quarter texture requires mirrored reconstruction before use in an SVG image. Watch complete inward-pulse cycles, selected/idle transitions and viewport edges after changes. See the renderer README for the reproducible build and performance checks.


## Component roles and shared tokens

[COMPONENTS.md](COMPONENTS.md) defines shell slots and permitted variants. Shared controls own their silhouette, lettering, focus, selected/disabled/destructive states and fitting. Use display type for navigation/headings, readable body type for messages/data and monospace for logs. Preserve tabular numerals for comparative data. Small inline utilities use the shared compact treatment; do not invent per-page buttons.

Finance dimensions live only in `theme/finance-shell.css`: frame maximum 1560px, full-width desktop section row, gap16px and inset18px; phone inset 10px. Desktop section navigation switches to the common picker below 1100px; the header stacks page controls below the title at 700px. Change these tokens and breakpoints for the entire family. Header, BACK, scope controls, refresh, panel padding and scrolling have one owner. Configuration may change surface palette, not outer geometry.

BACK is a small angular yellow/black tab with a red leading accent, accessible name “Back to main menu” and at least 44px touch height. No audio control or duplicate brand bar. Melee utility hover/focus uses yellow fill and near-black text; keyboard focus remains discernible.

Equivalent fields, disclosures and charts use shared type, focus, spacing and semantic colors. Page-specific charts may change content geometry and scale, not unrelated surrounding chrome. Use concise labels and retain meaningful provenance/coverage context through accessible disclosure.

## Navigation presentation

Home is retained between features. BACK reveals it without a document load, renderer rebuild, unfold or font swap. Feature preparation keeps the previous useful screen visible. Shared-family changes animate only ready content; never flash the entire frame. Style → Rules demonstrates retained frame/draft behavior. See [PERSISTENT-APP.md](PERSISTENT-APP.md).

## Shared alignment anchors

Related tabs, introductory copy, form rows, contextual notes and actions must use one parent-owned content grid. Align their outer left edges; align field starts across repeated rows and trailing actions with the same content right edge. Adjacent columns start on one top line unless an explicit heading row spans both. Do not independently center or width-cap an inner form while its tabs remain full-width. Apply a necessary maximum width to the whole related group. Reset inherited navigation/heading margins inside composed layouts; use the parent's gap and padding for intentional spacing. Decorative angled tips may overhang only by a consistent, documented inset.

Verify actual bounding rectangles and screenshots at wide desktop, phone and short-height sizes, including sibling tabs and wrapped labels. Check outer edges separately from text baselines and input edges. Fix the shared owning grid or inherited rule, not child-specific transforms, spacer elements or compensating offsets.

## Follow the existing control precedent
Before adding or moving a control into a group, inspect the existing siblings and reuse their component role, classes, shape, typography, spacing and selected/focus/disabled states. Same-row controls serving the same purpose must use the same component; a new label or destination does not justify a different button family. In EO Actions, Run setup, Auction Market and Codex are all `hub-utility-tool` subtabs, not native circular action rails. Apply the shared class at creation, before decoration runs. Verify every sibling in both selected and idle states at desktop and phone widths; a mismatch blocks completion. Fix the owning component or missing role rather than adding a per-button visual override.

## Original background fidelity

Named Melee screen families use their own original animated backgrounds: EO uses Character Select; all Music Add/Search/Discover/editor views use Stage Select. Preserve source geometry, materials, texture animation, phase and loop/reset timing. “Quiet” means keeping content readable and controlling draw cost; it does not authorize silently freezing or replacing authored motion. Static CSS artwork is a fallback, with its limits recorded. Reduced motion intentionally freezes a rendered source pose. Portrait projection may preserve the original horizontal composition; document this as an adaptation. Do not reuse the Home scene as an undisclosed substitute for another family.

## Melee typography throughout the UI
Use the bundled Melee families for all interface text: MeleeSIS for small status labels, body copy, table cells and compact data; MeleeMenu for display headings and prominent values. Do not introduce system-ui, Arial or another unrelated primary font for new UI text. Generic fallback families are permitted only after the Melee family. Match the existing sibling typography and inspect computed font families as well as screenshots, including small runtime-generated labels. Session panels order numeric stats, item drops and compact activity durations; align durations in one label/value grid and omit redundant headings. Keep drops visible before activity details on desktop and phone.


## Use available space for readability
Avoid large unused regions while the primary content is cramped or small. Before adding information, give existing figures, rows, charts and controls a readable scale and let the main panel use its available height. Keep navigation proportional to its few choices; do not reserve a broad empty sidebar at the expense of the subject. Use shared family tokens and content-aware grids, not spacer elements, arbitrary stretching or page-specific shell overrides. Preserve useful grouping/breathing room; filling every pixel is not the goal. Verify wide desktop, short desktop and phone with real content. Primary summaries should fit without page scrolling; dense records may scroll locally. Compare sibling screens so a space fix does not create inconsistent chrome, clipping, or unnecessary scrolling elsewhere.

Finance has three main tabs: Investing, Spending and Accounts. Stocks sits beside Portfolio, Allocation and Insights in Investing’s numbered section row, or the common phone section picker. The stock lookup route keeps Investing selected in main navigation.

## Keep related information within one visual group

A full-width row is not permission to spread related fields to opposite edges. Keep an entity's name, current value and primary change adjacent with bounded gaps. Use remaining width for relevant secondary facts or a larger primary visualization, rather than a growing empty flex child. Secondary facts belong in available summary space before they displace core records into scrolling. Do not add filler, duplicate visible facts, or stretch text merely to occupy space. Reflow the subject component within the shared shell; keep its information hierarchy legible at wide, medium and phone widths.

## Scroll boundaries and fixed headers

Each dense record region has one explicit scroll owner. Keep the section heading outside that viewport and table column headings inside it, pinned flush to its top with an opaque surface and visible divider. No scrolled row may appear above, through, or beside a pinned header. Padding belongs outside the record viewport; a sticky header inside a padded ancestor can leave a visible strip of rows above itself. Keep headers and rows on the same column grid. Prefer real table semantics, separate borders for sticky table cells, and ordinary local scrolling; never solve header overlap with arbitrary top offsets, duplicate floating headers or hidden records. All record edges and controls must remain reachable at the bottom and after restoring scroll.
