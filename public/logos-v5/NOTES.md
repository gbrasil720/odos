# Logos v5

- Symbols: LP, Artha, Merks, PIN and promotor.tec come from `../logos-v4/symbols-sheet.png` (approved). Squadra and Odos come from `squadra-odos-sheet.png` (prompt in `squadra-odos-PROMPT.md`). All seven are generated images, extracted and cleaned by `marks.py`: 4x supersample, median filter against speckle, then blur + threshold for smooth edges. Colour is flattened to #FFC400.
- Names: Manrope 800 with -0.03em tracking, the site's own font. Descriptors: Manrope 700, uppercase, .16em tracking, #A9A79F. "TMS" and ".tec" are #FFC400. Text is shaped by Chrome (`compose.mjs`), so accents and baselines are correct.
- Shared scale. PNG lockups: name cap height 160px. `web/*.webp`: cap height 80px, which is 2x for a 40px display. No file is stretched to a common width.
- Symbol size by optical mass: sqrt(filled area) = 1.3 × cap height, capped at 1.85 × cap height. Gap = 0.5 × cap. Artha and Merks gaps are tightened 0.14 / 0.12 cap because their right edges slope away.
- Rerun from the project root: `python3 public/logos-v5/marks.py <symDir>`, then `node public/logos-v5/compose.mjs <symDir> <outDir> <capPx> [suffix]`. Needs playwright-core and Chrome for Testing.
- `_codex-rejected/` holds the first v5 attempt (noisy symbols, broken text). It is kept for reference only.
