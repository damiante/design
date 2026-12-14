# Neon Riviera

Neon Riviera is Damian Testa's personal design language for his blog, the Tasting Room drinks archive, and the small tools he builds (like the KLWP designer). It crosses Hiroshi Nagai's 80s city-pop summers with cyberpunk neon. **Day mode** is Nagai: flat ultramarine sky, white architecture, square white-matted cards, with neon tubes that are only pastel paint. **Night mode** is the same place after dark: violet sky, the tubes lit magenta and cyan, the cards' keyline glowing.

Every project in the family uses this system unchanged, so they feel related. Each keeps its own identity through the few things listed under *Project identity*.

## Using this system

**Reference it, don't copy it.** Apps load these files from the CDN at a pinned tag. Do not download, vendor or paste them into the app.

```html
<script>document.documentElement.dataset.theme = localStorage.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');</script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/damiante/design@v1.0.0/neon-riviera/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/damiante/design@v1.0.0/neon-riviera/components/bundle.css">
```

Any other file here is at the same base URL, such as `…/neon-riviera/assets/Scenes/riviera-day.svg`. `bundle.css` imports the Google Fonts it needs (Jost, Chakra Petch, Noto Sans JP). If the app sets a Content-Security-Policy, allow `cdn.jsdelivr.net` (styles, images), `fonts.googleapis.com` (styles) and `fonts.gstatic.com` (fonts).

To restyle an existing app:

1. Read this file, then the `components/<Name>/README.md` of each component you need. [`starter.html`](starter.html) is a complete working page.
2. Add the tags above to the app's HTML shell. Remove the app's old theme CSS and any CSS framework it replaces, but keep its behaviour, routes and data.
3. Rebuild each screen to the *Page anatomy* below, using the `rv-*` class markup. The app's own CSS is only for layout and for things the system lacks, and uses the tokens.
4. Check every page in day and night, and at phone width.

Rules:

- **Theme** is `<html data-theme="day">` or `<html data-theme="night">`. Every page must work in both. Default to the visitor's preference, as the script above does, and let them switch with the Segmented control.
- **Components** are plain HTML and classes, in any framework. JavaScript is needed only for interactive controls. React notes are in [USING.md](USING.md).
- **Never hard-code a hex value.** Use the token: `var(--accent)`, not `#E0157A`. The two themes differ in nearly every token.

## Voice

Plain, first person, a little dry. Short headlines in sentence case ("Building a home screen from scratch"). Labels, eyebrows, buttons and nav are UPPERCASE in the label font and say exactly what they are ("Read the post", "Export", "Tasting Room"). Dates are written "12 Dec 2026". No exclamation marks or emoji. Japanese appears only inside scene artwork (as signage), never as UI text.

## Colour

Colours are roles, not swatches. Read the usage note on each token; these are the rules that matter:

| Role | Day | Night | Rule |
|---|---|---|---|
| `ground` | white | night sky `#090824` | Page background and the inner mat of cards |
| `surface` | sky glass `#F4FAFF` | tower glass `#120F36` | Card fill |
| `ink` / `ink-2` / `muted` | navy family | neon-white family | Headings / body / meta, in that order of emphasis |
| `accent` | signal pink | magenta | The one hot colour. Fills: primary button, active chip, meters, switch |
| `accent-text` | deeper pink | magenta | Pink **words**. By day `accent` is too light for 12px text, so use this |
| `accent-2` | cyan | lit cyan | Neon hairlines: the mat keyline. **Decorative only by day** (2:1 on white) |
| `accent-2-text` | teal `#0078A8` | lit cyan | Cyan **words**: section numbers |

- One `accent` fill per component (the primary button, or the active chip, not both competing).
- `scene-*` tokens are for illustrations only. Never use them in UI.
- Glows exist only at night, and only through the shadow tokens (`glow-accent`, `glow-rule`, `glow-wordmark`, `glow-display`). By day these are `none`, so the same CSS works in both themes.

## Type

