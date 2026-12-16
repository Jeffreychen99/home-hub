# Melee source reference audit

Initial investigation November 24, 2026. The implementation update below records the subsequently authorized source-backed changes.

## Checkout

- Upstream: https://github.com/doldecomp/melee
- Local: `../melee`
- Reviewed commit: `2f8eab8ebd7a2d25541e125abfa246defe1bacec`
- Clone completed; checkout was clean after inspection. No game build or toolchain installation was performed.

The project describes itself as a matching decompilation of the US 1.02 game. `configure.py` marks `melee/mn/mnmain.c` as Matching. This audit does not verify the claim that every part of the game is 100% decompiled. Matching source and a complete package of original visual assets are different things.

## What the menu actually does

The relevant entry point is [`mnmain.c`](https://github.com/doldecomp/melee/blob/2f8eab8ebd7a2d25541e125abfa246defe1bacec/src/melee/mn/mnmain.c). It constructs scene objects from archive-backed joint trees and attaches transform, material, and shape animation tracks. The initial web UI reproduced their appearance using SVG and CSS. The implementation update below supersedes the initial comparison column for background, camera and cursor motion.

| Area | Source evidence | Home Hub comparison and reuse opportunity |
| --- | --- | --- |
| Main menu and selection | `mnmain.c`: `MenuFlow`, `MenuKindData`, `mn_80229F60`, `mn_8022A440`, `mn_8022A5D0`; `types.h` | Reuse the structure: menu kind, selected index, previous menu, and explicit enter/idle/exit states. Hub currently updates selection classes and preview content directly. Keep accessible DOM links/buttons and web routing. |
| Idle vs selected animations | `mnmain.c:275`: `mn_803EB360` has ranges 0–49 and 50–99; `mn_803EB378` has 0–49 (nonlooping) and 50–250 (looping). `mn_8022A5D0` applies these to distinct joints. | Replace unrelated CSS clocks with named, coordinated animation tracks. These ranges do not alone identify the visible ring waveform or exact real-time duration; inspect the corresponding archive track and playback rate before assigning them to a particular effect. |
| Animation phase on selection | `mnmain.c:919`: `mn_80229F60` remaps the current frame from idle to selected ranges and starts a separate short track. `mn_8022A440` handles deselection. | Hub currently toggles classes, which can restart effects. Port the phase-preserving transition concept and explicit one-shot selection effect rather than restarting every layer indiscriminately. |
| Loop/clamp behavior | [`mn_22EC.c:57`](https://github.com/doldecomp/melee/blob/2f8eab8ebd7a2d25541e125abfa246defe1bacec/src/melee/mn/mn_22EC.c#L57), `mn_8022ED6C`; `types.h:548`, `AnimLoopSettings` | A portable animation evaluator can have start, end, and loop frame; -0.1 marks a nonlooping track that clamps at the end. Looping carries overshoot into the loop frame. Use elapsed-time evaluation in the browser, not an assumption of one update per display frame. |
| C-stick camera | `mnmain.c:1535`, `mn_8022BA1C` | Exact visible logic: dead zone ±0.4 on each axis; outside it, angle = `30 * (input - sign(input)*0.4)/0.6`. Each axis reaches ±30° at full input. It resets the camera descriptor, rotates the eye vector around camera/world axes, keeps eye distance and interest point, and sets the eye position. Hub instead rotates a flat CSS stage up to 34°/48°. Port the math to a camera model for closer fidelity; keep pointer-drag input and auto-center as requested. A CSS plane at the same angles is still an approximation of a 3D camera. |
| Right-side panel | `mnmain.c:830`, `fn_80229BF4`, `mn_80229DC0`, and `mn_803EAE8C` | Source distinguishes entry/exit/idle track ranges and advances another independent panel track. Hub uses CSS orbit ellipses, generic feature SVGs and a short arrival animation. Reuse the state/track organization; exact authored panel/orbit/illustration motions require archive data. |
| Background | `mnmain.c:790`, `mn_80229B2C`; `mn_8022EAE0` advances attached animation | The original background is an animated archive-backed scene object. Hub's moving grid and radial lights are visual approximations. The background's complete paths, material animation and geometry are not encoded as simple CSS-like constants here. |
| Color | `mnmain.c:377`, `mn_804D4B64 = {0xFF,0xC8,0x00,0xFF}` | There is a documented #FFC800 menu text color, used by `mninfo.c`, `mncount.c`, and `mndiagram3.c`. This is not proof that it is the 1-P selected button fill: that artwork/material is archive-backed. Keep the approved yellow until the relevant material/texture and color pipeline are verified. Do not confuse screenshot display-profile RGB with engine GXColor values. |
| Labels and button artwork | `mn_80229F60` requests texture-object channels for the selected option; archive symbols include `MenMainConTop_Top`, `MenMainCursor_Top`, `MenMainConRl_Top` and others. Initialization also loads `SdMenu.dat`/`SIS_MenuData`. | Our Arial Narrow labels and continuous SVG silhouette are hand-built approximations. Source routes option-specific textures and models; it does not provide an immediately usable web font or an SVG contour. Inspect actual meshes/textures before assuming a CSS font can reproduce the lettering. Establish which text system draws each label; do not assume all menu text uses the same mechanism. |

## Asset boundary

At `mnmain.c:2782`, `lbArchive_LoadSymbols("MnMaAll", ...)` loads menu joint, animation, material-animation, and shape-animation symbols. These data determine much of the appearance the user requested. The clone's `orig/GALE01` contains placeholders, not the game assets; the project's `.github/README.md` instructs users to supply original game data for building.

Consequently, cloning alone gives us useful logic and named asset relationships, but not the exact cap mesh, lettering images, material values, or animation curves. Further asset inspection should use the user's existing local game data. Do not download game archives or silently bundle extracted game content into Home Hub. No top-level general source license was found during this inspection; treat this checkout as a reference, and establish applicable reuse terms before copying upstream code or distributing assets. This is not a legal determination.

## Recommended implementation sequence

1. Create a small shared animation/state module for Hub and feature controls. Derive its tracks and transitions from source evidence; document any remaining approximations. Consolidate the two existing renderers (`public/app.js` main menu and `theme/controls.js` subpages) around shared geometry/tokens while preserving contextual sizing.
2. Adapt the original camera math and input response behind the existing pointer-drag interaction. Preserve touch scrolling where needed, reduced motion, auto-centering, keyboard navigation and stable hit targets. Compare the camera model against Dolphin rather than merely copying its angle constants onto a flat CSS transform.
3. Inspect `MnMaAll` asset structures and animation playback timing from available local game data. Map the named joints/channels to the observed circle, glow, background and preview panel. Only then replace guessed pulse cadence, geometry, lettering and shader/material behavior with measured data or independently authored equivalents.
4. Validate one complete button and preview sequence against Dolphin at equal scale before propagating changes. Preserve the approved baseline until each replacement is visually better. Document observations separately from assumptions.

## Current files to revisit

- `public/app.js`: `buttonGeometry`, `selectMenu`, and the pointer-drag IIFE.
- `theme/controls.js`: the duplicate silhouette renderer and automatic decoration of controls.
- `theme/hub.css`: final button/text rules, `selection-circle-wave`, background/preview effects, and main-stage perspective.
- `theme/controls.css`: `hc-wave`, `hc-glint`, selected colors, and contextual lettering.
- `theme/theme.css`: shared background and global surface/type rules.

The initial audit made no visual changes. Subsequent ports follow the comparison workflow in [UI-WORKFLOW.md](UI-WORKFLOW.md); source inspection complements live visual validation rather than replacing it.

## Implemented source-backed scene and shared motion

The user authorized the proposed ports and requested the exact background. The local US 1.02 ISO used by Dolphin supplied `MnMaAll.usd`; no game archive was downloaded. Home Hub now renders its original background joint tree, transform/material animation and separate static grid with a vendored, MIT-licensed noclip HSD/GX renderer. See [the renderer build and limits](../../theme/background/README.md). The 799-frame authored background timeline advances at60 source frames/sec with browser drawing capped at30fps. This is a real-time 3D scene, not a video or CSS recreation.

`theme/motion.js` consolidates the approved button geometry, animation loop/clamp math, the source camera descriptor and axis limits, three extracted cursor ring scale tracks and selection state into one shared module. Original ring texture/material tint replaces the guessed circle waveform. Existing DOM labels and button artwork remain the approved web adaptation. Preview transitions have explicit enter/idle/exit phases, but their fade/translation and feature illustrations remain adaptations, not the original authored panel mesh animation. Pointer drag bypasses the stick dead zone for immediate response, smooths movement and auto-centers on release as requested.

The build is reproducible from vendored sources and locked build dependencies. Vertex decoders are precompiled; no `unsafe-eval` CSP relaxation is needed. The renderer pauses in hidden tabs, respects reduced motion, caps pixel density, and falls back to the prior CSS background if WebGL or assets fail. Original game assets remain local and are not relicensed under the renderer's MIT license.

Validation: shared motion math/geometry/curve tests, standalone canonical renderer build, script syntax checks, and live browser checks of original scene rendering and keyboard navigation. Remaining limits include noclip lighting/material differences, modern viewport projection, and web-adapted panel/label graphics; do not claim pixel-identical emulation.

## Original-asset direction

The user subsequently requested original Melee menu graphics as the UI itself. Original geometry, textures and tracks now take precedence over the traced SVG/Arial approximation. Retain SVG/CSS as a graphics-loading fallback. Do not redraw assets that already exist locally. Preserve responsive placement, accessible DOM controls, readable data and custom Hub names. Read [the asset pipeline and limits](../../theme/background/README.md) before changes.

The main frame, right panel/art, shared button artwork and display/body lettering now come from local game assets through documented web adapters. Layout, label assembly, font contour conversion, material/lighting adaptation and some cap/glint playback differ from the original renderer; do not claim a pixel-identical game engine. This rollout is implemented and awaiting user review.

## Match-start READY / GO

The local `IfAll.usd` archive's `ScInfCnt_scene_models[3]` is the red Ready title, rainbow countdown bar and animated digits; index4 is the flaming Go! artwork. `GmGoAnim.dat` is a different game-over/continue scene and must not be confused with these cues. Source reference: `gmvs.c` `gm_Scene_Vs_OnEnter` requests model3; `fn_8016B7F8` enables input and requests model4. `ifStatus_802F6EA4` loads each joint/animation at frame0; `if_2F72.c` advances it. Extracted READY ends at frame85 and GO at frame40. GO's Z track moves from56.5098 toward0 in its first three frames, then settles; these tracks, rather than an invented CSS easing, drive the web overlay.

The web adapter projects original flat quads using the source camera (eye Z64, FOV41.539°, aspect1.216667), source geometry/shear, textures, digit switches, material RGB and bar UV tracks. Source60Hz time is drawn at most30fps. Deliberate web adaptations: fit into the current game window, wait invisibly until a decoded game frame is actually presented, then play READY and GO consecutively using one source clock without a network-dependent hold, and skip close-camera motion for reduced motion. This is source-backed Canvas artwork playback, not full GX emulation or a verified pixel-identical Dolphin port. No audio is added.

## December 2 feature-background completion

The previous feature rollout ported foreground composition while retaining CSS Character/Stage backgrounds; that omission is now corrected. `mncharsel.c:4323` loads `css_models->background` with joint/material/shape descriptors; `fn_80263354` at3787 resets every200 frames and advances animation. `mnstagesel.c:458` loads `sss_models->background` and advances it with `mn_8022EAE0`. Extracted Stage transform/material tracks end at1600. The shared renderer now reads those exact background models, source cameras/fog and tracks. Static textures/patterns are fallback-only. There is no inspected background morph geometry requiring shape playback. Original lighting and modern responsive projection still have adaptation limits.
