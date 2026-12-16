# UI implementation ownership — current

Updated November 30, 2026. [DESIGN.md](DESIGN.md) is the index; [COMPONENTS.md](COMPONENTS.md) defines required reuse contracts. Historical files are reference evidence, not current implementation instructions.

## Canonical owners

| Owner | Responsibility |
| --- | --- |
| `theme/persistent-app.js`, `gateway.mjs` | One-document feature host, scoped workspaces, same-origin service delivery and bounded preparation; see PERSISTENT-APP.md |
| `theme/theme.css` | Shared palette, base fields, body/display roles and focus |
| `theme/controls.js`, `controls.css` | Shared native rails, fitting, control states and SVG/CSS fallback |
| `theme/utility-controls.css` | Compact angular utility appearance; builder derives phone navigation tabs from this same source |
| `theme/feature-scenes.js`, `.css` | Visible scene classification, connected headings and scene palette |
| `theme/finance-shell.js`, `.css` | Normalized Finance shell, slots, dimensions, breakpoint/navigation and root panel surface |
| `theme/finance.css` | Finance-specific data/content styles; no route-specific outer shells |
| `theme/feature-layouts.css` | EO/Music compositions and remaining content layouts; Finance shell dimensions are not owned here |
| `theme/back-navigation.js`, `.css` | One BACK control and destination preservation |
| `theme/readiness.js`, `readiness.css` | Bounded first reveal after fonts/layout and Home native-art first paint; stable fallback decision; no polling gate replay |
| `theme/composer.js` | Autosizing message/question fields |
| `theme/family-navigation.js` | Persistent-family content transitions and rapid/reduced-motion handling |
| `theme/motion.js`, `menu-drag.js`, `transitions.js` | Shared camera/gesture behavior and stable opacity-only navigation/restoration |
| `theme/background/`, `melee-background.js`, `melee-assets/` | Original scene/texture/font extraction and rendering |
| `theme/build-theme.py` | Deterministic distribution into Hub, Music and Finance CSS/entry scripts |
| Finance `static/tabs.js` before generated marker | Router/cache/page lifetimes, Finance shell mounting, content section/topic adapters |
| Hub `public/index.html`, `public/app.js` and `theme/hub.css` | Style reference specimens, skill copy actions and scene preview inside the shared Options frame |
| Hub `public/chat.js` | Chat transport, rendering and successful-send composer reset |
| Hub `public/endless.js` before generated marker | EO UI/catalog/telemetry; no task action changes for visual QA |

## Build and deployment

Repositories: `home-hub`, sibling `finance-tracker` and `music-add`. Run `python3 theme/build-theme.py` from Hub after canonical edits. It distributes shared CSS and JS through existing asset routes. Edit original app behavior only before generated markers. Never patch distributed copies. Static changes require a refreshed browser, not a server or playtest restart.

Finance's original page markup is normalized by HubFinanceShell before screen setup. Keep Finance.page cleanup for listeners/timers/requests and cache invalidation on data revision/mutations. Preserve original forms/handlers and field state. New shell code cannot start refreshes or submit forms.

Read `theme/background/README.md` and MELEE-SOURCE-AUDIT.md for asset/rendering work, and LETTERING-AUDIT.md for glyph work. Rebuild source tracks with `python3 theme/background/build-scene-tracks.py`; renderer with `node theme/background/build.mjs`, then distribute. Native geometry/material/lighting and responsive web projection have documented limits; do not claim complete emulation.

## Verification

Follow [Latency and memory](PERFORMANCE.md) for changes to loading, caching, background work or frame rendering.

Follow UI-WORKFLOW.md, including sibling comparisons. Shared checks include `theme/navigation.test.mjs`, `theme/menu-drag.test.mjs`, `theme/runtime-performance.test.mjs`, `chat-mobile.test.mjs` and shell regression checks. Use asset/texture tests when touching those pipelines. Do not report historical test counts as current verification. Save desktop/phone evidence and report unverified physical-device behavior.

Current results for the shell consolidation belong in VALIDATION.md. Past rollout notes, fallback details and superseded music/header instructions are under history/. No menu audio module or player is distributed.

## Match-start cue ownership

`theme/background/extract-start-cue.mjs/.ts` reads locally supplied IfAll data (model3 READY, model4 GO). `build-start-cue.py` converts the decoded RGBA assets and source tracks into `theme/melee-start-assets.js`. `theme/playtest-start.js/.css` owns playback and `public/endless.js` owns start-acceptance/frame/visibility signals. The canonical theme builder distributes the component through existing script/CSS routes, including the scoped persistent workspace; no API restart or CSP relaxation. Style → Theme previews the exact component without task requests. Test with `node --test theme/playtest-start.test.mjs`.

