# UI component contracts

Current, December 2, 2026. Required for every UI change. These are implementation contracts, not optional appearance suggestions.

## Reuse rule

Identify the family shell and each reused component before editing. Reuse the canonical owner. If a component cannot serve the task, extend it with the smallest named variant and record its purpose here. A dataset, route, selected tab, date scope or API difference is not an exception to shared layout.

## Finance shell contract

| Slot | Owner / invariant | Allowed content differences |
| --- | --- | --- |
| Outer frame | `finance-shell.css`; same maximum width, inset, border geometry and viewport budget | Event/Options palette |
| Header | `finance-shell.js`; one title/toolbar/BACK grid | Section title |
| Scope controls | `.finance-toolbar` inside header | Month/filter controls relevant to page |
| Shared action | Existing refresh form moved into common toolbar slot; labeled Refresh uses the150×44px native circular-ended Melee rail, not an angled icon utility | Accessible purpose, original handler/status |
| Sections | One `.finance-body.finance-screen-host`; full-width horizontal numbered section row on desktop with visible full-height dividers between section cells (separate from number-gutter borders), common picker below1100px | Concise labels, selected section |
| Content | One `.screen-stack`; stable origin, panel padding and local scrolling | Charts, metrics, records, forms |
| Root panel | `.finance-panel`; one quiet surface, connected heading provides title | Actual financial content |

All four routes use `#app-content.finance-shell > .finance-shell-header + .finance-body`. The header owns `.melee-scene-title`, `.finance-toolbar` and BACK. The body owns `.screen-nav` and `.screen-stack`. Original content/form nodes are moved, not cloned. No route-specific outer wrapper/grid, width, inset, title offset, toolbar placement or breakpoint overrides.

## Shared controls and states

| Component | Canonical owner | Required contract |
| --- | --- | --- |
| Native rail/action | `controls.js`, `controls.css`, source renderer | Shared fitting, geometry and hover/focus/selected/disabled/destructive states |
| Compact utility | `utility-controls.css` | Same angular treatment; use only for genuine small actions |
| Section/session row | `feature-scenes.js`/`.css` | Number/selection/keyboard state; no giant rail around dense rows |
| BACK | `back-navigation.js`/`.css` | One original destination, 44px touch target, keyboard focus, no duplicate return link |
| Form field | `theme.css`, family content styles | Shared readable type, focus, label association and sizing; no per-page decorative input system |
| Composer | `composer.js`, `feature-layouts.css` | Grow/shrink/cap, preserve drafts, no submit side effects |
| Disclosure/topic tabs | Existing semantic details/tab adapter | Real aria-expanded/selected state, keyboard access, preserve mounted content |
| Chart/data region | Shared Finance type/semantic tokens; existing chart renderers | Same typography/surface/status conventions; scales/data geometry may differ |
| Loading/empty/error | Family content slot | Distinguish pending, unavailable, confirmed empty and measured zero; retain useful last data |
| Motion/drag | `motion.js`, `menu-drag.js`, `transitions.js` | Source-backed tracks, reduced motion, release centering, preserve field/chart gestures |

Content panels that take focus for keyboard scrolling keep their focus indicator during keyboard navigation. Pointer presses inside a panel must clear its whole-panel outline while preserving focus cues on individual controls. The shared controls and theme own this behavior.

## Permitted variants

