# SiteNav

The site nav: the DT monogram on the left, uppercase label links on the right, over a `line` rule.

- The monogram is type, not a logo: Jost 500, 18px, tracking 0.3em, in `monogram` (navy by day, magenta at night).
- Links use `t-eyebrow` in `ink` and a 44px hit area. Mark the current page with `aria-current="page"`.
- Use it as a header above the hero or as the footer; the same nav links every project in the family.

Plain HTML:
```html
<nav class="rv-nav" aria-label="Site">
  <a class="rv-nav__mono" href="/">DT</a>
  <div class="rv-nav__links"><a class="rv-eyebrow" href="/blog" aria-current="page">Blog</a> …</div>
</nav>
```
