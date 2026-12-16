# Feature-screen compositions — current

Updated November 30, 2026. Use the contracts in [COMPONENTS.md](COMPONENTS.md); this file owns feature-specific content and source transition mappings. Past validation notes and superseded UI are archived in [history/](history/).

## Composition families

| Area | Composition | Required structure |
| --- | --- | --- |
| Home | Existing original 1-P/main-menu adapter | Preserve native button silhouette, labels, inward pulses, background scene, frame and feature preview. |
| Finances portfolio, movers, accounts breakdown, spending and records | Event Match | Connected blue title, compact section rows with one amber selection, stable summary/data regions, quiet backgrounds behind numbers. Keep financial meaning and gain/loss colors. Default portfolio remains movers; default spending remains monthly progress. |
| Accounts/configuration | Options/Custom Rules | Red connected title/frame, amber focus, short label/value rows, obvious field focus and concise actions. Keep labels with their controls. Do not decorate every input as a main-menu rail. |
| EO Watch and Actions | Character Select family | Large live game region with HP/Mana/TNL inside it; separate player/session tray. Silver edges and a banded red session tray adapt the MnSlChr.usd composition. Desktop tray beside game; phone tray below. Preserve item table and all meaningful session metrics. No separate Stats tab or repeated HP/map/position labels. |
| Music Add/editing, Discover and YouTube result choices | Unified Stage Select | Thin divided frame, quiet purple backdrop, bounded choice grid, one selected detail region. Use actual provided thumbnails for video results. Recommendation choices without supplied artwork are labeled tiles; do not invent covers. Arrow keys/Home/End move tile selection without opening external links. |
| Music song metadata | Inline in Add | Metadata sits beside the waveform on desktop and below it on phones. It is not a Gallery scene or separate Details tab. Saved feedback uses the same Music shell. |
| Style Library, Skills, Theme and Rules | Options | One reference frame with BACK and shared section navigation. Rules summarizes the current Markdown guidance and its application, including PERFORMANCE.md. Live specimens and theme previews stay local to Style. |
| Codex | Event Match list + quiet conversation | Compact session rows and a separate conversation. Dense messages use readable body lettering. Existing sidebar, history, composer and permission flows remain authoritative. |

## Finance: one shell, content slots

Investing, Spending and Accounts mount through `HubFinanceShell.mount(host)`. The router normalizes their different server markup into the same header and body structure before screen setup. They share frame bounds, header/title, BACK, toolbar/refresh, section rows/picker, content origin, panel surfaces and scrolling. Configuration changes palette only. A month picker fills Spending's scope slot; it never creates a different outer grid. Refresh retains the original form, status and handler in a common toolbar slot. Preserve local section routes, legacy links, data revision/cache handling, Finance.page lifetimes and form state.

Desktop shows a numbered subject table beside content. Below 1100px every Finance route uses the same section picker above content. At 700px and below, all use the same two-row header: title/BACK, then page controls. Empty optional slots do not move the section/content origin between sibling pages. Equivalent controls retain the same size/placement.

Investing defaults to Portfolio/movers; Spending to Overview with monthly progress/category breakdown. Accounts keeps configuration/actions within the same body grid. Repeated section summaries are hidden only for the root panel already identified by the connected heading; real nested disclosures remain reachable.

## EO

Watch and Actions retain the Character family. Watch shows the game, HUD and useful session/item statistics; desktop stats are beside the game, phone stats below with the shared Stats disclosure. Never synthesize missing telemetry.

Actions uses the full shared frame width with20px desktop gaps. Run setup divides the desktop workspace equally between controls and Run status & output (50/50). At800px and below setup stacks above the independently scrolling console. Hunt membership stays under Hunt before Map; its names come from the launcher snapshot, and unknown is not an empty hunt. Auction Market hides the run console entirely: its own loading/results messages are sufficient. Desktop market controls occupy a240–300px column and results use the remaining space in a responsive item grid. Phones stack full-width controls and locally scrolling results with no console. Buy/Sell, My listings and Collectables share this component. Sell is the default and loads on entry, with current listings/slot occupancy above inventory. Buy fills its initial results area with24paged local item choices; selecting one reads its listings. Capacity10disables only new-listing actions, while unknown capacity remains unknown. Current listings are read-only; Collectables combines sold proceeds and auction-purchased deliveries, refreshing the chosen source before explicit collection review. No task start/stop or market mutation is part of layout testing.

