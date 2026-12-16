# Original menu background renderer

The live app renders the locally extracted `MnMaAll.usd` scene through a small noclip-based WebGL2 adapter. It is geometry plus animated transforms/materials, not a video. The canonical runtime is `../melee-background.js`; `../build-theme.py` distributes it and the local assets to Hub, Music Add and Finance.

## Rebuild

From this directory, run `npm ci --ignore-scripts` then `npm run build`. Run `npm test` for the shared motion math and authored-ring checks. From the Hub root, run `python3 theme/build-theme.py` after changes. The checked-in/distributed runtime needs no npm dependencies at runtime. All build inputs are local under this directory and `../vendor/noclip`; nothing depends on a temporary checkout.

`precompiled-loaders.ts` contains the vertex formats needed by this scene and grid. The build replaces upstream dynamic code generation with those functions; the existing Content Security Policy remains unchanged. A new asset/vertex format requires explicit loader regeneration, rather than enabling runtime evaluation.

## Local assets

The user's existing US 1.02 ISO supplied the menu archive. `python3 extract_menu.py /absolute/path/to/game.iso /output/folder` extracts only the named menu archives. Copy `MnMaAll.usd` to `../melee-assets/menu.dat`. `../melee-assets/ring.png` is the original 64px I4 ring texture tinted with its material constants (178,229,255 and alpha65/255). Keep extracted game content local; these files are not supplied by the decompilation or covered by noclip's MIT license.

## Scope and limits

- Original `MenMainBack_Top`: 102 joints, 86 drawable objects; transform and material animation, ending at frame799. Original static grid is the first child of `MenMainPanel_Top`, rendered without its UI children.
- Original camera descriptor: distance51, FOV41.53899765 degrees, near1, far5000. Web aspect follows the viewport. Fog uses source color(0,0,25), start60/end250.
- Web rendering is capped at30fps while advancing the authored60fps animation timeline. Hidden tabs pause; reduced motion renders a static scene. WebGL/context/asset failures retain the existing CSS background.
- This is an adaptation of the original scene through noclip's GX/HSD renderer, not a claim of pixel-identical Dolphin output. Lighting/material differences and projection on modern aspect ratios can differ. Shape-animation playback is not implemented; the inspected background geometry uses regular/envelope polygons, not morph polygons.
- Main menu and controls retain accessible DOM text and the user's approved SVG button contours. They are not replaced by rasterized game labels. Shared `../motion.js` uses source camera limits and extracted cursor scale tracks, adapted to the DOM button cap size. Pointer normalization/smoothing, auto-centering, selection fades and preview translation are web adaptations.
- Preview phases follow source entry/idle/exit organization and timing ranges; the authored right-side panel meshes/illustrations have not been ported. Do not describe that panel as the exact original animation.

## Attribution