## Live control stability

`theme/control-labels.js` is prepended idempotently by `build-theme.py` before feature/chat entry code. `without_labels` strips the previous generated preamble when rebuilding or compiling a scoped entry. Do not add another label helper per page. Dynamic Send/Follow-up, Music preview/suggestion controls, EO auction actions and Finance account-check labels use the shared setter. Newly created buttons keep normal DOM text until decorated.

`controls.js` owns retained fallback SVG/label nodes, native canvas recovery, interaction-triggered paint priority and post-paint selection state. `controls.css` consumes that state for native label contrast, including Home labels; idle graphics remain unchanged. Keep repairs local to the affected control, retain bounded shared frame caches, and preserve the existing unsupported-graphics fallback.

## EO viewer ownership evidence

The original entry portion of `public/endless.js` owns `playtestPresentation`, launch submission, status polling and frame presentation. `theme/playtest-viewer-state.test.mjs` exercises the classifier and the actual status handler. A runner remains an owner during native-host replacement even when process discovery temporarily returns no spectator. Preserve the last image; use starting/reconnecting instead of an offline placeholder. A presented frame remains fresh evidence for five seconds; this is presentation evidence, not a gameplay/reward acknowledgment. The source READY/GO player remains separate in `theme/playtest-start.js`.

## EO stale-token recovery

`public/endless.js` original entry owns `refreshToken`/`authorizedFetch`; all EO API reads and spectator-frame fetches use it. One shared in-flight refresh promise is cleared on success/failure, uses no-store and an8-second bound, and retries a rejected GET once. POST requests never replay automatically. `eo-auth-recovery.test.mjs` covers expired tokens, concurrent status/frame rejection, persistent denial, failed refresh and mutation non-replay. Existing authentication and same-origin enforcement are unchanged. No server restart is needed for this frontend fix.


## Original EO item icon delivery

`theme/item-icons/` owns the offline exporter, which references the sibling Endless.World project. Rebuild with `python3 theme/item-icons/build.py`;1543original inventory icons currently total about1MB on disk. They are not embedded into HTML/entry scripts or loaded eagerly. `item-icons.mjs` is shared by server and gateway; `deploy-frontend.py` copies it and the local PNG directory into the frontend service. Deploy this frontend when the API owns a live hunt; the API route becomes available on its next normal restart. No proprietary archive or extracted artwork is committed.

The original market entry owns `itemIdentity`, `itemIcon`, retained loaded offers and Sell filtering. Prefer authoritative itemId; an old owner's unique-name fallback preserves the running session. Keep per-row reviews bound to the original offer, and invalidate selection when filtering. Shared generated entry scripts are rebuilt through build-theme.py.

## Market session access

`auction-access.mjs` owns fresh market discovery and optional market-only startup; `telemetry.mjs` verifies the private dashboard PID, live snapshot and native child ancestry without depending on the viewer's cached port. Both the frontend gateway and future API instances use this owner. The gateway validates the existing API token/origin before dispatch, allowing deployment without restarting the farmer-owning API. `public/endless.js` owns retryable connection/collection presentation.

EO `playthrough/automation/market/session.py` uses the shared non-replacing `available_session` lock, generic native Host and AuctionDesk. It starts no hunt, performs no automatic transaction, preserves existing playtests, and safely releases after five idle minutes or cooperative stop. Its registry is private and uses the same verified-owner contract. Mutation reviews remain owner-bound and expire; no confirmation starts a new session or replays on failure.

Watch frame polling is owned by the retained workspace and selected screen visibility. Do not require a second intersection gate for the fixed viewport-filling game pane: a stale false callback after mounting can suppress all frames while status remains live. Keep hidden-document/workspace/Actions polling paused.


## Stocks ownership and deployment
Finance registers stock_lookup.stocks at /stocks/; templates/navigation.html and the original portion of static/tabs.js own the Investing section navigation and Stocks route alias. stock_lookup.py reads saved investment snapshots and bounded quote JSON; historical_prices.fetch supplies the existing public3mo series plus allowlisted market metadata. stock_lookup.js performs lifecycle-bound background refresh and result replacement. Theme builder distributes finance-shell.css/finance.css and compiles the navigation entry for mounted Hub; original stock_lookup.js is loaded through the existing page-script pipeline. Do not edit generated scoped assets directly. This backend addition requires only the Finance Flask listener on8766 to reload; never restart the game-owning Home Hub API. Investing section navigation and the search variants are specified in COMPONENTS.md.