## Music

Music opens with Discover picks below the search field. Show the sources side by side on desktop and stack them on phones. YouTube results replace the picks in place. Clearing the search or choosing Back to picks restores the same recommendations. Results open an in-app video preview; the user confirms editing. The editor keeps waveform, trim, metadata and Add to Music together. Metadata sits beside waveform on desktop and below on phone. Legacy trim/details links resolve to the editor. Keep actual recommendation/video artwork when supplied; never invent covers. Choice navigation supports arrows/Home/End without downloading/importing.

## Codex and question composers

General Codex retains its sessions and quiet conversation; EO Codex stays in its EO shell. Both and similar Finance question fields use `theme/composer.js`: grow on wrapping/paste, shrink after deletion/successful send, and remeasure after width/font/scene/keyboard viewport changes. Codex starts at one line and keeps the configured default model and submit arrow inside the composer. While a reply runs, the same control shows an interrupt square when the draft is empty and sends a follow-up when the draft contains text. Cap draft height at 32% of the visible viewport up to 280px, then scroll within the field. Preserve drafts on failure or concurrent typing. Never send during layout checks.

## Navigation motion and first paint

Pages use their final dimensions immediately. Local screen changes commit the route/content synchronously and may settle opacity over 120ms after two layout frames. Do not use source geometry tracks to scale, unfold, clip-reveal or pivot whole web panels during navigation. Source menu idle effects, selected-button pulses and explicit drag camera behavior remain intact. The original transform-track research is archived in history/2026-11-30-retired-page-entry-transforms.md; it is not the active navigation policy.

`transitions.js` does not intercept cross-document links or hold an exit pose while another page loads. `pageshow`/`popstate` cancel outstanding motion and do not replay an entrance on restored pages. Telemetry/title updates cannot restart the animation of an unchanged panel. Reduced motion commits immediately. Finance keeps its existing stationary-shell content transition through family-navigation.js.

`readiness.js` and readiness.css own first reveal for every consumer. Before first paint, shared CSS uses a dark ground and suppresses the structurally unfinished body. Reveal follows local Menu/SIS font loading, shared scene/title setup and two layout frames; Finance also waits for its initial mounted body. Font preloads reduce that preparation delay. Do not wait for remote chat history, recommendations or game frames. Home's visible native frame and buttons are structural artwork and must be rendered before Home's first reveal; other optional graphics remain outside the gate. JS and CSS each have a 2500ms failsafe so failed initialization cannot permanently hide the UI. This gate applies only once per document, never to polling or sibling navigation; restored pages keep their ready state.

## Shared behavior

`feature-scenes.js` classifies the actual visible panel and feature, excluding nested panels inside hidden ancestors. The shared title has one owner and goes into the Finance header slot when present. BACK goes into that header (or the main Codex toolbar); other families keep their existing connected title placement. No menu music or duplicate upper brand bar.

Use real selected/expanded/disabled states, keyboard access and reduced motion. Background/button rendering skips invisible work; viewport checks do not establish physical iPhone frame rate. Source tracks describe the original timing; web projection and reverse-stage exit remain documented adaptations.

## Finance sibling transitions

`family-navigation.js` owns a 120ms content-only opacity change. Browser View Transitions snapshot only `.finance-body`; the root/frame/header are excluded and the overlay ignores pointer input. Unsupported browsers use a short new-content opacity settle. Reduced motion commits immediately. `finance-shell.js` retains the header, connected title, BACK and toolbar identities and replaces only the body and page-specific toolbar contents.

The Finance router fetches scripts and preloads styles with inactive media before committing the destination. Old page content stays usable-looking while loading; busy state blocks content actions without dimming or moving the shell. The delayed status notice is outside layout flow. Source Options/scene pivots are bypassed within Finance, including local section changes. Route generation and transition epochs discard stale destinations. Do not bypass data revision validation just to speed up cached switches.

