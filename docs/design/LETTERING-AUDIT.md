# Source-derived lettering audit — November 25, 2026

## Scope and acceptance

Examined every A–Z and a–z in **both** generated fonts (104 letter/family combinations), plus digits 0–9 and `. , : ; ! ? - + ( ) /`. Compared extracted source crops, enlarged 112px glyphs, 24px glyphs, and assembled labels at 18/24/32/48px. This is an original-asset-derived conversion; it is **not recovery of the game's original scalable font**. Source-derived designs, deliberate variable thick/thin strokes, rounded bowls, the Q tail, the R leg, the two-storey g, and separate i/j dots remain.

Acceptance: straight intended rails; continuous defined bowls; common cap/baseline and coherent x-height; preserved source contour topology; positive sidebearings with ink inside advances; readable ordinary labels at compact sizes. CSS softness must not conceal bad contour geometry. Browser fitting and label overflow are a separate component check owned by the shared control adapter.

## Findings and corrections

- **Straight rails and shafts:** E/F/H were already regularized in the display font. Extended the same cause-based correction to I/L/T/i/l and to SIS E/F/H/I/L/T/i/l. Display stems use 125 units, thin rails 100; SIS retains its source's wider shafts/thinner rails (measured 5–7 and 2 source pixels, respectively). Do not force the two source designs to have identical weight.
- **Stepped diagonals:** A/K/M/N/V/W/X/Y/Z and k/v/w/x/y/z now use fitted straight source polygons. Long nearly horizontal rails may lose at most about one source pixel of accidental vertical drift. Diagonal coordinates and counter shapes retain source proportions. Intentional varying diagonal weights remain.
- **Bowl facets/stair bumps:** B/C/D/G/J/P/Q/R/S/U and a/b/c/d/e/f/g/j/o/p/q/r/s/t/u benefited from continuous source-contour fitting instead of independently rounding each raster corner. O retains its earlier source-proportioned continuous oval in the display font. SIS O uses the new source fit. This removes the old display RDP facets and SIS staircase elbows.
- **Shoulder/stem definition:** h/m/n use source-proportioned continuous shoulders with straight parallel shafts; a general curve fit otherwise rounded these thin source rectangles into tapered pills. They remain one continuous outer contour. Their shoulder tops have a small optical overshoot (about 5 units).
- **Alignment:** normalize sampled capitals to 0–750 (round O/C/G/Q/S to −8–758), digits to 0–750, and lowercase to coherent 500-unit x-height, 750-unit ascenders, and retained descenders (g/p/q/y −125, j −150). Small round lowercase overshoots remain. Texture baselines are inferred from non-descending letters before fitting; whole-word descenders must not change cap alignment.
- **Metrics:** menu c/q/? and SIS g/q/G/? had outlines beyond their declared advances. Both builders now reserve actual outline bounds plus trailing space for every glyph. The control adapter still measures the complete label against its usable rail.
- **Missing SIS hyphen:** ASCII `-` now uses the locally extracted SIS U+2212 source mask, with that alias recorded in provenance. It no longer falls through to `.notdef`.

## Per-letter coverage

Every entry below was visually examined in both fonts. R = explicit straight rail/shaft correction; D = fitted straight diagonal construction; C = continuous source curve fit; S = parallel stems/continuous shoulder construction; A = vertical metric alignment. These are treatments, not claims that every source letter was defective. Existing display E/F/H/O fixes were retained and rechecked.

| Letter | Display source | Display treatment | SIS treatment | Source detail preserved |
| --- | --- | --- | --- | --- |
| A | texture 86 (Archives) | D, A | D, A | source proportions and topology |
| B | texture 114 (Bonus Records) | C, A | C, A | source proportions and topology |
| C | texture 78 (Collection) | C, A | C, A | source proportions and topology |
| D | texture 64 (Data) | C, A | C, A | source proportions and topology |
| E | texture 66 (Event Match) | R, A | R, A | source proportions and topology |
| F | texture 107 (Fixed-Camera Mode) | R, A | R, A | source proportions and topology |
| G | texture 75 (Gallery) | C, A | C, A | source proportions and topology |
| H | texture 96 (Home-Run Contest) | R, A | R, A | source proportions and topology |
| I | texture 106 (Invisible Melee) | R, A | R, A | source proportions and topology |
| J | SIS 19 | C, A | C, A | source proportions and topology |
| K | SIS 20 | D, A | D, A | source proportions and topology |
| L | texture 76 (Lottery) | R, A | R, A | source proportions and topology |
| M | texture 66 (Event Match) | D, A | D, A | source proportions and topology |
| N | texture 74 (Name Entry) | D, A | D, A | source proportions and topology |
| O | texture 63 (Options) | C, A | C, A | two continuous oval contours |
| P | texture 54 (1-P Mode) | C, A | C, A | source proportions and topology |
| Q | SIS 26 | C, A | C, A | counter and tail |
| R | texture 65 (Regular Match) | C, A | C, A | counter and diagonal leg |
| S | texture 68 (Stadium) | C, A | C, A | source proportions and topology |
| T | texture 69 (Training) | R, A | R, A | source proportions and topology |
| U | SIS 30 | C, A | C, A | source proportions and topology |
| V | texture 61 (VS. Mode) | D, A | D, A | source proportions and topology |
| W | SIS 32 | D, A | D, A | source proportions and topology |
| X | SIS 33 | D, A | D, A | source proportions and topology |
| Y | SIS 34 | D, A | D, A | source proportions and topology |
| Z | SIS 35 | D, A | D, A | source proportions and topology |
| a | texture 66 (Event Match) | C, A | C, A | counter and terminal |
| b | texture 79 (Rumble) | C, A | C, A | bowl/ascender |
| c | texture 66 (Event Match) | C, A | C, A | source proportions and topology |
| d | texture 68 (Stadium) | C, A | C, A | bowl/ascender |
| e | texture 66 (Event Match) | C, A | C, A | counter and crossbar |
| f | SIS 41 | C, A | C, A | hook and crossbar |
| g | texture 69 (Training) | C, A | C, A | two counters and upper flange |
| h | texture 66 (Event Match) | S, A | S, A | source proportions and topology |
| i | texture 68 (Stadium) | R, A | R, A | separate dot |
| j | SIS 45 | C, A | C, A | separate dot and descender |
| k | texture 193 (Stock) | D, A | D, A | source proportions and topology |
| l | texture 65 (Regular Match) | R, A | R, A | source proportions and topology |
| m | texture 68 (Stadium) | S, A | S, A | source proportions and topology |
| n | texture 66 (Event Match) | S, A | S, A | source proportions and topology |
| o | texture 54 (1-P Mode) | C, A | C, A | source proportions and topology |
| p | texture 62 (Trophies) | C, A | C, A | counter/descender |
| q | SIS 52 | C, A | C, A | counter/descender |
| r | texture 69 (Training) | C, A | C, A | shoulder terminal |
| s | texture 84 (Erase Data) | C, A | C, A | source proportions and topology |
| t | texture 66 (Event Match) | C, A | C, A | crossbar and foot |
| u | texture 68 (Stadium) | C, A | C, A | rounded foot |
| v | texture 66 (Event Match) | D, A | D, A | source proportions and topology |
| w | SIS 58 | D, A | D, A | source proportions and topology |
| x | texture 107 (Fixed-Camera Mode) | D, A | D, A | source proportions and topology |
| y | texture 74 (Name Entry) | D, A | D, A | source proportions and topology |
| z | SIS 61 | D, A | D, A | source proportions and topology |

