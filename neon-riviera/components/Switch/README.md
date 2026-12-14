# Switch

An on/off toggle with its label on the left. On, the track fills with `accent`; off, it is `track`.

- The only rounded shape in the system besides the moon (`radius-switch`, `radius-round`).
- The button carries `aria-pressed` and is labelled by the text beside it.

Plain HTML (flip `aria-pressed` on click):
```html
<div class="rv-switch-row"><span id="grid-label">Show grid</span>
  <button type="button" class="rv-switch" aria-pressed="false" aria-labelledby="grid-label" onclick="this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') !== 'true')"><span class="rv-switch__track"><span class="rv-switch__knob"></span></span></button>
</div>
```