- Home uses its approved main-menu composition.
- At 700 px and below, section navigation buttons across Hub, Music and EO use the shared compact angular `hub-nav-tab` variant, matching Finance primary links; normal task actions and session stats retain the native action rail. This keeps short screen labels readable without squeezing the circular caps.
- Style uses one Options frame, shared section controls, and BACK across Library, Skills, Theme and Rules. At 700 px and below, section controls reuse the shared compact angular variant to keep labels legible.
- Music Search and Discover share one screen. Reserve the bottom navigation for switching between available workflow steps such as Search and Edit Song.
- EO uses Character-family game/session composition; Music uses Stage-family choice/editor composition. Auction Market Buy and Sell share the same positions for View, Refresh, search and Aeons on hand. On wide screens, Sell places Current listings and Sale proceeds next to each other above the full-width inventory. Narrow screens stack those sections in reading order. Keep bag counts readable when the listing limit disables selling.
- Accounts uses the Finance shell with Options palette and configuration rows.
- Main Codex retains its functional sessions/conversation toolbar; EO Codex retains the EO shell. Both share the compact composer in public/chat.js and theme/feature-layouts.css. Its label reflects the Hub defaults in chat-defaults.json, which the bridge applies when starting a turn. The shared angular Melee utility uses a 28×26px surface within a 44×44px hit area for the send arrow or the active reply’s interrupt square. The composer leaves permission decisions and playtest controls with their respective owners.
- On phones, the three Finance primary links use the shared compact angular navigation variant (`hub-nav-tab`) rather than squeezing large circular rails until the letters become unreadable. It is generated from the same utility-control source; desktop retains native rails.
- Dense inline data utilities use compact controls; primary navigation/task actions use native rails.

No other exception is implicit. Document the affected component, user need, smallest variant, consumers and validation when adding one. Routine reusable fixes are already authorized; do not introduce an unnecessary approval step.

## Change and review contract

1. Name the owner and every consumer affected by the change.
2. Change that owner; remove directly superseded rules instead of appending another competing override.
3. Rebuild consumers from canonical sources.
4. Check siblings at identical viewport widths/heights and comparable states. Compare shell edges, header/control placement, navigation, content origin, density and scroll behavior.
5. Exercise focus, selected/disabled, long labels, loading/empty/error and dense content where applicable. Test actual data with read-only navigation; use synthetic fixtures for destructive/error paths.
6. Fix in-scope discrepancies before completion. Record observations separately from implementation, approximation, user approval and unverified hardware behavior.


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

## Playtest match-start cue

Owner: `theme/playtest-start.js`, `playtest-start.css`, generated `melee-start-assets.js`. Consumers: EO Watch and Style → Theme's safe preview. Use the same component for both; never substitute CSS text for the available game artwork. A successful locally requested Tasks start only arms an invisible cue. READY starts after the first newly requested decoded game frame has been revealed and presented; it must never play over checking/empty/loading text. READY and GO share one uninterrupted source clock (85 +40 frames at60Hz), so GO begins immediately at the READY boundary without another network event or waiting pose. A request-generation guard rejects old in-flight frames. Existing sessions, reconnects, reloads and revisits never arm the cue. Stop, failed/finished launch, hidden view, leaving Watch or a two-minute unstarted timeout consume it. A slow launcher can wait invisibly without consuming any of the animation timeline. An inactive discovery response while the new launcher is running may leave the invisible cue armed. Only confirmed loss of the session should discard the last displayed game image or cancel its cue. Empty process-discovery results during an active launcher/native-host handoff are reconnecting, not proof that the playtest ended. A running/stopping job, a submitted launch, or a freshly displayed frame resets the absence counter; require two genuinely absent snapshots before showing “No active playtest.” Preserve the last picture during reconnects. While playing, game-window placeholders/status text are suppressed; vitals and external controls remain available.

Overlay only the game viewport, below HP/Mana/TNL; never cover stats, navigation or Kill playtest and never intercept input. Desktop and phone use the same contained 4:3 projection. Reduced motion holds still source poses. Missing artwork skips the decoration without affecting task status or startup. This component never starts or stops a game itself.

## Stable live control updates

`theme/control-labels.js` owns label writes: use `globalThis.HubControlLabels.set(control, text)` for updates to an existing button/link. It changes only the mounted label and skips equal strings. Never replace a decorated control's `textContent`, `innerHTML` or children just to change its name. Creation-time plain labels are fine. Preserve the actual control, listeners, focus, accessible name, label, SVG/ring nodes and painted canvas. The builder supplies this DOM-independent helper before Hub, EO, chat, Music and Finance entry scripts; scoped workspaces share it.

`controls.js` retains and repairs existing artwork when a legacy whole-control write occurs, within the mutation microtask before presentation. It must not swap a painted canvas for an empty one, drop readiness, restart the ring timeline or stop observing a control merely because it was moved. Native selected surface and text color commit together through `data-native-selected` after drawing. Pointer/focus/ARIA/disabled changes bypass idle frame throttling for the next presentation frame; idle source animation cadence stays unchanged. Disabled hover follows the same rule in CSS and the renderer. Apply this contract to every native action and Home rail, not just Send or Stats.