Two families. **Jost** (`--font-display`) is the geometric Futura-like face of Nagai's record sleeves: light (300) for big type, 400/500 for text. **Chakra Petch** (`--font-label`) is the techy label face: always uppercase, semibold, widely tracked.

- `t-wordmark` 64px / `t-display` 58px / `t-score` 36px: Jost Light, tight. One wordmark per page (in the hero) and at most one display headline.
- `t-title` 21px Jost 500 for card titles; `t-body` 15/1.6 and `t-small` 13.5/1.55 for text in `ink-2`.
- `t-eyebrow` 11px, `t-button` 12px, `t-hero-sub` 13px: Chakra Petch 600, uppercase, letter-spaced 0.16 to 0.3em.

## Shape and space

- **Square.** Every corner is `radius-none`: cards, buttons, chips, segments, the hero. The only curves are the switch and the moon.
- **The mat** is the signature: each card is a `surface` panel with a 1px `frame` border and, 6px inside it, a 1px `accent-2` keyline (`shadow: mat`). It echoes the white border round a Nagai print by day and a neon tube at night. Use it on cards only.
- Space comes from `space-*`: cards pad `space-5`, items inside a card are `space-3` apart, cards are `space-4` apart, page sections `space-6` apart, and the page frame is `space-7`. The content column is `page-max` (960px).
- Every control is at least `control-height` (44px) tall.

## Page anatomy

The standard page runs top to bottom: **SiteNav**, **Hero** (scene and wordmark), then sections, each introduced by a **SectionHead** (01, 02, …) and laid out as a three-column grid of **Cards** (one column under 640px), then **SiteNav** again as the footer. Blog index: PostCards. Tasting Room: TastingCards. Tools: a Card holding controls (Segmented, Slider, Switch) with a primary and an outline Button at its foot.

## Scenes

Heroes are flat-colour illustrations, never photos, in Nagai's manner. They are built from the `scene-*` tokens, and `assets/Scenes` holds the reference scene in both modes. Rules:

- **Composition.** A deep sky gradient (`scene-sky-*`) over a thin sea band, then lawn, deck and a pool in the foreground; white modernist architecture; coconut palms. The cyberpunk half is a slim future skyline across the bay and neon tubes on the buildings.
- **Day and night are the same scene.** At night, swap to the night token values: windows light gold, the pool glows from inside, and the neon tubes light up (with blur glow) and reflect in the water. Nothing moves or is added.
- **Flat colour.** Gradients only in sky and pool; hard edges; sparkle marks on water. No photos, textures or 3D.
- **Leave the wordmark's sky clear:** keep the top-left 520 × 160px empty, or mirror the scene and use `align="right"`.
- Katakana signage (Noto Sans JP, `--font-jp`) is welcome inside the art: one vertical sign per scene.

## Iconography

There is no icon set yet. Use text labels; where an icon is unavoidable, draw 24px stroke icons (1.5px, square caps) in `currentColor`. There is no logo: the identity is the DT monogram set in type (see SiteNav) and the wordmark in the hero.

## Project identity

What a project **may** change:

1. **Its scene.** Each project draws its own hero in the scene rules: the blog keeps the villa pool; the Tasting Room might be a poolside bar at dusk; a tool, a rooftop with a monitor glowing.
2. **Its wordmark and subtitle** in the hero: the project name, set exactly like `t-wordmark`.
3. **Its accent**, but only to one of the approved pairs (day / night), and it must keep 4.5:1 for `accent-text`:
   - Signal pink `#E0157A` / magenta `#FF2BD6` (default)
   - Teal `#0078A8` / lit cyan `#19F0FF`
   - Violet `#6A35E0` / violet `#9B6BFF`

What a project **must not** change: the fonts, the mat, square corners, the label style, the neutrals, or the day/night pairing.

## Accessibility

- Text tokens pass 4.5:1 on `ground` and `surface` in both themes. That is why `accent-text` and `accent-2-text` exist: `accent` and `accent-2` alone do not pass as small text by day.
- Focus is a 2px `focus` outline, offset 2px, on every interactive element.
- Theme is never the only carrier of meaning: active states change fill **and** use `aria-pressed` or `aria-current`.
