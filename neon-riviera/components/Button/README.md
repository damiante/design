# Button

Square, uppercase label-font buttons, 44px tall. **Primary** fills with `accent` (glowing at night); **outline** uses `outline` (navy by day, cyan at night).

- One primary per view, for the thing the page is for. Pair it with an outline button, never two primaries.
- Short verbs: "Export", "Save", "Read".
- `block` makes it fill its row, as at the foot of a tool panel.

Plain HTML: `<button class="rv-btn rv-btn--primary">Export</button>` · `<button class="rv-btn rv-btn--outline">Preview</button>`
