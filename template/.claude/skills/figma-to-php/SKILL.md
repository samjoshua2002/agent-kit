---
name: figma-to-php
description: Build pixel-accurate PHP/CSS pages from Figma frames (Figma MCP server) or from PNG/JPG design images, then verify them at desktop (1512px) and phone (390px) widths. Use whenever the task includes a Figma link, a frame or node id, a design screenshot, or words like "match the design", "check the margin", "make it mobile friendly".
---
# Figma to PHP

1. **Pick the source**: Figma link (use the Figma MCP server; if it is not connected, stop and help the owner connect it) or PNG/JPG images (read `image-to-php.md` and follow it instead of steps 1-3).
   Figma: MCP must be authorised (kit README). Parse the link: `fileKey` and `node-id` (`123-456` becomes `123:456`).
2. **Read the frame**: design context for the node, a screenshot, and the metadata tree. Record exact values: font family, size, weight, line-height, letter-spacing, colours, paddings, gaps, widths, radii.
3. **Images**: download assets; Figma gives 2-4x originals. Resize to the display size x2 max, JPEG ~82-85 or WEBP, to `assets/images/`. Some `.png` exports are really JPEG; detect by header. Logos stay SVG.
4. **Build** the page (`php-architecture/secure-project-structure.md`): markup in `pages/<name>.php`, styles in `assets/css/pages/<name>.css`, text from the database.
5. **Match details** (`fidelity.md`). **Make mobile** (`responsive.md`).
6. **Verify** (`visual-verification.md`) before saying done.

One frame per step; after each, show the user what was built and what differs from the design.
