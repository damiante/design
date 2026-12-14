# Slider

A native range input with a label row (name left, value right in the label font), tinted with `accent`.

- Always show the current value. Use `format` for units other than a suffix.

Plain HTML (update the value on `input`):
```html
<div class="rv-field">
  <label class="rv-field__label" for="size"><span>Size</span><span class="rv-field__value">50%</span></label>
  <input class="rv-range" id="size" type="range" min="0" max="100" value="50" oninput="this.previousElementSibling.lastElementChild.textContent = this.value + '%'">
</div>
```
