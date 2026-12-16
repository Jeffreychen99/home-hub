# Home Hub UI principles — current specification

Updated November 30, 2026. This file owns product principles. [COMPONENTS.md](COMPONENTS.md) owns component contracts, [STYLE.md](STYLE.md) visual tokens, [FEATURE-SCREENS.md](FEATURE-SCREENS.md) page compositions, [IMPLEMENTATION.md](IMPLEMENTATION.md) code ownership, and [UI-WORKFLOW.md](UI-WORKFLOW.md) verification. Historical decisions belong only in [history/](history/), not as competing instructions below current rules. Explicit user instructions take precedence.

## Consistency is structural

Pages in the same feature family must share their shell and interaction components. Differences belong in content and explicitly defined slots. Fix shared defects in the shared implementation and validate every affected consumer. Sharing colors or CSS selectors alone does not satisfy this rule.

Before creating UI, identify the existing shell and components. Reuse them or make the smallest reusable extension. A different dataset, route, chart or date filter does not justify another frame, toolbar, navigation system or spacing scheme. Do not copy a component into a page to customize it.

## Visual identity

The reference is Super Smash Bros. Melee running in Dolphin, including geometry, typography, layering and motion. Preserve the approved Home composition and original-asset pipeline; SVG/CSS remains a loading/unsupported-graphics fallback. Named feature compositions adapt Melee to web content; they are not claims of a complete native renderer or pixel-identical port. Source/code audits are evidence, not authority to reinterpret approved UI.

## Product priorities

Home is a feature menu with Codex, Music Add, Finances, Endless Online and Style. BACK is the sole shared return-to-main-menu control on feature pages. No menu music, audio toggle, duplicate brand header or Menu footer. Computer remains reachable from Home. Music Add song preview/editing audio is unrelated and remains supported.

The site behaves like an app: show essential summaries on arrival, minimize document scrolling, and use deliberate local scrolling for long messages/records. Never conceal useful content by clipping it. Remove duplicate headings, unnecessary settings, implementation noise and repeated explanations. Keep material estimate/coverage limitations available.

Financial defaults: Investing shows portfolio/daily changes and movers; account breakdown is secondary. Spending shows monthly progress and category breakdown together. USD is fixed. Preserve calculations, reimbursement semantics, coverage and gain/loss colors. Accounts configuration shares the Finance shell with different content/palette.

EO prioritizes the game window with HP/Mana/TNL inside it; desktop stats beside it, phone stats below. Include meaningful kills, pickups, XP/rates/ETA and item name/collected/in-bag data when available. No separate stats tab, repeated HP, map number, position or zoom toggle. Keep Kill playtest clear and one EO-only Codex entry point. Checking/reconnecting must not falsely claim no session. Missing telemetry is not measured zero.

Music Search/Discover/editor share one Stage-family shell. Waveform, trim and metadata form one editor; keep the prepared workspace mounted and preserve edits. No separate Trim/Details pages. Selection is not permission to download or import.

Codex retains history, sessions, approvals and its growing composer. Drafts expand, shrink and scroll at a bounded height. Failed sends preserve drafts.

## Responsive behavior and accessibility

Desktop and phone use deliberate arrangements of the same components. Share breakpoints within a family; pages cannot independently pick navigation behavior. Honor safe areas once, comfortable touch targets, keyboard focus, arrow/Enter navigation where applicable, and reduced motion. Phone drag rotation must preserve vertical scrolling and form/chart gestures. Dense data uses readable body typography.

## Change scope

Do not change financial meaning, submit chats, start/stop playtests, import songs or alter data during UI verification. Preserve active sessions and form state. Implemented and observed are distinct from user-approved; describe limits accurately.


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
