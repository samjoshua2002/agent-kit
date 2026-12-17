# Responsive rules

- Breakpoints used: **1300** (design scales), **1100** (drawer menu, two-column footer), **800** (single column, compact).
- Phone is a **compact** layout: smaller headings (≈20px), tighter spacing, 14px body, no wasted padding. Do not just scale the desktop.
- Header: ~76px desktop, ~56px phone; logo shrinks (48px to 36px); lab name stays on 2 lines (`text-wrap:balance`).
- Menu on tablet and phone: slide-in solid-colour drawer with logo, links, contact footer, overlay, Escape and overlay close, page scroll locked while open, smooth transition.
- Tables become stacked cards on phone; card grids become one column; images keep aspect ratio.
- Pop-ups lock page scroll (`html:has(dialog[open]){overflow:hidden}`), blur the backdrop, open scrolled to the top.
- No horizontal scrollbar at any width from 320 to 1920 (`scrollWidth <= clientWidth`). Fixed-width columns must switch to flexible ones before the container gets narrower than their sum.
