# Rich-text editor for editors who are not developers

Requirement from the owner: nobody types `[text](url)`. The editor is what-you-see.
- Field option `'format' => true` renders a small editor: toolbar **B / I / Link**, a `contenteditable` area, and a hidden textarea holding the stored form `**bold**`, `*italic*`, `[text](url)` (sent through the chunked path).
- Link: select words, press Link, paste an address, Save. Pasting an address while words are selected links them directly. Addresses are fixed automatically (`www.x.in` gets `https://`, an email gets `mailto:`, a bad address shows a friendly message). Remove link appears only on an existing link.
- Paste is plain text only. Enter makes a new line.
- Server stores the markup and the site renders it with `format_text()` / `format_paragraphs()` (escape first, convert only the three patterns, links through `link_is_safe()`, class `text-link`). The server also refuses stored `javascript:` or `//` links.
- Test: round trip (load, save, no change), bold with nothing selected (no stray `****`), bad link, remove link, paste with formatting, mobile width.