## Follow-up from the Style specimen

The enlarged editable specimen exposed rounded trace artifacts that were harder to see on small labels. Original Event Match and SIS masks show a flat crossbar on t, a flat bar and straighter stem on f, and straight stems next to the bowls on b and d. The e has a horizontal bar and a clear aperture. The M has parallel outside stems and straight diagonals. Both derived fonts now use source-proportioned constructions for those characters. Original label textures and the editable font remain different representations.

## Evidence and checks

Local validation artifacts:

- `menu-before.png`, `sis-before.png`: enlarged and 24px original generated-font contact sheets.
- `menu-source.png`, `sis-source.png`: local texture/atlas comparisons; display widths reflect the recorded texture correction.
- `menu-after.png`, `sis-after.png`: final complete contact sheets.
- `realistic-sizes.png`: both alphabets, sensitive forms a/e/g/i/j/Q/R, digits, punctuation and common labels at 18/24/32/48px, plus dark selected lettering on yellow. Direct FreeType rendering, no blur; browser/OS rasterization can differ.
- `menu-before.ttf`, `sis-before.ttf`: pre-audit local build copies for comparison.

The compact-size review found distinct i/j dots, open a/e/g counters and readable labels at all four sampled sizes. The source's narrower numeric family and the display/SIS differences remain deliberate. Source SIS g has four contours (including a tiny sampled feature); the conversion preserves this source topology rather than erasing it with blur.

`python3 theme/background/build-fonts.py` builds 89 display and 287 SIS glyphs. `test_artwork.py` passes 5 tests, including per-glyph subtests across both alphabets/digits/punctuation: source contour counts, separate dots, counters, horizontal/vertical straight rails, linear diagonals, true curve-extrema cap alignment, preserved descenders and safe advances. The existing full-ring test remains green. Requirements are in `requirements-artwork.txt`.

Potracer 0.0.4 (Python Potrace, GPLv2+) and NumPy are **build-only dependencies**, installed in the isolated build directory. No third-party tracer code is copied into the browser runtime. The local source glyph masks continue to determine the outlines. FontTools converts fitted cubics into TrueType quadratics at a 0.5-unit maximum error.

## Durable rules and limits

1. Audit a whole alphabet in both display/body families after a contour change; include a/e/g/i/j/Q/R and realistic assembled labels. Do not declare a font fixed from H alone.
2. Diagnose source sampling, per-label width correction, outline construction, font metrics and browser label fitting separately. A blur or smaller global font size does not repair bowed stems or bad metrics.
3. Preserve original contours, dots, counters, variable weight and intentional terminals; use explicit source-proportioned straight construction only where the source supports it. Record every override/alias in provenance.
4. Measure actual curve extrema for alignment and reserve full outline bounds in horizontal advances. Preserve round optical overshoots and true descenders.
5. Rebuild canonical fonts, run artwork checks, then distribute through the theme builder and refresh/review desktop and phone views. Do not hand-edit generated copies.
6. Recheck selected/idle states and complete custom labels after font changes because advance widths can legitimately change. Preserve business data and ongoing tasks during UI checks.

The audit evidence is local static font rendering, not live-browser acceptance or a claim of pixel identity with Dolphin. Raster samples are small and per-label horizontally fitted; some original proportions and spacing are inferred. Regularized rail/shoulder geometry is a documented web adaptation. Non-ASCII atlas glyphs retain their previous pixel-preserving construction and were outside the A–Z/a–z visual audit. User review remains pending.
