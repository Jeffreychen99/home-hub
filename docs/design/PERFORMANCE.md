# Latency and memory

Home Hub, Finance and the browser Playtest viewer share a development machine with Chrome and the game. Keep the normal workload responsive on that machine and over Tailscale. Apply these principles when changing a page's load path, background work, caches, or frame rendering.

## Make the first useful screen fast

- **Keep the critical path short.** Show the primary data or controls as soon as they are ready. Start independent requests concurrently. Avoid an extra round trip for information the main response already carries. Load secondary tools, long records and expensive packages when their section opens.
- **Serve saved Finance data first.** Keep bank, quote and AI calls off page-render paths. Explicit refreshes and background jobs can update the saved snapshot. Keep the last good values visible while a refresh runs or fails.
- **Reuse calculations and assets.** Profile queries and transformations before adding a cache. Group work over the same data, reuse derived values within a request and version static assets. Keep cached Finance pages scoped to the request parameters and data revision. Preserve invalidation after writes and keep private responses out of persistent browser or shared caches.
- **Keep interactions cheap.** Update changed values instead of rebuilding full panels on every poll. Preserve focus, scroll position, form drafts and keyboard behavior. Defer nonessential animation or rendering work until the UI is ready.

## Limit the working set

- **Give each cache and queue an owner and a limit.** Bound entries and large payloads by count, bytes or lifetime as appropriate. Evict old pages and assets. Reuse one request for identical work already in flight, and let newer read-only work replace obsolete pending work. Keep writes and user actions ordered.
- **Clean up on navigation and hide.** Dispose page listeners, timers, observers and requests when their page goes away. Use `Finance.page` for Finance lifetimes. Pause visibility-dependent polling and rendering when the page or section is hidden, then load fresh state on return. Back off failed background reads. Keep active jobs, saves and game sessions independent of what is visible.
- **Retain only the needed representation.** Paginate long lists and fetch detail on demand. Avoid holding redundant HTML, parsed trees, large decoded images or multiple copies of the same buffer. Release replaced object URLs and graphics resources when their last consumer is done. Keep diagnostic history bounded.
- **Match Playtest work to current viewers.** Share a render across viewers, size it for recent visible viewports and allow it to shrink when larger viewers leave. Keep status and controls independent of the image stream. Keep frame requests bounded, release superseded frames and stop capture and encoding when there are no recent viewers. Preserve the active game and its control cadence.

## Verify meaningful performance changes

Use the same data, viewport, route and comparable workload before and after. Compare repeated samples and report their median and range when available.

| Check | What to compare |
| --- | --- |
| First open and repeat navigation | Time to useful content, server response time, request count and transferred bytes. Exercise a fresh load and a revisited tab. |
| Mac and phone | Compare loopback with the private HTTPS URL. Measure on the actual phone when possible and label a resized desktop browser as a layout check. A Mac request to its own Tailscale URL does not measure the phone connection. |
| Memory during normal use | Observe macOS Memory Pressure and swap-in/out activity while switching pages or watching a session. Check whether browser or service memory keeps growing after repeated switches and whether background activity settles when hidden. Swap already allocated can reflect earlier workload. |
| Live Playtest | Measure time to first visible frame, frame bytes and cadence at phone and desktop sizes. Switch away and back, then check that the viewer resumes and its background work settles. Use an existing authorized session or an offline fixture. |

Finance exposes aggregate route timings at `/diagnostics/performance`. Compare the browser's network timings and rendering trace with the backend's own timings. Use Activity Monitor or interval samples from `vm_stat` for memory-pressure investigation. Keep credentials, financial values and private URLs out of shared traces. Record measured results and verification limits in [VALIDATION.md](VALIDATION.md).

## Persistent app requirement

Follow [PERSISTENT-APP.md](PERSISTENT-APP.md). Feature navigation stays in one document with one retained Home renderer. Prepare incoming content without blanking the current screen; BACK reveals existing Home immediately. Preserve workspace drafts, pause hidden visual/read work, bound caches and keep jobs independent. Verify actual feature returns and browser history at desktop and phone sizes; first-use data latency is distinct from document loading. Do not add new cross-document feature links, feature iframes, duplicate graphics runtimes or readiness replays.

## Short match-start overlays

READY/GO uses one fixed640×480 Canvas2D surface per consumer, a tiny reusable tint surface, and one document-shared decoded bitmap promise (29 source images total, ~77KB encoded bundle). No extra WebGL context, polling, service or asset route. Decode lazily at explicit start/preview; clear failed cache promises for retry. Real task startup/status never waits for graphics decoding. Draw at most30fps while advancing source60Hz time, keep the armed/loading state invisible with no RAF, start only after a presented game frame and play both phases on one bounded clock, and clear RAF/deadline on completion, cancellation or visibility loss. No general background quality or cadence changes accompany the cue. Standalone Finance/Music do not receive the cue bundle.

## Live button updates

Equal label values are no-ops. Change a mounted label rather than destroying/recreating its artwork on each poll or token. Recovery reuses already-painted surfaces before presentation instead of allocating an empty canvas and waiting for the animation loop. Selection/focus/expanded/disabled events may request the next presentation frame without raising the idle animation frame rate, changing background quality or adding another render loop. Shared surfaces remain bounded by the existing three-million-pixel cache. Offscreen controls may stay unpainted until visible; that is distinct from an on-screen control losing its painted state.

## Original feature backgrounds

Character/Stage backgrounds share Home’s retained WebGL context and scheduler. Load each only on visible first use; retain at most those two feature scene instances, with no simultaneous hidden-scene draw. Serve precompressed local archives, pause hidden documents and freeze only for reduced motion or graphics failure. Preserve the source timeline when capping browser draw rate. “Quiet” or “optimize” does not mean remove authored motion without user authorization. Mirror ready state only when it changes, rather than mutating classes every frame. Portrait framing must preserve visible source artwork; do not hide source lights through an excessively narrow camera crop. Physical iPhone timing/memory remains a separate check from desktop390px layout QA.


## On-demand Stocks quotes
Stocks renders saved/local data without external I/O. Searching a ticker starts a separate quote worker through the CSRF-protected refresh endpoint; use the existing15-second bounded public provider. Coalesce the same ticker and allow at most two quote workers; retain at most128quote records. Ordinary arrivals reuse a quote checked within60seconds; explicit refresh may bypass that interval. No account holdings are sent to the provider. Never hold SQLite transactions while waiting for public data. Read status/results only while that lookup is pending, at most30one-second polls, registered to Finance.page; abort reads/clear timers on navigation, stop while hidden and refresh on return. Do not add permanent polling, eagerly load quotes for all search suggestions, or duplicate private position caches in the browser. Quote completion updates only the result slot, preserving search focus, original forms, shared shell and background.
