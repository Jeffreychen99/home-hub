# Required UI workflow

These guidelines apply to all UI work in this repository, including feature pages that share the Hub theme. Read them with [DESIGN.md](DESIGN.md), [STYLE.md](STYLE.md), and [IMPLEMENTATION.md](IMPLEMENTATION.md). They govern the process for producing and verifying changes; the other documents specify the current product and visual direction. Explicit user instructions take precedence.

## 1. Establish the target and shared owner before implementation

Read COMPONENTS.md. Identify the family shell, component owner, affected consumers and permitted slot differences. If adding a variant, document its need and consumer list there. Do not start with route-specific styling.

Treat a request to match a reference exactly or closely as a fidelity requirement, not permission to produce something loosely inspired by it. Do not substitute familiar design conventions for features you have not inspected.

Identify the approved baseline, requested changes, states, target screen sizes, and relevant references. Reuse existing session context and connected/local references before asking the user to repeat themselves. If a necessary reference is unavailable, state that limitation; do not claim to have inspected it. Continue independent work where possible.

Inspect references deliberately:

- Compare at the same apparent size, aspect ratio, zoom, and relevant state.
- Study silhouette, curvature, negative space, proportions, alignment, asymmetry, spacing, and layering.
- Study font family or letterforms, width, height, weight, slant, baseline, outline, softness, and shadow separately.
- Study fill, transparency, edge thickness, glow direction, gradient falloff, and color relationships.
- For motion, watch multiple complete cycles. Record direction, duration, easing, phase offsets, repetition, pauses, and what changes with selection or interaction. A still image or isolated frames cannot establish all of these.
- Inspect behavior as well as appearance: hover, selection, keyboard focus, activation, dragging, release, loading, empty, error, and disabled states as applicable.

For each named reference screen, inventory its background geometry/textures, transform/material/texture animation, loop/reset logic, camera/fog, foreground frame and controls. Record an explicit status for each: source-backed, documented adaptation, fallback-only, or unfinished. Porting selected foreground assets does not complete a screen. A static capture cannot satisfy an animated source background. Inspect the actual source table/offset and callback; do not infer behavior from a similar screen or from the absence of a panel entrance track. Keep static patterns only as loading/error/unsupported/reduced-motion fallbacks, never as an undisclosed default replacement. Verify the final retained feature workspace and its opaque surfaces as well as the standalone renderer.

Translate the observations into a short acceptance checklist before coding. Distinguish observed facts, measured values, approximations, and unresolved questions. Do not present guessed timings or geometry as exact measurements.

## 2. Prove the component before broad rollout

For a new visual language, implement one representative component with its important states first. Validate it against the reference before extending it throughout the UI. Once approved, reuse that construction and its tokens; do not independently approximate it on each page.

Choose a representation that can preserve the required geometry and behavior. Use custom paths, masks, or tracing when the reference requires them. Do not substitute a letter, generic icon, or disconnected decoration for integrated geometry. Preserve circles and radii during resizing rather than stretching them.

Adapt scale and placement to the task. Consistency does not mean giving a small form action the dimensions of a main-menu button, or applying display lettering to dense body text. Keep hierarchy, readable data, and clear destructive actions.

## 3. Diagnose causes instead of stacking patches

When a result differs, identify the responsible layer or mechanism before editing. Check the canonical source, final applicable CSS, computed styles, inherited effects, masks, compositing, and actual rendered pixels as relevant.

Do not keep adjusting blur, border width, opacity, or color around an unsuitable construction. If separate pieces create seams, fix their geometry or rendering model. If colors differ despite matching numeric values, investigate color space and compositing.

Keep shared components and style tokens centralized. Edit canonical theme files and regenerate outputs. Avoid accumulating competing overrides. When working in a legacy override stack, make a focused change and remove superseded rules where safe and verifiable; do not mix a broad cleanup into an unrelated small fix.

## 4. Verify rendered color and motion

Sample representative areas rather than edge pixels contaminated by text, antialiasing, glow, or background. Record the source color profile when available. Raw RGB values are not interchangeable across ICC profiles or CSS color spaces.

Compare the rendered result on the intended display/browser. Use appropriate gamut support and a reasonable fallback. A computed fill value alone does not prove a visual match. Preserve meaningful color semantics and contrast.

Verify animation by watching it over time. An animation name, nonzero duration, or changing transform only proves that something runs. It does not prove the right direction, cadence, pause, intensity, or resemblance. Check reduced-motion behavior too.

