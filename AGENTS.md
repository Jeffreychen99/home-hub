# Home Hub agent guidance

All UI work must follow [the required UI workflow](docs/design/UI-WORKFLOW.md), including reference study, cause-based diagnosis, visual comparison, responsive checks, and evidence-based completion reporting.

Before changing UI, read:

- [Latency and memory principles](docs/design/PERFORMANCE.md) when changing page loads, background work, caches or frame rendering

- [Design principles and product requirements](docs/design/DESIGN.md)
- [Approved visual style](docs/design/STYLE.md)
- [Implementation and handoff](docs/design/IMPLEMENTATION.md)
- [Melee source audit](docs/design/MELEE-SOURCE-AUDIT.md) when changing reference fidelity, animation or camera behavior

The main-menu design was approved on November 24, 2026. Preserve its traced geometry, lettering, saturated yellow, transparency, graduated outer glow and rhythmic inward circular pulses. The shared feature-page rollout is implemented and awaiting user review; further mobile refinement and approval remain pending.

Edit canonical files in `theme/` and rebuild with `python3 theme/build-theme.py`; do not hand-edit generated theme blocks. Verify the final applicable rules because historical overrides remain. Respect reduced motion, keyboard access, ongoing playtests, and existing data semantics. Styling work must not start/stop tasks or submit messages.

The user has since requested original Melee graphics as the primary UI. Read `theme/background/README.md` before asset, lettering, frame, panel, or native-control work. Prefer the existing original-asset pipeline over further hand tracing or substitute fonts. Preserve the former SVG/CSS version as a loading/unsupported-graphics fallback. The new asset rollout awaits user review; do not describe it as pixel-identical or user-approved.

Feature-page work must also follow [FEATURE-SCREENS.md](docs/design/FEATURE-SCREENS.md): named Melee compositions, actual source animation mappings, mobile structure, and the current BACK-only shared navigation (no menu music or duplicate upper bar). Preserve active tasks and data; source-backed DOM adapters are not a claim of a complete native scene port.

Typography changes must also follow [LETTERING-AUDIT.md](docs/design/LETTERING-AUDIT.md): inspect the complete Latin alphabet in display and body families, preserve source counters/dots and intended curves, measure true outline bounds/advances, and verify the assembled labels inside their usable rails at desktop and phone sizes. Do not conceal bowed stems or metric overhangs with blur.

## Mandatory shared-component contract

Read [COMPONENTS.md](docs/design/COMPONENTS.md) before UI edits. Same-family pages must use one shell and shared components; content differences fill slots. Name the owner and all affected consumers, fix the owner, rebuild, and compare siblings at identical desktop/phone sizes before completion. No page-specific outer grid, offsets, control system or breakpoint to compensate for a shared defect. Record justified reusable variants in COMPONENTS.md. Replace obsolete guidance instead of appending contradictory rules; history/ is non-normative. Keep current verification in VALIDATION.md.

Sibling navigation must preserve the mounted shared shell and transition only content. Do not replay feature-entry motion, dim the whole frame, shift it with a loader or block rapid navigation. Follow the seamless-navigation contract in COMPONENTS.md and verify cached/uncached/rapid/Back and reduced-motion behavior.

First paint and history restoration must follow the stable-paint contract: prepare layout/local fonts before the bounded initial reveal; never scale, unfold or replay page entrances on Back/Forward, and never hold an outgoing page transparent while the next document loads. Preserve independent idle artwork and drag behavior.

All navigation/loading changes must follow [PERSISTENT-APP.md](docs/design/PERSISTENT-APP.md): one retained Home document/renderer, scoped feature workspaces, bounded warm-up, hidden-work cleanup and independent jobs. Update the Style navigation specimen with changes to this contract. Never restart an active runner-owning backend for a frontend rollout.

Reference fidelity includes each named screen’s background and motion, not just foreground graphics. Follow the per-layer inventory in UI-WORKFLOW.md; static CSS/captures are fallback-only when the original layer animates. Verify final retained workspaces, including opaque fills that can hide a working shared renderer. Record unfinished or adapted layers explicitly.
