# Segmented

A row of mutually exclusive options. The selected segment fills with `control-active-bg` (navy by day, lit cyan at night).

- Two to four short uppercase options. Use it for the site's Day/Night switch.
- Each segment is a real `<button aria-pressed>` in a `role="group"` with an `aria-label`.

Plain HTML:
```html
<div class="rv-seg" role="group" aria-label="Theme"><button aria-pressed="true">Day</button><button aria-pressed="false">Night</button></div>
```
