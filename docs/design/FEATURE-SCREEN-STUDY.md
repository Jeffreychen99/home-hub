# Feature-screen reference study — November 25, 2026

**Implementation update:** The user authorized these mappings. Responsive layout adapters and source-track transitions are now implemented; see [FEATURE-SCREENS.md](FEATURE-SCREENS.md) for current rules, asset boundaries and validation. The research/proposal text below is retained as the original rationale; the old generic transition description is superseded.

## What was actually inspected

Navigated the user's running Dolphin game using its virtual GameCube controller. Inspected Character Select, Training character selection, Stage Select, Custom Rules, Additional Rules, Random Stage, Event Match, Options/Sound and Trophy Gallery. Captures below are actual game screenshots, not generated mockups. The saved game restricts the stage pool to six enabled stages; the Stage Select capture is not evidence of the full unrestricted grid. No rule values were deliberately changed, no match or lottery was started, and no playtest was stopped.

The main-menu assets are a shared language, not a universal page layout. Melee changes its composition substantially according to the job of each screen. Copying the same busy background, large action buttons and rounded cards onto every page loses that distinction.

## Observations and fitting applications

| Actual reference | Observed construction | Proposed Hub use |
| --- | --- | --- |
| [Event Match](references/melee-event-match.png) | Blue connected title/frame, aligned compact rows, one amber focus row, level column, description/score area below. | **Finances portfolio/movers.** Fixed summary above a focused market table. Short rows and one detail area, without a separate rounded card around every metric. By account and transactions can use the same list structure. |
| [Custom Rules](references/melee-custom-rules.png) and [Random Stage](references/melee-random-stage.png) | Concise label/value rows; selected row is yellow. Random Stage packs toggles into two columns. Breadcrumb titles are integrated with the frame. | **Accounts, budgets and task settings.** Compact labeled fields, a restrained selected row, optional help for the focused setting. Keep the user's USD-only requirement. Do not turn every field into a large main-menu button. |
| [Character Select](references/melee-character-select.png) | Compact portrait grid at top, larger color-coded player trays below; character illustration and name occupy their own tray. Gray angled header and dark patterned ground rather than the main-menu blue frame. | **EO playtest.** A dedicated live-view area with compact vitals and a player/session statistics tray. Desktop tray beside the game; phone tray below. Preserve item breakdown and useful telemetry. Use composition, not unrelated fighter artwork. |
| [Stage Select](references/melee-stage-select.png) | Thumbnail choices, very thin subdivided frame, large stage-select seal, quiet purple/grid field. Layout leaves room for stage identity rather than rows of main-menu buttons. | **Music discovery/results.** Artwork tiles with one selected result and a preview/detail region. Prefer a bounded grid or carousel over a long feed. The actual Music search form is better modeled on Options. |
| [Trophy Gallery](references/melee-gallery.png) | Nearly flat navy background, green connected title structure, large rotating subject on the left, name/body description on the right, one compact metadata box. Much less background competition. | **Music song/album details**, or an individual holding/detail view. One large artwork/chart and a quieter text column. Do not put the moving main-menu scene behind every dense paragraph. |
| [Options/Sound](references/melee-sound.png) | Gold integrated title, large paired choices, compact balance slider, bottom help. Control geometry expresses the setting. | **Settings and audio controls.** Clear on/off, volume and focused choices; concise labels. Keep global music in a small popover so it does not consume a feature tab. |

For **Codex**, use the restrained Event Match list for sessions and a quiet dark conversation area; reserve display lettering for navigation and headings. Body text needs readable density. Do not force a trophy layout onto a conversation.

## One visual family, several purposeful layouts

Retain native navigation artwork, warm amber focus, source-derived typography, integrated section titles and directional motion. Adapt frame color and density to the task. Primary data and input areas should be quieter than the menu behind them. Desktop can use adjacent regions; phone layouts stack the important regions and disclose secondary details. Preserve local scrolling where a real list requires it, but keep the primary task within the viewport.

These are **researched proposals**, not claims that all the source screens have been ported. Original scene assets for these other screens have not yet been extracted/implemented. The approved main-menu asset renderer remains unchanged by this study. Implement each proposed layout as a representative screen, compare it with its named reference, then propagate the pattern according to UI-WORKFLOW.md.

## Transitions implemented now

`theme/transitions.js`, distributed by `theme/build-theme.py`, gives shared screens a brief directional entry and same-host document navigation a brief exit. Entry is 180 ms, exit 110 ms. These are intentionally short **web adaptations**, not measured Melee frame timings or a port of every game's authored transition. Existing source main-menu frame/panel animations remain responsible for their own motion.

Hidden-screen changes, hash routing, dynamically inserted Finance screens and browser Back are supported. Normal telemetry/text updates do not restart entry. A cancelled/returned navigation clears its held exit animation. Reduced-motion users get immediate navigation. The effect uses individual `translate`, preserving the independent C-stick perspective transform. Navigation still uses the existing routes and controls.

Validation: `node --test theme/navigation.test.mjs` covers root changes, no animation on telemetry updates, reduced motion, same-host vs external/hash links, return navigation, music opt-in/loop/gain, pause/resume and loading cancellation. Live browser checks covered Home, Music Add/Discover, Finance Portfolio/By account and EO Watch/Tasks/Codex at desktop and 390×844 phone viewport sizes. This is browser-size QA, not a physical iPhone performance measurement.
