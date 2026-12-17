# Output encoding

- One helper does it all: `e($v)` = `htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8')`. Use it on **every** dynamic value in HTML text and attributes, including values from your own database.
- Attributes are always quoted: `value="<?= e($x) ?>"`.
- URLs: build with `url('path')` and escape the whole attribute. Validate user-supplied URLs first (see `xss-prevention.md`).
- JavaScript data: `json_encode($v, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT)` into a `data-` attribute or a JSON script block, never string-concatenated into script.
- CSS values: never from users.
- Rich text: store a tiny markup (`**bold**`, `*italic*`, `[text](url)`), then render with the one formatter that **escapes first**, converts only those three patterns, and validates link addresses.
- Plain-text email and CSV: strip line breaks from header values; prefix cells starting with `= + - @` to stop spreadsheet formula injection.
