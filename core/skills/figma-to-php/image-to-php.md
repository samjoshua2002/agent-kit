# Building from PNG / JPG images (no Figma)

Use when the owner gives screenshots or exported images instead of a Figma link.

1. **Look at each image** (open it with the file-read tool so you can see it). Note the layout blocks top to bottom, text, colours, spacing, and what repeats.
2. **Ask for what an image cannot tell you**: font names, exact brand colours (hex), the real text, original image files. If the owner does not know the font, pick the closest Google Font and say so.
3. **Measure**: images show pixels. Ask for the width of the design image (often 1440 or 1512). Measure gaps and sizes from the image at that width; take colours from the pixels. Record them as CSS variables.
4. **Crop assets** (photos, logos, icons) from the image only when no originals exist; tell the owner the quality is limited and ask for originals.
5. Build the page the same way as `fidelity.md` and `responsive.md`. If there is no phone image, design the phone layout from the compact rules and show it for approval.
6. **Compare**: screenshot your page at the design width and put it next to the given image; list differences and fix them. Say clearly that this is an approximation of the image, not an exact copy of a design file.
7. Verify as in `visual-verification.md`.
