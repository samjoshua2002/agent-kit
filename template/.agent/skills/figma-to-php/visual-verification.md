# Visual verification

Never report a page done without looking at it.
1. Load the page at **1512 x 900** and **390 x 844** (mobile emulation). A headless Chrome through the DevTools protocol works: launch with `--headless=new --remote-debugging-port=<port> --user-data-dir=<scratch>`, set `Emulation.setDeviceMetricsOverride`, navigate, wait for `document.fonts.ready`, `Page.captureScreenshot`. Stop only the Chrome you started.
2. Compare with the Figma screenshot of the same frame: positions, sizes, colours, text wrapping.
3. Measure: `getBoundingClientRect` for the gaps you set; `document.documentElement.scrollWidth - innerWidth` must be ≤ 0 at 320, 390, 800, 1101, 1300, 1512, 1920.
4. Check JavaScript errors (`Runtime.exceptionThrown`) and the PHP error log.
5. Test interactions: menu open/close, pop-ups, forms (valid and invalid), keyboard (Tab, Escape).
6. Fix, re-screenshot, repeat. Then summarise what matches and what differs.
