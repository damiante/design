# Neon Riviera

Neon Riviera is Damian Testa's personal design language for his blog, the Tasting Room drinks archive, and the small tools he builds (like the KLWP designer). It crosses Hiroshi Nagai's 80s city-pop summers with cyberpunk neon. **Day mode** is Nagai: flat ultramarine sky, white architecture, square white-matted cards, with neon tubes that are only pastel paint. **Night mode** is the same place after dark: violet sky, the tubes lit magenta and cyan, the cards' keyline glowing.

Every project shares its fonts, colours, components, section breaks and day/night theming, so they feel related. Each keeps its own layout, and its own identity through the things listed under *Project identity*.

## Using this system

**Reference it, don't copy it.** Apps load these files from the CDN at a pinned tag. Do not download, vendor or paste them into the app.

```html
<script>document.documentElement.dataset.theme = localStorage.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');</script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/damiante/design@v1.0.1/neon-riviera/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/damiante/design@v1.0.1/neon-riviera/components/bundle.css">
```

Any other file here is at the same base URL, such as `…/neon-riviera/assets/Scenes/riviera-day.svg`. `bundle.css` imports the Google Fonts it needs (Jost, Chakra Petch, Noto Sans JP). If the app sets a Content-Security-Policy, allow `cdn.jsdelivr.net` (styles, images), `fonts.googleapis.com` (styles) and `fonts.gstatic.com` (fonts).

To restyle an existing app:

1. Read this file, then the `components/<Name>/README.md` of each component you need. [`starter.html`](starter.html) shows the tags, theme switch and components working together; it is not a layout to copy.
2. Add the tags above to the app's HTML shell. Remove the app's old theme CSS and any CSS framework it replaces, but keep its behaviour, routes and data.
3. Keep the app's layout and information structure (see *Layout*). Restyle what is there: swap its controls, containers and section breaks for the `rv-*` class markup. The app's own CSS handles layout and things the system lacks, and uses the tokens.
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

- `t-wordmark` 64px / `t-display` 58px / `t-score` 36px: Jost Light, tight. All optional. At most one wordmark (only in a Hero) and one display headline per page.
- `t-title` 21px Jost 500 for card titles; `t-body` 15/1.6 and `t-small` 13.5/1.55 for text in `ink-2`.
- `t-eyebrow` 11px, `t-button` 12px, `t-hero-sub` 13px: Chakra Petch 600, uppercase, letter-spaced 0.16 to 0.3em.

## Shape and space

- **Square.** Every corner is `radius-none`: cards, buttons, chips, segments, the hero. The only curves are the switch and the moon.
- **The mat** is the signature: each card is a `surface` panel with a 1px `frame` border and, 6px inside it, a 1px `accent-2` keyline (`shadow: mat`). It echoes the white border round a Nagai print by day and a neon tube at night. Use it on cards only.
- Space comes from `space-*`: cards pad `space-5`, items inside a card are `space-3` apart, cards are `space-4` apart, and sections `space-6` apart. `page-max` (960px) is there for reading pages that want a column, such as a blog.
- Every control is at least `control-height` (44px) tall.

## Layout

**Layout belongs to the app, not to this system.** Keep the structure that suits what the app does: full-width, sidebar, split pane, canvas, dashboard or single column. The system sets how things look inside it. No app needs a hero image, a centred column, a card grid or a site nav.

What does carry across every layout:

- Breaks between sections use the **SectionHead** (label and neon rule). Numbers are optional.
- Content that needs a container goes in a **Card**. Content that doesn't can sit directly on `ground`.
- Gaps and padding come from `space-*`.

## Scenes

Optional, and only for apps that want a Hero, such as the blog. Most tools won't. When there is one, heroes are flat-colour illustrations, never photos, in Nagai's manner. They are built from the `scene-*` tokens, and `assets/Scenes` holds the reference scene in both modes. Rules:

- **Composition.** A deep sky gradient (`scene-sky-*`) over a thin sea band, then lawn, deck and a pool in the foreground; white modernist architecture; coconut palms. The cyberpunk half is a slim future skyline across the bay and neon tubes on the buildings.
- **Day and night are the same scene.** At night, swap to the night token values: windows light gold, the pool glows from inside, and the neon tubes light up (with blur glow) and reflect in the water. Nothing moves or is added.
- **Flat colour.** Gradients only in sky and pool; hard edges; sparkle marks on water. No photos, textures or 3D.
- **Leave the wordmark's sky clear:** keep the top-left 520 × 160px empty, or mirror the scene and use `align="right"`.
- Katakana signage (Noto Sans JP, `--font-jp`) is welcome inside the art: one vertical sign per scene.

## Iconography

There is no icon set yet. Use text labels; where an icon is unavoidable, draw 24px stroke icons (1.5px, square caps) in `currentColor`. There is no logo. Set the app's name in type; personal sites can use the DT monogram (see SiteNav).

## Project identity

What a project **may** change:

1. **Its layout**, entirely.
2. **Whether it has a Hero.** If it does, it draws its own scene in the scene rules: the blog has the villa pool; the Tasting Room might have a poolside bar at dusk.
3. **Its accent**, but only to one of the approved pairs (day / night), and it must keep 4.5:1 for `accent-text`:
   - Signal pink `#E0157A` / magenta `#FF2BD6` (default)
   - Teal `#0078A8` / lit cyan `#19F0FF`
   - Violet `#6A35E0` / violet `#9B6BFF`

What a project **must not** change: the fonts, the mat, square corners, the label style, the neutrals, or the day/night pairing.

## Accessibility

- Text tokens pass 4.5:1 on `ground` and `surface` in both themes. That is why `accent-text` and `accent-2-text` exist: `accent` and `accent-2` alone do not pass as small text by day.
- Focus is a 2px `focus` outline, offset 2px, on every interactive element.
- Theme is never the only carrier of meaning: active states change fill **and** use `aria-pressed` or `aria-current`.
