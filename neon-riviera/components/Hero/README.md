# Hero

The scene hero: a flat-colour illustration with the site's wordmark set over its sky. **Optional:** for sites that want a cover image, such as the blog. Don't add one to an app that has no use for it. At most one per page, at the top.

- The wordmark (`.rv-hero__title`, `t-wordmark`) sits top-left over empty sky; use `align="right"` when the scene's open sky is on the right. Text colours are `on-scene`, `on-scene-muted` and `on-scene-accent`, never `ink`.
- The art is the consumer's: an `<img>` or inline `<svg>` drawn from the `scene-*` tokens (see the README's Scenes section). Swap the image with the theme; `assets/Scenes` has a day and a night reference scene.
- Keep the top-left 520 × 160px of the scene empty sky so the wordmark reads.
- Height is `hero-height` (420px), 300px under 640px wide.

Plain HTML:
```html
<section class="rv-hero">
  <div class="rv-hero__art" aria-hidden="true"><img src="scene-day.svg" alt=""></div>
  <div class="rv-hero__text">
    <span class="rv-eyebrow rv-hero__eyebrow">Blog · Est. 2026</span>
    <h1 class="rv-hero__title">Damian Testa</h1>
    <span class="rv-hero__sub">Notes &amp; tools</span>
  </div>
</section>
```