Verify repeated equal updates, actual label changes, legacy whole-control recovery, selection/focus/expanded/disabled transitions, resize, hidden views and return navigation. Check both graphical and unsupported-graphics paths; do not hide a flash with opacity or a transition. Regression suite: `theme/control-stability.test.mjs`.

## Codex activity transcript

Owner: `public/chat.js` with canonical `theme/feature-layouts.css`; consumers: general Codex and EO Codex, standalone and persistent workspaces. `chat.mjs` stores sanitized activity items in message order, updates by item ID, and maps saved Codex history through the same classifier. Small outline SVG icons and system body type reproduce the user's supplied Codex activity-row reference inside the existing Melee shells. These rows are informational, not native action controls. Running/completed/failed/interrupted states use truthful labels; no raw command, arguments, output or private reasoning is included. No shimmer is inferred from the still screenshot. Prior Hub-only saved messages cannot retroactively provide discarded tool events; reopened Codex history and new events can.

## Long-lived EO viewer connections

A server reconnect can rotate the Hub token while a Chrome/phone workspace stays mounted. EO status, catalog and frame reads must refresh credentials through the existing same-origin `/api/status` endpoint on403, coalesce concurrent refreshes, and retry the read once. Authentication/origin checks stay enforced. Never automatically replay a start, stop, auction or other mutation; refresh the connection and preserve the action for explicit retry. Do not report an authentication failure as proof that a playtest is absent. Keep retry work bounded, retain useful last-frame data and verify an already-open real browser tab as well as a fresh test browser.


## Auction reads during a hunt

The game adapter owns market status copy and reviewed requests. Browsing/listing views use the farming owner's concurrent read lane; reserve safe-break wording for transaction confirmations. A read is never permission to buy, sell or collect. Preserve one explicit review, fresh consent keys, retained uncertain intents and mutation non-replay. Desktop and phone share this behavior; no layout or control variant is introduced.


## EO market item presentation and Sell search

Owner: the game adapter with `theme/feature-layouts.css`; consumers: market item-name matches, Buy/Sell/proceeds/purchases result rows and confirmation review. Use the original local EO inventory icons from `gfx026.egf`, publication `InventoryGraphic * 2`, with the shared Apple-client black transparency key. `theme/item-icons/build.py` reuses the existing Endless.World decoder offline. Generated game artwork stays local and ignored. Never substitute a guessed icon for unknown identity; older owner replies may resolve a name only when it is unique in the matching local catalog. New replies carry itemId.

Icons are decorative beside readable names, lazy/async32px images contained at their original aspect ratio; missing art hides itself without losing the item name or action. `item-icons.mjs` serves only bounded numeric PNG names with ETags/browser caching, no server-side decoded image cache. Deployment through the frontend leaves the game-owning API alive.

Sell's “Find an item” filters the loaded sellable inventory locally, case-insensitively, including partial names. Clearing restores the list; no matches has explicit feedback. Typing never submits a market request or transaction. A filter change clears an open review; the exact review/price must still be explicitly confirmed. Keep this inside the existing market panel with its intentional local result scroll, using shared field/action styles on desktop and phone. New farmer replies permit up to512Sell rows rather than clipping at60, so local search can reach the full bounded inventory; other market views retain their existing60-row bound. Existing running owners adopt backend changes only on their next normal launch; never restart them for visual work.


## EO Tasks tool modes

The game adapter sets `data-task-tool` on the existing `.playtest-controls` owner and toggles the existing run panel's hidden state; `theme/feature-layouts.css` owns both arrangements. Run setup keeps a smaller secondary console. Auction Market has no run-status/output panel and uses its space for a responsive result grid. Preserve the console node and live job independently of visibility. Desktop and phone share the same controls/rows; phone fields stretch to their column and results consume remaining space with deliberate local scrolling.

