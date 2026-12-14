# PostCard

A blog post teaser: section and date, title, excerpt, tag chips and a "Read the post" link.

- The first (or `activeTag`) chip is active in `accent`; the rest are quiet.
- Keep excerpts to two or three lines of `t-small`. Titles may wrap to two lines.
- The link uses `accent-text`, uppercase, with a trailing arrow.

Plain HTML:
```html
<article class="rv-card">
  <div class="rv-card__meta rv-eyebrow"><span>Blog</span><span>12 Dec 2026</span></div>
  <h3 class="rv-card__title">Building a home screen from scratch</h3>
  <p class="rv-card__body">…</p>
  <div class="rv-chips"><span class="rv-chip rv-chip--active">KLWP</span><span class="rv-chip">Android</span></div>
  <div class="rv-card__foot"><a class="rv-link" href="/post">Read the post →</a></div>
</article>
```
