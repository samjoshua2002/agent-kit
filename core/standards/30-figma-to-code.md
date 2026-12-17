---
title: Figma to code
trigger: model_decision
description: How to build pages from a Figma design with matching spacing, fonts and responsive behaviour. Read when a Figma link or frame is part of the task.
---
# Figma to code

Load the `figma-to-php` skill. Summary:

1. Connect the Figma MCP server (see the kit README). Get the frame's design context and screenshot before writing any markup.
2. Build **one frame at a time**, in the order the user gives. Use the exact fonts, sizes, weights, colours, margins and gaps from the design; do not estimate.
3. Figma exports are large. Download them, then resize and compress before putting them in `assets/images/`.
4. Check the finished page at **1512px and 390px** and compare it with the frame screenshot. Fix gaps, alignment and wrapping before reporting done.
5. Mobile is its own design: compact, no wasted space, readable text. Do not just shrink the desktop layout.
6. The page reads its content from the database; the design supplies the first set of values.