My listings reads the owner's existing own-list snapshot and shows active rows/price/remaining time without offering cancellation. Collectables reads proceeds then auction deliveries sequentially on the same owner. Both reads can invalidate previous review tokens, so re-read only the selected source and match its stable listing ID (or a unique identity/amount/price for legacy replies) before opening confirmation. Ambiguous/changed rows require reload; do not pick the first match. An old owner that lacks active-list fields must show compatibility feedback, never a fabricated empty list. Apply new owner code on its next normal launch without interrupting the active hunt.

## Task workspace alignment

`theme/feature-layouts.css` owns the EO Tasks setup/console grid and both Run setup/Auction Market variants. The setup wrapper has no independent inset; its tab strip has an explicit zero top margin. Run setup's note and form fill that same column, without an independently centered 640px child. Setup and console share the desktop top anchor; phone stacking preserves the setup's left edge. Apply the general shared-alignment rule in STYLE.md when extending this component.


## Market arrival and listing capacity

Sell is the market default and reads inventory/own-list details automatically on opening the market or changing to Sell. Refresh repeats the current read. My Listings and Collectables are covered by the Sell workspace. Do not introduce polling, game-session starts/replacements or any automatic mutation for this arrival behavior. Buy starts with a local paged item browser below the shared toolbar (24 original-icon choices per page). Name search filters locally; selecting an exact item fetches its listings automatically. Keep meaningful empty/unavailable/loading messages; a local catalog is not evidence that any listing exists. No invented popular/trending items or default purchases. Distinguish duplicate names by item ID rather than guessing variants.

Sell keeps current listings and slot occupancy above its inventory grid. Count every server own-list row, including sold listings awaiting collection, against the user's10-slot limit. Unknown snapshot/count stays unknown and must not claim zero/free or full capacity. At10occupied slots, visibly gray and disable new-listing actions; also guard opening and submitting a Sell review. Keep current-list displays, search and collectable access usable. New owner replies carry listingCount/listingLimit; an older active owner must not be restarted solely for this UI. Current-list/limit live acceptance remains pending that owner's next normal launch.

## Market result states

An empty auction result must render a visible message inside the result-list region, not just leave the list blank or rely on a distant status label. Confirmed empty listings say “No listings available.” Empty sellable items, collectables and filtered results use specific labels. Missing data, failed reads and unresolved transactions must never be represented as confirmed empty. Current-owned listings follow the same rule.

## Auction collection grouping

Sell contains current listings and sellable inventory. Its collections section opens on Sale proceeds and offers a Purchased items switch for deliveries. Sale proceeds Collect all starts on the first click and shows a spinner beside the section heading plus a short status message. The active game session uses the same receipt-driven batch as iPhone, with one final listings refresh returned to the page. If a receipt is uncertain, the page shows the outcome and leaves the remaining proceeds for reconciliation. Purchased items still use sequential claims with refreshed review tokens. Buy and listing actions retain their review step.


Actions and Auction Market use the same compact red and gold badge for sold listings awaiting collection. The badge sits beside each tab label and keeps the label readable on phones. Use the verified count and clear it at zero. A temporary “!” indicates a sale notice while its count is being confirmed.

### Listing counter compatibility

Always show a readable numerator/limit beside Current listings. With a complete occupied count, use “9 / 10 listings.” Older owners may expose only active rows: show “9 / 10 active listings” and explain that sold rows awaiting collection may also occupy slots. This is confirmed active data, not a claim of nine total occupied slots. Ten active rows alone prove full capacity and disable new listing actions; fewer active rows cannot establish the exact occupied total. Missing rows/count remain unknown, never fabricated zero. This display fallback must not query another session or interrupt the farmer.

Game primary navigation contains Watch and Actions. Actions retains Run setup, Auction Market and Codex as mounted subtabs; switching preserves chat history and drafts. Legacy #tasks and #codex links resolve to Actions and its Codex subtab respectively. The owner is the game adapter with its theme/integration.css; generic Home Hub Codex remains independent.

## Follow the existing control precedent
Before adding or moving a control into a group, inspect the existing siblings and reuse their component role, classes, shape, typography, spacing and selected/focus/disabled states. Same-row controls serving the same purpose must use the same component; a new label or destination does not justify a different button family. In EO Actions, Run setup, Auction Market and Codex are all `hub-utility-tool` subtabs, not native circular action rails. Apply the shared class at creation, before decoration runs. Verify every sibling in both selected and idle states at desktop and phone widths; a mismatch blocks completion. Fix the owning component or missing role rather than adding a per-button visual override.