## 5. Perform visual and functional QA before reporting completion

Inspect the actual refreshed UI, not just source code or a temporary page. Where authorized and safe, refresh the user's open page so the result is visible there; avoid losing unsaved edits or interrupting active sessions.

Compare the result against the full acceptance checklist and approved baseline, not only the latest correction. Catch nearby defects yourself: seams, mismatched cap shading, wrong negative space, unintended inner glow, clipping, oversized empty areas, washed-out colors, and regressions in other states.

Check representative desktop and phone layouts, including constrained height or landscape where relevant. Verify readable text, comfortable touch targets, reachable controls, intentional local overflow, and keyboard operation. Do not conceal layout problems with clipping or globally disabling scrolling.

Use checks appropriate to the change. Syntax checks and functional tests complement visual comparison; they cannot replace it. Do not add low-value tests that merely mirror styling implementation.

Save screenshots of useful verification states. For temporal claims, use direct observation across cycles or a supported recording; do not present a still as proof of motion. Preserve business logic, active tasks, user data, and existing form state during visual QA.

## 6. Report with evidence and maintain the handoff

State what changed and how it was checked. Distinguish implemented, observed, approximated, unverified, and user-approved. Do not claim “matches,” “exact,” “verified,” or “complete” based only on a successful edit, rebuild, computed property, or one flattering screenshot.

Fix discrepancies found during review before handing work back when they are within scope. The user should not have to serve as the primary detector of basic reference differences. Ask for input only when a material preference or missing requirement cannot be resolved from the reference and existing context; routine reversible corrections do not need a new approval cycle.

When feedback reveals a general failure mode, update the reusable guideline or component rather than treating it as an isolated tweak. Preserve accepted decisions and record pending work accurately for the next session. Update the design documents when the user changes the baseline.

## Sibling comparison gate

A shared change is incomplete until sibling pages have been compared at identical desktop and phone viewport sizes. For Finance, exercise Investing, Spending, Stocks and Accounts, including section navigation and cached return navigation. Measure frame edges, title/BACK placement, toolbar/action sizes, navigation and content origin; inspect content density and deliberate overflow. Test narrow/short views and long labels. Automated interaction/structure checks complement saved screenshots. Never approve a shared component from only one page. Record checks and remaining limits in VALIDATION.md.

## Completion gate

Before handing off UI work, confirm:

- The relevant reference was actually inspected and uncertainties are identified.
- The component's important visual and interaction states were checked against the target.
- Rendered color, transparency, geometry, text, and any changed motion were reviewed.
- Representative desktop/mobile behavior and accessibility were checked as applicable.
- Switch between Investing, Spending, Stocks and Accounts at the same desktop and phone widths. Confirm that the frame edges, horizontal insets and section-navigation column stay aligned. Make sure shared actions stay in the same place and leave space around Back.
- The default state uses available space for useful content. Essential summaries are visible when there is room, and filters sit with the page or section they govern.
- No known in-scope defects or unintended data/session changes remain.
- The live page reflects the change, supporting evidence is saved, and the report accurately describes its limits.


## Seamless navigation within a shared family

Switching sibling views must preserve the actual shell, header, BACK and primary navigation nodes, their geometry, brightness and animation phase. Prepare incoming content, scripts and inactive styles before committing; do not unmount the frame, apply destination styles to the still-visible old page, dim the whole page or insert loading text that moves it. Keep the previous useful view while loading. Slow loading/error feedback uses a non-shifting status slot; fast cached switches should not flash a loader.

Use a short content-only change (Finance: 120ms opacity transition), or an immediate change with reduced motion. This is a deliberate web navigation adaptation, not an original Melee timing claim. Do not reapply feature-entry pivots, slides, camera changes or whole-screen transitions when the user remains inside the same shell, even when an Accounts content palette differs. Reserve expressive scene-entry motion for actual feature/composition changes.

Rapid tab clicks and browser Back must remain responsive; the latest requested destination wins and visual overlays must not intercept input. A cancelled/stale navigation must not remove styles still used by the displayed page. Preserve original form handlers, page lifetimes, cached-data revision checks and unsaved content state. Check uncached, cached, rapid, Back and reduced-motion paths in desktop/phone comparisons. Still screenshots alone are not proof of smooth motion.


## Stable first paint and history navigation

