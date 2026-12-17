# Fidelity rules

- Use the design's numbers; do not round to "nice" values. Figma rounds line-heights to whole pixels; use px line-heights on desktop when stacks drift.
- Widths: the design frame is 1512px. Use `width:min(<design px>, 100% - 48px)` containers centred, so the layout holds above and below.
- Fonts: load exactly the family and weights used (Google Fonts link with `display=swap`); set `font-optical-sizing` / `font-variation-settings` when the family has an optical-size axis and headings look different.
- Colours: define the palette as CSS variables once (`--green`, `--red`, `--ink`, `--bg`); take values from the design, not by eye. Text that looks too light is usually the wrong token: check it.
- Icons and brand colours (e.g. LinkedIn blue) are copied from the design, not substituted.
- Vertical rhythm: measure the gap between each block in the design and set it explicitly. No stray empty space above the footer.
- Do not leave default browser margins, outlines or list styles.
- Keep one class family per component; avoid inline styles.
