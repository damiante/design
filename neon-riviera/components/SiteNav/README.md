# SiteNav

The site nav: the DT monogram on the left, uppercase label links on the right, over a `line` rule.

- The monogram is type, not a logo: Jost 500, 18px, tracking 0.3em, in `monogram` (navy by day, magenta at night).
- Links use `t-eyebrow` in `ink` and a 44px hit area. Mark the current page with `aria-current="page"`.
- **Optional:** for sites with pages to link. An app with its own toolbar or sidebar keeps it, styled with the tokens and `rv-eyebrow` labels.
- Works as a header or a footer. The monogram can be the app's own name.

Plain HTML:
```html
<nav class="rv-nav" aria-label="Site">
  <a class="rv-nav__mono" href="/">DT</a>
  <div class="rv-nav__links"><a class="rv-eyebrow" href="/blog" aria-current="page">Blog</a> …</div>
</nav>
```