A transition must never expose an unfinished layout. Establish the final theme, local lettering, scene heading, navigation and panel dimensions before first reveal. Keep initialization bounded and reveal usable fallback content on failure; do not block on remote data or optional rendering assets. Preload critical fonts and reserve space for asynchronous content. Do not reapply the initial reveal gate during ordinary updates.

Back/Forward restores the settled view without an entrance replay. Local route changes are immediate; cross-document navigation must not leave the old page collapsed or transparent while loading. Navigation may gently change opacity, but cannot scale, unfold, pivot, clip-reveal or animate page dimensions. Explicit drag rotation and menu idle/selection artwork are separate behaviors. Test direct loads, reloads, Back/Forward, rapid navigation and font/layout readiness on desktop and phone.


## Home renderer handoff is part of readiness

On return via the actual BACK control, Home's native frame and visible native button canvases are critical first-paint content. Font/layout readiness alone is insufficient: never show the earlier SVG/CSS menu and then replace it with differently shaped native artwork. Wait for the native frame render, completed button export and first paint of visible rails. Start the initial frame/preview at settled idle poses; retain normal idle and subsequent selection animation. This is a narrow exception to the rule against waiting for optional rendering assets: the visible Home artwork is structural, not optional decoration.

Use a bounded 2500ms presentation decision. If Home cannot prepare its graphics, reveal the fallback and lock that choice for the document; late graphics cannot visibly replace its geometry. Also prepare Home when returning from Codex within an already-visible document. Verify the actual BACK link from feature pages on the real served origin, including its first visible presentation and later settled presentation; testing only browser Back or localhost's generic navigation is insufficient. A short dark preparation interval may remain; do not claim gapless cross-document navigation.

## Persistent app requirement

Follow [PERSISTENT-APP.md](PERSISTENT-APP.md). Feature navigation stays in one document with one retained Home renderer. Prepare incoming content without blanking the current screen; BACK reveals existing Home immediately. Preserve workspace drafts, pause hidden visual/read work, bound caches and keep jobs independent. Verify actual feature returns and browser history at desktop and phone sizes; first-use data latency is distinct from document loading. Do not add new cross-document feature links, feature iframes, duplicate graphics runtimes or readiness replays.

## Follow the existing control precedent
Before adding or moving a control into a group, inspect the existing siblings and reuse their component role, classes, shape, typography, spacing and selected/focus/disabled states. Same-row controls serving the same purpose must use the same component; a new label or destination does not justify a different button family. In EO Actions, Run setup, Auction Market and Codex are all `hub-utility-tool` subtabs, not native circular action rails. Apply the shared class at creation, before decoration runs. Verify every sibling in both selected and idle states at desktop and phone widths; a mismatch blocks completion. Fix the owning component or missing role rather than adding a per-button visual override.

## Melee typography throughout the UI
Use the bundled Melee families for all interface text: MeleeSIS for small status labels, body copy, table cells and compact data; MeleeMenu for display headings and prominent values. Do not introduce system-ui, Arial or another unrelated primary font for new UI text. Generic fallback families are permitted only after the Melee family. Match the existing sibling typography and inspect computed font families as well as screenshots, including small runtime-generated labels. Session panels order numeric stats, item drops and compact activity durations; align durations in one label/value grid and omit redundant headings. Keep drops visible before activity details on desktop and phone.

## Required scroll-state and space audit

Before declaring a record/detail layout complete, inspect its actual scroll owner at the top, at least one middle position and the bottom, then open a record and return with scroll restored. Introducing a new local viewport includes wiring its scroll state into the family router; document-only scroll restoration is insufficient. Repeat at desktop and phone widths and a constrained-height viewport. Capture the scrolled state, not only first paint. Confirm pinned headers are flush with their viewport, opaque, aligned with columns and never preceded by exposed rows; the first and last records, disclosures and actions must remain reachable. Check nested scroll regions individually. A zero document overflow measurement does not prove that a local panel is correct.

For every conspicuous empty region, identify the layout rule creating it (for example, an expanding identity flex item or reserved sidebar height). Compare that region against nearby cramped figures, displaced secondary facts and unnecessary local scrolling. Fix grouping/allocation at the owning component; do not merely enlarge everything or add content. Judge large desktop and phone screenshots with real long names, realistic account counts and loaded/error data. Verify the corrected state after refreshing the served application, including template caches and retained workspaces. Record specific observed states and limits in VALIDATION.md; unit tests and initial screenshots alone cannot establish visual completion.