Vendored renderer: [noclip.website](https://github.com/magcius/noclip.website), commit `2cebac2a5d1d7c44535397a14f51e764ca823767`, MIT; license retained in `../vendor/noclip/LICENSE`. Third-party dependency licenses are in `licenses/`. Source logic reference: [doldecomp/melee](https://github.com/doldecomp/melee), commit `2f8eab8ebd7a2d25541e125abfa246defe1bacec`; we use its menu behavior as reference rather than building the game or copying its engine.

## Native UI asset rollout

The user requested original Melee graphics as the web UI, superseding the prior hand-drawn fallback. `native-assets.ts` exports the actual `MenMainCursor_Top` rigid button mesh, vertex colors, original IA4/I4 textures, animated values, and texture transforms into transparent sprites. A small WebGL shader handles export because the scene backend assumes an opaque backbuffer. This is an asset-backed web adapter, not an unmodified GX emulator. The rim track is sampled at frames0–49 and50–99. Cap artwork is sampled from the selected subtree at frame50; three source ring tracks remain separate. The full cap/glint track is not independently exported across its entire50–250 range.

`controls.js` paints the source sprites onto one canvas per control. A shared WebGL resampler maps the left end, straight span and circular cap continuously in one draw, avoiding joins between separately antialiased image slices. A canvas slicing fallback is retained. The current 50 samples are packed in a10×5 atlas (7680×750), sampling every second source frame to match 30fps drawing. This halves the earlier 100-frame atlas, within an8192px texture limit. The circular cap keeps its proportions while the straight span adapts. DOM labels, routes, focus, disabled states and events remain authoritative. A live label update must preserve or recreate the canvas. Destructive controls retain a red treatment. Export/display use Display P3 where available, matching the approved yellow, with an sRGB fallback.

The main frame and right pane use original `MenMainPanel_Top` geometry, envelope transforms and animation, plus `MenMainConTop_Top` artwork. The source 1-P light color #5A73FF is applied to the frame material; the complete original point-light rig is not implemented. Authored panel entry and idle ranges are evaluated separately. Original 1-P illustrations decorate Hub features; custom shortcuts remain DOM. The right panel is omitted on phones to preserve the touch area. A tinted original frame texture is also used on feature pages.

### Custom names and dynamic text

Main labels are fixed artwork. `MeleeMenu` is a local TrueType conversion of letterforms from those label textures; missing letters/numbers/symbols come from the original SIS atlas. `MeleeSIS` converts that built-in atlas for body text and fields. Contours use limited corner smoothing; CSS supplies slant, outline and softness. These are derived font packages, not original Nintendo font binaries or identical hinted rasterization. `local-artwork/*provenance.json` records sources. Custom names fit the rail span without changing cap geometry; unsupported Unicode uses browser fallback.

To rebuild fonts, install `requirements-artwork.txt` in a build environment and run `python3 build-fonts.py`, then the theme builder. Local glyph samples live in ignored `local-artwork/`. To re-extract, run `node extract-artwork.mjs`, `python3 convert-textures.py`, and `python3 extract-sis.py /path/to/local.iso local-artwork/sis`. Only the user's local game supplies asset input. Node-only extraction may generate vertex loaders at build time; browser decoders remain precompiled and the script CSP is unchanged. Music permits same-app blob images for generated sprites, alongside its existing blob media support.

Validation covers the reproducible renderer, texture extraction, both font builds, 15 motion/integration checks, and refreshed Home, Music, Finance, Codex and live EO pages at desktop/phone sizes. The live farmer remains running. Mobile placement is adapted; further user review of this original-asset rollout is pending.

Reduced motion freezes the panel at its settled idle pose rather than a collapsed entry frame. Graphics-context loss restores the prior CSS frame as well as its background. Header Home Hub links use the same native control art. Repeated live status updates preserve the stop button's canvas instead of replacing it with raw text.

Native preview illustrations retain their authored transforms/material animation but use reduced opacity behind custom shortcut labels; this compensates for the adapted layout and missing original light rig. The art remains decorative and does not intercept input.


## Typography, rings and mobile rendering (November 25)

`build-menu-font.py` and `build-sis-font.py` use `smooth_outline.py`: source masks are fitted with continuous curves (Potracer, a build-only dependency), then converted to TrueType quadratics. Deliberately straight diagonals use fitted source polygons; rail letters and h/m/n shoulders have documented source-proportioned constructions. Counters/components are preserved; uncommon non-ASCII atlas glyphs retain the previous trace. Advances now include full contour bounds, so some labels change width. See [the complete alphabet audit](../../docs/design/LETTERING-AUDIT.md) for coverage, evidence and durable rules. Build with `python3 build-fonts.py` using `requirements-artwork.txt`. Compare the generated fonts with the baseline before distribution. Shared button labels use a small text shadow instead of raster blur/drop-shadow filters, and the page transform is `none` at rest.

The original 64×64 ring image is a quarter-circle texture, not a complete ring. `python3 build-ring.py` mirrors it into `ring-full.png` (128×128). The theme builder distributes the complete image through the existing whitelisted `ring.png` URL. Keep the original quarter texture in the canonical asset folder. The source scale tracks retain their inward motion and cadence. Shared native controls expose their separate SVG ring layer rather than hiding it with the replaced surface artwork.

`controls.js` uses IntersectionObserver to paint only on-screen native controls. Equal-size controls in the same state share a reusable frame surface; surfaces are cleared before drawing so translucent pixels cannot accumulate. The cache is bounded to three million pixels. Offscreen canvases start at zero size. Only selected controls receive ring animations. `motion.js` schedules camera frames only during input/settling; release returns to an untransformed page, reducing idle work and keeping text sharp. The 3D background retains its 30fps source-timeline playback, with backing resolution capped at 1× on coarse-pointer devices (desktop remains capped at 1.5×). These are workload reductions, not measured physical-iPhone FPS claims.

Checks: `node --test ../runtime-performance.test.mjs ../menu-drag.test.mjs motion.test.mjs`; `python3 test_artwork.py`. Live desktop/390px viewport QA covers text, navigation, recentering and ring phases. Physical iPhone profiling remains a separate validation step.

The atlas exporter now yields to rendering between eight-frame batches. Idle and selected rails each retain 25 samples at 30fps, using source frames0,2,…48 and50,52,…98. Texture storage is 7680×750 rather than7680×1500 (half the pixels), with the sampler and canvas fallback using the same layout. Blob URLs are revoked after decoding. Check both selected and idle alpha after cache changes: drawing onto an uncleared shared surface incorrectly accumulated opacity and was caught during this validation.

## Common baseline and uniform display lettering

`build-menu-font.py` now infers the baseline from letters without descenders, rather than normalizing each full source label bounding box. This corrects the raised O sampled from Options. Samples from the actual 1-P labels (textures 65, 66, 68, 69) take precedence; shared letters estimate per-label horizontal fitting so Fixed-Camera and other narrow source labels do not dictate unrelated glyph widths. Capitals share cap height 750 and baseline 0, with a small round-letter overshoot. Descenders remain below the baseline.

Display E/F/H/I/L/T/i/l and SIS E/F/H/I/L/T/i/l have straight source-proportioned shafts/rails; h/m/n have parallel stems and continuous shoulders. Display O retains source-proportioned oval contours. These are explicitly regularized constructions, not literal original font outlines. Other ASCII contours now use continuous source curve fitting or straight diagonal fitting, with common cap/x-height/baseline metrics and retained optical overshoots/descenders in both families. `local-artwork/lettering-provenance.json` and `sis-provenance.json` record sampled sources, inferred metrics, construction overrides and aliases. `test_artwork.py` covers cap alignment, counters and straight-stem construction. Continue comparing the assembled custom labels with Dolphin; do not claim a recovered original scalable font.

## Retired menu audio

Menu music and its player are removed. Audio extraction research is archived under `docs/design/history/2026-11-30-retired-menu-audio.md`; it is not part of the distributed UI. Song preview/editing audio remains in Music Add.

## Feature scene source tracks

Read [FEATURE-SCREENS.md](../../docs/design/FEATURE-SCREENS.md) for current layouts, native asset inputs and generated transition sources. Gallery and Rules retain extracted translation/rotation curves; Stage uses the source ten-frame vertical opening. Native Event/Character content has no independent entrance track in the inspected data, so those panels cut instead of receiving invented slides. Responsive composition, DOM projection and Stage exit reversal are documented adaptations. Character and Stage families render their own source background in the same context; Gallery alone retains the quiet static treatment.


The latest lettering pass also regularizes H into straight source-proportioned stems/crossbar. `controls.js` fits all native action labels to their usable rail width, including header Home Hub links, and caches fits until size/text/font changes. The original mesh ends remain unchanged. Artwork tests check E/F/H cap alignment and straight construction.

## Settled Home startup and presentation handshake

The initial main frame starts at its idle range and the first preview starts settled; subsequent selection and idle tracks remain active. background.ts, native-assets.ts and controls.js report background/export/first-paint completion to readiness.js. Home is not revealed between its SVG/CSS fallback and native geometry. On the 2500ms fallback decision, background rendering stops and late sprite installation/painting is ignored for that document. Remote game/chat data are not readiness dependencies. Verify using the real BACK link, not only browser history.

## Retained-navigation resume

Observe the parent body's `data-melee-scene` and `data-active-view` attributes in addition to explicit `hub:scene` and visibility events. Returning Home may not emit a scene event; without the attribute signal a paused render loop can stay stopped until an unrelated resize. Preserve existing animation quality and cadence when fixing lifecycle bugs. `node --test theme/background/resume.test.mjs` from the Hub root covers restart, repeated navigation, reduced motion and visibility without loading graphics or starting a game.

## Original match-start artwork

READY and GO come from local `IfAll.usd`, not the menu archive or GmGoAnim.dat. Re-extract with `node extract-start-cue.mjs /path/to/IfAll.usd local-artwork/start-cue 3` and the same command with `local-artwork/go-cue 4`. Then run `python3 build-start-cue.py` in a Pillow environment, followed by `python3 ../build-theme.py` from this folder. Source metadata/raw RGBA stay in ignored local-artwork; the generated self-contained JS embeds compact PNGs and relevant geometry/tracks only. The extraction/build inputs remain reproducible in this repo. Assets remain local game content under the same provenance limits as the other native assets.

The runtime is `../playtest-start.js`; its owner/trigger/visibility/reduced-motion contract is in COMPONENTS.md and source mapping in MELEE-SOURCE-AUDIT.md. The safe specimen is Style → Theme → Preview READY / GO. It never calls a task API.

## Original Character Select and Stage Select backgrounds (December 2)

`inspect-backgrounds.mjs/.ts` reads local `MnSlChr.usd` and `MnSlMap.usd`, records source camera/fog and animation metadata, copies local background archives, and emits `feature-precompiled-loaders.ts` plus `feature-background-config.ts`. Re-run it before `build.mjs` when changing those inputs. Browser decoding uses only precompiled loaders; CSP is unchanged. Generated game archives remain local, as with menu.dat. The theme builder distributes raw/gzip archives; `feature-background-assets.mjs` serves an exact two-path allowlist through the frontend gateway or API. Deploying the gateway never restarts the job-owning API.

Character loads table offset0x10 (background), repeats200 frames, camera eyeZ130/FOV25, fog500–1000. Stage loads table offset0xb0 (background), repeats1600 frames, eyeZ106/FOV25, fog190–235. Source offsets include the0x10 header before each models struct. These are background tracks; they are independent of foreground entrance animation. Both transform and material/texture tracks play at60 source frames/sec with drawing capped30fps desktop/20fps coarse-pointer phone. Reduced motion draws once; hidden documents pause. Home/Finance cadence is preserved. Portrait FOV retains source horizontal coverage instead of cropping away Music’s light effects. Lighting and responsive projection remain web adaptations, not pixel-identical emulation.

Both feature archives load once on first visible use and retain at most two background scene instances in the existing context. They do not draw simultaneously. Gzip sizes are about1.5MB Character and255KB Stage; no new service, polling or GPU context. The scoped workspace mirrors readiness and removes its fallback html/body/pseudo backgrounds only after the active source has drawn. Leaving/re-entering or changing tabs preserves source clocks. Verify actual visible movement; a ready flag alone cannot detect an opaque layer hiding the canvas.
