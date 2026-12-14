# SectionHead

A section label: a two-digit number in `accent-2-text`, an uppercase title in `muted`, and a neon rule filling the row.

- The rule is `rule` with `glow-rule`: cyan hairline by day, glowing magenta at night.
- Number sections in page order (01, 02, 03). The number is optional on short pages.
- Put the real heading for screen readers in the content below, or give the page an `h2` elsewhere; this is a label, not a heading.

Plain HTML:
```html
<div class="rv-section-head"><span class="rv-eyebrow rv-section-head__num">01</span><span class="rv-eyebrow">Latest posts</span><div class="rv-section-head__rule" aria-hidden="true"></div></div>
```
