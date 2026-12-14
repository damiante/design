# Card

The one container: a square card with a 1px `frame` border and the mat, a 6px `ground` inset with a 1px `accent-2` keyline inside it.

- The mat is the signature of the system. Every card has it; nothing else does.
- Anatomy, top to bottom: meta row (`t-eyebrow`, `muted`, eyebrow left and meta right), title (`t-title`, `ink`), body (`t-small`, `ink-2`), then anything, then a footer pinned to the bottom.
- Padding `space-5`, gap `space-3`. In a grid, cards sit `space-4` apart and stretch to equal height.
- Square corners only. No drop shadows by day; at night the mat carries its own magenta glow.

Plain HTML:
```html
<article class="rv-card">
  <div class="rv-card__meta rv-eyebrow"><span>Tools</span><span>KLWP Designer</span></div>
  <h3 class="rv-card__title">Panel</h3>
  <p class="rv-card__body">…</p>
  <div class="rv-card__foot">…</div>
</article>
```
