# Persistent Home Hub navigation

Current implementation, November 30, 2026. This contract applies to Home, Codex, Style, Computer, Music, Endless Online and Finances. It supersedes cross-document feature navigation; standalone service URLs remain compatibility/debug entrypoints.

## What stays alive

One top-level document owns Home and one Melee WebGL renderer/asset export. Feature links change an app route, never replace that document. BACK reveals the existing Home nodes and renderer; it must not reload assets, rebuild the menu, reset selection or replay the readiness gate. Browser Back/Forward use the same path. Local fonts and trusted runtime factories are prepared once.

Music, EO and Finance use at most one retained workspace each, isolated by Shadow DOM and lexical document/window adapters. These are DOM scopes, not iframes or security boundaries. Codex, Style and Computer remain in the existing Home document. Finance retains its own one-document router, common shell, revision invalidation and Finance.page lifetimes. Do not replace this with independently loaded feature documents.

The frontend gateway serves Finance under `/finances/` on the existing private Hub origin. Existing Music, Finance, chat and game services remain independent. A stopped frontend must not stop a runner or discard a server-side job. Never restart a game-owning backend merely to deploy static UI changes.

## Navigation and readiness

- Keep the current useful view visible until the requested workspace, styles and first content are ready. Pending/error feedback occupies a fixed overlay slot. Slow data must not move or resize the shell.
- Revisited workspaces reuse mounted DOM, preserving drafts, prepared music, session selection and controls. A Finance route change may replace content within its retained family shell; keep existing field/history restoration and invalidation semantics.
- A session opened directly into a feature may prepare Home’s artwork on its first return; subsequent returns retain that presentation. First open can still require saved data or a service response; a full browser refresh still loads a document. Do not claim all network latency is eliminated. Use saved data first and keep last useful values while revalidating.
- Newer navigation wins over pending reads. Back must remain usable. Do not replay entrance transforms or blank the outgoing view. Reduced motion stays immediate.
- Preserve real links/deep links, query parameters, section hashes, modified clicks, downloads and external destinations. Legacy `/music/` and `/endless` entrypoints normalize into app routes. Financial writes retain original forms, tokens and revision checks.

## Ownership and bounds

`theme/persistent-app.js` owns feature mounting, scoped adapters, routes, visible lifecycle and bounded read-only HTML warming. `theme/build-theme.py` compiles trusted existing feature scripts into lexical factory functions in the shared entry bundle; fetched strings are never evaluated. `gateway.mjs` converts trusted server-rendered Finance scripts to same-origin external JavaScript under strict CSP; no unsafe-eval or unsafe-inline is introduced.

Limits: three mounted external feature workspaces; warm HTML at most three entries, 512 KiB combined, 256 KiB per entry and 30 seconds reuse; page factory lookup at most 12 entries per Finance workspace; server Finance preparation snapshots at most 12 entries, 8 MiB combined, 2 MiB each and 60 seconds. Existing native control surface caches retain their pixel limits. Do not use localStorage, service workers or disk caches for private Finance HTML.

Warm-up performs read-only page fetches only, never jobs, AI requests, imports or refresh actions. Hidden feature polling and chat event streams pause; the game/save/job continues. Pause preview audio on leave. Feature controls share the parent sprite export, painter, camera and ring tracks. No second WebGL context or asset exporter per workspace.

## Deployment

`start.sh` runs the API and frontend gateway. The gateway listens only on loopback 8788, forwards existing Hub requests to 8787 and Finance requests to 8766. Configure deployment separately. Preserve existing host checks, same-origin write protections, cookies and no-store private responses.

## Required verification

Exercise Home → every feature → BACK, browser Back/Forward, direct links, rapid changes, slow/error preparation and repeated cached returns. Verify stable Home nodes, renderer identity and document instance; no duplicate context or asset reload. Compare Finance siblings at identical desktop/phone dimensions. Preserve an unsent draft across leave/return, verify live Playtest resumes, and observe hidden requests settle. Use fixtures for writes and failures; never submit financial changes, messages or game tasks for QA. Test reduced motion and phone gesture/vertical-scroll behavior. Record observed checks and physical-device limits in VALIDATION.md.

Style → Rules contains a small persistent-navigation example. Keep this specimen and the written contract synchronized with the actual app; a demo alone is not proof of production behavior.

## Renderer resume signal

The shared renderer must observe the actual body `data-melee-scene` and `data-active-view` attributes as well as explicit scene and visibility events. Mounted panes can change those attributes without emitting a parent scene event, and Home decoration returns early. Never rely on a window resize, polling loop or remount to restart Home animation. Keep one pending frame, honor hidden/reduced-motion behavior and test feature → BACK repeatedly, including fixed-size phone layouts.

Finance service availability is owned by gateway.mjs and finance-service.mjs. A Finance request checks the loopback listener and starts the configured Finance Python server only if absent; concurrent requests coalesce and wait for bounded readiness. Reuse an existing listener, detach the service from browser/gateway lifetime, throttle failed starts and never restart the game-owning API to recover Finance. Preserve loopback binding and origin checks before startup. The private capped service log is under ~/Library/Application Support/HomeHub/finance.log. Frontend deployment must distribute the service module. A detached manual process alone is not durable feature availability; verify recovery with the dependency absent.