## Actual BACK-to-Home presentation

The Home readiness handshake includes `data-melee-background=ready`, `data-melee-buttons=ready`, the native-frame marker and first-paint markers on viewport-visible feature buttons. The renderer notifies readiness after its frame, sprite export and canvas paint. Home's panel clock starts in the idle range and the initial feature preview skips its entry pose. Later user selections retain source animation.

A 2500ms timeout records `data-melee-presentation=fallback`, stops the native background and blocks late native button installation/painting. The SVG/CSS menu remains stable for that visit. A failed WebGL renderer also resolves readiness as a fallback. `data-home-presentation` ensures that entering Home from a chat document cannot expose partial geometry even after the document's general first-reveal gate has finished.

Hunt selection displays the primary monster’s original standing sprite, both in the selected control and every chooser option. Use the shared angular utility controls and a native modal dialog: two columns on desktop, one on phones, with local overflow for the list. Keep the original select as the form value and as the fallback for unsupported browsers/resources. Arrow keys and Enter choose; Escape dismisses. Choosing updates Map and Secondary only and never launches a run. Run setup, Auction Market and Codex share equal-width tabs across a row capped at 660px.

Endless Online primary navigation contains Watch and Actions. Actions retains Run setup, Auction Market and Codex as mounted subtabs; switching preserves chat history and drafts. Legacy #tasks and #codex links resolve to Actions and its Codex subtab respectively. The owner is public/endless.js with theme/feature-layouts.css; generic Home Hub Codex remains independent.

## Source feature backgrounds

The retained renderer in `theme/background/background.ts` owns both feature backgrounds, using the same WebGL context/scheduler as Home. EO reads Character Select `MnSelectChrDataTable.models.background` (archive table offset0x10); `mncharsel.c` resets its authored animation every200 source frames. Music reads Stage Select `MnSelectStageDataTable.models.background` (table offset0xb0), with its1600-frame authored transform/material animation. All siblings within a family retain that scene and clock; section changes do not restart it. Original camera and fog descriptors are used. Modern portrait projection widens vertical FOV to retain at least the source4:3 horizontal field. Static CSS patterns remain failure/loading fallbacks. The persistent host mirrors source readiness into its scoped html/body surfaces, which become transparent only after that source scene has drawn. Do not leave opaque fallback layers covering a successful renderer.

## Auction availability is independent of farming

Auction Market is a character-session feature, not a farming-run feature. Discover the verified market owner independently of the cached viewer port or Hub job status. Initial token loading, reconnects and failed capability reads must remain retryable; never latch the UI into an “active farming run required” state. Let the shared authenticated request helper initialize/refresh its token. Keep Refresh reachable after failure. Preserve any existing owner. If no local playtest owns the character, a read can open the bounded market-only owner; capability GET alone does not log in. Never create a competing session or replay a confirmation after an owner change.

Use one fresh own-auction snapshot for listings, sellable inventory and sale proceeds. New owners return proceeds explicitly. For older owners, a verified total occupied count equal to the complete active-listing count proves no sold listings awaiting collection. Unknown/error data remains unknown. A failed first read must not chain a second read of the same unavailable session.

The EO tray preserves the red, gold-edged slanted Live Playtest banner on the left of one compact header row. Its live action status (Checking, Hunting, Recovering, etc.) sits at the far right of the panel, aligned right. Keep the status node and its live-region behavior. Moving status into the header must not flatten the banner into regular text. Longer statuses wrap within their available right-hand space.

Activity times include reported Retreating duration alongside Hunting, Recovering and Waiting. Keep a reported zero distinct from unavailable timing; never filter out retreat time merely because it is not the current activity.

Playtest activity follows fresh native recovery state even when Python is polling: Recovery on foot is Retreating, seated Recovery is Recovering. Routine checking reads “Checking health & targets.” Use exclusive timing so recovery time is not double-counted under hunting/checking, and restore the requested activity after native recovery ends.