## Live Style Rules
Style → Rules reads the current ten design guides directly through the private frontend. Do not maintain separate manually copied summaries. Guide edits require neither a theme rebuild nor a server restart: refresh on entry and every 15 seconds while Rules is visible, pause when hidden, retain the last successful content on failure, and preserve expanded guides on updates. The source allowlist belongs to style-guides.mjs; the client owner is theme/style-guides.js. The deployment stores the source directory, not a frozen copy of its contents. Render source content as text nodes, never executable HTML.

## Shared source background presentation

`theme/background/background.ts` owns one WebGL context and animation scheduler for Home, Finance, EO and Music. `persistent-app.js` mirrors active original-feature background readiness into retained workspace html/body surfaces; `feature-scenes.css` removes their opaque fallback fills only once the source is presented. Same-family tabs retain animation phase. A successful graphics draw behind an opaque workspace is not a visible implementation. Validate main document and scoped workspaces together, including return navigation and failed assets. Screen inventories must list source-backed vs adapted vs fallback vs unfinished layers; never mark a family port complete solely because its foreground uses extracted graphics.

## EO activity and time
Watch displays the runner-reported activity in its session tray, above the always-visible session stats, as small plain text. Session metrics show Kills, Pickups, Deaths, Reconnects, XP gained, Level ETA, Elapsed and XP/hour; omit Kills/hour and Pickups/hour. The session tray has no Stats toggle. It places all yellow numeric metrics first, then item drops, then a compact Hunting / Recovering / Waiting time breakdown (or Mining/Gathering when reported). Omit checking, movement, looting and reconciliation timings; do not repeat the timing summary beside the status. Item drops must remain visible below the numeric metrics without scrolling through activity times. Use a single aligned label/value list for activity durations, without a visible Activity time heading. Use local MeleeSIS for status, item data and duration text; retain MeleeMenu for display numerals. Owner: the game adapter and its theme/integration.css. Use cumulative runner seconds rather than client timers; reopening a browser cannot reset totals. Map fighting to Hunting and healing to Recovering, preserve other reported categories, never infer retreating from movement or invent missing time. Missing telemetry and disconnected states must not claim the last activity is current. Keep the game image unobstructed and use existing tray typography.

The EO desktop session tray retains its original LIVE SESSION badge: upper-left at top 0 / left 10px, amber border, muted red fill and skewed Melee label. Reserve 33px above the content. Keep current activity at the far right of that same reserved header row, across from LIVE SESSION; never put it beneath the badge or replace the original banner with plain text. Phone retains the existing compact tray without this desktop badge.

## Codex conversation controls and replies

General and EO Codex use the shared angled `hub-utility-tool` family for New chat, history/retry/latest controls and prompt actions; compact open/close controls use the existing `hub-utility-icon` variant. Send explicitly uses the main-menu circular-ended native rail (`hub-control chat-send-rail`), with a visible Send/Stop label updated through HubControlLabels; never substitute an angled utility button or icon-only square for Send. General and EO Codex share the same composer rail. Set the role at creation, before decoration. Session rows retain the shared Event list role and Home feature rails retain their main-menu artwork. Do not replace handlers, labels or state to restyle a control.

Assistant replies omit the repetitive visible Codex author label (retain an accessible reply label) and render directly on the surrounding conversation surface: transparent background, no bubble border/radius/shadow. User messages omit the visible You label (retain the accessible Your message label) and remain visually distinct, right aligned and sized to their content. Cap their outer width at the smaller of76% of the transcript or680px on desktop and88% on phone; wrap long text/URLs inside that cap. Never stretch short user messages across the transcript. Keep role semantics, activity rows and code/content structure intact. `theme/hub.css` owns the shared reply treatment; static markup and `public/chat.js` creation sites own control roles for both consumers.

EO embedded Codex fills the Actions workspace between its subtabs and bottom navigation. Do not reserve heading margins for visually hidden titles or show the idle Ready status; keep meaningful connection, working and error feedback visible in a compact status row. The transcript takes remaining height and scrolls locally; the composer stays reachable on desktop and phone. Owner: public/chat.js and theme/feature-layouts.css.

Completed final replies may show a muted system-font “Worked for…” line from actual Codex task_complete.duration_ms metadata. Never infer timing from message gaps or display fabricated values for old records. chat-timing.mjs reads at most4MiB of the selected conversation rollout; gateway authenticates against that same bridge and returns only matching reply IDs/durations, never raw transcript or paths. Client fetches once per settled transcript, with no polling/timers/cache of other chats. Missing/ambiguous timing stays omitted. Both Codex chats share public/chat.js and theme/hub.css.

Finance desktop uses a full-width numbered section row above the subject and wider shared family tabs; do not restore an empty sidebar for a short menu. The Portfolio summary fills its existing content slot, with16–18px mover data and taller responsive charts; these are subject-component sizes, not a second outer shell. Compact widths keep the existing common section picker and intentional local scrolling. See STYLE.md for the available-space/readability rule.


## Individual stock lookup

Stocks (`/stocks/`) is an Investing subject beside Portfolio, Allocation and Insights, using the same retained HubFinanceShell, Event composition, original animated background, Melee controls and body type. Its search occupies the shared scope-control slot. Its section row stays visible on the stock route and selects Investing in the three-tab main finance navigation. Route-backed section choices use Finance.open to preserve the shared shell; they also appear in the common phone section picker. The detail summary uses one compact full-width identity/quote row and ownership metric strip, then a larger interactive chart beside a bounded accounts panel. Market facts use available desktop summary space and remain in Accounts on phone. It fills the existing subject height; only long account records/disclosures scroll locally. Phone uses compact Chart/Accounts views beneath the shared summary, keeping the chart in place, and one full-size Look up action; looking up the selected ticker again explicitly refreshes the quote, so a duplicate Refresh control is hidden only for this search variant. Main navigation contains Investing, Spending and Accounts; Stocks lives only in Investing’s section row/picker. Keep tab-count layout in the Finance shell owner, never in BACK styling.

Owners: the reporting project’s stock_lookup.py, historical_prices.py (existing quote provider), templates/stocks.html and stock_result.html, static/stock_lookup.js; canonical shell/content styling in theme/finance-shell.css and finance.css. Public quotes receive only the ticker. Shares, account identities, values and total cost basis remain local. Daily personal P/L is a price-only estimate on latest linked direct USD quantities, not actual intraday trade P/L; explain this and show quote/holdings dates. Non-USD quotes are unavailable rather than mislabeled as dollars. Missing quantities/basis remain unknown, partial cost basis cannot produce a total unrealized gain, and fund look-through is not direct ownership. Cost basis is the total holding basis per Plaid's Investments definition, not per-share cost. Source: https://plaid.com/docs/api/products/investments/ .

Preserve saved quotes on lookup failure. Unowned stocks show market data and a clear direct-holdings empty state. Unsupported/missing symbols never become a $0 quote. Label stale quotes and preserve source/as-of/provenance through concise copy and the About disclosure. The page can browse stocks and read holdings only; it provides no trade actions.

## Fresh run selections and replacement
Actions revalidates its hunt/resource catalog on entry, when the hunt picker opens, and every 30 seconds while visible. Preserve selected IDs/maps when still available. Do not cache the catalog for the lifetime of a retained workspace. Start validates the selection against the current catalog and checks session state. When disconnected with no running/stopping task, submit the hunt or miner directly; its launcher opens the playtest. Otherwise request the shared checkout-scoped stop and wait for an acknowledged stopped result before submitting the chosen task. Failed/uncertain shutdown must never launch a second owner. Same path for farming and gathering.

## Embedded match-start framing

The shared READY/GO renderer in theme/playtest-start.js serves Watch and Style → Theme. GO retains the extracted artwork, source timing and small rebound, but forward Z travel is scaled by 8/56.51063919067383 for the embedded viewer. The unadapted first frame projects over 4,000px wide into a 640px canvas and must not be restored. Keep every rendered corner inside the canvas with at least 16px clearance across the full sequence. This bounded entrance is a web adaptation, not an exact native-camera reproduction. Style's Animation frame slider uses the same renderer for inspecting peak frames; it sends no game actions.

## Explicit playtest connection

Watch places Start playtest beside Kill playtest, using the existing circular-ended native action rails and disabled treatment. Start is disabled until status is known, and while connected, reconnecting, starting or stopping. A failed status read must not enable it. An explicit idle start uses the existing checkout admission lock and market owner with no inactivity expiry; it never replaces an existing owner. Kill retains acknowledged safe disconnect so the phone can connect. Starting a configured hunt or miner from a stopped state also connects; pressing Start first is unnecessary. Do not automatically reconnect after an explicit Kill. Owner: the game adapter entry, projects.mjs, gateway.mjs and AuctionAccess.

Stocks opens with ticker/company search above all direct stock/ETF positions across linked USD accounts, aggregated by normalized ticker and ordered by descending absolute saved position value (unknown totals last). Search filters locally without fetching every quote; submitting a ticker or selecting a row opens the existing detail view. Missing constituent values keep the aggregate unknown. The default list has no twelve-position cap and remains within the shared scrollable subject slot.

## Stock chart interaction and history

Stock details share the existing Finance shell; no new outer frame, viewport height or page transition. Use the available subject space for a readable chart, not an empty identity row above it. Chart supports 1D/1W/1M/3M/6M/1Y/2Y, price ticks on the y-axis, dated endpoints, pointer/touch inspection and arrow/Home/End keyboard inspection. Size SVG geometry to its actual element dimensions so phone labels remain readable; do not scale a desktop text drawing down. Chart gestures must not rotate the Melee camera. Preserve the mounted chart, selected range and phone view through quote refresh; do not rebuild it every poll.

Owners: Finance stock_history.py and historical_prices.fetch (allowlisted ranges), static/stock_lookup.js and templates/stock_result.html; canonical theme/finance.css owns subject styling. 1D uses five-minute regular-session observations; other ranges use daily observations. Saved history renders first; network requests run only in bounded background jobs. Two history workers, 15s provider timeout, 128 persisted ticker/range entries, 600 plotted points and seven in-page cached ranges maximum. Same-range work coalesces, stale responses cannot replace a newer selected range, polling is bounded and pauses when hidden, and Finance.page owns cleanup. Cache failures preserve prior history, unknown history stays unavailable, and non-USD values must never be dollar-labeled. Public quote calls receive only ticker/range; holdings remain local.

## Finance record viewport

Canonical theme/finance.css owns finance-table-scroll: a bounded, unpadded local viewport with opaque sticky table headings at its top boundary and a common column grid. Section headings remain outside it. Stocks directory uses this component; outer stock-workspace does not also scroll. New local scroll owners declare a stable, unique data-finance-scroll key; the Finance router saves/restores their positions after the shell and section layout are mounted, including when data revisions invalidate cached HTML. Desktop stock detail groups identity and quote adjacently, then uses the remaining summary width for market facts; phone presents those facts in Accounts. The same market-facts macro owns both responsive placements; only one is visible at a time. Preserve chart/range state and shared shell geometry.

## Auction Market balance

Show Aeons on hand in the shared toolbar in Buy and Sell. This is confirmed carried currency (inventory item1), excluding banked currency and uncollected proceeds. Missing/unsupported inventory or lost connection shows an em dash. Use the shared MeleeSIS label and yellow MeleeMenu value. Existing status polling owns updates; do not add a second poller or start video rendering for this figure.


On wide Auction Market screens, keep the balance, mode selector, Refresh and search together in the left column. Buy uses the right pane for its catalogue and offers. Sell uses it for bag inventory, with owned listings and collections below the shared controls. Place catalogue pagination alongside the item count. At phone widths, keep View and Refresh on one row above search.

## Registered views

The host owns the persistent document, shared view lifecycle and menu composition.
Each registered adapter owns its menu card, preview, route metadata, scoped script,
scene and view styles. Preserve the component contracts above inside the relevant
adapter. Test both a host with no configured views and the composed dashboard.
